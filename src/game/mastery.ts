import { ALL_MATH_SKILLS } from '@question-kit/math';
import { createFsrsCard, DAY_MS, DEFAULT_RASCH_THETA, FIRST_MISS_COOLDOWN_MS, getCardRetrievability, getTargetCostBand, Rating, scheduleFsrsCard, updateRaschTheta, type FsrsCard } from '@question-kit/srs';
import { Difficulty, GameTuning, MathSkillTag, NumberRangeMode, OperationFocus, SkillTag, SubjectMode, WavePhase, WordDirectionMode, WordSkillTag, WordTuning } from '../../types';
import type { KeyValueStorage } from './progression';

const S = ALL_MATH_SKILLS;
const [S_AS, S_MD, S_CAR, S_BOR, S_C100, S_T69, S_REM, S_IAS, S_IMD, S_TSO, S_PAR, S_DAS, S_DMD, S_FSD, S_FDD, S_FMD, S_PCT, , S_SIG, S_LIN] = S;
const [W_E2Z, W_Z2E, W_PRI, W_MID]: readonly WordSkillTag[] = ['word:en2zh', 'word:zh2en', 'word:level_primary', 'word:level_middle'];
const { ADD_SUB, MUL_DIV, RANDOM: OP_RAND } = OperationFocus;
const { WITHIN_10, WITHIN_20, ABOVE_50, RANDOM: NR_RAND } = NumberRangeMode;
const { EN_TO_ZH, ZH_TO_EN } = WordDirectionMode;
const { EASY: DE, HARD: DH, DEVIL: DV } = Difficulty;
const [WP_WU, WP_RM, WP_PS, WP_RC]: readonly WavePhase[] = ['warm-up', 'ramp', 'pattern-spike', 'review-clutch'];
const oa = Object.assign;

export const MASTERY_STORAGE_KEY = 'brainRushMastery_v1';
export const MAX_STORED_ITEMS = 100;
export const MATH_SKILL_TAGS: readonly MathSkillTag[] = S;
export const WORD_SKILL_TAGS: readonly WordSkillTag[] = [W_E2Z, W_Z2E, W_PRI, W_MID];
export const ALL_SKILL_TAGS: readonly SkillTag[] = [...S, ...WORD_SKILL_TAGS];
const MSET = new Set<string>(S), ASET = new Set<string>(ALL_SKILL_TAGS);

export const PACING_ARC_BANDS: Record<WavePhase, { minWave: number; maxWave: number; speedMultiplier: number; label: string }> = {
  'warm-up': { minWave: 0, maxWave: 2, speedMultiplier: 0.92, label: 'Warm-Up' },
  ramp: { minWave: 3, maxWave: 8, speedMultiplier: 1.0, label: 'Ramp' },
  'pattern-spike': { minWave: 9, maxWave: 14, speedMultiplier: 1.04, label: 'Pattern Spike' },
  'review-clutch': { minWave: 15, maxWave: Infinity, speedMultiplier: 1.08, label: 'Review / Clutch' },
};

const HL0 = 120_000, HL_MIN = 15_000, IV_MAX = 14 * 86_400_000, MISS_MS = FIRST_MISS_COOLDOWN_MS;
const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);
const r0 = (v: unknown, min = 0) => Math.max(min, Math.round(Number(v)));

export interface MasteryEntry { hits: number; misses: number; streak: number; ease: number; intervalMs: number; halfLifeMs: number; lastSeenMs: number; dueAtMs: number; lastOutcome: 'hit' | 'miss'; card?: FsrsCard; }
export interface ItemMasteryEntry extends MasteryEntry { key: string; subjectMode: SubjectMode; questionText: string; correctAnswer: string; skillTag: SkillTag; questionId?: string; cost?: number; kind?: string; gradeBand?: string; }
export interface MasteryState { version: 1; skills: Record<string, MasteryEntry>; items: Record<string, ItemMasteryEntry>; thetaBySubject?: { math: number; word: number }; }
export interface WavePacingPlan { waveIndex: number; phase: WavePhase; speedMultiplier: number; targetMathSkill: MathSkillTag; targetWordDirection: 'en2zh' | 'zh2en' | 'mixed'; wordDifficultyBias: 'primary' | 'middle' | 'auto'; weaknessInjected: boolean; injectedSource: 'none' | 'skill' | 'item'; dueItem?: ItemMasteryEntry; familyLabel: string; }

