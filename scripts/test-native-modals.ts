/**
 * Destructive actions in the Web modal layer: Reset Local Data and Clear Mistakes.
 *
 * Both were once one tap away from deleting the player's data (#37). The contract
 * they must keep is two taps: the first tap arms an in-place confirm, the second
 * names the deletion and is the only one allowed to fire.
 *
 * `src/web/nativeModals.ts` is plain DOM code with no React, so a ~100-line shim
 * stands in for the browser. Every `querySelector` call site in the module uses
 * `?.`, which is why the shim can answer `null` for all of them.
 *
 * The module also imports its own stylesheet. That is the production wiring, so the
 * test answers the CSS import with a load hook instead of asking production to move
 * it out of the entry bundle.
 */

import assert from 'node:assert/strict';
import { registerHooks } from 'node:module';
import { SubjectMode } from '../types';
import type { MistakeRecord } from '../types';
import type { RushShellController } from '../src/rush-shell/state';
import type { ShellLang } from '../src/rush-shell/types';

// Node has no CSS loader and Vite's handling is not available under plain tsx, so a
// side-effect stylesheet import would end the run. A stylesheet only adds rules to a
// page; for these tests its module is empty. This must be registered before the
// dynamic import below — the hook does not reach back into already-loaded modules.
registerHooks({
  load(url, context, nextLoad) {
    if (url.endsWith('.css')) return { format: 'module', source: 'export default {};', shortCircuit: true };
    return nextLoad(url, context);
  },
});

// ---------------------------------------------------------------------------
// Minimal DOM shim: only the surface nativeModals.ts / infoPage.ts touch.
// ---------------------------------------------------------------------------

type ClickListener = (event: {
  target: ShimElement;
  preventDefault: () => void;
  stopImmediatePropagation: () => void;
}) => void;

class ShimClassList {
  constructor(private readonly owner: ShimElement) {}
  public add(name: string): void {
    this.owner.classes.add(name);
  }
  public remove(name: string): void {
    this.owner.classes.delete(name);
  }
  public contains(name: string): boolean {
    return this.owner.classes.has(name);
  }
}

class ShimElement {
  public readonly children: ShimElement[] = [];
  public readonly classes = new Set<string>();
  public readonly classList = new ShimClassList(this);
  public readonly style: Record<string, string> = {};
  public type = '';
  public open = false;
  public tabIndex = 0;
  public onclick: ClickListener | null = null;
  public focused = false;
  private own = '';
  private readonly attrs = new Map<string, string>();
  private readonly listeners = new Map<string, Set<ClickListener>>();

  constructor(public readonly tagName: string) {}

  public get className(): string {
    return [...this.classes].join(' ');
  }
  public set className(value: string) {
    this.classes.clear();
    for (const name of value.split(/\s+/)) if (name) this.classes.add(name);
  }

  /** Concatenated text, like the DOM: own text plus every descendant's. */
  public get textContent(): string {
    return this.own + this.children.map((child) => child.textContent).join('');
  }
  public set textContent(value: string) {
    this.children.length = 0;
    this.own = value;
  }

  /** The element's own label, ignoring children — how a screen reader names the button. */
  public ownText(): string {
    return this.own;
  }

  public appendChild<T extends ShimElement>(child: T): T {
    this.children.push(child);
    return child;
  }
  public append(...nodes: ShimElement[]): void {
    for (const node of nodes) this.appendChild(node);
  }
  public replaceChildren(...nodes: ShimElement[]): void {
    this.children.length = 0;
    this.own = '';
    this.append(...nodes);
  }

  public setAttribute(name: string, value: string): void {
    this.attrs.set(name, value);
  }
  public getAttribute(name: string): string | null {
    return this.attrs.get(name) ?? null;
  }
  public removeAttribute(name: string): void {
    this.attrs.delete(name);
  }

  public addEventListener(type: string, listener: ClickListener): void {
    const set = this.listeners.get(type) ?? new Set<ClickListener>();
    set.add(listener);
    this.listeners.set(type, set);
  }
  public removeEventListener(type: string, listener: ClickListener): void {
    this.listeners.get(type)?.delete(listener);
  }

