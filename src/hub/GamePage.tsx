import React from 'react';
import {
  absolute,
  canonicalPath,
  type GameEntry,
  games,
  gameSchema,
  playPath,
} from './catalog.ts';
import { Document, HubFooter, renderDocument } from './Document.tsx';

function gameBootScript(slug: string): string {
  return `(() => {
  const slug = ${JSON.stringify(slug)};
  const frame = document.querySelector('[data-game-frame]');
  if (frame) {
    if (window.location.search) {
      const src = frame.getAttribute('src') || '';
      frame.src = src + (src.includes('?') ? '&' : '?') + window.location.search.slice(1);
    }
    frame.addEventListener('load', () => {
      if (window.matchMedia('(pointer: fine)').matches) {
        try { frame.focus({ preventScroll: true }); } catch (_) { frame.focus(); }
      }
    });
  }
  const back = document.querySelector('.br-back');
  if (!back) return;
  let fromHub = false;
  try {
    if (sessionStorage.getItem('br_from_hub') === slug) {
      fromHub = true;
      sessionStorage.removeItem('br_from_hub');
    }
  } catch (_) {}
  if (!fromHub && document.referrer) {
    try {
      const ref = new URL(document.referrer);
      if (ref.origin === window.location.origin && (ref.pathname === '/' || ref.pathname === '/index.html')) {
        fromHub = true;
      }
    } catch (_) {}
  }
  if (fromHub) back.hidden = false;
  const disclosure = document.querySelector('.guide-disclosure');
  if (disclosure) {
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && disclosure.hasAttribute('open')) {
        disclosure.removeAttribute('open');
      }
    });
  }
})();`;
}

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
      bodyClass="is-game-page"
    >
      <section className="game-stage" data-game-slug={game.slug} aria-label={`Play ${game.cardTitle}`}>
        <a href="/" className="br-back" aria-label="All games" hidden>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M12.5 8H3.5M7.5 4L3.5 8l4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
        <iframe
          className="game-frame"
          src={playPath(game.slug)}
          title={game.cardTitle}
          allow="autoplay; fullscreen; camera; microphone; gamepad"
          allowFullScreen
          loading="eager"
          data-game-frame
        />
      </section>

      <script dangerouslySetInnerHTML={{ __html: gameBootScript(game.slug) }} />

      <details className="guide-disclosure">
        <summary className="guide-trigger" aria-label={`About ${game.cardTitle}`} title={`About ${game.cardTitle}`}>
          <span aria-hidden="true">i</span>
        </summary>
        <div className="guide-drawer">
          <div className="guide-shell">
            <main id="guide">
          <nav className="guide-crumb" aria-label="Breadcrumb">
            <a href="/">BrainRush</a>
            <span aria-hidden="true">/</span>
            <span>{game.cardTitle}</span>
          </nav>

          <header className="guide-hero">
            <h1 id="game-title">
              {game.h1En}
              {game.h1Zh ? (
                <span className="guide-h1-zh" lang="zh-CN">
                  {game.h1Zh}
                </span>
              ) : null}
            </h1>
            <p className="guide-lede">{game.summaryEn}</p>
            <p className="guide-zh" lang="zh-CN">
              {game.summaryZh}
            </p>
            <dl className="guide-facts">
              {game.facts.map(([term, en, zh]) => (
                <div key={term}>
                  <dt>{term}</dt>
                  <dd>
                    {en}
                    <span lang="zh-CN">{zh}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </header>

          <div className="guide-grid">
            <div>
              <section className="guide-section" aria-labelledby="premise-title">
                <h2 id="premise-title">Premise</h2>
                <p>{game.premiseEn}</p>
                <p className="guide-zh" lang="zh-CN">
                  {game.premiseZh}
                </p>
              </section>

              <section className="guide-section" aria-labelledby="mechanics-title">
                <h2 id="mechanics-title">How it plays</h2>
                <ul className="guide-list">
                  {game.mechanics.map((item) => (
                    <li key={item.en}>
                      <strong>{item.en}</strong>
                      <span lang="zh-CN">{item.zh}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="guide-section" aria-labelledby="controls-title">
                <h2 id="controls-title">Controls</h2>
                <table className="controls-table">
                  <thead>
                    <tr>
                      <th>Input</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {game.controls.map(([input, en, zh]) => (
                      <tr key={input}>
                        <td>{input}</td>
                        <td>
                          {en}
                          <span lang="zh-CN">{zh}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>

              <section className="guide-section" aria-labelledby="tips-title">
                <h2 id="tips-title">Tips</h2>
                <ul className="guide-list">
                  {game.tips.map((item) => (
                    <li key={item.en}>
                      <strong>{item.en}</strong>
                      <span lang="zh-CN">{item.zh}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="guide-section" aria-labelledby="note-title">
                <h2 id="note-title">Developer note</h2>
                <div className="guide-note">
                  <p>{game.devNoteEn}</p>
                  <p className="guide-zh" lang="zh-CN">
                    {game.devNoteZh}
                  </p>
                </div>
              </section>

              <section className="guide-section" aria-labelledby="faq-title">
                <h2 id="faq-title">Questions</h2>
                <div className="guide-faq">
                  {game.faq.map((item) => (
                    <div key={item.question}>
                      <h3>{item.question}</h3>
                      <p>{item.answerEn}</p>
                      <p className="guide-zh" lang="zh-CN">
                        {item.answerZh}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <aside className="guide-related" aria-labelledby="related-title">
              <h2 id="related-title">More games</h2>
              <ul>
                {relatedGames.map((candidate) => (
                  <li key={candidate.slug}>
                    <a href={canonicalPath(candidate.slug)}>
                      <strong>{candidate.cardTitle}</strong>
                      <span>{candidate.cardDescription}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
            </main>

            <HubFooter />
          </div>
        </div>
      </details>
    </Document>
  );
}

export function renderGamePage(game: GameEntry): string {
  return renderDocument(<GamePage game={game} />);
}
