import React from 'react';
import {
  GameFeelTuning,
  GameTuning,
  NumberRangeMode,
  OperationFocus,
  SubjectMode,
  WordDirectionMode,
  WordTuning,
} from '../types';
import { DEFAULT_TUNING } from '../src/game/constants';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { Language } from '../src/game/storage';

interface TuningSheetProps {
  lang: Language;
  subjectMode: SubjectMode;
  tuning: GameTuning;
  wordTuning: WordTuning;
  feelTuning: GameFeelTuning;
  onChangeTuning: (next: GameTuning) => void;
  onChangeWordTuning: (next: WordTuning) => void;
  onChangeFeelTuning: (next: GameFeelTuning) => void;
  onClose: () => void;
}

export const TuningSheet: React.FC<TuningSheetProps> = ({
  lang,
  subjectMode,
  tuning,
  wordTuning,
  feelTuning,
  onChangeTuning,
  onChangeWordTuning,
  onChangeFeelTuning,
  onClose,
}) => {
  const t = COPY[lang];

  const mathPresets: Array<{ key: string; label: string; value: GameTuning }> = [
    { key: 'balanced', label: t.presetBalanced, value: DEFAULT_TUNING },
    {
      key: 'add20',
      label: t.presetAdd20,
      value: {
        operationFocus: OperationFocus.ADD_SUB,
        numberRange: NumberRangeMode.WITHIN_20,
        allowRemainder: false,
        allowNegative: false,
      },
    },
    {
      key: 'muldiv',
      label: t.presetMulDiv,
      value: {
        operationFocus: OperationFocus.MUL_DIV,
        numberRange: NumberRangeMode.WITHIN_20,
        allowRemainder: false,
        allowNegative: false,
      },
    },
    {
      key: 'remainder',
      label: t.presetRemainder,
      value: {
        operationFocus: OperationFocus.MUL_DIV,
        numberRange: NumberRangeMode.WITHIN_20,
        allowRemainder: true,
        allowNegative: false,
      },
    },
    {
      key: 'signed',
      label: t.presetSigned,
      value: {
        operationFocus: OperationFocus.ADD_SUB,
        numberRange: NumberRangeMode.ABOVE_50,
        allowRemainder: false,
        allowNegative: true,
      },
    },
  ];

  const isPresetActive = (p: GameTuning) =>
    p.operationFocus === tuning.operationFocus &&
    p.numberRange === tuning.numberRange &&
    p.allowRemainder === tuning.allowRemainder &&
    p.allowNegative === tuning.allowNegative;

  const chipClass = (active: boolean) =>
    `rounded-lg border-2 px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
      active
        ? 'border-studio-ink bg-studio-ink text-white'
        : 'border-studio-border bg-white text-studio-ink hover:border-studio-ink'
    }`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-studio-ink/45 p-4 backdrop-blur-[3px] animate-fade-in"
      onClick={onClose}
    >
      <div
        className="rush-card w-full max-w-lg rounded-2xl p-5 sm:p-6 max-h-[88dvh] overflow-y-auto no-scrollbar animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 pb-3 border-b border-studio-border">
          <h2 className="text-lg font-bold text-studio-ink">{t.tuningTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-studio-border bg-studio-paper text-studio-ink hover:border-studio-ink cursor-pointer"
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {/* Section 1: Question Settings */}
        <div className="mt-4 space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider text-studio-muted">
            {t.questionSettings} · {subjectMode === SubjectMode.MATH ? t.mathMode : t.wordMode}
          </div>

          {subjectMode === SubjectMode.MATH ? (
            <>
              <div>
                <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.presets}</div>
                <div className="flex flex-wrap gap-1.5">
                  {mathPresets.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => onChangeTuning(preset.value)}
                      className={chipClass(isPresetActive(preset.value))}
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.operationFocus}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { val: OperationFocus.RANDOM, label: t.operationRandom },
                      { val: OperationFocus.ADD_SUB, label: t.operationAddSub },
                      { val: OperationFocus.MUL_DIV, label: t.operationMulDiv },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => onChangeTuning({ ...tuning, operationFocus: opt.val })}
                        className={chipClass(tuning.operationFocus === opt.val)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.numberRange}</div>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      { val: NumberRangeMode.RANDOM, label: t.rangeRandom },
                      { val: NumberRangeMode.WITHIN_10, label: t.rangeWithin10 },
                      { val: NumberRangeMode.WITHIN_20, label: t.rangeWithin20 },
                      { val: NumberRangeMode.ABOVE_50, label: t.rangeAbove50 },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => onChangeTuning({ ...tuning, numberRange: opt.val })}
                        className={chipClass(tuning.numberRange === opt.val)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => onChangeTuning({ ...tuning, allowRemainder: !tuning.allowRemainder })}
                  className="flex items-center justify-between rounded-xl border-2 border-studio-border bg-studio-paper/70 px-3 py-2 text-xs font-bold text-studio-ink hover:border-studio-ink cursor-pointer"
                >
                  <span>{t.allowRemainder}</span>
                  <span className={tuning.allowRemainder ? 'text-studio-primary' : 'text-studio-muted'}>
                    {tuning.allowRemainder ? t.toggleOn : t.toggleOff}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTuning({ ...tuning, allowNegative: !tuning.allowNegative })}
                  className="flex items-center justify-between rounded-xl border-2 border-studio-border bg-studio-paper/70 px-3 py-2 text-xs font-bold text-studio-ink hover:border-studio-ink cursor-pointer"
                >
                  <span>{t.allowNegative}</span>
                  <span className={tuning.allowNegative ? 'text-studio-primary' : 'text-studio-muted'}>
                    {tuning.allowNegative ? t.toggleOn : t.toggleOff}
                  </span>
                </button>
              </div>
            </>
          ) : (
            <div>
              <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.wordDirection}</div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { val: WordDirectionMode.MIXED, label: t.directionMixed },
                  { val: WordDirectionMode.EN_TO_ZH, label: t.directionEnToZh },
                  { val: WordDirectionMode.ZH_TO_EN, label: t.directionZhToEn },
                ].map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => onChangeWordTuning({ ...wordTuning, directionMode: opt.val })}
                    className={chipClass(wordTuning.directionMode === opt.val)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Arena Feel (Decoupled cleanly from character picker!) */}
        <div className="mt-5 pt-4 border-t border-studio-border space-y-3">
          <div className="text-[11px] font-bold uppercase tracking-wider text-studio-muted">
            {t.feelSettings}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div>
              <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.dropPace}</div>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-studio-track p-1">
                {(['slow', 'normal', 'fast'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onChangeFeelTuning({ ...feelTuning, dropSpeed: level })}
                    className={`rounded-lg py-1.5 text-[11px] font-bold cursor-pointer ${
                      feelTuning.dropSpeed === level
                        ? 'bg-white text-studio-ink shadow-sm'
                        : 'text-studio-muted hover:text-studio-ink'
                    }`}
                  >
                    {level === 'slow' ? t.paceSlow : level === 'normal' ? t.paceNormal : t.paceFast}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.moveSpeed}</div>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-studio-track p-1">
                {(['slow', 'normal', 'fast'] as const).map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => onChangeFeelTuning({ ...feelTuning, moveSpeed: level })}
                    className={`rounded-lg py-1.5 text-[11px] font-bold cursor-pointer ${
                      feelTuning.moveSpeed === level
                        ? 'bg-white text-studio-ink shadow-sm'
                        : 'text-studio-muted hover:text-studio-ink'
                    }`}
                  >
                    {level === 'slow' ? t.paceSlow : level === 'normal' ? t.paceNormal : t.paceFast}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-1.5 text-xs font-bold text-studio-ink">{t.blockCount}</div>
              <div className="grid grid-cols-3 gap-1 rounded-xl bg-studio-track p-1 font-mono">
                {(
                  [
                    { val: 'low', label: '2' },
                    { val: 'normal', label: '2–4' },
                    { val: 'high', label: '3–5' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.val}
                    type="button"
                    onClick={() => onChangeFeelTuning({ ...feelTuning, blockLoad: item.val })}
                    className={`rounded-lg py-1.5 text-[11px] font-bold cursor-pointer ${
                      feelTuning.blockLoad === item.val
                        ? 'bg-white text-studio-ink shadow-sm'
                        : 'text-studio-muted hover:text-studio-ink'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="rush-key-primary mt-5 w-full rounded-xl py-3 text-sm font-bold cursor-pointer"
        >
          {t.done}
        </button>
      </div>
    </div>
  );
};
