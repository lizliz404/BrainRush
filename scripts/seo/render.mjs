import { readFileSync } from 'node:fs';
import { absolute, canonicalPath, categories, contentUpdatedAt, displayName, games, playPath, siteUrl } from './catalog.mjs';

const css = readFileSync(new URL('./arcade.css', import.meta.url), 'utf8');

const escapeHtml = (value) => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#39;');

const jsonLd = (value) => JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');

function head({ title, description, canonical, image, schema }) {
  return `<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(title)}</title>
  <meta name="description" content="${escapeHtml(description)}" />
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
  <meta name="theme-color" content="#0c111d" />
  <link rel="canonical" href="${escapeHtml(canonical)}" />
  <link rel="icon" href="/brain-rush-icon.svg" type="image/svg+xml" />
  <link rel="apple-touch-icon" href="/brain-rush-icon.svg" />
  <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="BrainRush Arcade" />
  <meta property="og:title" content="${escapeHtml(title)}" />
  <meta property="og:description" content="${escapeHtml(description)}" />
  <meta property="og:url" content="${escapeHtml(canonical)}" />
  <meta property="og:image" content="${escapeHtml(image)}" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${escapeHtml(title)}" />
  <meta name="twitter:description" content="${escapeHtml(description)}" />
  <meta name="twitter:image" content="${escapeHtml(image)}" />
  <script type="application/ld+json">${jsonLd(schema)}</script>
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-TXVLTJJ878"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-TXVLTJJ878');
  </script>
  <style>${css}</style>
</head>`;
}

function siteHeader() {
  return `<a class="skip" href="#main">Skip to games / 跳到游戏列表</a>
<header class="site-header">
  <a class="brand" href="/" aria-label="BrainRush Arcade home">
    <img src="/brain-rush-icon.svg" alt="" width="34" height="34" />
    <span>BrainRush Arcade <small>游戏亭</small></span>
  </a>
  <nav class="header-nav" aria-label="Site navigation">
    <a href="/#games">Games 游戏</a>
    <a href="/llms.txt">llms.txt</a>
  </nav>
</header>`;
}

function siteFooter() {
  return `<footer class="site-footer">
  <span>BrainRush Arcade by <a href="https://lizliz.xyz/">Liz</a></span>
  <span>Static HTML. Games run in the browser. 静态页面，浏览器即玩。</span>
</footer>`;
}

function organizationSchema() {
  return {
    '@type': 'Organization',
    '@id': `${siteUrl}/#organization`,
    name: 'BrainRush Arcade',
    url: `${siteUrl}/`,
    logo: `${siteUrl}/brain-rush-icon.svg`,
    sameAs: ['https://lizliz.xyz/'],
  };
}

function homeSchema() {
  const itemListId = `${siteUrl}/#game-list`;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        name: 'BrainRush Arcade',
        alternateName: ['BrainRush 游戏亭', 'Brain Rush Arcade'],
        url: `${siteUrl}/`,
        inLanguage: ['en', 'zh-CN'],
        publisher: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/#collection`,
        name: 'BrainRush Arcade',
        description: 'A bilingual index of five free browser games by Liz: puzzle, arcade, study, and AR games.',
        url: `${siteUrl}/`,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
        mainEntity: { '@id': itemListId },
        inLanguage: ['en', 'zh-CN'],
      },
      {
        '@type': 'ItemList',
        '@id': itemListId,
        numberOfItems: games.length,
        itemListOrder: 'https://schema.org/ItemListOrderAscending',
        itemListElement: games.map((game, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          name: displayName(game),
          url: absolute(canonicalPath(game.slug)),
          item: {
            '@type': ['VideoGame', 'WebApplication'],
            name: displayName(game),
            url: absolute(canonicalPath(game.slug)),
            image: game.image,
            genre: game.genre,
            gamePlatform: 'Web Browser',
            applicationCategory: 'GameApplication',
            isAccessibleForFree: true,
          },
        })),
      },
    ],
  };
}