  public querySelector(): null {
    return null;
  }

  public focus(): void {
    this.focused = true;
  }

  public click(): void {
    this.dispatch('click');
  }

  /** A press landing on this element, as the browser retargets a gesture that outlives its target. */
  public pointerDown(): void {
    this.dispatch('pointerdown');
  }

  public showModal(): void {
    this.open = true;
  }
  public close(): void {
    // Closing a closed dialog does nothing and fires nothing, as in the spec.
    if (!this.open) return;
    this.open = false;
    this.dispatch('close');
  }

  /** Listeners first (capture before bubble, matching DOM), then inline handler. */
  private dispatch(type: string): void {
    let stoppedImmediate = false;
    const event = {
      target: this,
      preventDefault: (): void => {},
      stopImmediatePropagation: (): void => {
        stoppedImmediate = true;
      },
    };
    for (const listener of this.listeners.get(type) ?? []) {
      listener(event);
      if (stoppedImmediate) return;
    }
    if (type === 'click' && this.onclick) this.onclick(event);
  }
}

const documentShim = {
  createElement: (tagName: string): ShimElement => new ShimElement(tagName.toUpperCase()),
};

/**
 * The page-level pointer stream the modal layer watches: it opens panels on pointerdown, so
 * it has to know whether that pointer is still held when open() runs.
 */
class WindowShim {
  private readonly listeners = new Map<string, Set<() => void>>();

  public addEventListener(type: string, listener: () => void): void {
    const set = this.listeners.get(type) ?? new Set<() => void>();
    set.add(listener);
    this.listeners.set(type, set);
  }
  public removeEventListener(type: string, listener: () => void): void {
    this.listeners.get(type)?.delete(listener);
  }
  public dispatch(type: string): void {
    for (const listener of this.listeners.get(type) ?? []) listener();
  }
  /** Each harness owns the page: earlier panels are gone by the time a new one mounts. */
  public reset(): void {
    this.listeners.clear();
  }
}

const windowShim = new WindowShim();

// Node exposes a lazy `localStorage` that warns when merely probed, and
// game/storage.ts probes it at module load. An in-memory map keeps the run quiet
// and hermetic — the modal layer never reads it.
const localStore = new Map<string, string>();
const localStorageShim = {
  getItem: (key: string): string | null => localStore.get(key) ?? null,
  setItem: (key: string, value: string): void => {
    localStore.set(key, value);
  },
};

// The module reads `document` at call time, so installing it after the imports
// above have run is enough.
(globalThis as unknown as { document: unknown; localStorage: unknown; window: unknown }).document =
  documentShim;
(globalThis as unknown as { document: unknown; localStorage: unknown }).localStorage =
  localStorageShim;
(globalThis as unknown as { window: unknown }).window = windowShim;

// ---------------------------------------------------------------------------
// Tree lookups: find a control the way a player does, by its visible label.
// ---------------------------------------------------------------------------

function walk(node: ShimElement, visit: (node: ShimElement) => boolean): boolean {
  if (visit(node)) return true;
  return node.children.some((child) => walk(child, visit));
}

function collectButtons(node: ShimElement, out: string[] = []): string[] {
  if (node.tagName === 'BUTTON') out.push(node.ownText());
  for (const child of node.children) collectButtons(child, out);
  return out;
}

function findButton(root: ShimElement, label: string): ShimElement | undefined {
  let found: ShimElement | undefined;
  walk(root, (node) => {
    if (!found && node.tagName === 'BUTTON' && node.ownText() === label) found = node;
    return found !== undefined;
  });
  return found;
}

function mustFindButton(root: ShimElement, label: string): ShimElement {
  const node = findButton(root, label);
  assert.ok(node, `expected a "${label}" button; panel has: [${collectButtons(root).join(', ')}]`);
  return node;
}

function click(root: ShimElement, label: string): void {
  mustFindButton(root, label).click();
}

