import {
  GameFeelTuning,
  GameTuning,
  NumberRangeMode,
  OperationFocus,
  SubjectMode,
  WordDirectionMode,
  WordTuning,
} from '../../types';
import {
  Canvas2DLike,
  drawArcadeButton,
  drawModalScrim,
  drawPanel,
  HitRegistry,
  SANS_FONT,
} from '../canvas-kit/primitives';
import { DEFAULT_TUNING } from '../game/constants';
import { getArenaTheme } from '../game/themes';
import { getShellCopy } from './copy';
import type { ShellViewState } from './types';

export interface TuningModalActions {
  onChangeTuning: (next: GameTuning) => void;
  onChangeWordTuning: (next: WordTuning) => void;
  onChangeFeelTuning: (next: GameFeelTuning) => void;
  onClose: () => void;
}

export function renderTuningModal(
  ctx: Canvas2DLike,
  registry: HitRegistry,
  state: ShellViewState,
  actions: TuningModalActions,
): void {
  const { viewport: vp, lang } = state;
  const theme = getArenaTheme(state.progress.selectedWorld);
  const copy = getShellCopy(lang);

  registry.clear();
  drawModalScrim(ctx, vp.width, vp.height, 0.66, registry, actions.onClose);

  const isMath = state.subjectMode === SubjectMode.MATH;
  const mw = Math.min(430, vp.width - 28);
  const mh = isMath ? 430 : 308;
  const mx = (vp.width - mw) / 2;
  const my = Math.max(vp.safeTop + 12, (vp.height - mh) / 2);

  drawPanel(ctx, mx, my, mw, mh, {
    fill: theme.uiPanelBg,
    border: theme.uiPanelBorder,
    lineWidth: 1.5,
    radius: 18,
  });
  registry.add({ id: 'tuning-card', x: mx, y: my, w: mw, h: mh, onTap: () => {} });

  ctx.fillStyle = theme.uiText;
  ctx.font = `700 17px ${SANS_FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(copy.tuningTitle, mx + 18, my + 26, mw - 64);

  drawArcadeButton(ctx, registry, {
    id: 'tuning-close',
    x: mx + mw - 42,
    y: my + 12,
    w: 28,
    h: 28,
    label: '×',
    fill: theme.uiSurfaceBg,
    textColor: theme.uiText,
    radius: 8,
    fontSize: 16,
    onTap: actions.onClose,
  });

  let y = my + 52;
  const innerW = mw - 36;
  const drawRowLabel = (label: string) => {
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `700 11px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(label, mx + 18, y);
    y += 16;
  };

  if (isMath) {
    const presets: Array<{ id: string; label: string; value: GameTuning }> = [
      { id: 'bal', label: copy.presetBalanced, value: DEFAULT_TUNING },
      {
        id: 'add',
        label: copy.presetAdd20,
        value: {
          operationFocus: OperationFocus.ADD_SUB,
          numberRange: NumberRangeMode.WITHIN_20,
          allowRemainder: false,
          allowNegative: false,
        },
      },
      {
        id: 'mul',
        label: copy.presetMulDiv,
        value: {
          operationFocus: OperationFocus.MUL_DIV,
          numberRange: NumberRangeMode.WITHIN_20,
          allowRemainder: false,
          allowNegative: false,
        },
      },
      {
        id: 'rem',
        label: copy.presetRemainder,
        value: {
          operationFocus: OperationFocus.MUL_DIV,
          numberRange: NumberRangeMode.WITHIN_20,
          allowRemainder: true,
          allowNegative: false,
        },
      },
      {
        id: 'neg',
        label: copy.presetSigned,
        value: {
          operationFocus: OperationFocus.ADD_SUB,
          numberRange: NumberRangeMode.ABOVE_50,
          allowRemainder: false,
          allowNegative: true,
        },
      },
    ];
    drawRowLabel(copy.presets);
    const pw = (innerW - 20) / 5;
    presets.forEach((p, idx) => {
      const act =
        state.tuning.operationFocus === p.value.operationFocus &&
        state.tuning.numberRange === p.value.numberRange &&
        state.tuning.allowRemainder === p.value.allowRemainder &&
        state.tuning.allowNegative === p.value.allowNegative;
      drawArcadeButton(ctx, registry, {
        id: `preset-${p.id}`,
        x: mx + 18 + idx * (pw + 5),
        y,
        w: pw,
        h: 28,
        label: p.label,
        fill: act ? theme.accent : theme.uiSurfaceBg,
        textColor: act ? theme.accentText : theme.uiText,
        border: act ? theme.accent : theme.uiSurfaceBorder,
        radius: 8,
        fontSize: 11,
        onTap: () => actions.onChangeTuning(p.value),
      });
    });
    y += 38;

    drawRowLabel(copy.operations);
    const ops = [
      { val: OperationFocus.RANDOM, label: copy.opMixed },
      { val: OperationFocus.ADD_SUB, label: copy.opAddSub },
      { val: OperationFocus.MUL_DIV, label: copy.opMulDiv },
    ];
    const ow = (innerW - 12) / 3;
    ops.forEach((op, idx) => {
      const act = state.tuning.operationFocus === op.val;
      drawArcadeButton(ctx, registry, {
        id: `op-${op.val}`,
        x: mx + 18 + idx * (ow + 6),
        y,
        w: ow,
        h: 30,
        label: op.label,
        fill: act ? theme.accent : theme.uiSurfaceBg,
        textColor: act ? theme.accentText : theme.uiText,
        border: act ? theme.accent : theme.uiSurfaceBorder,
        radius: 8,
        fontSize: 12,
        onTap: () => actions.onChangeTuning({ ...state.tuning, operationFocus: op.val }),
      });
    });
    y += 40;

    drawRowLabel(copy.range);
    const ranges = [
      { val: NumberRangeMode.RANDOM, label: copy.rangeAuto },
      { val: NumberRangeMode.WITHIN_10, label: copy.range10 },
      { val: NumberRangeMode.WITHIN_20, label: copy.range20 },
      { val: NumberRangeMode.ABOVE_50, label: copy.range50 },
    ];
    const rw = (innerW - 18) / 4;
    ranges.forEach((rg, idx) => {
      const act = state.tuning.numberRange === rg.val;
      drawArcadeButton(ctx, registry, {
        id: `rng-${rg.val}`,
        x: mx + 18 + idx * (rw + 6),
        y,
        w: rw,
        h: 30,
        label: rg.label,
        fill: act ? theme.accent : theme.uiSurfaceBg,
        textColor: act ? theme.accentText : theme.uiText,
        border: act ? theme.accent : theme.uiSurfaceBorder,
        radius: 8,
        fontSize: 12,
        onTap: () => actions.onChangeTuning({ ...state.tuning, numberRange: rg.val }),
      });
    });
    y += 40;

    const tw = (innerW - 8) / 2;
    drawArcadeButton(ctx, registry, {
      id: 'tog-rem',
      x: mx + 18,
      y,
      w: tw,
      h: 32,
      label: `${copy.remainders}: ${state.tuning.allowRemainder ? copy.on : copy.off}`,
      fill: state.tuning.allowRemainder ? theme.accent : theme.uiSurfaceBg,
      textColor: state.tuning.allowRemainder ? theme.accentText : theme.uiText,
      border: state.tuning.allowRemainder ? theme.accent : theme.uiSurfaceBorder,
      radius: 9,
      fontSize: 12,
      onTap: () =>
        actions.onChangeTuning({ ...state.tuning, allowRemainder: !state.tuning.allowRemainder }),
    });
    drawArcadeButton(ctx, registry, {
      id: 'tog-neg',
      x: mx + 26 + tw,
      y,
      w: tw,
      h: 32,
      label: `${copy.negatives}: ${state.tuning.allowNegative ? copy.on : copy.off}`,
      fill: state.tuning.allowNegative ? theme.accent : theme.uiSurfaceBg,
      textColor: state.tuning.allowNegative ? theme.accentText : theme.uiText,
      border: state.tuning.allowNegative ? theme.accent : theme.uiSurfaceBorder,
      radius: 9,
      fontSize: 12,
      onTap: () =>
        actions.onChangeTuning({ ...state.tuning, allowNegative: !state.tuning.allowNegative }),
    });
    y += 46;
  } else {
    drawRowLabel(copy.wordDirection);
    const dirs = [
      { val: WordDirectionMode.MIXED, label: copy.dirMixed },
      { val: WordDirectionMode.EN_TO_ZH, label: copy.dirEnZh },
      { val: WordDirectionMode.ZH_TO_EN, label: copy.dirZhEn },
    ];
    const dw = (innerW - 12) / 3;
    dirs.forEach((d, idx) => {
      const act = state.wordTuning.directionMode === d.val;
      drawArcadeButton(ctx, registry, {
        id: `wdir-${d.val}`,
        x: mx + 18 + idx * (dw + 6),
        y,
        w: dw,
        h: 34,
        label: d.label,
        fill: act ? theme.accent : theme.uiSurfaceBg,
        textColor: act ? theme.accentText : theme.uiText,
        border: act ? theme.accent : theme.uiSurfaceBorder,
        radius: 9,
        fontSize: 12,
        onTap: () => actions.onChangeWordTuning({ ...state.wordTuning, directionMode: d.val }),
      });
    });
    y += 48;
  }

  drawRowLabel(copy.feelSection);
  const feelRows: Array<{
    key: keyof GameFeelTuning;
    label: string;
    opts: Array<{ val: string; label: string }>;
  }> = [
    {
      key: 'dropSpeed',
      label: copy.dropPace,
      opts: [
        { val: 'slow', label: copy.slow },
        { val: 'normal', label: copy.normal },
        { val: 'fast', label: copy.fast },
      ],
    },
    {
      key: 'moveSpeed',
      label: copy.moveSpeed,
      opts: [
        { val: 'slow', label: copy.slow },
        { val: 'normal', label: copy.normal },
        { val: 'fast', label: copy.fast },
      ],
    },
    {
      key: 'blockLoad',
      label: copy.lanes,
      opts: [
        { val: 'low', label: '2' },
        { val: 'normal', label: '2–4' },
        { val: 'high', label: '3–5' },
      ],
    },
  ];

  const labelW = 52;
  const optW = (innerW - labelW - 12) / 3;
  feelRows.forEach((row) => {
    ctx.fillStyle = theme.uiText;
    ctx.font = `700 12px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(row.label, mx + 18, y + 14, labelW - 4);
    row.opts.forEach((opt, idx) => {
      const act = state.feelTuning[row.key] === opt.val;
      drawArcadeButton(ctx, registry, {
        id: `feel-${row.key}-${opt.val}`,
        x: mx + 18 + labelW + idx * (optW + 6),
        y,
        w: optW,
        h: 28,
        label: opt.label,
        fill: act ? theme.accent : theme.uiSurfaceBg,
        textColor: act ? theme.accentText : theme.uiText,
        border: act ? theme.accent : theme.uiSurfaceBorder,
        radius: 8,
        fontSize: 11,
        onTap: () => actions.onChangeFeelTuning({ ...state.feelTuning, [row.key]: opt.val }),
      });
    });
    y += 35;
  });

  drawArcadeButton(ctx, registry, {
    id: 'tuning-done',
    x: mx + 18,
    y: my + mh - 54,
    w: innerW,
    h: 40,
    label: copy.done,
    fill: theme.accent,
    textColor: theme.accentText,
    depthColor: theme.accentDeep,
    radius: 11,
    fontSize: 14,
    onTap: actions.onClose,
  });
}
