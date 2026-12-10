/**
 * Lightweight zero-dep native <dialog> modals for Web-only rich HTML tasks:
 * 1) Mistake Book list + CSV export + Revenge Drill
 * 2) Local Data JSON export + Reset (with Undo toast)
 * 3) Info page (one scroll, see infoPage.ts) that also carries the feedback form
 * Zero React, zero Tailwind.
 */

import './nativeModals.css';
import { SubjectMode } from '../../types';
import { downloadTextFile, escapeCsvCell } from '../game/storage';
import { getLocalDateSeed } from '../../utils/random';
import type { RushShellController } from '../rush-shell/state';
import type { ShellLang } from '../rush-shell/types';
import { createInfoPage } from './infoPage';
import { el } from './dom';

export class WebNativeModals {
  private readonly dialog: HTMLDialogElement;
  private mistakeTab: SubjectMode = SubjectMode.MATH;
  private backdropDown = false;
  /** Live listeners owned by the current render (the Info page's scroll spy). */
  private pageCleanup: (() => void) | null = null;

  constructor(
    container: HTMLElement,
    private readonly shell: RushShellController,
  ) {
    this.dialog = document.createElement('dialog');
    this.dialog.className = 'br-dialog';
    // Only dismiss when the pointerdown itself began on the backdrop.
    // Prevents canvas pointerdown -> showModal() -> finger-up synthetic click from closing immediately on mobile.
    this.dialog.addEventListener('pointerdown', (e) => {
      this.backdropDown = e.target === this.dialog;
    });
    this.dialog.addEventListener('click', (e) => {
      if (this.backdropDown && e.target === this.dialog) this.dialog.close();
      this.backdropDown = false;
    });
    this.dialog.addEventListener('close', () => this.resetPage());
    container.appendChild(this.dialog);
  }

  public isOpen(): boolean {
    return this.dialog.open;
  }

  public open(kind: 'mistakes' | 'data' | 'feedback'): void {
    this.backdropDown = false;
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
        const picked = m.selectedAnswer ?? (zh ? '漏接' : 'Missed');
        const sub = el('div', 'br-muted', `${zh ? '你选了' : 'Picked'}: ${picked}`);
        left.appendChild(sub);
        const ans = el('div', 'br-mono', m.correctAnswer);
        ans.style.color = 'var(--br-emerald)';
        row.append(left, ans);
        list.appendChild(row);
      }
    }
    body.appendChild(list);

    const footer = el('div', 'br-row');
    const leftActs = el('div', 'br-row');
    const csvBtn = el('button', 'br-btn', zh ? '导出 CSV' : 'Export CSV');
    csvBtn.type = 'button';
    csvBtn.onclick = () => {
      const rows = [
        ['Subject', 'Question', 'Correct Answer', 'Your Answer', 'Timestamp'],
        ...[...book[SubjectMode.MATH], ...book[SubjectMode.WORD]].map((m) => [
          m.subjectMode,
          m.questionText,
          m.correctAnswer,
          m.selectedAnswer ?? 'MISSED',
          m.timestamp,
        ]),
      ];
      const csv = rows.map((r) => r.map(escapeCsvCell).join(',')).join('\n');
      downloadTextFile(`brain-rush-mistakes-${getLocalDateSeed()}.csv`, csv, 'text/csv;charset=utf-8');
      this.shell.showToast(zh ? '已导出 CSV。' : 'Mistakes CSV exported.');
    };
    leftActs.appendChild(csvBtn);

    if (items.length > 0) {
      const clearBtn = el('button', 'br-btn danger', zh ? '清空' : 'Clear');
      clearBtn.type = 'button';
      clearBtn.onclick = () => {
        this.shell.clearSubjectMistakes(this.mistakeTab);
        this.renderMistakes();
      };
      leftActs.appendChild(clearBtn);
    }
    footer.appendChild(leftActs);

    if (items.length > 0) {
      const drillBtn = el('button', 'br-btn gold', zh ? '错题复仇' : 'Drill Mistakes');
      drillBtn.type = 'button';
      drillBtn.onclick = () => {
        this.dialog.close();
        this.shell.startMistakeDrill(this.mistakeTab, items);
      };
      footer.appendChild(drillBtn);
    }
    body.appendChild(footer);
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
    const row = el('div', 'br-row');
    const expBtn = el('button', 'br-btn primary', zh ? '导出 JSON 备份' : 'Export JSON Backup');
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
    const resetBtn = el('button', 'br-btn danger', zh ? '重置全部数据' : 'Reset Local Data');
    resetBtn.type = 'button';
    resetBtn.onclick = () => {
      this.shell.clearAllData();
      this.dialog.close();
    };
    row.append(expBtn, resetBtn);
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