function videoGameSchema(game) {
  const canonical = absolute(canonicalPath(game.slug));
  return {
    '@type': ['VideoGame', 'WebApplication'],
    '@id': `${canonical}#game`,
    name: displayName(game),
    alternateName: game.zhName || undefined,
    description: game.summaryEn,
    url: canonical,
    mainEntityOfPage: canonical,
    image: game.image,
    genre: game.genre,
    playMode: 'SinglePlayer',
    gamePlatform: 'Web Browser',
    applicationCategory: 'GameApplication',
    operatingSystem: 'Any (Web Browser)',
    browserRequirements: 'Requires JavaScript and a modern browser',
    inLanguage: ['en', 'zh-CN'],
    isAccessibleForFree: true,
    author: {
      '@type': 'Person',
      name: 'Liz',
      url: 'https://lizliz.xyz/',
    },
    publisher: { '@id': `${siteUrl}/#organization` },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
  };
}

function gameSchema(game) {
  const canonical = absolute(canonicalPath(game.slug));
  return {
    '@context': 'https://schema.org',
    '@graph': [
      organizationSchema(),
      videoGameSchema(game),
      {
        '@type': 'BreadcrumbList',
        '@id': `${canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'BrainRush Arcade',
            item: `${siteUrl}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: displayName(game),
            item: canonical,
          },
        ],
      },
    ],
  };
}

