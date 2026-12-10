/**
 * The Info page: one scroll, one table of contents, no tabs.
 * Layout mirrors the report reading surface (sticky TOC + scrolling sections,
 * single column below 700px) so a reader always knows where they are.
 */

import './infoPage.css';
import { el } from './dom';
import type { ShellLang } from '../rush-shell/types';

export interface InfoPageOptions {
  lang: ShellLang;
  onClose: () => void;
  /** Opens the local data export / reset panel. */
  onOpenData: () => void;
  /** Resolves when the feedback POST succeeded; rejects when it did not. */
  sendFeedback: (message: string) => Promise<void>;
}

interface Copy {
  title: string;
  toc: string;
  close: string;
  aboutHeading: string;
  about: string;
  playHeading: string;
  play: string[];
  dataHeading: string;
  data: string;
  dataAction: string;
  feedbackHeading: string;
  feedbackLede: string;
  feedbackLabel: string;
  placeholder: string;
  send: string;
  sending: string;
  sent: string;
  offline: string;
  findHeading: string;
  links: Array<{ href: string; label: string; note: string }>;
}

const COPY: Record<ShellLang, Copy> = {
  zh: {
    title: '关于',
    toc: '目录',
    close: '关闭',
    aboutHeading: '简介',
    about: '六十秒一局的答题小游戏：接住掉下来的正确答案，口算和英语单词都行。一个人做的小工具，免费，打开就能玩。',
    playHeading: '怎么玩',
    play: [
      '60 秒冲刺：一分钟里尽量多答，没有命；答错不结束，时间到才结算。',
      '经典闯关：三条命，答错或漏接扣一条，命用完这局就结束。',
      '错过的题会自动进错题本，可以开一局「错题复仇」重刷。',
      '每天一期同题挑战，也可以把对战链接发给朋友比分数。',
    ],
    dataHeading: '数据与隐私',
    data: '成绩、错题和设置只存在这台设备的浏览器里，没有账号，也不上传，随时可以导出或清除。只有你点「发送反馈」时文字才会发出去；访问量用 Google Analytics 统计，和你的成绩无关。',
    dataAction: '导出或清除本机数据',
    feedbackHeading: '反馈',
    feedbackLede: '哪里不顺手，或者想加什么玩法，直接说。',
    feedbackLabel: '反馈内容',
    placeholder: '在这里输入…',
    send: '发送反馈',
    sending: '发送中…',
    sent: '已收到，感谢！',
    offline: '暂时连不上反馈接口，请稍后重试。',
    findHeading: '找到我',
    links: [
      { href: 'https://brainrush.run/', label: 'BrainRush Arcade', note: '同一台机器上的其他小游戏' },
      { href: 'https://pep-words.lizliz.xyz/', label: 'PEP Words', note: '英语单词查询与练习' },
      { href: 'https://lizliz.xyz/', label: 'lizliz.xyz', note: '我在做的其他东西' },
    ],
  },
  en: {
    title: 'About',
    toc: 'Contents',
    close: 'Close',
    aboutHeading: 'What this is',
    about: 'A 60-second quiz arcade: catch the falling right answer, in mental math or English vocabulary. One person builds it; it is free and needs no sign-in.',
    playHeading: 'How to play',
    play: [
      '60s Sprint: as many answers as you can in one minute — no lives, and only the clock ends the run.',
      'Classic: three lives, and a wrong or missed answer costs one.',
      'Missed questions land in the mistake book, ready for a revenge drill.',
      'The daily set is the same questions for everyone; a duel link hands a friend the same ones.',
    ],
    dataHeading: 'Data & privacy',
    data: 'Scores, mistakes, and settings live in this browser only — no account, no upload, and you can export or clear them any time. The only thing that leaves is a feedback message you send. Page views are counted with Google Analytics, unlinked from your scores.',
    dataAction: 'Export or clear local data',
    feedbackHeading: 'Feedback',
    feedbackLede: 'Tell me what felt off, or what you want next.',
    feedbackLabel: 'Feedback message',
    placeholder: 'Type your message…',
    send: 'Send feedback',
    sending: 'Sending…',
    sent: 'Sent — thank you!',
    offline: 'Could not reach the feedback service right now. Try again later.',
    findHeading: 'Where to find me',
    links: [
      { href: 'https://brainrush.run/', label: 'BrainRush Arcade', note: 'Other small games by the same maker' },
      { href: 'https://pep-words.lizliz.xyz/', label: 'PEP Words', note: 'English vocabulary search and practice' },
      { href: 'https://lizliz.xyz/', label: 'lizliz.xyz', note: 'Everything else I make' },
    ],
  },
};

const SECTION_IDS = ['about', 'play', 'data', 'feedback', 'find'] as const;