// ---------------------------------------------------------------------------
// Harness: the modal plus the bits of the shell it actually calls.
// ---------------------------------------------------------------------------

const mistake = (subject: SubjectMode, text: string): MistakeRecord => ({
  id: `${subject}-${text}`,
  subjectMode: subject,
  questionText: text,
  correctAnswer: '4',
  selectedAnswer: '5',
  timestamp: '2026-01-01T00:00:00.000Z',
});

interface Harness {
  readonly modals: import('../src/web/nativeModals').WebNativeModals;
  readonly shell: ShellStub;
  readonly dialog: () => ShimElement;
  readonly buttons: () => string[];
}

interface ShellStub {
  state: {
    lang: ShellLang;
    subjectMode: SubjectMode;
    mistakeBook: Record<SubjectMode, MistakeRecord[]>;
  };
  calls: {
    clearAllData: number;
    clearSubjectMistakes: SubjectMode[];
    showToast: string[];
    startMistakeDrill: SubjectMode[];
  };
  clearAllData(): void;
  clearSubjectMistakes(subject: SubjectMode): void;
  getDataExport(): unknown;
  showToast(text: string): void;
  startMistakeDrill(subject: SubjectMode, mistakes: MistakeRecord[]): void;
}

async function createHarness(): Promise<Harness> {
  // Dynamic on purpose: the CSS load hook and the DOM shim above must be in place
  // before this module (and its stylesheet import) is evaluated.
  const { WebNativeModals } = await import('../src/web/nativeModals');

  windowShim.reset();

  const shell: ShellStub = {
    state: {
      lang: 'en',
      subjectMode: SubjectMode.MATH,
      mistakeBook: {
        [SubjectMode.MATH]: [mistake(SubjectMode.MATH, '7 - 3'), mistake(SubjectMode.MATH, '2 + 2')],
        [SubjectMode.WORD]: [mistake(SubjectMode.WORD, 'apple')],
      },
    },
    calls: { clearAllData: 0, clearSubjectMistakes: [], showToast: [], startMistakeDrill: [] },
    clearAllData(): void {
      shell.calls.clearAllData += 1;
    },
    clearSubjectMistakes(subject: SubjectMode): void {
      shell.calls.clearSubjectMistakes.push(subject);
      shell.state.mistakeBook[subject] = [];
    },
    getDataExport(): unknown {
      return { version: 1 };
    },
    showToast(text: string): void {
      shell.calls.showToast.push(text);
    },
    startMistakeDrill(subject: SubjectMode): void {
      shell.calls.startMistakeDrill.push(subject);
    },
  };

  const root = documentShim.createElement('div');
  const modals = new WebNativeModals(
    root as unknown as HTMLElement,
    shell as unknown as RushShellController,
  );
  const dialog = (): ShimElement => {
    const node = root.children[0];
    assert.ok(node, 'the modal must mount its <dialog> into the container');
    return node;
  };
  return { modals, shell, dialog, buttons: () => collectButtons(dialog()) };
}

const RESET = 'Reset Local Data';
const KEEP = 'Keep';
const RESET_NOW = 'Reset now';
const CLEAR = 'Clear';
const CLEAR_THEM = 'Clear them';

// ---------------------------------------------------------------------------
// 1 + 2 + 3. Reset Local Data: arm, confirm once, or keep.
// ---------------------------------------------------------------------------

async function testResetNeedsTwoTaps(): Promise<string> {
  const h = await createHarness();
  h.modals.open('data');

  assert.equal(h.shell.calls.clearAllData, 0, 'opening the data panel must not delete anything');
  assert.deepEqual(
    h.buttons(),
    ['×', 'Download backup file', RESET],
    'the data panel opens on the export + single reset button, with no confirm showing',
  );

  click(h.dialog(), RESET);
  assert.equal(
    h.shell.calls.clearAllData,
    0,
    'the first tap on Reset Local Data must only arm the confirm — this is the #37 regression',
  );
  assert.deepEqual(
    h.buttons(),
    ['×', KEEP, RESET_NOW],
    'the first tap re-renders in place into the Keep / Reset now pair',
  );

  return 'reset: first tap arms, never clears';
}

