import React from 'react';
import { canonicalPath, games, homeSchema, siteUrl } from './catalog.ts';
import { Document, HubFooter, renderDocument } from './Document.tsx';

const hubOriginScript = `(() => {
  document.addEventListener('click', (event) => {
    const link = event.target && event.target.closest && event.target.closest('a[data-hub-game]');
    if (!link) return;
    try {
      sessionStorage.setItem('br_from_hub', link.getAttribute('data-hub-game') || '');
    } catch (_) {}
  });
})();`;

export function HomePage() {
  return (
    <Document
      title="BrainRush — 7 Free Ad-Free Browser Games (Instant Play)"
      description="Seven free, ad-free browser games by Liz: Flappy FPV, Afterbell, Rewire City, Brain Rush, HoloPinch, Trauma, and GRID-7 · Pocket Shell. Zero install."
      canonical={`${siteUrl}/`}
      image={`${siteUrl}/brain-rush-social.png`}
      schema={homeSchema()}
    >
      <div className="hub-shell">
        <header className="hub-header">
          <h1 className="hub-brand">
            <a href="/">
              <img src="/brain-rush-icon.svg" alt="" width={20} height={20} />
              <span>BrainRush</span>
            </a>
          </h1>
          <p className="hub-tagline">Zero ads, zero login — seven instant browser games by Liz</p>
        </header>

        <main className="hub-main">
          <section className="hub-grid" aria-label="Browser games">
            {games.map((game, index) => (
              <a
                key={game.slug}
                className="game-card"
                href={canonicalPath(game.slug)}
                data-hub-game={game.slug}
              >
                <div className="game-thumb">
                  <img
                    src={game.cardImage}
                    alt={`${game.cardTitle} cover artwork`}
                    width={800}
                    height={420}
                    loading={index === 0 ? 'eager' : 'lazy'}
                    fetchPriority={index === 0 ? 'high' : undefined}
                    decoding="async"
                  />
                </div>
                <div className="game-body">
                  <h2 className="game-title">{game.cardTitle}</h2>
                  <p className="game-desc">{game.cardDescription}</p>
                </div>
              </a>
            ))}
          </section>
        </main>

        <HubFooter />
      </div>
      <script dangerouslySetInnerHTML={{ __html: hubOriginScript }} />
    </Document>
  );
}

export function renderHomePage(): string {
  return renderDocument(<HomePage />);
}
