import type { CefrLevel, GradeBand, Rng } from '@question-kit/core';
import { PACK as VOCAB_MIDDLE } from '@question-kit/packs/vocab-middle';
import { PACK as VOCAB_PRIMARY } from '@question-kit/packs/vocab-primary';
import {
  CEFR_LEVELS, decodeVocabPacks, findWordIndex, GRADE_BANDS, POS_LABELS, type VocabStore,
} from '@question-kit/word/decode';
import {
  buildChoiceOptions, createDistractorWorkspace, type DistractorWorkspace, type TrapLevel,
} from '@question-kit/word/distractors';
import { boundedEditDistance } from '@question-kit/word/edit-distance';
import type { WordQuestionProvider } from '../src/game/simulation';
import { Difficulty, Question, WavePhase, WordDirectionMode, WordSkillTag, WordTuning } from '../types';
import { shuffleArray } from '../utils/random';

export { boundedEditDistance };
export interface WordEntry { readonly en: string; readonly zh: string; readonly gradeBand: GradeBand; readonly cefr: CefrLevel; readonly pos: string; readonly costBase: number; }
export interface WordQuestionOptions { score?: number; wavePhase?: WavePhase; }
interface WordState { readonly store: VocabStore; readonly ws: DistractorWorkspace; readonly pools: Record<Difficulty, readonly [number[], number[]]>; }

const { EASY: DE, NORMAL: DN, HARD: DH, DEVIL: DV } = Difficulty;
let cached: WordState | null = null;

export const computeWordQuestionCost = (len: number, phr: boolean, cefr: number, grade: number, trap: TrapLevel): number =>
  Math.round(Math.max(1, Math.min(10, 1.4 + grade * 1.4 + cefr * 1.1 + (phr ? 0.9 : len >= 9 ? 0.7 : len >= 6 ? 0.3 : 0) + (trap === 'hard' ? 0.6 : trap === 'gentle' ? -0.4 : 0))) * 100) / 100;

const getState = (): WordState => {
  if (cached) return cached;
  const store = decodeVocabPacks([VOCAB_PRIMARY, VOCAB_MIDDLE]), ws = createDistractorWorkspace(store.count);
  const e0: number[] = [], e1: number[] = [], n0: number[] = [], n1: number[] = [], h0: number[] = [], h1: number[] = [], v0: number[] = [], v1: number[] = [];
  for (let i = 0; i < store.count; i += 1) {
    const g = store.gradeId[i]!, c = store.cefrId[i]!, en = store.en[i]!;
    if (g === 0 && c === 0) { e0.push(i); e1.push(i); } else if (g === 0 || (g === 1 && c === 0)) e1.push(i);
    if (g === 1 && c <= 1) { n0.push(i); n1.push(i); } else if ((g === 1 && c === 2) || (g === 2 && c === 0)) n1.push(i);
    if ((g === 1 && c === 2) || (g === 2 && c === 1)) { h0.push(i); h1.push(i); } else if (g === 2 && c === 2) h1.push(i);
    if (g === 2 && c === 2) { v0.push(i); if (en.length >= 6 || en.includes(' ')) v1.push(i); }
  }
  return (cached = { store, ws, pools: { [DE]: [e0, e1], [DN]: [n0, n1], [DH]: [h0, h1], [DV]: [v0, v1.length < 60 ? v0 : v1] } });
};

export const getVocabStore = (): VocabStore => getState().store;
export const getOptionCountForWordDifficulty = (d: Difficulty): number => (d === DE ? 3 : d === DN ? 4 : 5);

export const generateWordQuestion = (d: Difficulty, rng: () => number = Math.random): Question =>
  generateWordQuestionWithTuning(d, { allowCloze: false, directionMode: WordDirectionMode.MIXED }, rng);

export const generateWordQuestionWithTuning = (d: Difficulty, t: WordTuning, rng: Rng = Math.random, extra?: WordQuestionOptions): Question => {
  const { store, ws, pools } = getState(), optionCount = getOptionCountForWordDifficulty(d), trapLevel: TrapLevel = d === DE ? 'gentle' : d === DN ? 'normal' : 'hard';
  const b = pools[d], pool = (extra ? extra.score || 0 : 0) >= (d === DV ? 6 : d === DH ? 8 : 10) && b[1].length ? b[1] : b[0];
  const idx = pool.length ? pool[Math.floor(rng() * pool.length)]! : Math.floor(rng() * store.count);
  const en = store.en[idx]!, zh = store.zh[idx]!, cId = store.cefrId[idx]!, gId = store.gradeId[idx]!;
  const e2z = t.directionMode === WordDirectionMode.EN_TO_ZH ? true : t.directionMode === WordDirectionMode.ZH_TO_EN ? false : rng() < 0.5;
  const direction = e2z ? 'en2zh' : 'zh2en';
  const opts = buildChoiceOptions({ store, ws, targetIdx: idx, direction, optionCount, trapLevel, rng, gradeFilter: d === DE || d === DV ? gId : undefined, cefrFilter: d === DV ? cId : undefined });
  return {
    text: e2z ? en : zh, answer: e2z ? zh : en, options: opts.map((o) => o.value), skillTag: e2z ? 'word:en2zh' : 'word:zh2en', wavePhase: extra ? extra.wavePhase : undefined,
    questionId: `w:${direction}:${en.toLowerCase()}`, cost: computeWordQuestionCost(en.length, en.includes(' '), cId, gId, trapLevel),
    kind: 'word.translation', gradeBand: GRADE_BANDS[gId] || 'G4-6', secondarySkills: [gId === 0 ? 'word:level_primary' : 'word:level_middle', `cefr:${CEFR_LEVELS[cId] || 'A2'}`, `pos:${POS_LABELS[store.posId[idx]!] || 'other'}`],
  };
};

export const generateWordDistractorsForMistake = (qText: string, ans: string, optionCount = 4, rng: () => number = Math.random): Question => {
  const { store, ws } = getState(), e2z = /[\u4e00-\u9fff]/.test(ans), dir = e2z ? 'en2zh' : 'zh2en';
  const word = e2z ? qText.trim() : ans.trim(), idx = findWordIndex(store, word), skillTag: WordSkillTag = e2z ? 'word:en2zh' : 'word:zh2en';
  if (idx >= 0) return { text: qText, answer: ans, options: buildChoiceOptions({ store, ws, targetIdx: idx, direction: dir, optionCount, trapLevel: 'hard', rng, targetAnswerOverride: ans }).map((o) => o.value), skillTag, questionId: `w:${dir}:${store.en[idx]!.toLowerCase()}`, gradeBand: GRADE_BANDS[store.gradeId[idx]!] || 'G4-6' };
  const opts = new Set<string>([ans]), al = ans.trim().toLowerCase(), pt = qText.trim();
  for (let g = 0; opts.size < optionCount && g < 240; g += 1) {
    const ci = Math.floor(rng() * store.count), ce = store.en[ci]!, cz = store.zh[ci]!;
    if (e2z ? cz && cz !== ans && ce.toLowerCase() !== pt.toLowerCase() : ce && ce.toLowerCase() !== al && cz !== pt) opts.add(e2z ? cz : ce);
  }
  return { text: qText, answer: ans, options: shuffleArray([...opts], rng), skillTag, questionId: `w:${dir}:${word.toLowerCase()}` };
};

export const WORD_PROVIDER: WordQuestionProvider = { generateWordQuestionWithTuning, generateWordDistractorsForMistake };