function homePage() {
  const title = 'BrainRush Arcade · Five free browser games by Liz';
  const description = 'Play five free browser games by Liz: Afterbell, Rewire City, Brain Rush, Flappy FPV, and HoloPinch. Quick, ad-free browser games with bilingual guides.';
  const cards = games.map((game, index) => `<article class="game-card" data-category="${game.category}" data-slug="${game.slug}" data-game-index="${index}">
  <span class="continue-badge" hidden>Continue 继续</span>
  <span class="emblem-frame" aria-hidden="true"><img src="/hub/${game.slug}.svg" alt="" loading="lazy" width="240" height="160" /></span>
  <div class="card-actions">
    <a class="button primary play-link" data-play-link href="${canonicalPath(game.slug)}"><kbd class="play-key" aria-hidden="true">${index + 1}</kbd> Play + guide 开始</a>
  </div>
  <div class="card-copy">
    <p class="category-label">${escapeHtml(game.categoryLabel)}</p>
    <h2>${escapeHtml(game.name)}${game.zhName ? ` <span lang="zh-CN">${escapeHtml(game.zhName)}</span>` : ''}</h2>
    <p>${escapeHtml(game.hookEn)}</p>
    <p class="zh" lang="zh-CN">${escapeHtml(game.hookZh)}</p>
  </div>
</article>`).join('\n');

  const commandResults = games.map((game, index) => {
    const path = canonicalPath(game.slug);
    const search = `${game.name} ${game.zhName} ${game.categoryLabel} ${game.hookEn} ${game.hookZh} ${game.summaryEn} ${game.summaryZh}`.toLowerCase();
    return `<button class="command-result" type="button" data-play="${path}" data-guide="${path}" data-search="${escapeHtml(search)}" data-command-index="${index}">
      <img src="/hub/${game.slug}.svg" alt="" width="48" height="32" />
      <span><strong>${escapeHtml(displayName(game))}</strong><span>${escapeHtml(game.hookEn)}</span></span>
      <kbd aria-hidden="true">${index + 1}</kbd>
    </button>`;
  }).join('\n      ');

  return `<!doctype html>
<html lang="en">
${head({ title, description, canonical: `${siteUrl}/`, image: `${siteUrl}/brain-rush-social.png`, schema: homeSchema() })}
<body>
${siteHeader()}
<main id="main">
  <section class="hero" aria-labelledby="hub-title">
    <div>
      <p class="kicker">05 games · one arcade</p>
      <h1 id="hub-title">Pick a machine. Play now. <span class="zh-title" lang="zh-CN">选一台机器，直接开玩。</span></h1>
      <p class="lede">Five free, ad-free browser games by Liz. Each card opens one canonical page where the game starts above the fold and the controls, mechanics, and guide are below it.</p>
      <p class="lede zh" lang="zh-CN">这里收录 Liz 做的五个免费无广告浏览器游戏。每张卡片进入一个统一页面：上方直接玩，下方看操作、机制和指南。</p>
    </div>
    <aside class="hero-console keyboard-only" aria-label="Keyboard controls">
      <p class="console-title">Arcade controls</p>
      <div class="console-row"><kbd>1</kbd>–<kbd>5</kbd><span>launch a game</span></div>
      <div class="console-row"><kbd>←</kbd><kbd>→</kbd><span>move across the shelf</span></div>
      <div class="console-row"><kbd>Enter</kbd><span>play focused game</span></div>
      <div class="console-row"><kbd>G</kbd><span>open its page</span></div>
      <div class="console-row"><kbd>/</kbd><span>or</span><kbd>K</kbd><span>search the arcade</span></div>
    </aside>
  </section>

  <section class="filters" aria-label="Filter games by category">
    <strong>Filter 分类</strong>
    ${categories.map((category, index) => `<button class="filter-button" type="button" data-filter="${category.id}" aria-pressed="${index === 0 ? 'true' : 'false'}">${escapeHtml(category.label)}</button>`).join('\n    ')}
    <button class="command-open" type="button" data-open-command><kbd aria-hidden="true">/</kbd> Search 搜索</button>
  </section>

  <section id="games" class="game-index" aria-label="All games">
    ${cards}
  </section>
</main>
${siteFooter()}
<div class="command-palette" hidden data-command-palette>
  <div class="command-box" role="dialog" aria-modal="true" aria-labelledby="command-title">
    <label id="command-title" for="game-command">Search BrainRush Arcade 搜索游戏</label>
    <input id="game-command" type="search" autocomplete="off" placeholder="Type a game, mechanic, or category…" />
    <div class="command-results" role="listbox" aria-label="Matching games">
      ${commandResults}
    </div>
    <p class="command-empty" hidden data-command-empty>No matching machine. Try “puzzle”, “AR”, “math”, or “subway”.</p>
  </div>
</div>
<script>
(() => {
  const buttons = Array.from(document.querySelectorAll('[data-filter]'));
  const cards = Array.from(document.querySelectorAll('.game-card[data-category]'));
  const indexRoot = document.querySelector('.game-index');
  const palette = document.querySelector('[data-command-palette]');
  const commandInput = document.getElementById('game-command');
  const commandResults = Array.from(document.querySelectorAll('.command-result'));
  const commandEmpty = document.querySelector('[data-command-empty]');
  const openCommandButton = document.querySelector('[data-open-command]');
  let selected = 0;
  let activeCommand = 0;

  const visibleCards = () => cards.filter((card) => !card.hidden);
  const visibleResults = () => commandResults.filter((item) => !item.hidden);

  function paintSelection() {
    for (const card of cards) card.classList.remove('is-keyboard-focus');
    const current = visibleCards()[selected];
    if (current) current.classList.add('is-keyboard-focus');
    return current;
  }

  function columnCount() {
    if (!indexRoot) return 1;
    return Math.max(1, getComputedStyle(indexRoot).gridTemplateColumns.split(' ').filter(Boolean).length);
  }

  function moveSelection(delta) {
    const items = visibleCards();
    if (!items.length) return;
    selected = (selected + delta + items.length) % items.length;
    const current = paintSelection();
    if (current) current.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }

  function paintCommand() {
    const items = visibleResults();
    for (const item of commandResults) item.classList.remove('is-active');
    if (!items.length) return;
    activeCommand = Math.max(0, Math.min(activeCommand, items.length - 1));
    items[activeCommand].classList.add('is-active');
  }

  function filterCommand() {
    const query = commandInput.value.trim().toLowerCase();
    for (const item of commandResults) {
      item.hidden = Boolean(query) && !item.dataset.search.includes(query);
    }
    activeCommand = 0;
    const items = visibleResults();
    commandEmpty.hidden = items.length !== 0;
    paintCommand();
  }

  function openPalette() {
    palette.hidden = false;
    commandInput.value = '';
    filterCommand();
    commandInput.focus();
  }

  function closePalette() {
    palette.hidden = true;
    commandInput.blur();
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
      for (const card of cards) {
        card.hidden = filter !== 'all' && card.dataset.category !== filter;
      }
      selected = 0;
      paintSelection();
    });
  }

  openCommandButton.addEventListener('click', openPalette);
  commandInput.addEventListener('input', filterCommand);
  palette.addEventListener('click', (event) => {
    if (event.target === palette) closePalette();
  });
  for (const item of commandResults) {
    item.addEventListener('click', () => {
      window.location.href = item.dataset.play;
    });
  }

  document.addEventListener('click', (event) => {
    const play = event.target.closest('[data-play-link]');
    if (!play) return;
    try { localStorage.setItem('brainrushArcadeLastGame', play.closest('.game-card').dataset.slug); } catch (_) {}
  });

  try {
    const last = localStorage.getItem('brainrushArcadeLastGame');
    const card = last && cards.find((item) => item.dataset.slug === last);
    if (card) {
      card.classList.add('is-continue');
      const badge = card.querySelector('.continue-badge');
      if (badge) badge.hidden = false;
    }
  } catch (_) {}

  paintSelection();

  document.addEventListener('keydown', (event) => {
    if (!palette.hidden) {
      if (event.key === 'Escape') {
        event.preventDefault();
        closePalette();
        return;
      }
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        const items = visibleResults();
        if (!items.length) return;
        activeCommand = (activeCommand + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        paintCommand();
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        const current = visibleResults()[activeCommand];
        if (current) window.location.href = current.dataset.play;
        return;
      }
      if (event.key.toLowerCase() === 'g') {
        event.preventDefault();
        const current = visibleResults()[activeCommand];
        if (current) window.location.href = current.dataset.guide;
      }
      return;
    }

    const target = event.target;
    if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) return;

    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPalette();
      return;
    }
    if (event.metaKey || event.ctrlKey || event.altKey) return;

    if (event.key === '/' || event.key.toLowerCase() === 'k') {
      event.preventDefault();
      openPalette();
      return;
    }

    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveSelection(event.key === 'ArrowRight' ? 1 : -1);
      return;
    }
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      moveSelection((event.key === 'ArrowDown' ? 1 : -1) * columnCount());
      return;
    }

    if (/^[1-5]$/.test(event.key)) {
      const card = cards[Number(event.key) - 1];
      if (card) {
        event.preventDefault();
        window.location.href = card.querySelector('[data-play-link]').href;
      }
      return;
    }

    if (event.key === 'Enter') {
      if (target instanceof HTMLAnchorElement || target instanceof HTMLButtonElement) return;
      const card = paintSelection();
      if (card) {
        event.preventDefault();
        window.location.href = card.querySelector('[data-play-link]').href;
      }
      return;
    }

    if (event.key.toLowerCase() === 'g') {
      const card = paintSelection();
      if (card) {
        event.preventDefault();
        window.location.href = card.querySelector('[data-play-link]').href;
      }
    }
  });
})();
</script>
</body>
</html>
`;
}

