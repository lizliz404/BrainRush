/**
 * Lightweight zero-dep native <dialog> modals for Web-only rich HTML tasks:
 * 1) Mistake Book list + CSV export + Revenge Drill
 * 2) Local Data JSON export + Reset (with Undo toast)
 * 3) About Story + Feedback textarea form + WeChat QR
 * Zero React, zero Tailwind.
 */

import './nativeModals.css';
import { SubjectMode } from '../../types';
import { downloadTextFile, escapeCsvCell } from '../game/storage';
import { getLocalDateSeed } from '../../utils/random';
import type { RushShellController } from '../rush-shell/state';
import type { ShellLang } from '../rush-shell/types';

function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  className?: string,
  text?: string,
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

export class WebNativeModals {
  private readonly dialog: HTMLDialogElement;
  private mistakeTab: SubjectMode = SubjectMode.MATH;
  private infoTab: 'story' | 'feedback' | 'wechat' | 'data' = 'feedback';
  private backdropDown = false;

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
    container.appendChild(this.dialog);
  }

  public isOpen(): boolean {
    return this.dialog.open;
  }

  public open(kind: 'mistakes' | 'data' | 'feedback'): void {
    this.backdropDown = false;
    this.mistakeTab = this.shell.state.subjectMode;
    if (kind === 'mistakes') {
      this.renderMistakes();
    } else if (kind === 'data') {
      this.infoTab = 'data';
      this.renderInfoFeedback();
    } else {
      if (this.infoTab === 'data') this.infoTab = 'feedback';
      this.renderInfoFeedback();
    }
    if (!this.dialog.open) this.dialog.showModal();
  }

  private setHeader(title: string): HTMLDivElement {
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

  private renderInfoFeedback(): void {
    const zh = this.shell.state.lang === 'zh';
    const body = this.setHeader(zh ? '关于与数据' : 'About & Data');

    const tabs = el('div', 'br-tabs');
    const defs: Array<{ id: 'feedback' | 'story' | 'wechat' | 'data'; label: string }> = [
      { id: 'feedback', label: zh ? '反馈' : 'Feedback' },
      { id: 'story', label: zh ? '故事' : 'Story' },
      { id: 'wechat', label: zh ? '微信' : 'WeChat' },
      { id: 'data', label: zh ? '数据' : 'Data' },
    ];
    for (const d of defs) {
      const btn = el('button', `br-btn${this.infoTab === d.id ? ' primary' : ''}`, d.label);
      btn.type = 'button';
      btn.onclick = () => {
        this.infoTab = d.id;
        this.renderInfoFeedback();
      };
      tabs.appendChild(btn);
    }
    body.appendChild(tabs);

    if (this.infoTab === 'data') {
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
    } else if (this.infoTab === 'story') {
      body.appendChild(
        el(
          'p',
          'br-muted',
          zh
            ? 'Brain Rush（头脑冲刺）由 Liz 制作，源自一个 10 岁弟弟的街机点子：60 秒口算与英语单词极速接方块，支持每日同题挑战、好友同题 PK、像素角色解锁和错题复仇。'
            : 'Brain Rush by Liz began as a 10-year-old brother’s arcade challenge: 60-second mental math and English-Chinese vocabulary sprints, numbered daily seeds, rival duel links, unlockable worlds & pixel heroes, and instant mistake drills.',
        ),
      );
      const link = el('a', 'br-btn', 'PEP Words ↗') as HTMLAnchorElement;
      link.href = 'https://pep-words.lizliz.xyz';
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      body.appendChild(link);
    } else if (this.infoTab === 'wechat') {
      body.appendChild(
        el(
          'p',
          'br-muted',
          zh ? '扫码直接发截图、建议或报错给 Liz。' : 'Scan to message Liz directly with ideas or screenshots.',
        ),
      );
      const img = el('img', 'br-qr') as HTMLImageElement;
      img.src = `${import.meta.env.BASE_URL}wechat-qr.png`;
      img.alt = zh ? 'Liz 微信二维码' : 'Liz WeChat QR code';
      body.appendChild(img);
    } else {
      const form = el('form');
      form.style.display = 'flex';
      form.style.flexDirection = 'column';
      form.style.gap = '10px';
      const ta = el('textarea', 'br-textarea') as HTMLTextAreaElement;
      ta.placeholder = zh
        ? '一句话告诉我哪里不顺手或想加什么玩法…'
        : 'Tell Liz what felt off or what you want next…';
      const status = el('p', 'br-muted');
      const submit = el('button', 'br-btn primary', zh ? '发送反馈' : 'Send Feedback');
      submit.type = 'submit';
      form.onsubmit = async (e) => {
        e.preventDefault();
        const message = ta.value.trim();
        if (!message) return;
        submit.disabled = true;
        status.textContent = zh ? '发送中…' : 'Sending…';
        try {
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
          ta.value = '';
          status.textContent = zh ? '已收到，感谢！' : 'Sent — thank you!';
          status.style.color = 'var(--br-emerald)';
        } catch {
          status.textContent = zh ? '暂时连不上反馈接口，请稍后重试。' : 'Could not reach feedback service right now.';
          status.style.color = 'var(--br-coral)';
        } finally {
          submit.disabled = false;
        }
      };
      form.append(ta, status, submit);
      body.appendChild(form);
    }
  }
}
