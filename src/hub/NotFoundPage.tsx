import React from 'react';
import { canonicalPath, games, notFoundSchema, siteUrl } from './catalog.ts';
import { Document, HubFooter, renderDocument } from './Document.tsx';

export function NotFoundPage() {
  return (
    <Document
      title="Page not found · BrainRush"
      description="This page does not exist on BrainRush. Return to the game index."
      canonical={`${siteUrl}/404.html`}
      image={`${siteUrl}/brain-rush-social.png`}
      schema={notFoundSchema()}
      robots="noindex, follow"
    >
      <div className="hub-shell">
        <header className="hub-header">
          <div className="hub-brand">
            <a href="/">
              <img src="/brain-rush-icon.svg" alt="" width={20} height={20} />
              <span>BrainRush</span>
            </a>
          </div>
          <p className="hub-tagline">Five instant browser games by Liz</p>
        </header>

        <main className="not-found-main">
          <p className="not-found-code">404</p>
          <h1>Page not found</h1>
          <p>This route is not part of BrainRush. Pick one of the five games below or return to the index.</p>
          <nav className="not-found-links" aria-label="BrainRush games">
            <a href="/">All games</a>
            {games.map((game) => (
              <a key={game.slug} href={canonicalPath(game.slug)}>
                {game.cardTitle}
              </a>
            ))}
          </nav>
        </main>

        <HubFooter />
      </div>
    </Document>
  );
}

export function renderNotFoundPage(): string {
  return renderDocument(<NotFoundPage />);
}
