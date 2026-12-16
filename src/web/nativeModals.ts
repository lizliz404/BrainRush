/**
 * Lightweight zero-dep native <dialog> modals for Web-only rich HTML tasks:
 * 1) Mistake Book list + Revenge Drill
 * 2) Local Data backup download + Reset (two-step confirm, then Undo toast)
 * 3) Info page (one scroll, see infoPage.ts) that also carries the feedback form
 * Zero React, zero Tailwind.
 */

import './nativeModals.css';
import { SubjectMode } from '../../types';
import { downloadTextFile } from '../game/storage';
import { getLocalDateSeed } from '../../utils/random';
import type { RushShellController } from '../rush-shell/state';
import type { ShellLang } from '../rush-shell/types';
import { createInfoPage } from './infoPage';
import { el } from './dom';

export class WebNativeModals {
  private readonly dialog: HTMLDialogElement;
  private mistakeTab: SubjectMode = SubjectMode.MATH;
  /** Which subject's mistakes the player asked to clear; the second tap confirms. */
  private clearConfirm: SubjectMode | null = null;
  /** Whether the data panel is asking the player to confirm the reset. */
  private resetConfirm = false;
  private backdropDown = false;
  /** Pointers held down anywhere on the page; the canvas opens these panels on pointerdown. */
  private pointersDown = 0;
  /** The gesture that opened the dialog is still held, so it cannot dismiss it. */
  private openingPointerHeld = false;
  /** The click the browser replays when that gesture releases; swallowed once. */
  private openingClickPending = false;
  /** Live listeners owned by the current render (the Info page's scroll spy). */
  private pageCleanup: (() => void) | null = null;

  constructor(
    container: HTMLElement,
    private readonly shell: RushShellController,
  ) {
    this.dialog = document.createElement('dialog');
    this.dialog.className = 'br-dialog';
    // A tap opens this panel while the finger is still down, so the dialog lands under the
    // pointer and that same gesture's release replays a click onto either the backdrop OR
    // the full-screen Info page's top-right × button sitting at the exact same coordinates.
    // Capture-phase interception swallows that single opening click before any child handler runs.
    this.dialog.addEventListener('pointerdown', (e) => {
      this.openingClickPending = false;
      this.backdropDown = !this.openingPointerHeld && e.target === this.dialog;
    });
    this.dialog.addEventListener('click', (e) => {
      if (this.openingClickPending) {
        this.openingClickPending = false;
        (e as unknown as { stopImmediatePropagation?: () => void }).stopImmediatePropagation?.();
        e.preventDefault();
        return;
      }
      if (this.backdropDown && e.target === this.dialog) this.dialog.close();
      this.backdropDown = false;
    }, true);
    this.dialog.addEventListener('close', () => this.resetPage());
    // Capture phase: the count must be right before the canvas handler calls open().
    window.addEventListener('pointerdown', this.onPagePointerDown, true);
    window.addEventListener('pointerup', this.onPagePointerUp, true);
    window.addEventListener('pointercancel', this.onPagePointerUp, true);
    container.appendChild(this.dialog);
  }

  private readonly onPagePointerDown = (): void => {
    this.pointersDown += 1;
  };

  private readonly onPagePointerUp = (): void => {
    this.pointersDown = Math.max(0, this.pointersDown - 1);
    if (!this.openingPointerHeld) return;
    this.openingPointerHeld = false;
    this.openingClickPending = true;
  };

  public isOpen(): boolean {
    return this.dialog.open;
  }

  public open(kind: 'mistakes' | 'data' | 'feedback'): void {
    // Ignore rapid duplicate taps on the Info icon once the Info page is already open.
    if (kind === 'feedback' && this.dialog.open && this.dialog.classList.contains('br-dialog--page')) {
      return;
    }
    // Opened mid-gesture: hold the dialog & its close button shut until that gesture releases and its click passes.
    this.openingPointerHeld = this.pointersDown > 0;
    this.openingClickPending = false;
    this.backdropDown = false;
    this.clearConfirm = null;
    this.resetConfirm = false;
    this.mistakeTab = this.shell.state.subjectMode;
    if (kind === 'mistakes') this.renderMistakes();
    else if (kind === 'data') this.renderData();
    else this.renderInfo();
    if (!this.dialog.open) this.dialog.showModal();
    // Land focus on the page, not on the close button.
    if (this.dialog.classList.contains('br-dialog--page')) {
      this.dialog.querySelector<HTMLElement>('.br-info')?.focus();
    }
  }

