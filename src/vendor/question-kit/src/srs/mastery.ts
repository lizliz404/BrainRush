import type {
  GeneratedQuestion,
  GradeBand,
  KeyValueStorage,
  QuestionKind,
  ReviewRating,
  Subject,
} from '../core/contracts.ts';
import { FSRS6_DEFAULT_WEIGHTS, Rating } from './_vendor/fsrs6.js';
import {
  DAY_MS,
  DEFAULT_DESIRED_RETENTION,
  FIRST_MISS_COOLDOWN_MS,
  ShortTermCooldownQueue,
  createFsrsCard,
  getCardRetrievability,
  scheduleFsrsCard,
  type CooldownEntry,
  type FsrsCard,
} from './fsrs-adapter.ts';
import {
  DEFAULT_RASCH_K,
  DEFAULT_RASCH_THETA,
  getTargetCostBand,
  updateRaschTheta,
} from './rasch.ts';

export const DEFAULT_MASTERY_STORAGE_KEY = 'questionKitMastery_v2';
export const DEFAULT_MAX_MASTERY_ITEMS = 500;
const SERIALIZE_VERSION = 2 as const;

export interface MasteryItemRecord {
  readonly id: string;
  readonly subject: Subject;
  readonly kind: QuestionKind;
  readonly gradeBand: GradeBand;
  readonly cost: number;
  readonly primarySkill: string;
  readonly secondarySkills: readonly string[];
  readonly card: FsrsCard;
  readonly hits: number;
  readonly misses: number;
  readonly lastElapsedMs?: number;
  readonly promptText?: string;
  readonly answerCanonical?: string;
}

export interface MasterySkillRecord {
  readonly tag: string;
  readonly subject: Subject;
  readonly card: FsrsCard;
  readonly hits: number;
  readonly misses: number;
}

export interface MasteryQuestionRef {
  readonly id: string;
  readonly subject: Subject;
  readonly kind: QuestionKind;
  readonly gradeBand: GradeBand;
  readonly cost: number;
  readonly skills: GeneratedQuestion['skills'];
  readonly prompt?: { readonly text: string };
  readonly answer?: { readonly canonical: string };
}

export interface RecordOutcomeInput {
  readonly question: MasteryQuestionRef;
  readonly rating: ReviewRating;
  readonly nowMs: number;
  readonly elapsedMs?: number;
}

export interface RecordOutcomeResult {
  readonly item: MasteryItemRecord;
  readonly theta: number;
  readonly recommendedCostBand: readonly [number, number];
  readonly cooldownMs: number;
}

export interface DueItemsQuery {
  readonly subject?: Subject;
  readonly gradeBand?: GradeBand;
  readonly kind?: QuestionKind;
  readonly nowMs: number;
  readonly limit?: number;
  readonly excludeIds?: ReadonlySet<string> | readonly string[];
  readonly includeCoolingDown?: boolean;
}

export interface DueItemResult {
  readonly item: MasteryItemRecord;
  readonly dueScore: number;
  readonly retrievability: number;
  readonly overdueMs: number;
}

export interface DueSkillsQuery {
  readonly subject?: Subject;
  readonly nowMs: number;
  readonly limit?: number;
}

export interface DueSkillResult {
  readonly skill: MasterySkillRecord;
  readonly dueScore: number;
  readonly retrievability: number;
}

export interface MasteryStoreOptions {
  readonly maxItems?: number;
  readonly initialTheta?: Partial<Record<Subject, number>>;
  readonly kFactor?: number;
  readonly desiredRetention?: number;
  readonly weights?: readonly number[];
}

interface SerializedMasteryStore {
  readonly version: typeof SERIALIZE_VERSION;
  readonly maxItems: number;
  readonly thetaBySubject: Record<Subject, number>;
  readonly items: MasteryItemRecord[];
  readonly skills: MasterySkillRecord[];
  readonly cooldowns: CooldownEntry[];
}