export const createMemoryStorage = (): KeyValueStorage => { const m = new Map<string, string>(); return { getItem: (k) => m.get(k) || null, setItem: (k, v) => { m.set(k, v); } }; };
export const createEmptyMasteryState = (): MasteryState => ({ version: 1, skills: {}, items: {}, thetaBySubject: { math: DEFAULT_RASCH_THETA, word: DEFAULT_RASCH_THETA } });

const synthCard = (e: Omit<MasteryEntry, 'card'>): FsrsCard => oa(createFsrsCard(e.lastSeenMs), {
  stability: Math.max(0.05, e.halfLifeMs / HL0), difficulty: clamp(11 - e.ease * 2.5, 1, 10),
  lastReviewedMs: e.lastSeenMs, dueAtMs: e.dueAtMs, intervalDays: e.intervalMs / DAY_MS, reps: e.hits + e.misses, lapses: e.misses, consecutiveLapses: e.lastOutcome === 'miss' ? 1 : 0,
});

const parseEntry = (raw: unknown): MasteryEntry | null => {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>, ease = Number(r.ease);
  const hits = r0(r.hits), misses = r0(r.misses), streak = r0(r.streak), iv = r0(r.intervalMs, MISS_MS), hl = r0(r.halfLifeMs, HL_MIN), ls = r0(r.lastSeenMs), due = r0(r.dueAtMs);
  if (!Number.isFinite(hits + misses + streak + ease + iv + hl + ls + due)) return null;
  const b: Omit<MasteryEntry, 'card'> = { hits, misses, streak, ease: clamp(ease, 1.3, 3), intervalMs: iv, halfLifeMs: hl, lastSeenMs: ls, dueAtMs: due, lastOutcome: r.lastOutcome === 'miss' ? 'miss' : 'hit' };
  const c = r.card as Record<string, unknown> | undefined;
  return oa(b, { card: c && Number.isFinite(Number(c.stability) + Number(c.difficulty) + Number(c.dueAtMs)) ? (c as unknown as FsrsCard) : synthCard(b) });
};

export const loadMasteryState = (storage?: KeyValueStorage | null): MasteryState => {
  try {
    const p = JSON.parse(storage ? storage.getItem(MASTERY_STORAGE_KEY) || 'null' : 'null') as Record<string, unknown> | null;
    if (!p || typeof p !== 'object') return createEmptyMasteryState();
    const skills: Record<string, MasteryEntry> = {}, items: Record<string, ItemMasteryEntry> = {};
    for (const [k, v] of Object.entries((p.skills as Record<string, unknown>) || {})) if (ASET.has(k)) { const e = parseEntry(v); if (e) skills[k] = e; }
    for (const [k, v] of Object.entries((p.items as Record<string, unknown>) || {})) {
      const r = v as Record<string, unknown>, e = parseEntry(r);
      if (!e || typeof r.questionText !== 'string' || typeof r.correctAnswer !== 'string' || !r.questionText || !r.correctAnswer) continue;
      const sm = r.subjectMode === SubjectMode.WORD ? SubjectMode.WORD : SubjectMode.MATH;
      items[k] = oa(e, { key: k, subjectMode: sm, questionText: r.questionText, correctAnswer: r.correctAnswer, skillTag: typeof r.skillTag === 'string' && ASET.has(r.skillTag) ? (r.skillTag as SkillTag) : sm === SubjectMode.WORD ? W_E2Z : S_AS });
    }
    const rt = p.thetaBySubject as Record<string, unknown> | undefined;
    return { version: 1, skills, items, thetaBySubject: { math: rt && Number.isFinite(Number(rt.math)) ? Number(rt.math) : DEFAULT_RASCH_THETA, word: rt && Number.isFinite(Number(rt.word)) ? Number(rt.word) : DEFAULT_RASCH_THETA } };
  } catch { return createEmptyMasteryState(); }
};

export const saveMasteryState = (state: MasteryState, storage?: KeyValueStorage | null): void => { try { if (storage) storage.setItem(MASTERY_STORAGE_KEY, JSON.stringify(state)); } catch { /* quota */ } };
export const canonicalItemKey = (sm: SubjectMode, q: string): string => `${sm}:${q.replace(/\s+/g, ' ').trim().toLowerCase()}`;