async function testConfirmClearsExactlyOnce(): Promise<string> {
  const h = await createHarness();
  h.modals.open('data');
  click(h.dialog(), RESET);
  click(h.dialog(), RESET_NOW);

  assert.equal(h.shell.calls.clearAllData, 1, 'confirming calls clearAllData() exactly once');
  assert.equal(h.modals.isOpen(), false, 'confirming closes the panel');

  return 'reset: confirm clears data exactly once';
}

async function testKeepDisarms(): Promise<string> {
  const h = await createHarness();
  h.modals.open('data');
  click(h.dialog(), RESET);
  click(h.dialog(), KEEP);

  assert.equal(h.shell.calls.clearAllData, 0, 'Keep must never delete data');
  assert.deepEqual(
    h.buttons(),
    ['×', 'Download backup file', RESET],
    'Keep puts the panel back to the single reset button',
  );
  assert.equal(h.modals.isOpen(), true, 'Keep leaves the panel open');

  // Keeping is not remembering: the next reset still needs its own second tap.
  click(h.dialog(), RESET);
  assert.equal(h.shell.calls.clearAllData, 0, 'after Keep the reset button arms again instead of firing');

  return 'reset: Keep disarms and returns to one button';
}

async function testReopenStartsUnarmed(): Promise<string> {
  const h = await createHarness();
  h.modals.open('data');
  click(h.dialog(), RESET);
  assert.ok(findButton(h.dialog(), RESET_NOW), 'precondition: the panel is armed');

  click(h.dialog(), '×');
  assert.equal(h.modals.isOpen(), false, 'the close button closes the dialog');

  h.modals.open('data');
  assert.deepEqual(
    h.buttons(),
    ['×', 'Download backup file', RESET],
    'reopening must not resume the previous confirm',
  );
  assert.equal(h.shell.calls.clearAllData, 0, 'reopening deletes nothing');

  // And the stale arm must not cash in on the new panel either.
  click(h.dialog(), RESET);
  assert.equal(h.shell.calls.clearAllData, 0, 'the reopened panel still needs two taps');

  return 'reset: reopening starts unarmed';
}

// ---------------------------------------------------------------------------
// 5 + 6. Clear Mistakes: same shape, and scoped to the armed subject.
// ---------------------------------------------------------------------------

async function testClearMistakesNeedsTwoTaps(): Promise<string> {
  const h = await createHarness();
  h.modals.open('mistakes');

  assert.equal(h.shell.calls.clearSubjectMistakes.length, 0, 'opening the book clears nothing');
  assert.deepEqual(h.buttons(), ['×', 'Math (2)', 'Word (1)', CLEAR, 'Drill Mistakes']);

  click(h.dialog(), CLEAR);
  assert.equal(
    h.shell.calls.clearSubjectMistakes.length,
    0,
    'the first tap on Clear must only arm the confirm',
  );
  assert.deepEqual(
    h.buttons(),
    ['×', 'Math (2)', 'Word (1)', KEEP, CLEAR_THEM],
    'the first tap re-renders in place into the Keep / Clear them pair',
  );

  click(h.dialog(), CLEAR_THEM);
  assert.deepEqual(
    h.shell.calls.clearSubjectMistakes,
    [SubjectMode.MATH],
    'confirming clears the armed subject exactly once',
  );
  assert.equal(h.shell.state.mistakeBook[SubjectMode.MATH].length, 0, 'the math book is empty afterwards');
  assert.deepEqual(
    h.buttons(),
    ['×', 'Math (0)', 'Word (1)'],
    'after clearing, the empty book offers no second Clear button (and keeps Drill off an empty list)',
  );

  return 'mistakes: first tap arms, confirm clears the armed subject once';
}