  private resetPage(): void {
    this.pageCleanup?.();
    this.pageCleanup = null;
    this.dialog.classList.remove('br-dialog--page');
  }

  private setHeader(title: string): HTMLDivElement {
    this.resetPage();
    this.dialog.replaceChildren();
    const head = el('div', 'br-dlg-head');
    head.appendChild(el('h2', undefined, title));
    const closeBtn = el('button', 'br-btn', '×');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close');
    closeBtn.onclick = () => this.dialog.close();
    head.appendChild(closeBtn);
    this.dialog.appendChild(head);
    const body = el('div', 'br-dlg-body');
    this.dialog.appendChild(body);
    return body;
  }

  private renderMistakes(): void {
    const lang: ShellLang = this.shell.state.lang;
    const zh = lang === 'zh';
    const body = this.setHeader(zh ? '错题本' : 'Mistake Book');
    const book = this.shell.state.mistakeBook;

    const tabs = el('div', 'br-tabs');
    for (const sub of [SubjectMode.MATH, SubjectMode.WORD]) {
      const label =
        sub === SubjectMode.MATH
          ? `${zh ? '口算' : 'Math'} (${book[sub].length})`
          : `${zh ? '单词' : 'Word'} (${book[sub].length})`;
      const btn = el('button', `br-btn${this.mistakeTab === sub ? ' primary' : ''}`, label);
      btn.type = 'button';
      btn.onclick = () => {
        this.mistakeTab = sub;
        this.clearConfirm = null;
        this.renderMistakes();
      };
      tabs.appendChild(btn);
    }
    body.appendChild(tabs);

    const items = book[this.mistakeTab] ?? [];
    const list = el('div', 'br-list');
    if (items.length === 0) {
      list.appendChild(
        el(
          'p',
          'br-muted',
          zh
            ? '目前零错题——答错或漏掉的题目会收在这里，随时一键重刷。'
            : 'Zero mistakes right now. Missed questions land here for quick review.',
        ),
      );
    } else {
      for (const m of items) {
        const row = el('div', 'br-item');
        const left = el('div');
        left.appendChild(el('div', 'br-mono', m.questionText));
        // A missed question was not "picked": it gets its own sentence, no label.
        const picked =
          m.selectedAnswer == null
            ? zh
              ? '没接住'
              : 'Not answered'
            : `${zh ? '你选了' : 'Picked'}: ${m.selectedAnswer}`;
        left.appendChild(el('div', 'br-muted', picked));
        const ans = el('div', 'br-mono', `${zh ? '答案' : 'Answer'}: ${m.correctAnswer}`);
        ans.style.color = 'var(--br-emerald)';
        row.append(left, ans);
        list.appendChild(row);
      }
    }
    body.appendChild(list);

    const footer = el('div', 'br-row');
    if (this.clearConfirm === this.mistakeTab && items.length > 0) {
      const subjectZh = this.mistakeTab === SubjectMode.MATH ? '口算' : '单词';
      const subjectEn = this.mistakeTab === SubjectMode.MATH ? 'math' : 'word';
      footer.appendChild(
        this.confirmBlock({
          question: zh
            ? `清空 ${items.length} 道${subjectZh}错题？清空后无法恢复。`
            : `Clear all ${items.length} ${subjectEn} ${items.length === 1 ? 'mistake' : 'mistakes'}? There is no undo.`,
          keep: zh ? '保留' : 'Keep',
          go: zh ? '确认清空' : 'Clear them',
          onKeep: () => {
            this.clearConfirm = null;
            this.renderMistakes();
          },
          onGo: () => {
            this.clearConfirm = null;
            this.shell.clearSubjectMistakes(this.mistakeTab);
            this.renderMistakes();
            // The button that had focus is gone; the tab row is the panel's remaining anchor.
            this.dialog.querySelector<HTMLButtonElement>('.br-tabs .br-btn')?.focus();
          },
        }),
      );
    } else {
      if (items.length > 0) {
        const leftActs = el('div', 'br-row');
        const clearBtn = el('button', 'br-btn danger', zh ? '清空' : 'Clear');
        clearBtn.type = 'button';
        clearBtn.onclick = () => {
          this.clearConfirm = this.mistakeTab;
          this.renderMistakes();
        };
        leftActs.appendChild(clearBtn);
        footer.appendChild(leftActs);

        const drillBtn = el('button', 'br-btn gold', zh ? '错题复仇' : 'Drill Mistakes');
        drillBtn.type = 'button';
        drillBtn.onclick = () => {
          this.dialog.close();
          this.shell.startMistakeDrill(this.mistakeTab, items);
        };
        footer.appendChild(drillBtn);
      }
    }
    body.appendChild(footer);
  }

