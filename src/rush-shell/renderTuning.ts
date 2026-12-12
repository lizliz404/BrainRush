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
  /** Opens and closes the settings behind "More": operations, range, remainders, negatives. */
  onToggleAdvanced: () => void;
  onClose: () => void;
}

interface Row {
  h: number;
  gap: number;
  draw: (y: number) => void;
}

type Chip = { key: string; label: string; active: boolean; onTap: () => void };

const FEEL_VALUES = ['slow', 'normal', 'fast'] as const;
const BLOCK_LOAD_VALUES = ['low', 'normal', 'high'] as const;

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
  const mx = (vp.width - mw) / 2;
  const padX = 18;
  const innerX = mx + padX;
  const innerW = mw - padX * 2;

  // Rows are laid out before anything is drawn, so the card sizes itself to what it holds.
  // A fixed card height is what let the last row grow into a pinned "Done" button.
  const rows: Row[] = [];

  const label = (text: string): Row['draw'] => (y) => {
    ctx.fillStyle = theme.uiMuted;
    ctx.font = `700 11px ${SANS_FONT}`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'top';
    ctx.fillText(text, innerX, y);
  };

  /** Equal-width choice buttons: one tap sets the value, the filled one is the current value. */
  const chips = (id: string, items: Chip[], h: number, fontSize: number): Row => {
    const w = (innerW - (items.length - 1) * 6) / items.length;
    return {
      h,
      gap: 10,
      draw: (y) => {
        items.forEach((item, i) => {
          drawArcadeButton(ctx, registry, {
            id: `${id}-${item.key}`,
            x: innerX + i * (w + 6),
            y,
            w,
            h,
            label: item.label,
            fill: item.active ? theme.accent : theme.uiSurfaceBg,
            textColor: item.active ? theme.accentText : theme.uiText,
            border: item.active ? theme.accent : theme.uiSurfaceBorder,
            radius: 8,
            fontSize,
            onTap: item.onTap,
          });
        });
      },
    };
  };

  const section = (title: string, control: Row): void => {
    rows.push({ h: 16, gap: 6, draw: label(title) });
    rows.push(control);
  };

  const active = (a: string, b: string): boolean => a === b;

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
    ];
    section(
      copy.presets,
      chips(
        'preset',
        presets.map((p) => ({
          key: p.id,
          label: p.label,
          active:
            state.tuning.operationFocus === p.value.operationFocus &&
            state.tuning.numberRange === p.value.numberRange &&
            state.tuning.allowRemainder === p.value.allowRemainder &&
            state.tuning.allowNegative === p.value.allowNegative,
          onTap: () => actions.onChangeTuning(p.value),
        })),
        28,
        11,
      ),
    );
  } else {
    const dirs: Array<{ key: string; label: string; val: WordDirectionMode }> = [
      { key: 'mixed', label: copy.dirMixed, val: WordDirectionMode.MIXED },
      { key: 'en-zh', label: copy.dirEnZh, val: WordDirectionMode.EN_TO_ZH },
      { key: 'zh-en', label: copy.dirZhEn, val: WordDirectionMode.ZH_TO_EN },
    ];
    section(
      copy.wordDirection,
      chips(
        'wdir',
        dirs.map((d) => ({
          key: d.key,
          label: d.label,
          active: active(state.wordTuning.directionMode, d.val),
          onTap: () => actions.onChangeWordTuning({ ...state.wordTuning, directionMode: d.val }),
        })),
        34,
        12,
      ),
    );
  }

  // One feel control for both speeds: two rows that had to agree were a puzzle, not a setting.
  const feelLabels = [copy.slow, copy.normal, copy.fast];
  section(
    copy.feelSection,
    chips(
      'feel',
      FEEL_VALUES.map((val, i) => ({
        key: val,
        label: feelLabels[i],
        active: state.feelTuning.dropSpeed === val && state.feelTuning.moveSpeed === val,
        onTap: () => actions.onChangeFeelTuning({ ...state.feelTuning, dropSpeed: val, moveSpeed: val }),
      })),
      30,
      12,
    ),
  );

  const loadLabels = ['2', '2–4', '3–5'];
  section(
    copy.lanes,
    chips(
      'lanes',
      BLOCK_LOAD_VALUES.map((val, i) => ({
        key: val,
        label: loadLabels[i],
        active: active(state.feelTuning.blockLoad, val),
        onTap: () => actions.onChangeFeelTuning({ ...state.feelTuning, blockLoad: val }),
      })),
      30,
      12,
    ),
  );

  // The arithmetic settings still exist; they stop competing with the two controls most people change.
  if (isMath) {
    const open = state.tuningAdvancedOpen;
    rows.push({
      h: 34,
      gap: 10,
      draw: (y) => {
        drawArcadeButton(ctx, registry, {
          id: 'tuning-more',
          x: innerX,
          y,
          w: innerW,
          h: 34,
          label: open ? copy.less : copy.more,
          fill: theme.uiSurfaceBg,
          textColor: theme.uiMuted,
          border: theme.uiSurfaceBorder,
          radius: 9,
          fontSize: 12,
          onTap: actions.onToggleAdvanced,
        });
      },
    });

    if (open) {
      const ops: Array<{ key: string; label: string; val: OperationFocus }> = [
        { key: 'mixed', label: copy.opMixed, val: OperationFocus.RANDOM },
        { key: 'add-sub', label: copy.opAddSub, val: OperationFocus.ADD_SUB },
        { key: 'mul-div', label: copy.opMulDiv, val: OperationFocus.MUL_DIV },
      ];
      section(
        copy.operations,
        chips(
          'op',
          ops.map((op) => ({
            key: op.key,
            label: op.label,
            active: active(state.tuning.operationFocus, op.val),
            onTap: () => actions.onChangeTuning({ ...state.tuning, operationFocus: op.val }),
          })),
          30,
          12,
        ),
      );

      const ranges: Array<{ key: string; label: string; val: NumberRangeMode }> = [
        { key: 'auto', label: copy.rangeAuto, val: NumberRangeMode.RANDOM },
        { key: '10', label: copy.range10, val: NumberRangeMode.WITHIN_10 },
        { key: '20', label: copy.range20, val: NumberRangeMode.WITHIN_20 },
        { key: '50', label: copy.range50, val: NumberRangeMode.ABOVE_50 },
      ];
      section(
        copy.range,
        chips(
          'rng',
          ranges.map((rg) => ({
            key: rg.key,
            label: rg.label,
            active: active(state.tuning.numberRange, rg.val),
            onTap: () => actions.onChangeTuning({ ...state.tuning, numberRange: rg.val }),
          })),
          30,
          12,
        ),
      );

      rows.push(
        chips(
          'tog',
          [
            {
              key: 'rem',
              label: `${copy.remainders}: ${state.tuning.allowRemainder ? copy.on : copy.off}`,
              active: state.tuning.allowRemainder,
              onTap: () =>
                actions.onChangeTuning({ ...state.tuning, allowRemainder: !state.tuning.allowRemainder }),
            },
            {
              key: 'neg',
              label: `${copy.negatives}: ${state.tuning.allowNegative ? copy.on : copy.off}`,
              active: state.tuning.allowNegative,
              onTap: () =>
                actions.onChangeTuning({ ...state.tuning, allowNegative: !state.tuning.allowNegative }),
            },
          ],
          32,
          12,
        ),
      );
    }
  }

  const last = rows[rows.length - 1];
  if (last) last.gap = 0;
  const rowsH = rows.reduce((sum, row) => sum + row.h + row.gap, 0);
  const headerH = 52;
  const doneGap = 16;
  const doneH = 48;
  const bottomPad = 18;
  const mh = headerH + rowsH + doneGap + doneH + bottomPad;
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
  ctx.fillText(copy.tuningTitle, mx + padX, my + 26, mw - 64);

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

  let y = my + headerH;
  for (const row of rows) {
    row.draw(y);
    y += row.h + row.gap;
  }

  // Done follows the content with room to breathe, full width, and never a magic offset.
  drawArcadeButton(ctx, registry, {
    id: 'tuning-done',
    x: innerX,
    y: my + headerH + rowsH + doneGap,
    w: innerW,
    h: doneH,
    label: copy.done,
    fill: theme.accent,
    textColor: theme.accentText,
    depthColor: theme.accentDeep,
    radius: 11,
    fontSize: 15,
    onTap: actions.onClose,
  });
}