const CARD_NUM_KEYS = [
  'stability',
  'difficulty',
  'lastReviewedMs',
  'dueAtMs',
  'intervalDays',
  'reps',
  'lapses',
  'consecutiveLapses',
] as const;

const isValidCard = (raw: unknown): raw is FsrsCard => {
  if (!raw || typeof raw !== 'object') return false;
  const c = raw as Record<string, unknown>;
  return CARD_NUM_KEYS.every((k) => Number.isFinite(c[k]));
};

const computeUrgency = (card: FsrsCard, nowMs: number, weights: readonly number[]) => {
  const retrievability = getCardRetrievability(card, nowMs, weights);
  const span = Math.max(FIRST_MISS_COOLDOWN_MS, card.dueAtMs - card.lastReviewedMs);
  const overdueMs = nowMs - card.dueAtMs;
  const overdueRatio = overdueMs >= 0 ? Math.min(2, overdueMs / span) : -0.25;
  const lapseBoost = card.consecutiveLapses > 0 ? 1.5 : card.lapses > 0 ? 0.35 : 0;
  return {
    dueScore: 1 - retrievability + lapseBoost + overdueRatio,
    retrievability,
    overdueMs,
  };
};

export class MasteryStore {
  readonly maxItems: number;
  private readonly kFactor: number;
  private readonly desiredRetention: number;
  private readonly weights: readonly number[];
  private readonly items = new Map<string, MasteryItemRecord>();
  private readonly skills = new Map<string, MasterySkillRecord>();
  private readonly cooldowns: ShortTermCooldownQueue;
  private readonly thetaBySubject: Record<Subject, number>;

  constructor(options?: MasteryStoreOptions, cooldowns?: ShortTermCooldownQueue) {
    this.maxItems = Math.max(1, Math.floor(options?.maxItems ?? DEFAULT_MAX_MASTERY_ITEMS));
    this.kFactor = options?.kFactor ?? DEFAULT_RASCH_K;
    this.desiredRetention = options?.desiredRetention ?? DEFAULT_DESIRED_RETENTION;
    this.weights = options?.weights ?? FSRS6_DEFAULT_WEIGHTS;
    this.cooldowns = cooldowns ?? new ShortTermCooldownQueue();
    this.thetaBySubject = {
      math: options?.initialTheta?.math ?? DEFAULT_RASCH_THETA,
      word: options?.initialTheta?.word ?? DEFAULT_RASCH_THETA,
    };
  }

  private stepCard(prevCard: FsrsCard | undefined, rating: ReviewRating, nowMs: number): FsrsCard {
    const card = prevCard ?? createFsrsCard(nowMs);
    const elapsedDays = prevCard ? Math.max(0, (nowMs - card.lastReviewedMs) / DAY_MS) : 0;
    return scheduleFsrsCard(card, rating, elapsedDays, {
      nowMs,
      desiredRetention: this.desiredRetention,
      enableShortTerm: true,
      weights: this.weights,
    });
  }

  recordOutcome(input: RecordOutcomeInput): RecordOutcomeResult {
    const { question: q, rating, nowMs, elapsedMs } = input;
    const prev = this.items.get(q.id);
    const nextCard = this.stepCard(prev?.card, rating, nowMs);
    const isHit = rating !== Rating.Again;

    const item: MasteryItemRecord = {
      id: q.id,
      subject: q.subject,
      kind: q.kind,
      gradeBand: q.gradeBand,
      cost: q.cost,
      primarySkill: q.skills.primary,
      secondarySkills: [...q.skills.secondary],
      card: nextCard,
      hits: (prev?.hits ?? 0) + (isHit ? 1 : 0),
      misses: (prev?.misses ?? 0) + (isHit ? 0 : 1),
      lastElapsedMs: elapsedMs ?? prev?.lastElapsedMs,
      promptText: q.prompt?.text ?? prev?.promptText,
      answerCanonical: q.answer?.canonical ?? prev?.answerCanonical,
    };
    this.items.set(q.id, item);
    const cd = this.cooldowns.record(q.id, rating, nowMs);

    for (const tag of new Set([q.skills.primary, ...q.skills.secondary])) {
      const key = `${q.subject}|${tag}`;
      const ps = this.skills.get(key);
      this.skills.set(key, {
        tag,
        subject: q.subject,
        card: this.stepCard(ps?.card, rating, nowMs),
        hits: (ps?.hits ?? 0) + (isHit ? 1 : 0),
        misses: (ps?.misses ?? 0) + (isHit ? 0 : 1),
      });
    }

    const theta = updateRaschTheta(this.thetaBySubject[q.subject], q.cost, isHit, {
      kFactor: this.kFactor,
    });
    this.thetaBySubject[q.subject] = theta;
    this.evictIfNeeded(q.id, nowMs);

    return {
      item,
      theta,
      recommendedCostBand: this.getRecommendedCostBand(q.subject),
      cooldownMs: cd?.cooldownMs ?? 0,
    };
  }