export const getWavePhase = (w: number, d: Difficulty = Difficulty.NORMAL): WavePhase =>
  d === DV ? (w <= 5 ? WP_PS : WP_RC) : d === DH ? (w <= 5 ? WP_RM : w <= 11 ? WP_PS : WP_RC) : w <= 2 ? WP_WU : w <= 8 ? WP_RM : w <= 14 ? WP_PS : WP_RC;

const skRet = (primary: MathSkillTag, ...secondary: MathSkillTag[]) => ({ primary, secondary });

export const inferMathSkillTags = (q: string, ans: string): { primary: MathSkillTag; secondary: MathSkillTag[] } => {
  const md = q.includes('×') || q.includes('÷');
  if (ans.includes('……')) return skRet(S_REM, S_MD);
  if (/\bx\b/.test(q)) return skRet(S_LIN, q.includes('(') ? S_PAR : S_IMD);
  if (q.includes('%') || ans.includes('%')) return skRet(S_PCT, S_MD);
  if (/\d+\/\d+/.test(q) || /\d+\/\d+/.test(ans)) { const ds = q.match(/\d+\/(\d+)/g); return skRet(md ? S_FMD : ds && ds.length > 1 && ds[0].split('/')[1] === ds[1].split('/')[1] ? S_FSD : S_FDD, md ? S_MD : S_AS); }
  if (/\d+\.\d+/.test(q) || /\d+\.\d+/.test(ans)) return skRet(md ? S_DMD : S_DAS, md ? S_MD : S_AS);
  const nAns = Number.parseInt(ans, 10);
  if (nAns < 0 || /\(-\d+\)/.test(q)) return skRet(S_SIG, md ? S_MD : S_AS);
  if (q.includes('(')) return skRet(S_PAR, S_TSO);
  if ((q.match(/\s[+\-×÷]\s/g) || []).length > 1) return skRet(S_TSO, S_MD, S_AS);
  const m = q.match(/^\s*(-?\d+)\s*([+\-×÷])\s*(-?\d+)/), inv = !m ? q.match(/^\s*(?:\?|-?\d+)\s*([+\-×÷])\s*(?:\?|-?\d+)\s*=\s*-?\d+/) : null;
  if (inv) { const iMD = inv[1] === '×' || inv[1] === '÷'; return skRet(iMD ? S_IMD : S_IAS, iMD ? S_MD : S_AS); }
  if (!m) return skRet(S_AS);
  const a = Number(m[1]), op = m[2], b = Number(m[3]);
  if (op === '+') return skRet(a + b === 100 && a >= 10 && b >= 10 ? S_C100 : (a % 10) + (b % 10) >= 10 || Math.floor(a / 10) % 10 + Math.floor(b / 10) % 10 + ((a % 10) + (b % 10) >= 10 ? 1 : 0) >= 10 ? S_CAR : S_AS, S_AS);
  if (op === '-') return skRet(a === 100 && b >= 10 && b <= 90 ? S_C100 : a % 10 < b % 10 || Math.floor(a / 10) % 10 < Math.floor(b / 10) % 10 ? S_BOR : S_AS, S_AS);
  const hi = op === '×' ? (a >= 6 && a <= 9 && b >= 2 && b <= 9) || (b >= 6 && b <= 9 && a >= 2 && a <= 9) : b >= 6 && b <= 9 && nAns >= 2 && nAns <= 9;
  return hi ? skRet(S_T69, S_MD) : skRet(S_MD);
};
export const inferMathSkillTag = (q: string, ans: string): MathSkillTag => inferMathSkillTags(q, ans).primary;
export const inferWordSkillTags = (_q: string, ans: string, diff: Difficulty): { primary: WordSkillTag; secondary: WordSkillTag[] } => ({ primary: /[\u4e00-\u9fff]/.test(ans) ? W_E2Z : W_Z2E, secondary: [diff === DH || diff === DV ? W_MID : W_PRI] });
export const inferWordSkillTag = (q: string, ans: string, diff: Difficulty): WordSkillTag => inferWordSkillTags(q, ans, diff).primary;

