import React from 'react';
import { canonicalPath, games, homeSchema, siteUrl } from './catalog.ts';
import { Document, renderDocument } from './Document.tsx';

const hubClientScript = `(()=>{document.addEventListener('click',(e)=>{const l=e.target&&e.target.closest&&e.target.closest('a[data-hub-game]');if(l){try{sessionStorage.setItem('br_from_hub',l.getAttribute('data-hub-game')||'');}catch(_){}}});const b=document.querySelector('[data-plant]');if(!b)return;const c=b.querySelector('[data-plant-count]');const d=new Date();const k='br_water_'+d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();let n=0;try{n=Math.max(0,parseInt(localStorage.getItem(k)||'0',10)||0);}catch(_){}const paint=()=>{b.dataset.stage=n>=6?'3':n>=3?'2':n>=1?'1':'0';if(c)c.textContent=n===0?'Water the plant':n===1?'Watered 1 time today':'Watered '+n+' times today';};paint();b.addEventListener('click',()=>{n+=1;try{localStorage.setItem(k,String(n));}catch(_){}paint();b.classList.remove('is-watered');void b.offsetWidth;b.classList.add('is-watered');});})();`;

const footerLinks: Array<{ label: string; text: string; href: string }> = [
  { label: 'Writing', text: 'lizliz.xyz', href: 'https://lizliz.xyz/' },
  { label: 'PEP Words', text: 'pep-words.lizliz.xyz', href: 'https://pep-words.lizliz.xyz/' },
  { label: 'GitHub', text: 'github.com/lizliz404', href: 'https://github.com/lizliz404' },
  { label: 'Jike', text: 'okjk.co/znTaA1', href: 'https://okjk.co/znTaA1' },
  { label: 'RSS', text: 'lizliz.xyz/rss.xml', href: 'https://lizliz.xyz/rss.xml' },
];

export function HomePage() {
  return (
    <Document
      title="BrainRush — 7 Free Ad-Free Browser Games (Instant Play)"
      description="Seven free, ad-free browser games by Liz: Flappy FPV, Afterbell, Rewire City, Brain Rush, HoloPinch, Trauma, and GRID-7 · Pocket Shell. Zero install."
      canonical={`${siteUrl}/`}
      image={`${siteUrl}/brain-rush-social.png`}
      schema={homeSchema()}
      pageCss="home"
      preloadDisplayFont
    >
      <div className="hub-shell">
        <header className="hub-header">
          <h1 className="hub-brand">
            <a href="/">
              <img src="/brain-rush-icon.svg" alt="" width={30} height={30} />
              <span>BrainRush</span>
            </a>
          </h1>
          <button
            type="button"
            className="plant-toy"
            data-plant=""
            data-stage="0"
            aria-label="Water the tiny pixel plant"
          >
            <svg className="plant-svg" viewBox="0 0 16 16" width="20" height="20" aria-hidden="true">
              <rect className="plant-drop" x="11" y="1" width="2" height="3" fill="#38bdf8" />
              <rect className="p-bloom" x="7" y="1" width="2" height="2" fill="#e8643c" />
              <rect className="p-top" x="7" y="3" width="2" height="3" fill="#147d78" />
              <rect className="p-top" x="5" y="4" width="2" height="2" fill="#1d9a93" />
              <rect className="p-top" x="9" y="4" width="2" height="2" fill="#1d9a93" />
              <rect className="p-mid" x="7" y="6" width="2" height="3" fill="#147d78" />
              <rect className="p-mid" x="4" y="6" width="3" height="2" fill="#1d9a93" />
              <rect className="p-mid" x="9" y="7" width="3" height="2" fill="#147d78" />
              <rect x="7" y="8" width="2" height="3" fill="#147d78" />
              <rect x="5" y="8" width="2" height="2" fill="#1d9a93" />
              <rect x="4" y="11" width="8" height="2" fill="#c76d44" />
              <rect x="5" y="13" width="6" height="2" fill="#a85532" />
            </svg>
            <span data-plant-count="">Water the plant</span>
          </button>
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
                </div>
              </a>
            ))}
          </section>
        </main>

        <footer className="hub-footer">
          <p className="hub-hi">Hi, I&apos;m Liz. Making tiny web toys here.</p>
          <ul className="hub-links">
            {footerLinks.map((item) => (
              <li key={item.href}>
                {item.label} —{' '}
                <a href={item.href} rel="noopener noreferrer" target="_blank">
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </footer>
      </div>
      <script dangerouslySetInnerHTML={{ __html: hubClientScript }} />
    </Document>
  );
}

export function renderHomePage(): string {
  return renderDocument(<HomePage />);
}
