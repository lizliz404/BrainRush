import React from 'react';
import {
  absolute,
  canonicalPath,
  type GameEntry,
  gameMarkdownPath,
  gameSchema,
  playPath,
} from './catalog.ts';
import { Document, minifyCss, renderDocument } from './Document.tsx';

const gameBootScript = `(()=>{const f=document.querySelector('[data-game-frame]');if(!f)return;if(location.search){const s=f.getAttribute('src')||'';f.src=s+(s.includes('?')?'&':'?')+location.search.slice(1);}f.addEventListener('load',()=>{if(matchMedia('(pointer: fine)').matches){try{f.focus({preventScroll:true});}catch(_){f.focus();}}});const k=new Set([' ','Spacebar','ArrowDown','ArrowUp','PageDown','PageUp']);addEventListener('keydown',(e)=>{if(k.has(e.key)||e.code==='Space')e.preventDefault();},{passive:false});})();`;

const rushThemeBootScript = `<script>(function(){try{var bg='#070B18',dot='#38BDF8',t=localStorage.getItem('brainrush_theme');if(t==='paper'||t==='day'||t==='light'){bg='#F4F1E8';dot='#2563EB';}else if(t==='espresso'){bg='#16100B';dot='#F5C542';}else if(t==='neon'||t==='cyber'){bg='#080514';dot='#22D3EE';}else if(!t){var raw=localStorage.getItem('brainRushProgress_v2');if(raw){var w=JSON.parse(raw).selectedWorld;if(w==='paper'){bg='#F4F1E8';dot='#2563EB';}else if(w==='espresso'){bg='#16100B';dot='#F5C542';}else if(w==='neon'){bg='#080514';dot='#22D3EE';}}}var s=document.documentElement.style;s.setProperty('--br-boot-bg',bg);s.setProperty('--br-boot-dot',dot);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',bg);}catch(_){}})();</script>`;

const rushBootCss = minifyCss(`
:root { --br-boot-bg: #070B18; --br-boot-dot: #38BDF8; }
html, body { margin: 0; padding: 0; width: 100%; height: 100%; overflow: hidden; background: var(--br-boot-bg); }
.br-boot {
  position: fixed;
  inset: 0;
  display: grid;
  place-items: center;
  background: var(--br-boot-bg);
}
.game-boot-dot { width: 8px; height: 8px; border-radius: 50%; background: var(--br-boot-dot); opacity: 0.45; animation: br-dot-pulse 1.4s cubic-bezier(0.23, 1, 0.32, 1) infinite; }
.br-boot-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.br-noscript { max-width: 520px; margin: 24vh auto 0; padding: 0 24px; color: #334155; font: 15px/1.7 system-ui, sans-serif; }
.br-noscript a { color: #2563eb; }
@keyframes br-dot-pulse { 0%, 100% { transform: scale(0.85); opacity: 0.32; } 55% { transform: scale(1); opacity: 0.72; } }
@media (prefers-reduced-motion: reduce) { .game-boot-dot { animation: none; opacity: 0.6; } }
`);

export interface GamePageProps {
  game: GameEntry;
}

export function GamePage({ game }: GamePageProps) {
  const canonical = absolute(canonicalPath(game.slug));

  return (
    <Document
      title={game.seoTitle}
      description={game.seoDescription}
      canonical={canonical}
      image={game.image}
      schema={gameSchema(game)}
      themeColor={game.themeColor}
      icons={game.icons}
      markdownAlternate={gameMarkdownPath(game.slug)}
      pageCss="game"
      bodyClass="is-game-page"
    >
      <h1 className="sr-only">
        {game.cardTitle}
        {game.zhName ? ` · ${game.zhName}` : ''}
      </h1>
      <section className="game-stage" data-game-slug={game.slug} aria-label={`Play ${game.cardTitle}`}>
        <iframe
          className="game-frame"
          src={playPath(game.slug)}
          title={game.cardTitle}
          allow="autoplay; fullscreen; camera; microphone; gamepad"
          allowFullScreen
          loading="eager"
          data-game-frame
        />
        {game.mount === 'composed' ? (
          <div className="game-boot" aria-hidden="true">
            <span className="game-boot-dot" />
          </div>
        ) : null}
      </section>
      <script dangerouslySetInnerHTML={{ __html: gameBootScript }} />
    </Document>
  );
}

export function renderGamePage(game: GameEntry): string {
  return renderDocument(<GamePage game={game} />);
}

export function RushDirectPage({ game }: GamePageProps) {
  const canonical = absolute(canonicalPath(game.slug));

  return (
    <Document
      title={game.seoTitle}
      description={game.seoDescription}
      canonical={canonical}
      image={game.image}
      schema={gameSchema(game)}
      themeColor={game.themeColor}
      icons={game.icons}
      viewport="width=device-width, initial-scale=1.0, viewport-fit=cover"
      markdownAlternate={gameMarkdownPath(game.slug)}
      inlineCss={rushBootCss}
    >
      <h1 className="br-boot-sr">
        {game.cardTitle}
        {game.zhName ? ` · ${game.zhName}` : ''}
      </h1>
      <div id="root">
        <div className="br-boot" role="status">
          <span className="game-boot-dot" aria-hidden="true" />
          <span className="br-boot-sr">Loading Brain Rush</span>
        </div>
      </div>
      <noscript>
        <div className="br-noscript">
          <p lang="zh-CN">
            {game.summaryZh} <a href="/">BrainRush</a>
          </p>
        </div>
      </noscript>
    </Document>
  );
}

export function renderRushDirectPage(game: GameEntry, runtimeHeadHtml: string): string {
  return renderDocument(<RushDirectPage game={game} />, `${rushThemeBootScript}${runtimeHeadHtml}`);
}