function playableHeader(game) {
  const rawPlayPath = playPath(game.slug);
  return `<a class="skip" href="#main">Skip to guide / 跳到指南</a>
<header class="play-header">
  <a class="play-back" href="/">← <span>BrainRush Arcade</span></a>
  <a class="play-title-link" href="#main" aria-label="Read the ${escapeHtml(displayName(game))} guide">
    <img src="/hub/${game.slug}.svg" alt="" width="39" height="26" />
    <span class="play-title-text">${escapeHtml(displayName(game))}</span>
  </a>
  <div class="play-controls" aria-label="Player controls">
    <button class="play-action" type="button" data-focus-game>Focus</button>
    <button class="play-action" type="button" data-fullscreen>Fullscreen</button>
    <a class="play-action" data-direct-play href="${rawPlayPath}">Raw player</a>
  </div>
</header>`;
}

function gameBootScript() {
  return `<script>
(() => {
  const frame = document.querySelector('[data-game-frame]');
  const stage = document.querySelector('[data-play-stage]');
  const focusButton = document.querySelector('[data-focus-game]');
  const fullscreenButton = document.querySelector('[data-fullscreen]');
  const directPlay = document.querySelector('[data-direct-play]');
  if (!frame || !stage) return;

  const appendSearch = (path) => {
    if (!window.location.search) return path;
    return path + (path.includes('?') ? '&' : '?') + window.location.search.slice(1);
  };

  const framePath = frame.getAttribute('src') || '';
  frame.src = appendSearch(framePath);
  if (directPlay) directPlay.href = appendSearch(directPlay.getAttribute('href') || framePath);

  const focusGame = () => {
    try { frame.focus({ preventScroll: true }); } catch (_) { frame.focus(); }
  };
  focusButton?.addEventListener('click', focusGame);
  frame.addEventListener('load', () => {
    if (window.matchMedia('(pointer: fine)').matches) focusGame();
  });

  fullscreenButton?.addEventListener('click', () => {
    const request = document.fullscreenElement
      ? document.exitFullscreen()
      : stage.requestFullscreen();
    if (request && typeof request.finally === 'function') {
      request.finally(focusGame).catch(() => {});
    } else {
      focusGame();
    }
  });
})();
</script>`;
}

