import React from 'react';
import {
  GameFeelTuning,
  GameTuning,
  NumberRangeMode,
  OperationFocus,
  SubjectMode,
  WordDirectionMode,
  WordTuning,
  WorldId,
} from '../types';
import { DEFAULT_TUNING } from '../src/game/constants';
import { COPY } from '../src/game/i18n';
import { Icon } from '../src/game/icons';
import { Language } from '../src/game/storage';
import { getArenaTheme } from '../src/game/themes';

interface TuningSheetProps {
  lang: Language;
  subjectMode: SubjectMode;
  worldId: WorldId;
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
  worldId,
  tuning,
  wordTuning,
  feelTuning,
  onChangeTuning,
  onChangeWordTuning,
  onChangeFeelTuning,
  onClose,
}) => {
  const t = COPY[lang];
  const theme = getArenaTheme(worldId);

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

  const chipStyle = (active: boolean): React.CSSProperties => ({
    backgroundColor: active ? theme.accent : theme.uiSurfaceBg,
    color: active ? theme.accentText : theme.uiText,
    border: `1.5px solid ${active ? theme.accent : theme.uiSurfaceBorder}`,
  });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl p-5 sm:p-6 max-h-[88dvh] overflow-y-auto no-scrollbar animate-pop-in"
        style={{
          backgroundColor: theme.uiPanelBg,
          border: `1.5px solid ${theme.uiPanelBorder}`,
          color: theme.uiText,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between gap-3 pb-3"
          style={{ borderBottom: `1px solid ${theme.uiPanelBorder}` }}
        >
          <h2 className="text-lg font-bold">{t.tuningTitle}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg cursor-pointer"
            style={{ backgroundColor: theme.uiSurfaceBg, color: theme.uiText }}
          >
            <Icon name="close" size={16} />
          </button>
        </div>

        {/* Section 1: Question Settings */}
        <div className="mt-4 space-y-4">
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: theme.uiMuted }}>
            {t.questionSettings} · {subjectMode === SubjectMode.MATH ? t.mathMode : t.wordMode}
          </div>

          {subjectMode === SubjectMode.MATH ? (
            <>
              <div>
                <div className="mb-1.5 text-xs font-bold">{t.presets}</div>
                <div className="flex flex-wrap gap-1.5">
                  {mathPresets.map((preset) => (
                    <button
                      key={preset.key}
                      type="button"
                      onClick={() => onChangeTuning(preset.value)}
                      style={chipStyle(isPresetActive(preset.value))}
                      className="rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer"
                    >
                      {preset.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <div className="mb-1.5 text-xs font-bold">{t.operationFocus}</div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { val: OperationFocus.RANDOM, label: t.operationRandom },
                        { val: OperationFocus.ADD_SUB, label: t.operationAddSub },
                        { val: OperationFocus.MUL_DIV, label: t.operationMulDiv },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => onChangeTuning({ ...tuning, operationFocus: opt.val })}
                        style={chipStyle(tuning.operationFocus === opt.val)}
                        className="rounded-lg px-2 py-1.5 text-xs font-bold transition cursor-pointer"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="mb-1.5 text-xs font-bold">{t.numberRange}</div>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { val: NumberRangeMode.RANDOM, label: t.rangeRandom },
                        { val: NumberRangeMode.WITHIN_10, label: t.rangeWithin10 },
                        { val: NumberRangeMode.WITHIN_20, label: t.rangeWithin20 },
                        { val: NumberRangeMode.ABOVE_50, label: t.rangeAbove50 },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => onChangeTuning({ ...tuning, numberRange: opt.val })}
                        style={chipStyle(tuning.numberRange === opt.val)}
                        className="rounded-lg px-2 py-1.5 text-xs font-bold transition cursor-pointer"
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
                  style={chipStyle(tuning.allowRemainder)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold cursor-pointer"
                >
                  <span>{t.allowRemainder}</span>
                  <span className="font-mono">{tuning.allowRemainder ? t.toggleOn : t.toggleOff}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTuning({ ...tuning, allowNegative: !tuning.allowNegative })}
                  style={chipStyle(tuning.allowNegative)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold cursor-pointer"
                >
                  <span>{t.allowNegative}</span>
                  <span className="font-mono">{tuning.allowNegative ? t.toggleOn : t.toggleOff}</span>
                </button>
              </div>
            </>
          ) : (
            <div>
              <div className="mb-1.5 text-xs font-bold">{t.wordDirection}</div>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { val: WordDirectionMode.MIXED, label: t.directionMixed },
                    { val: WordDirectionMode.EN_TO_ZH, label: t.directionEnToZh },
                    { val: WordDirectionMode.ZH_TO_EN, label: t.directionZhToEn },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.val}
                    type="button"
                    onClick={() => onChangeWordTuning({ ...wordTuning, directionMode: opt.val })}
                    style={chipStyle(wordTuning.directionMode === opt.val)}
                    className="rounded-lg px-2.5 py-2 text-xs font-bold cursor-pointer"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Section 2: Arena Feel */}
        <div
          className="mt-5 pt-4 space-y-3"
          style={{ borderTop: `1px solid ${theme.uiPanelBorder}` }}
        >
          <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: theme.uiMuted }}>
            {t.feelSettings}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {(
              [
                {
                  title: t.dropPace,
                  cur: feelTuning.dropSpeed,
                  opts: [
                    { val: 'slow', label: t.paceSlow },
                    { val: 'normal', label: t.paceNormal },
                    { val: 'fast', label: t.paceFast },
                  ],
                  set: (val: string) =>
                    onChangeFeelTuning({ ...feelTuning, dropSpeed: val as GameFeelTuning['dropSpeed'] }),
                },
                {
                  title: t.moveSpeed,
                  cur: feelTuning.moveSpeed,
                  opts: [
                    { val: 'slow', label: t.paceSlow },
                    { val: 'normal', label: t.paceNormal },
                    { val: 'fast', label: t.paceFast },
                  ],
                  set: (val: string) =>
                    onChangeFeelTuning({ ...feelTuning, moveSpeed: val as GameFeelTuning['moveSpeed'] }),
                },
                {
                  title: t.blockCount,
                  cur: feelTuning.blockLoad,
                  opts: [
                    { val: 'low', label: '2' },
                    { val: 'normal', label: '2–4' },
                    { val: 'high', label: '3–5' },
                  ],
                  set: (val: string) =>
                    onChangeFeelTuning({ ...feelTuning, blockLoad: val as GameFeelTuning['blockLoad'] }),
                },
              ] as const
            ).map((grp) => (
              <div key={grp.title}>
                <div className="mb-1.5 text-xs font-bold">{grp.title}</div>
                <div className="grid grid-cols-3 gap-1 rounded-xl p-1" style={{ backgroundColor: theme.uiSurfaceBg }}>
                  {grp.opts.map((opt) => (
                    <button
                      key={opt.val}
                      type="button"
                      onClick={() => grp.set(opt.val)}
                      className="rounded-lg py-1.5 text-[11px] font-bold cursor-pointer"
                      style={{
                        backgroundColor: grp.cur === opt.val ? theme.accent : 'transparent',
                        color: grp.cur === opt.val ? theme.accentText : theme.uiMuted,
                      }}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="arcade-btn mt-5 w-full rounded-xl py-3 text-sm font-bold cursor-pointer"
          style={{
            backgroundColor: theme.accent,
            color: theme.accentText,
            boxShadow: `0 3px 0 ${theme.accentDeep}`,
          }}
        >
          {t.done}
        </button>
      </div>
    </div>
  );
};