  private evictIfNeeded(protectedId: string, nowMs: number): void {
    if (this.items.size <= this.maxItems) return;
    const list: Array<{ id: string; score: number; ts: number }> = [];
    for (const item of this.items.values()) {
      if (item.id === protectedId) continue;
      const { dueScore } = computeUrgency(item.card, nowMs, this.weights);
      const score =
        (this.cooldowns.isCoolingDown(item.id, nowMs) ? 100 : 0) +
        (item.card.consecutiveLapses > 0 ? 25 : 0) +
        (item.misses > 0 ? 5 : 0) +
        dueScore;
      list.push({ id: item.id, score, ts: item.card.lastReviewedMs });
    }
    list.sort((a, b) => a.score - b.score || a.ts - b.ts || a.id.localeCompare(b.id));
    const excess = this.items.size - this.maxItems;
    for (let i = 0; i < excess && i < list.length; i += 1) {
      const id = list[i]!.id;
      this.items.delete(id);
      this.cooldowns.clear(id);
    }
  }

  getDueItems(query: DueItemsQuery): DueItemResult[] {
    const limit = query.limit ?? 10;
    if (limit <= 0) return [];
    const exclude = query.excludeIds
      ? query.excludeIds instanceof Set
        ? query.excludeIds
        : new Set(query.excludeIds)
      : null;

    const out: DueItemResult[] = [];
    for (const item of this.items.values()) {
      if (
        (query.subject && item.subject !== query.subject) ||
        (query.gradeBand && item.gradeBand !== query.gradeBand) ||
        (query.kind && item.kind !== query.kind) ||
        exclude?.has(item.id)
      ) {
        continue;
      }
      if (!query.includeCoolingDown && this.cooldowns.isCoolingDown(item.id, query.nowMs)) continue;
      if (
        query.nowMs < item.card.dueAtMs &&
        !(query.includeCoolingDown && item.card.consecutiveLapses > 0)
      ) {
        continue;
      }
      const { dueScore, retrievability, overdueMs } = computeUrgency(
        item.card,
        query.nowMs,
        this.weights,
      );
      out.push({ item, dueScore, retrievability, overdueMs });
    }
    out.sort(
      (a, b) =>
        b.dueScore - a.dueScore ||
        a.item.card.dueAtMs - b.item.card.dueAtMs ||
        a.item.id.localeCompare(b.item.id),
    );
    return out.slice(0, limit);
  }

  getDueSkills(query: DueSkillsQuery): DueSkillResult[] {
    const limit = query.limit ?? 5;
    if (limit <= 0) return [];
    const out: DueSkillResult[] = [];
    for (const skill of this.skills.values()) {
      if (query.subject && skill.subject !== query.subject) continue;
      if (skill.misses === 0 && query.nowMs < skill.card.dueAtMs) continue;
      const { dueScore, retrievability } = computeUrgency(skill.card, query.nowMs, this.weights);
      out.push({ skill, dueScore, retrievability });
    }
    out.sort((a, b) => b.dueScore - a.dueScore || a.skill.tag.localeCompare(b.skill.tag));
    return out.slice(0, limit);
  }