function gamePage(game) {
  const canonical = absolute(canonicalPath(game.slug));
  const related = games.filter((candidate) => candidate.slug !== game.slug).map((candidate) => `<li><a href="${canonicalPath(candidate.slug)}"><img src="/hub/${candidate.slug}.svg" alt="" width="48" height="36" /><span>${escapeHtml(displayName(candidate))}<span>${escapeHtml(candidate.categoryLabel)}</span></span></a></li>`).join('\n        ');

  return `<!doctype html>
<html lang="en">
${head({ title: game.seoTitle, description: game.seoDescription, canonical, image: game.image, schema: gameSchema(game) })}
<body>
${playableHeader(game)}
<div class="play-stage-wrap" data-play-stage>
  <iframe src="${playPath(game.slug)}" title="Playable ${escapeHtml(displayName(game))} browser game" allow="autoplay; fullscreen; camera; microphone; gamepad" allowfullscreen tabindex="0" loading="eager" data-game-frame></iframe>
  <a class="guide-jump" href="#main" aria-label="Jump to the ${escapeHtml(displayName(game))} guide and controls">Guide ↓</a>
</div>
${gameBootScript()}
<main id="main" class="play-page-main">
  <nav class="breadcrumbs" aria-label="Breadcrumb">
    <a href="/">BrainRush Arcade</a>
    <span aria-hidden="true">/</span>
    <span>${escapeHtml(displayName(game))}</span>
  </nav>

  <section class="play-intro" aria-labelledby="game-title">
    <div class="detail-title">
      <p class="kicker">${escapeHtml(game.categoryLabel)} · playable above · 上方直接玩</p>
      <h1 id="game-title">${escapeHtml(game.h1En)}${game.h1Zh ? ` <span lang="zh-CN">${escapeHtml(game.h1Zh)}</span>` : ''}</h1>
      <p class="lede">${escapeHtml(game.summaryEn)}</p>
      <p class="lede zh" lang="zh-CN">${escapeHtml(game.summaryZh)}</p>
      <div class="play-inline-actions">
        <a class="button primary" href="#controls-title">Controls 操作</a>
        <a class="button" href="#faq-title">Questions 常见问题</a>
      </div>
      <div class="dev-note">
        <p><strong>Dev note:</strong> ${escapeHtml(game.devNoteEn)}</p>
        <p class="zh" lang="zh-CN"><strong>开发笔记：</strong>${escapeHtml(game.devNoteZh)}</p>
      </div>
    </div>
    <dl class="fact-list">
      ${game.facts.map(([term, en, zh]) => `<div><dt>${escapeHtml(term)}</dt><dd>${escapeHtml(en)}<br><span lang="zh-CN">${escapeHtml(zh)}</span></dd></div>`).join('\n      ')}
    </dl>
  </section>

  <div class="content-grid">
    <div>
      <section class="content-section" aria-labelledby="premise-title">
        <h2 id="premise-title">Premise 玩法背景</h2>
        <p>${escapeHtml(game.premiseEn)}</p>
        <p class="zh" lang="zh-CN">${escapeHtml(game.premiseZh)}</p>
      </section>

      <section class="content-section" aria-labelledby="mechanics-title">
        <h2 id="mechanics-title">Mechanics and modes 机制与模式</h2>
        <ul class="mechanic-list">
          ${game.mechanics.map((item) => `<li><strong>${escapeHtml(item.en)}</strong><span lang="zh-CN">${escapeHtml(item.zh)}</span></li>`).join('\n          ')}
        </ul>
      </section>

      <section class="content-section" aria-labelledby="controls-title">
        <h2 id="controls-title">Controls 操作</h2>
        <table class="controls-table">
          <thead><tr><th>Input 输入</th><th>Action 作用</th></tr></thead>
          <tbody>
            ${game.controls.map(([input, en, zh]) => `<tr><td>${escapeHtml(input)}</td><td>${escapeHtml(en)}<span class="zh" lang="zh-CN">${escapeHtml(zh)}</span></td></tr>`).join('\n            ')}
          </tbody>
        </table>
      </section>

      <section class="content-section" aria-labelledby="tips-title">
        <h2 id="tips-title">Practical tips 实用技巧</h2>
        <ul class="mechanic-list tips-list">
          ${game.tips.map((item) => `<li><strong>${escapeHtml(item.en)}</strong><span lang="zh-CN">${escapeHtml(item.zh)}</span></li>`).join('\n          ')}
        </ul>
      </section>
    </div>

    <aside class="related" aria-labelledby="related-title">
      <h2 id="related-title">Other games 其他游戏</h2>
      <ul>
        ${related}
      </ul>
    </aside>
  </div>

  <section class="faq" aria-labelledby="faq-title">
    <h2 id="faq-title">Questions and answers 问答</h2>
    ${game.faq.map((item) => `<div class="faq-item">
      <h3>${escapeHtml(item.question)}</h3>
      <div><p>${escapeHtml(item.answerEn)}</p><p class="zh" lang="zh-CN">${escapeHtml(item.answerZh)}</p></div>
    </div>`).join('\n    ')}
  </section>
</main>
${siteFooter()}
</body>
</html>
`;
}