  /**
   * A destructive action asks once, in place, and names what will be removed.
   * The first button keeps the data; the second one names the deletion itself.
   */
  private confirmBlock(opts: {
    question: string;
    keep: string;
    go: string;
    onKeep: () => void;
    onGo: () => void;
  }): HTMLElement {
    const wrap = el('div', 'br-row');
    const question = el('p', 'br-muted', opts.question);
    question.tabIndex = -1;
    question.style.flex = '1 1 100%';
    const actions = el('div', 'br-row');
    const keep = el('button', 'br-btn', opts.keep);
    keep.type = 'button';
    keep.onclick = opts.onKeep;
    const go = el('button', 'br-btn danger', opts.go);
    go.type = 'button';
    go.onclick = opts.onGo;
    actions.append(keep, go);
    wrap.append(question, actions);
    // Read out the new question instead of leaving focus on the button that vanished.
    queueMicrotask(() => question.focus());
    return wrap;
  }

  /** Local data export + reset. Was a tab; it is its own panel now. */
  private renderData(): void {
    const zh = this.shell.state.lang === 'zh';
    const body = this.setHeader(zh ? '数据' : 'Data');

    body.appendChild(
      el(
        'p',
        'br-muted',
        zh
          ? '所有成绩、解锁角色、场景皮肤、错题本和设置均仅保存在本机浏览器，不上传服务器。'
          : 'All scores, unlocks, mistakes, and settings stay locally in your browser — nothing is uploaded.',
      ),
    );
    // One export path for one dataset: the whole local state, once per record.
    const row = el('div', 'br-row');
    const expBtn = el('button', 'br-btn primary', zh ? '下载备份文件' : 'Download backup file');
    expBtn.type = 'button';
    expBtn.onclick = () => {
      const data = this.shell.getDataExport();
      downloadTextFile(
        `brain-rush-backup-${getLocalDateSeed()}.json`,
        JSON.stringify(data, null, 2),
        'application/json',
      );
      this.shell.showToast(zh ? '本机数据已导出。' : 'Local data exported.');
    };
    if (this.resetConfirm) {
      row.appendChild(
        this.confirmBlock({
          question: zh
            ? '重置本机的全部数据？成绩、解锁、错题本和设置都会被删除。'
            : 'Reset everything on this device? Scores, unlocks, mistakes and settings will be deleted.',
          keep: zh ? '保留' : 'Keep',
          go: zh ? '确认重置' : 'Reset now',
          onKeep: () => {
            this.resetConfirm = false;
            this.renderData();
          },
          onGo: () => {
            this.resetConfirm = false;
            this.shell.clearAllData();
            this.dialog.close();
          },
        }),
      );
    } else {
      const resetBtn = el('button', 'br-btn danger', zh ? '重置全部数据' : 'Reset Local Data');
      resetBtn.type = 'button';
      resetBtn.onclick = () => {
        this.resetConfirm = true;
        this.renderData();
      };
      row.append(expBtn, resetBtn);
    }
    body.appendChild(row);
  }

  private renderInfo(): void {
    this.resetPage();
    this.dialog.replaceChildren();
    this.dialog.classList.add('br-dialog--page');
    const page = createInfoPage({
      lang: this.shell.state.lang,
      onClose: () => this.dialog.close(),
      onOpenData: () => this.renderData(),
      sendFeedback: (message) => this.sendFeedback(message),
    });
    this.pageCleanup = page.cleanup;
    this.dialog.appendChild(page.root);
  }

  /** The one outbound request this app makes: the feedback the player typed. */
  private async sendFeedback(message: string): Promise<void> {
    const res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        lang: this.shell.state.lang,
        gameState: this.shell.state.gameState,
        subjectMode: this.shell.state.subjectMode,
        playMode: this.shell.state.playMode,
        difficulty: this.shell.state.difficulty,
        url: window.location.href,
      }),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
  }
}