export function createInfoPage(options: InfoPageOptions): { root: HTMLElement; cleanup: () => void } {
  const copy = COPY[options.lang] ?? COPY.zh;

  const root = el('div', 'br-info');
  root.tabIndex = -1;
  const bar = el('div', 'br-info-bar');
  const heading = el('h2', 'br-info-title', copy.title);
  heading.id = 'br-info-title';
  const close = el('button', 'br-info-close', '×');
  close.type = 'button';
  close.setAttribute('aria-label', copy.close);
  close.onclick = options.onClose;
  bar.append(heading, close);

  const layout = el('div', 'br-info-layout');
  const toc = el('nav', 'br-info-toc');
  toc.setAttribute('aria-label', copy.toc);
  const tocBox = el('details', 'br-info-toc-box');
  // A closed list on a phone is a title, not a table of contents.
  tocBox.open = !window.matchMedia('(max-width: 700px)').matches;
  tocBox.appendChild(el('summary', undefined, copy.toc));
  const tocList = el('ol');
  const links = new Map<string, HTMLAnchorElement>();
  for (const id of SECTION_IDS) {
    const item = el('li');
    const link = el('a', undefined, sectionTitle(copy, id));
    link.href = `#br-info-${id}`;
    links.set(`br-info-${id}`, link);
    item.appendChild(link);
    tocList.appendChild(item);
  }
  tocBox.appendChild(tocList);
  toc.appendChild(tocBox);

  const body = el('article', 'br-info-body');

  const about = section('about', copy.aboutHeading);
  about.appendChild(el('p', undefined, copy.about));
  body.appendChild(about);

  const play = section('play', copy.playHeading);
  const list = el('ul', 'br-info-list');
  for (const line of copy.play) list.appendChild(el('li', undefined, line));
  play.appendChild(list);
  body.appendChild(play);

  const data = section('data', copy.dataHeading);
  data.appendChild(el('p', undefined, copy.data));
  const dataBtn = el('button', 'br-btn br-info-action', copy.dataAction);
  dataBtn.type = 'button';
  dataBtn.onclick = options.onOpenData;
  data.appendChild(dataBtn);
  body.appendChild(data);

  const feedback = section('feedback', copy.feedbackHeading);
  feedback.appendChild(el('p', 'br-info-lede', copy.feedbackLede));
  const form = el('form', 'br-info-form');
  const textarea = el('textarea', 'br-textarea');
  textarea.rows = 4;
  textarea.setAttribute('aria-label', copy.feedbackLabel);
  textarea.placeholder = copy.placeholder;
  const status = el('p', 'br-info-status');
  status.setAttribute('role', 'status');
  const submit = el('button', 'br-btn primary', copy.send);
  submit.type = 'submit';
  form.onsubmit = async (event) => {
    event.preventDefault();
    const message = textarea.value.trim();
    if (!message) return;
    submit.disabled = true;
    status.dataset.state = 'pending';
    status.textContent = copy.sending;
    try {
      await options.sendFeedback(message);
      textarea.value = '';
      status.dataset.state = 'ok';
      status.textContent = copy.sent;
    } catch {
      status.dataset.state = 'error';
      status.textContent = copy.offline;
    } finally {
      submit.disabled = false;
    }
  };
  form.append(textarea, status, submit);
  feedback.appendChild(form);
  body.appendChild(feedback);

  const find = section('find', copy.findHeading);
  const linkList = el('ul', 'br-info-links');
  for (const entry of copy.links) {
    const item = el('li');
    const link = el('a', undefined, entry.label);
    link.href = entry.href;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    item.append(link, el('span', 'br-info-note', entry.note));
    linkList.appendChild(item);
  }
  find.appendChild(linkList);
  body.appendChild(find);

  layout.append(toc, body);
  root.append(bar, layout);

  const headings = [...body.querySelectorAll<HTMLElement>('h2[id]')];
  let current = '';
  const mark = (id: string) => {
    if (id === current) return;
    current = id;
    for (const [target, link] of links) {
      if (target === id) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    }
  };

  // A jump is the reader's intent; let it stand instead of being re-derived a
  // frame later from geometry.
  let lockUntil = 0;
  const jump = (id: string, target: HTMLElement) => {
    mark(id);
    lockUntil = performance.now() + 700;
    target.scrollIntoView({ block: 'start' });
    // On a phone the open list would cover the section it just opened.
    if (window.matchMedia('(max-width: 700px)').matches) tocBox.open = false;
  };
  for (const [id, link] of links) {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      const target = document.getElementById(id);
      if (target) jump(id, target);
    });
  }

  // Geometry, not crossings: this page's sections are short, and a fast scroll
  // can skip a whole section between two samples.
  const read = () => {
    if (performance.now() < lockUntil) return;
    const box = layout.getBoundingClientRect();
    const line = box.top + 0.45 * layout.clientHeight;
    let active = headings[0]?.id ?? '';
    for (const heading of headings) if (heading.getBoundingClientRect().top <= line) active = heading.id;
    const last = headings[headings.length - 1];
    const room = layout.scrollHeight - layout.clientHeight;
    // The final section can be shorter than the reading line; reaching the end still selects it.
    if (room > 2 && layout.scrollTop >= room - 2 && last) active = last.id;
    mark(active);
  };
  // Reading five headings is cheap; no frame scheduling, which also stalls in a
  // background tab.
  layout.addEventListener('scroll', read, { passive: true });
  if (headings[0]) mark(headings[0].id);
  layout.scrollTop = 0;

  return {
    root,
    cleanup: () => layout.removeEventListener('scroll', read),
  };

  function section(id: (typeof SECTION_IDS)[number], title: string): HTMLElement {
    const node = el('section', 'br-info-section');
    const h2 = el('h2', undefined, title);
    h2.id = `br-info-${id}`;
    node.appendChild(h2);
    return node;
  }
}

function sectionTitle(copy: Copy, id: (typeof SECTION_IDS)[number]): string {
  switch (id) {
    case 'about':
      return copy.aboutHeading;
    case 'play':
      return copy.playHeading;
    case 'data':
      return copy.dataHeading;
    case 'feedback':
      return copy.feedbackHeading;
    case 'find':
      return copy.findHeading;
  }
}