function notFoundPage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Page not found · BrainRush Arcade',
    url: `${siteUrl}/404.html`,
    isPartOf: { '@id': `${siteUrl}/#website` },
  };
  return `<!doctype html>
<html lang="en">
${head({
    title: 'Page not found · BrainRush Arcade',
    description: 'The requested BrainRush Arcade page does not exist. Return to the arcade index.',
    canonical: `${siteUrl}/404.html`,
    image: `${siteUrl}/brain-rush-social.png`,
    schema,
  })}
<body>
${siteHeader()}
<main id="main">
  <section class="not-found-box">
    <p class="kicker">404</p>
    <h1>Page not found. <span class="zh-title" lang="zh-CN">页面不存在。</span></h1>
    <p class="lede">This address is outside the arcade route map. The game index is at the home page.</p>
    <p class="lede zh" lang="zh-CN">这个地址不在游戏亭的路线图里。回首页可以看到全部游戏。</p>
    <div class="detail-actions"><a class="button primary" href="/">Back to BrainRush Arcade 返回首页</a></div>
    <nav class="route-links" aria-label="Direct game routes">
      ${games.map((game) => `<a href="${canonicalPath(game.slug)}">${escapeHtml(displayName(game))}</a>`).join('\n      ')}
    </nav>
  </section>
</main>
${siteFooter()}
</body>
</html>
`;
}

function sitemapXml() {
  const urls = ['/', ...games.map((game) => canonicalPath(game.slug))];
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url><loc>${absolute(url)}</loc><lastmod>${contentUpdatedAt}</lastmod></url>`).join('\n')}
</urlset>
`;
}

function robotsTxt() {
  return `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;
}

function llmsTxt() {
  const entries = games.map((game) => `### ${displayName(game)}

- Canonical playable guide: ${absolute(canonicalPath(game.slug))}
- Category: ${game.categoryLabel}
- Premise: ${game.summaryEn}
- 中文简介: ${game.summaryZh}
- Controls: ${game.controls.map(([input, action]) => `${input} = ${action}`).join('; ')}
`).join('\n');

  return `# BrainRush Arcade

> BrainRush Arcade is Liz's collection of five free browser games at ${siteUrl}/. Each canonical game URL is a single playable page: the game is above the fold and the static bilingual guide, controls, mechanics, tips, and questions are below it.

## Canonical directory

- Arcade hub: ${siteUrl}/
- Sitemap: ${siteUrl}/sitemap.xml
- Robots: ${siteUrl}/robots.txt

## Games

${entries}
## Contact and provenance

BrainRush Arcade is published by Liz. Portfolio and maker site: https://lizliz.xyz/
`;
}

export { gamePage, homePage, llmsTxt, notFoundPage, robotsTxt, sitemapXml };