export const computeEntryDueScore = (e: MasteryEntry, now: number): number => {
  const c = e.card || synthCard(e), ov = now >= e.dueAtMs ? 1 + Math.min(2, (now - e.dueAtMs) / Math.max(MISS_MS, e.intervalMs)) : 0.35 + 0.65 * clamp((now - e.lastSeenMs) / Math.max(1, e.dueAtMs - e.lastSeenMs), 0, 1);
  return (1 - getCardRetrievability(c, now) + 1.25 * ((e.misses + (e.lastOutcome === 'miss' ? 1 : 0)) / (e.hits + e.misses + 1)) + (c.consecutiveLapses > 0 ? 0.45 : c.lapses > 0 ? 0.15 : 0)) * ov;
};

const stepFsrs = (prev: MasteryEntry | undefined, ok: boolean, now: number, ms?: number): MasteryEntry => {
  const card = prev && prev.card ? prev.card : prev ? synthCard(prev) : createFsrsCard(now);
  const nc = scheduleFsrsCard(card, (!ok ? Rating.Again : ms !== undefined && ms <= 2200 ? Rating.Easy : Rating.Good) as 1 | 2 | 3 | 4, prev ? Math.max(0, (now - card.lastReviewedMs) / DAY_MS) : 0, { nowMs: now, enableShortTerm: true });
  const iv = ok ? clamp(Math.round(nc.dueAtMs - now), 60_000, IV_MAX) : Math.max(MISS_MS, Math.round(nc.dueAtMs - now));
  const hl = ok ? clamp(Math.max(Math.round(nc.stability * HL0), prev ? Math.round(prev.halfLifeMs * 1.15) : HL0), HL0, IV_MAX) : clamp(Math.min(110_000, Math.round(MISS_MS + nc.stability * 40_000)), HL_MIN, 110_000);
  const streak = ok ? (prev ? prev.streak : 0) + 1 : 0;
  return { hits: (prev ? prev.hits : 0) + (ok ? 1 : 0), misses: (prev ? prev.misses : 0) + (ok ? 0 : 1), streak, ease: clamp((prev ? prev.ease : 2.5) + (ok ? (streak >= 3 ? 0.1 : 0.04) : -0.25), 1.3, 3), intervalMs: iv, halfLifeMs: hl, lastSeenMs: now, dueAtMs: now + iv, lastOutcome: ok ? 'hit' : 'miss', card: nc };
};

export interface RecordMasteryInput { subjectMode: SubjectMode; questionText: string; correctAnswer: string; correct: boolean; skillTag?: SkillTag; secondaryTags?: SkillTag[]; nowMs?: number; elapsedMs?: number; questionId?: string; cost?: number; kind?: string; gradeBand?: string; }

export const recordMasteryOutcome = (state: MasteryState, inp: RecordMasteryInput): MasteryState => {
  const now = inp.nowMs !== undefined ? inp.nowMs : Date.now();
  const inf = inp.subjectMode === SubjectMode.WORD ? inferWordSkillTags(inp.questionText, inp.correctAnswer, Difficulty.NORMAL) : inferMathSkillTags(inp.questionText, inp.correctAnswer);
  const pTag: SkillTag = inp.skillTag || inf.primary, skills = oa({}, state.skills), items = oa({}, state.items);
  for (const t of new Set<SkillTag>([pTag, ...(inp.secondaryTags || inf.secondary).filter((x): x is SkillTag => ASET.has(x))])) skills[t] = stepFsrs(skills[t], inp.correct, now, inp.elapsedMs);
  const key = canonicalItemKey(inp.subjectMode, inp.questionText);
  if (inp.questionText.trim() && inp.correctAnswer.trim()) {
    const it: ItemMasteryEntry = oa(stepFsrs(items[key], inp.correct, now, inp.elapsedMs), { key, subjectMode: inp.subjectMode, questionText: inp.questionText, correctAnswer: inp.correctAnswer, skillTag: pTag });
    if (inp.questionId) it.questionId = inp.questionId;
    if (inp.cost !== undefined) it.cost = inp.cost;
    items[key] = it;
  }
  const keys = Object.keys(items);
  if (keys.length > MAX_STORED_ITEMS) {
    keys.sort((a, b) => ((items[a].misses > 0 ? 10 : 0) + computeEntryDueScore(items[a], now)) - ((items[b].misses > 0 ? 10 : 0) + computeEntryDueScore(items[b], now)) || items[a].lastSeenMs - items[b].lastSeenMs);
    for (let i = 0; i < keys.length - MAX_STORED_ITEMS; i += 1) delete items[keys[i]];
  }
  const pt = state.thetaBySubject || { math: DEFAULT_RASCH_THETA, word: DEFAULT_RASCH_THETA }, sk = inp.subjectMode === SubjectMode.WORD ? 'word' : 'math';
  return { version: 1, skills, items, thetaBySubject: oa({}, pt, { [sk]: updateRaschTheta(pt[sk], inp.cost !== undefined ? inp.cost : 4, inp.correct) }) };
};