async function testSwitchingSubjectDisarms(): Promise<string> {
  const h = await createHarness();
  h.modals.open('mistakes');
  click(h.dialog(), CLEAR);
  assert.ok(findButton(h.dialog(), CLEAR_THEM), 'precondition: the Math clear is armed');

  click(h.dialog(), 'Word (1)');
  assert.equal(findButton(h.dialog(), CLEAR_THEM), undefined, 'switching tabs drops the armed confirm');
  assert.deepEqual(h.shell.calls.clearSubjectMistakes, [], 'switching tabs clears nothing');

  // The arm must be gone, not merely hidden behind a mismatched tab.
  click(h.dialog(), 'Math (2)');
  assert.equal(
    findButton(h.dialog(), CLEAR_THEM),
    undefined,
    'switching back to Math must not bring the stale confirm back — it would fire on the wrong subject',
  );

  // Only a fresh arm on the tab that is actually on screen may fire.
  click(h.dialog(), 'Word (1)');
  click(h.dialog(), CLEAR);
  click(h.dialog(), CLEAR_THEM);
  assert.deepEqual(
    h.shell.calls.clearSubjectMistakes,
    [SubjectMode.WORD],
    'the only clear that lands is the one armed on the subject on screen',
  );

  return 'mistakes: switching subject disarms the pending clear';
}

// ---------------------------------------------------------------------------
// 7 + 8. The tap that opens a panel cannot be the tap that closes it.
//
// A phone opens these panels from a canvas pointerdown, so the dialog appears under a
// finger that is still down. When it lifts, the browser replays that gesture's click onto
// the backdrop, and the panel used to vanish before it could be read. The contract lives in
// the modal layer itself, so these run against the data panel: the info page needs layout
// APIs (matchMedia, geometry) that this shim deliberately does not fake.
// ---------------------------------------------------------------------------

/** One finger, held down while the panel opens — the sequence a phone actually produces. */
function openMidGesture(h: Harness): void {
  windowShim.dispatch('pointerdown');
  h.modals.open('data');
}

async function testOpeningGestureCannotDismiss(): Promise<string> {
  // Retargeted gesture: the browser hands the same press to the fresh dialog.
  const h = await createHarness();
  openMidGesture(h);
  h.dialog().pointerDown();
  windowShim.dispatch('pointerup');
  h.dialog().click();
  assert.equal(
    h.modals.isOpen(),
    true,
    'the tap that opened the panel must leave it open — its own gesture is not a dismiss',
  );

  // Plain gesture: no retarget, and the release still replays a click onto the backdrop.
  const plain = await createHarness();
  openMidGesture(plain);
  windowShim.dispatch('pointerup');
  plain.dialog().click();
  assert.equal(plain.modals.isOpen(), true, 'the click replayed by that same release must not close it');

  return 'modals: the opening tap leaves the panel open';
}

async function testLaterBackdropTapCloses(): Promise<string> {
  const h = await createHarness();
  openMidGesture(h);
  windowShim.dispatch('pointerup');
  h.dialog().click();
  assert.equal(h.modals.isOpen(), true, 'precondition: the panel survived the opening tap');

  // A deliberate tap later: a press of its own on the backdrop, then its click.
  windowShim.dispatch('pointerdown');
  h.dialog().pointerDown();
  h.dialog().click();
  assert.equal(h.modals.isOpen(), false, 'a later tap on the backdrop still closes the panel');

  return 'modals: a later backdrop tap still closes';
}

// ---------------------------------------------------------------------------

async function main(): Promise<void> {
  const receipts = [
    await testResetNeedsTwoTaps(),
    await testConfirmClearsExactlyOnce(),
    await testKeepDisarms(),
    await testReopenStartsUnarmed(),
    await testClearMistakesNeedsTwoTaps(),
    await testSwitchingSubjectDisarms(),
    await testOpeningGestureCannotDismiss(),
    await testLaterBackdropTapCloses(),
  ];
  for (const receipt of receipts) console.log(`ok - ${receipt}`);
  console.log('Native modal destructive flows passed (8 checks).');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
