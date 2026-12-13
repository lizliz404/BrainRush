import React from 'react';
import {
  absolute,
  canonicalPath,
  type GameEntry,
  games,
  gameSchema,
  playPath,
} from './catalog.ts';
import { Document, minifyCss, renderDocument } from './Document.tsx';

const gameBootScript = `(()=>{const f=document.querySelector('[data-game-frame]');if(!f)return;if(location.search){const s=f.getAttribute('src')||'';f.src=s+(s.includes('?')?'&':'?')+location.search.slice(1);}f.addEventListener('load',()=>{if(matchMedia('(pointer: fine)').matches){try{f.focus({preventScroll:true});}catch(_){f.focus();}}});const k=new Set([' ','Spacebar','ArrowDown','ArrowUp','PageDown','PageUp']);addEventListener('keydown',(e)=>{if(scrollY!==0)return;if(!k.has(e.key)&&e.code!=='Space')return;const a=document.getElementById('about');if(a&&document.activeElement&&a.contains(document.activeElement))return;e.preventDefault();},{passive:false});})();`;

const rushBootCss = minifyCss(`
html, body { margin: 0; padding: 0; background: #070b18; }
.br-boot {
  position: fixed;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  background: linear-gradient(180deg, #070b18 0%, #0d152c 58%, #152040 100%);
}
.br-boot-mark { width: 64px; height: 64px; animation: br-boot-breathe 1.9s ease-in-out infinite; }
.br-boot-dot { width: 6px; height: 6px; border-radius: 50%; background: #38bdf8; opacity: 0.5; animation: br-boot-breathe 1.9s ease-in-out infinite; }
.br-boot-sr { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
.br-noscript { max-width: 520px; margin: 24vh auto 0; padding: 0 24px; color: #e2e8f0; font: 15px/1.7 system-ui, sans-serif; }
.br-noscript a { color: #38bdf8; }
@keyframes br-boot-breathe { 0%, 100% { opacity: 0.5; } 50% { opacity: 1; } }
@media (prefers-reduced-motion: reduce) { .br-boot-mark, .br-boot-dot { animation: none; opacity: 0.8; } }
`);

export interface GamePageProps {
  game: GameEntry;
}

export function GamePage({ game }: GamePageProps) {
  const canonical = absolute(canonicalPath(game.slug));
  const relatedGames = games.filter((candidate) => candidate.slug !== game.slug);

  return (
    <Document
      title={game.seoTitle}
      description={game.seoDescription}
      canonical={canonical}
      image={game.image}
      schema={gameSchema(game)}
      pageCss="game"
      bodyClass="is-game-page"
    >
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
        {game.slug === 'pocket' ? (
          <div className="game-boot" aria-hidden="true">
            <p className="game-boot-title">
              GRID-<span>7</span>
            </p>
          </div>
        ) : null}
      </section>

      <script dangerouslySetInnerHTML={{ __html: gameBootScript }} />

      <main className="game-note" id="about">
        <div className="game-note-head">
          <a className="game-note-home" href="/">BrainRush</a>
          <span aria-hidden="true">/</span>
          <h1 id="game-title">
            {game.cardTitle}
            {game.zhName ? (
              <span className="game-note-zh" lang="zh-CN">
                {game.zhName}
              </span>
            ) : null}
          </h1>
        </div>

        <p className="game-note-summary" lang="zh-CN">
          {game.summaryZh}
        </p>

        <nav className="game-note-more" aria-label="More games on BrainRush">
          {relatedGames.map((candidate) => (
            <a key={candidate.slug} href={canonicalPath(candidate.slug)}>
              {candidate.cardTitle}
            </a>
          ))}
        </nav>
      </main>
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
      themeColor="#070b18"
      viewport="width=device-width, initial-scale=1.0, viewport-fit=cover"
      inlineCss={rushBootCss}
    >
      <div id="root">
        <div className="br-boot" role="status">
          <img className="br-boot-mark" src="/brain-rush-icon.svg" width={64} height={64} alt="" />
          <span className="br-boot-dot" aria-hidden="true" />
          <h1 className="br-boot-sr">
            {game.cardTitle}
            {game.zhName ? ` · ${game.zhName}` : ''}
          </h1>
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
  return renderDocument(<RushDirectPage game={game} />, runtimeHeadHtml);
}