export const getRecommendedSubjectCostBand = (s: MasteryState, sm: SubjectMode): readonly [number, number] =>
  getTargetCostBand(s.thetaBySubject ? s.thetaBySubject[sm === SubjectMode.WORD ? 'word' : 'math'] : DEFAULT_RASCH_THETA);

export const isMathSkillCompatibleWithTuning = (sk: MathSkillTag, t: GameTuning, diff: Difficulty, earlyMul = false): boolean => {
  const of = t.operationFocus, nr = t.numberRange, isRand = of === OP_RAND && nr === NR_RAND;
  if (sk === S_REM) return t.allowRemainder && of !== ADD_SUB;
  if (sk === S_SIG) return t.allowNegative;
  if (sk === S_LIN || sk === S_PAR || sk === S_TSO || sk === S_PCT || sk === S[17]) return isRand;
  if (sk === S_FSD || sk === S_FDD || sk === S_FMD) return isRand && (diff !== DV || t.allowNegative);
  if (sk === S_DAS || sk === S_C100) return of !== MUL_DIV && (nr === NR_RAND || nr === ABOVE_50);
  if (sk === S_DMD) return of !== ADD_SUB && (nr === NR_RAND || nr === ABOVE_50);
  if (sk === S_IAS) return of !== MUL_DIV;
  if (sk === S_IMD) return of !== ADD_SUB && !t.allowRemainder;
  return sk === S_T69 || sk === S_MD ? (of === ADD_SUB ? false : of === MUL_DIV ? !t.allowRemainder : earlyMul || diff !== DE) : of !== MUL_DIV;
};

export const resolveCompatibleMathSkill = (req: MathSkillTag, t: GameTuning, diff: Difficulty, earlyMul = false): MathSkillTag =>
  isMathSkillCompatibleWithTuning(req, t, diff, earlyMul) ? req : t.operationFocus === MUL_DIV ? (t.allowRemainder ? S_REM : S_MD) : req === S_C100 && t.numberRange === WITHIN_20 ? S_CAR : req === S_SIG ? S_BOR : S_AS;