  getRecommendedCostBand(subject: Subject): readonly [number, number] {
    return getTargetCostBand(this.thetaBySubject[subject]);
  }

  getTheta(subject: Subject): number {
    return this.thetaBySubject[subject];
  }

  setTheta(subject: Subject, theta: number): void {
    if (Number.isFinite(theta)) this.thetaBySubject[subject] = theta;
  }

  getItem(id: string): MasteryItemRecord | undefined {
    return this.items.get(id);
  }

  getSkill(subject: Subject, tag: string): MasterySkillRecord | undefined {
    return this.skills.get(`${subject}|${tag}`);
  }

  getItemCount(): number {
    return this.items.size;
  }

  isCoolingDown(id: string, nowMs: number): boolean {
    return this.cooldowns.isCoolingDown(id, nowMs);
  }

  getCooldownRemainingMs(id: string, nowMs: number): number {
    return this.cooldowns.getCooldownRemainingMs(id, nowMs);
  }

  serialize(): string {
    const payload: SerializedMasteryStore = {
      version: SERIALIZE_VERSION,
      maxItems: this.maxItems,
      thetaBySubject: { ...this.thetaBySubject },
      items: Array.from(this.items.values()),
      skills: Array.from(this.skills.values()),
      cooldowns: this.cooldowns.entries(),
    };
    return JSON.stringify(payload);
  }

  static deserialize(raw: string, options?: MasteryStoreOptions): MasteryStore {
    try {
      const p = JSON.parse(raw) as Partial<SerializedMasteryStore>;
      if (!p || typeof p !== 'object' || p.version !== SERIALIZE_VERSION) {
        return new MasteryStore(options);
      }
      const cooldowns = Array.isArray(p.cooldowns)
        ? ShortTermCooldownQueue.fromEntries(p.cooldowns)
        : undefined;
      const store = new MasteryStore(
        {
          ...options,
          maxItems: options?.maxItems ?? p.maxItems,
          initialTheta: {
            math: options?.initialTheta?.math ?? (Number.isFinite(p.thetaBySubject?.math) ? p.thetaBySubject!.math : DEFAULT_RASCH_THETA),
            word: options?.initialTheta?.word ?? (Number.isFinite(p.thetaBySubject?.word) ? p.thetaBySubject!.word : DEFAULT_RASCH_THETA),
          },
        },
        cooldowns,
      );
      if (Array.isArray(p.items)) {
        for (const it of p.items) {
          if (
            it &&
            typeof it.id === 'string' &&
            (it.subject === 'math' || it.subject === 'word') &&
            typeof it.primarySkill === 'string' &&
            Number.isFinite(it.cost) &&
            isValidCard(it.card)
          ) {
            store.items.set(it.id, {
              ...it,
              secondarySkills: Array.isArray(it.secondarySkills) ? it.secondarySkills : [],
            });
          }
        }
      }
      if (Array.isArray(p.skills)) {
        for (const sk of p.skills) {
          if (sk && typeof sk.tag === 'string' && (sk.subject === 'math' || sk.subject === 'word') && isValidCard(sk.card)) {
            store.skills.set(`${sk.subject}|${sk.tag}`, sk);
          }
        }
      }
      return store;
    } catch {
      return new MasteryStore(options);
    }
  }

  saveToStorage(storage: KeyValueStorage, key = DEFAULT_MASTERY_STORAGE_KEY): void {
    try {
      storage.setItem(key, this.serialize());
    } catch {
      // Ignore storage write failures.
    }
  }

  static loadFromStorage(
    storage: KeyValueStorage,
    key = DEFAULT_MASTERY_STORAGE_KEY,
    options?: MasteryStoreOptions,
  ): MasteryStore {
    try {
      const raw = storage.getItem(key);
      return raw ? MasteryStore.deserialize(raw, options) : new MasteryStore(options);
    } catch {
      return new MasteryStore(options);
    }
  }
}

export function createMasteryStore(options?: MasteryStoreOptions): MasteryStore {
  return new MasteryStore(options);
}
