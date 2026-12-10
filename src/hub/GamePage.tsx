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

function gameBootScript(): string {
  return `(() => {
  const frame = document.querySelector('[data-game-frame]');
  if (!frame) return;
  if (window.location.search) {
    const src = frame.getAttribute('src') || '';
    frame.src = src + (src.includes('?') ? '&' : '?') + window.location.search.slice(1);
  }
  frame.addEventListener('load', () => {
    if (window.matchMedia('(pointer: fine)').matches) {
      try { frame.focus({ preventScroll: true }); } catch (_) { frame.focus(); }
    }
  });
  const scrollKeys = new Set([' ', 'Spacebar', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp']);
  window.addEventListener('keydown', (event) => {
    if (window.scrollY !== 0) return;
    if (!scrollKeys.has(event.key) && event.code !== 'Space') return;
    const guide = document.getElementById('guide');
    if (guide && document.activeElement && guide.contains(document.activeElement)) return;
    event.preventDefault();
  }, { passive: false });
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
            <div className="game-boot-inner">
              <p className="game-boot-title">
                GRID-<span>7</span>
              </p>
              <div className="game-boot-grid">
                {Array.from({ length: 49 }, (_, index) => (
                  <span
                    key={index}
                    style={{ animationDelay: `${((index % 7) + Math.floor(index / 7)) * -42}ms` }}
                  />
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </section>

      <script dangerouslySetInnerHTML={{ __html: gameBootScript() }} />

      <main className="guide-shell machine-only" id="guide" hidden aria-hidden="true">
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
                    </a>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          <HubFooter />
        </main>
    </Document>
  );
}

export function renderGamePage(game: GameEntry): string {
  return renderDocument(<GamePage game={game} />);
}