export const isItemCompatibleWithTuning = (item: ItemMasteryEntry, t?: GameTuning, wt?: WordTuning): boolean => {
  if (item.subjectMode === SubjectMode.WORD) {
    if (!wt) return true;
    const e2z = /[\u4e00-\u9fff]/.test(item.correctAnswer);
    return wt.directionMode === EN_TO_ZH ? e2z : wt.directionMode === ZH_TO_EN ? !e2z : true;
  }
  if (!t) return true;
  const s = item.questionText, ans = item.correctAnswer, nAns = parseFloat(ans);
  if (((item.skillTag === S_REM || ans.includes('……')) && !t.allowRemainder) || ((item.skillTag === S_SIG || ans[0] === '-' || /\(-\d/.test(s) || nAns < 0) && !t.allowNegative)) return false;
  const hasMD = s.includes('×') || s.includes('÷'), hasAS = /\s[+-]\s/.test(s) || /^\s*\?\s*[+-]/.test(s), hasAdv = /[%x./]/.test(s);
  if ((t.operationFocus === ADD_SUB && (hasMD || /[%x]/.test(s))) || (t.operationFocus === MUL_DIV && (hasAS || /[%x]/.test(s)))) return false;
  if (t.numberRange === NR_RAND) return hasMD || hasAS || hasAdv || /^\s*(-?\d+|\?)\s*[+\-×÷]\s*(-?\d+|\?)/.test(s);
  if (hasAdv) return false;
  const nums = (s.match(/\d+/g) || []).map(Number);
  return nums.length > 0 && (t.numberRange === WITHIN_10 ? nums.every((n) => n <= 10) && (!Number.isFinite(nAns) || nAns <= 20) : t.numberRange === WITHIN_20 ? nums.every((n) => n <= 20) && (!Number.isFinite(nAns) || nAns <= 40) : Math.max(...nums, Number.isFinite(nAns) ? Math.abs(nAns) : 0) >= 50);
};

export interface DueWeaknessResult { tag: SkillTag; entry: MasteryEntry; dueScore: number; }
export interface DueItemResult { item: ItemMasteryEntry; dueScore: number; }
const dueCmp = (a: { dueScore: number; m: number; s: number; k: string }, b: { dueScore: number; m: number; s: number; k: string }) =>
  Math.abs(b.dueScore - a.dueScore) > 1e-9 ? b.dueScore - a.dueScore : b.m !== a.m ? b.m - a.m : b.s !== a.s ? b.s - a.s : a.k.localeCompare(b.k);

export const getTopDueWeaknesses = (s: MasteryState, opts: { subjectMode: SubjectMode; nowMs?: number; limit?: number; tuning?: GameTuning; wordTuning?: WordTuning; difficulty?: Difficulty }): DueWeaknessResult[] => {
  const now = opts.nowMs !== undefined ? opts.nowMs : Date.now(), isW = opts.subjectMode === SubjectMode.WORD, out: (DueWeaknessResult & { m: number; s: number; k: string })[] = [];
  for (const [tag, entry] of Object.entries(s.skills)) {
    if (!ASET.has(tag) || MSET.has(tag) === isW || (entry.misses <= 0 && now < entry.dueAtMs)) continue;
    if (!isW && opts.tuning && !isMathSkillCompatibleWithTuning(tag as MathSkillTag, opts.tuning, opts.difficulty || Difficulty.NORMAL, true)) continue;
    if (isW && opts.wordTuning && ((opts.wordTuning.directionMode === EN_TO_ZH && tag === W_Z2E) || (opts.wordTuning.directionMode === ZH_TO_EN && tag === W_E2Z))) continue;
    out.push({ tag: tag as SkillTag, entry, dueScore: computeEntryDueScore(entry, now), m: entry.misses, s: tag.startsWith('skill:') || tag === W_E2Z || tag === W_Z2E ? 1 : 0, k: tag });
  }
  return out.sort(dueCmp).slice(0, opts.limit || 4);
};

export const getTopDueWeakItems = (s: MasteryState, opts: { subjectMode: SubjectMode; nowMs?: number; limit?: number; excludeKeys?: Set<string>; tuning?: GameTuning; wordTuning?: WordTuning }): DueItemResult[] => {
  const now = opts.nowMs !== undefined ? opts.nowMs : Date.now(), out: (DueItemResult & { m: number; s: number; k: string })[] = [];
  for (const item of Object.values(s.items)) if (item.subjectMode === opts.subjectMode && (!opts.excludeKeys || !opts.excludeKeys.has(item.key)) && (item.misses > 0 || item.lastOutcome === 'miss') && isItemCompatibleWithTuning(item, opts.tuning, opts.wordTuning)) out.push({ item, dueScore: computeEntryDueScore(item, now), m: item.misses, s: 0, k: item.key });
  return out.sort(dueCmp).slice(0, opts.limit || 5);
};

const M_ARC = [0, 0, 4, 2, 3, 1, 4, 1, 3, 4, 4, 5, 5, 2, 3], CLUTCH = [5, 3, 4, 1, 2, 5];
const HARD_ARC = [8, 11, 9, 16, 17, 10, 12, 7, 3, 9, 10, 17], DEVIL_ARC = [12, 19, 16, 10, 12, 19];
const [D_E2Z, D_Z2E] = ['en2zh', 'zh2en'] as const;
const wDir = (d: 'en2zh' | 'zh2en' | 'mixed', wt: WordTuning): 'en2zh' | 'zh2en' | 'mixed' => wt.directionMode === EN_TO_ZH ? D_E2Z : wt.directionMode === ZH_TO_EN ? D_Z2E : d;

export interface WavePacingOptions { waveIndex: number; subjectMode: SubjectMode; difficulty: Difficulty; tuning: GameTuning; wordTuning: WordTuning; fairnessLocked: boolean; masteryState?: MasteryState; nowMs?: number; excludeItemKeys?: Set<string>; }

export const getWavePacingPlan = (o: WavePacingOptions): WavePacingPlan => {
  const { waveIndex: w, subjectMode: sm, difficulty: diff, tuning: t, wordTuning: wt } = o, phase = getWavePhase(w, diff), hp = diff === DH || diff === DV, isW = sm === SubjectMode.WORD;
  let raw = diff === DV ? S[DEVIL_ARC[w % 6]!]! : diff === DH ? S[(w < 12 ? HARD_ARC[w] : DEVIL_ARC[(w - 12) % 6])!]! : w < 15 ? S[M_ARC[w]!]! : S[CLUTCH[(w - 15) % 6]!]!;
  if ((diff === DV && w % 3 === 1 && t.allowNegative) || (diff === DH && w % 5 === 4 && t.allowNegative) || (!hp && (w === 8 || w === 14 || (w >= 15 && (w - 15) % 6 === 5)) && t.allowNegative)) raw = S_SIG;
  else if (((hp && w % 4 === 3) || (!hp && (w === 7 || w === 12 || (w >= 15 && (w - 15) % 6 === 3)))) && t.allowRemainder) raw = S_REM;

  const plan: WavePacingPlan = {
    waveIndex: w, phase, speedMultiplier: PACING_ARC_BANDS[phase].speedMultiplier,
    targetMathSkill: resolveCompatibleMathSkill(raw, t, diff, phase === WP_PS || phase === WP_RC || w >= 5),
    targetWordDirection: wDir(isW ? (diff === DV ? (w % 3 === 0 ? D_E2Z : D_Z2E) : diff === DH ? (w % 2 ? D_Z2E : D_E2Z) : w <= 2 ? (w === 2 ? D_Z2E : D_E2Z) : w <= 8 ? (w % 2 ? D_E2Z : D_Z2E) : w <= 14 ? (w === 11 || w === 12 ? D_E2Z : D_Z2E) : w % 2 ? D_Z2E : D_E2Z) : 'mixed', wt),
    wordDifficultyBias: hp || (isW && w > 14) ? 'middle' : isW && w <= 2 ? 'primary' : 'auto',
    weaknessInjected: false, injectedSource: 'none',
    familyLabel: isW ? (diff === DV ? 'devil-b1' : diff === DH ? 'hard-word' : phase) : phase,
  };

  if (!o.fairnessLocked && o.masteryState) {
    const now = o.nowMs !== undefined ? o.nowMs : Date.now();
    const min = diff === DV ? (w >= 2 && w % 3 === 2 ? 0.25 : Infinity) : diff === DH ? (w >= 3 && w % 3 === 2 ? 0.35 : Infinity) : phase === WP_WU ? Infinity : phase === WP_RM ? (w === 5 || w === 8 ? 0.45 : Infinity) : phase === WP_PS ? (w === 12 ? 0.65 : Infinity) : (w - 15) % 3 !== 2 ? 0.05 : Infinity;
    if (Number.isFinite(min)) {
      const ti = getTopDueWeakItems(o.masteryState, { subjectMode: sm, nowMs: now, limit: 3, excludeKeys: o.excludeItemKeys, tuning: t, wordTuning: wt })[0];
      const ts = getTopDueWeaknesses(o.masteryState, { subjectMode: sm, nowMs: now, limit: 3, tuning: t, wordTuning: wt, difficulty: diff })[0];
      if (ti && ti.dueScore >= min && (isW ? w % 2 === 1 || !ts : w % 2 === 0 && now >= ti.item.dueAtMs)) {
        if (!isW && MSET.has(ti.item.skillTag)) plan.targetMathSkill = ti.item.skillTag as MathSkillTag;
        if (isW) plan.targetWordDirection = /[\u4e00-\u9fff]/.test(ti.item.correctAnswer) ? D_E2Z : D_Z2E;
        plan.weaknessInjected = true; plan.injectedSource = 'item'; plan.dueItem = ti.item; plan.familyLabel += '+weak-item';
      } else if (ts && ts.dueScore >= min) {
        if (!isW) plan.targetMathSkill = resolveCompatibleMathSkill(ts.tag as MathSkillTag, t, diff, true);
        else if (ts.tag === W_E2Z) plan.targetWordDirection = wDir(D_E2Z, wt);
        else if (ts.tag === W_Z2E) plan.targetWordDirection = wDir(D_Z2E, wt);
        else if (ts.tag === W_PRI && !hp) plan.wordDifficultyBias = 'primary';
        else if (ts.tag === W_MID) plan.wordDifficultyBias = 'middle';
        plan.weaknessInjected = true; plan.injectedSource = 'skill'; plan.familyLabel += '+weak-skill';
      }
    }
  }
  return plan;
};
