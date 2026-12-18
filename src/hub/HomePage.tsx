import React from 'react';
import { canonicalPath, games, type GameSlug, homeSchema, siteUrl } from './catalog.ts';
import { Document, renderDocument } from './Document.tsx';

const cardTags: Record<GameSlug, Array<{ label: string; color: string }>> = {
  flappy: [
    { label: 'Arcade', color: '#2563eb' },
    { label: '3D', color: '#0ea5e9' },
  ],
  afterbell: [
    { label: 'Puzzle', color: '#147d78' },
    { label: 'Pixel', color: '#d97706' },
  ],
  rewire: [
    { label: 'Physics', color: '#0284c7' },
    { label: 'Puzzle', color: '#147d78' },
  ],
  rush: [
    { label: 'Math', color: '#2563eb' },
    { label: '60s', color: '#e8643c' },
  ],
  holopinch: [
    { label: 'AR Toy', color: '#0d9488' },
    { label: '3D', color: '#0ea5e9' },
  ],
  trauma: [
    { label: 'Story', color: '#b83227' },
    { label: 'Ink', color: '#57534e' },
  ],
  pocket: [
    { label: '3D Toy', color: '#e8643c' },
    { label: 'Physics', color: '#147d78' },
  ],
  paperbag: [
    { label: 'Party', color: '#e8643c' },
    { label: '3D', color: '#16a34a' },
  ],
  sizzle: [
    { label: '3D Toy', color: '#e8532a' },
    { label: 'Physics', color: '#147d78' },
  ],
};

const hubClientScript = `(()=>{document.addEventListener('click',(e)=>{const l=e.target&&e.target.closest&&e.target.closest('a[data-hub-game]');if(l){try{sessionStorage.setItem('br_from_hub',l.getAttribute('data-hub-game')||'');}catch(_){}}});const b=document.querySelector('[data-plant]');if(!b)return;const c=b.querySelector('[data-plant-count]');const d=new Date();const k='br_water_'+d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();let n=0;try{n=Math.max(0,parseInt(localStorage.getItem(k)||'0',10)||0);}catch(_){}const stageOf=(v)=>v>=15?5:v>=10?4:v>=6?3:v>=3?2:v>=1?1:0;const labelOf=(v)=>v===0?'Water the plant':v===1?'1 drop today · waking up':v<3?v+' drops · waking up':v<6?v+' drops · sprouting':v<10?v+' drops · budding':v<15?v+' drops · blooming!':v+' drops · thriving!';const paint=()=>{b.dataset.stage=String(stageOf(n));if(c)c.textContent=labelOf(n);};paint();b.addEventListener('click',()=>{n+=1;try{localStorage.setItem(k,String(n));}catch(_){}paint();b.classList.remove('is-watered');void b.offsetWidth;b.classList.add('is-watered');});})();`;

const footerLinks: Array<{ label: string; text: string; href: string }> = [
  { label: 'Website', text: 'lizliz.xyz', href: 'https://lizliz.xyz/' },
  { label: 'X', text: '@lizliz404', href: 'https://x.com/lizliz404' },
];

function PlantToy() {
  return (
    <button
      type="button"
      className="plant-toy"
      data-plant=""
      data-stage="0"
      aria-label="Water the tiny pixel plant"
    >
      <svg className="plant-svg" viewBox="0 0 32 32" width={78} height={78} aria-hidden="true">
        <rect x="7" y="31" width="18" height="1" fill="#1a1712" opacity="0.1" />

        <g className="plant-stem">
          <rect x="15" y="20" width="2" height="2" fill="#147d78" />
          <rect x="15" y="20" width="1" height="1" fill="#28a99e" />
          <g className="grow g1">
            <rect x="15" y="13" width="2" height="7" fill="#147d78" />
            <rect x="15" y="13" width="1" height="7" fill="#28a99e" />
          </g>
          <g className="grow g2">
            <rect x="16" y="11" width="2" height="4" fill="#147d78" />
            <rect x="16" y="11" width="1" height="4" fill="#28a99e" />
            <rect x="17" y="12" width="1" height="2" fill="#0f5e59" />
          </g>
          <g className="grow g3">
            <rect x="16" y="8" width="2" height="3" fill="#147d78" />
            <rect x="16" y="8" width="1" height="3" fill="#28a99e" />
            <rect x="13" y="11" width="3" height="1" fill="#147d78" />
            <rect x="18" y="12" width="2" height="1" fill="#147d78" />
          </g>
          <g className="grow g5">
            <rect x="18" y="12" width="4" height="1" fill="#147d78" />
            <rect x="21" y="10" width="1" height="2" fill="#147d78" />
            <rect x="22" y="9" width="1" height="1" fill="#147d78" />
          </g>
        </g>

        <g className="plant-leaves">
          <rect x="15" y="18" width="2" height="1" fill="#6ee7b7" />
          <rect x="12" y="19" width="3" height="1" fill="#28a99e" />
          <rect x="13" y="20" width="2" height="1" fill="#147d78" />
          <rect x="17" y="19" width="3" height="1" fill="#28a99e" />
          <rect x="17" y="20" width="2" height="1" fill="#147d78" />
          <g className="grow g1">
            <rect x="10" y="14" width="5" height="1" fill="#28a99e" />
            <rect x="10" y="13" width="2" height="1" fill="#6ee7b7" />
            <rect x="11" y="15" width="4" height="1" fill="#147d78" />
            <rect x="17" y="14" width="5" height="1" fill="#28a99e" />
            <rect x="20" y="13" width="2" height="1" fill="#6ee7b7" />
            <rect x="17" y="15" width="4" height="1" fill="#147d78" />
          </g>
          <g className="grow g2">
            <rect x="12" y="17" width="3" height="1" fill="#147d78" />
            <rect x="6" y="17" width="6" height="1" fill="#28a99e" />
            <rect x="6" y="16" width="2" height="1" fill="#6ee7b7" />
            <rect x="8" y="18" width="5" height="1" fill="#147d78" />
            <rect x="6" y="18" width="2" height="1" fill="#0f5e59" />
            <rect x="17" y="19" width="3" height="1" fill="#147d78" />
            <rect x="20" y="19" width="6" height="1" fill="#28a99e" />
            <rect x="24" y="18" width="2" height="1" fill="#6ee7b7" />
            <rect x="20" y="20" width="5" height="1" fill="#147d78" />
            <rect x="24" y="20" width="2" height="1" fill="#0f5e59" />
            <rect x="13" y="12" width="2" height="1" fill="#6ee7b7" />
            <rect x="12" y="13" width="2" height="1" fill="#28a99e" />
            <rect x="17" y="13" width="2" height="1" fill="#28a99e" />
            <rect x="18" y="12" width="1" height="1" fill="#6ee7b7" />
          </g>
          <g className="grow g3">
            <rect x="10" y="10" width="2" height="1" fill="#6ee7b7" />
            <rect x="8" y="11" width="5" height="1" fill="#28a99e" />
            <rect x="9" y="12" width="4" height="1" fill="#147d78" />
            <rect x="22" y="11" width="2" height="1" fill="#6ee7b7" />
            <rect x="20" y="12" width="5" height="1" fill="#28a99e" />
            <rect x="20" y="13" width="4" height="1" fill="#147d78" />
          </g>
          <g className="grow g4">
            <rect x="11" y="14" width="4" height="1" fill="#147d78" />
            <rect x="5" y="14" width="6" height="1" fill="#147d78" />
            <rect x="6" y="13" width="3" height="1" fill="#28a99e" />
            <rect x="6" y="15" width="4" height="1" fill="#0f5e59" />
            <rect x="17" y="16" width="3" height="1" fill="#147d78" />
            <rect x="20" y="15" width="6" height="1" fill="#28a99e" />
            <rect x="24" y="14" width="2" height="1" fill="#6ee7b7" />
            <rect x="21" y="16" width="5" height="1" fill="#147d78" />
            <rect x="25" y="16" width="1" height="1" fill="#0f5e59" />
          </g>
          <g className="grow g5">
            <rect x="11" y="20" width="4" height="1" fill="#147d78" />
            <rect x="6" y="20" width="5" height="1" fill="#147d78" />
            <rect x="7" y="19" width="3" height="1" fill="#28a99e" />
            <rect x="6" y="21" width="3" height="1" fill="#0f5e59" />
            <rect x="17" y="21" width="4" height="1" fill="#147d78" />
            <rect x="21" y="21" width="5" height="1" fill="#147d78" />
            <rect x="23" y="20" width="3" height="1" fill="#28a99e" />
            <rect x="24" y="22" width="2" height="1" fill="#0f5e59" />
          </g>
        </g>

        <g className="plant-bloom">
          <g className="grow g3 bud">
            <rect x="15" y="4" width="3" height="1" fill="#f59e0b" />
            <rect x="14" y="5" width="5" height="2" fill="#e8643c" />
            <rect x="15" y="7" width="3" height="1" fill="#b84a2a" />
            <rect x="15" y="5" width="1" height="1" fill="#fde68a" />
            <rect x="14" y="7" width="1" height="1" fill="#147d78" />
            <rect x="17" y="7" width="1" height="1" fill="#147d78" />
          </g>
          <g className="grow g4">
            <rect x="15" y="2" width="3" height="2" fill="#e8643c" />
            <rect x="13" y="3" width="2" height="1" fill="#e8643c" />
            <rect x="18" y="3" width="2" height="1" fill="#e8643c" />
            <rect x="12" y="4" width="3" height="3" fill="#e8643c" />
            <rect x="18" y="4" width="3" height="3" fill="#e8643c" />
            <rect x="13" y="7" width="2" height="2" fill="#e8643c" />
            <rect x="18" y="7" width="2" height="2" fill="#e8643c" />
            <rect x="15" y="8" width="3" height="2" fill="#e8643c" />
            <rect x="12" y="6" width="1" height="1" fill="#c94f2c" />
            <rect x="20" y="6" width="1" height="1" fill="#c94f2c" />
            <rect x="13" y="8" width="2" height="1" fill="#d95634" />
            <rect x="18" y="8" width="2" height="1" fill="#d95634" />
            <rect x="15" y="9" width="3" height="1" fill="#d95634" />
            <rect x="15" y="4" width="3" height="3" fill="#f59e0b" />
            <rect x="16" y="5" width="1" height="1" fill="#fde68a" />
          </g>
          <g className="grow g5">
            <rect x="24" y="4" width="3" height="2" fill="#e8643c" />
            <rect x="22" y="5" width="2" height="1" fill="#e8643c" />
            <rect x="27" y="5" width="2" height="1" fill="#e8643c" />
            <rect x="21" y="6" width="3" height="3" fill="#e8643c" />
            <rect x="27" y="6" width="3" height="3" fill="#e8643c" />
            <rect x="22" y="9" width="2" height="1" fill="#e8643c" />
            <rect x="27" y="9" width="2" height="1" fill="#e8643c" />
            <rect x="24" y="10" width="3" height="2" fill="#e8643c" />
            <rect x="21" y="8" width="1" height="1" fill="#c94f2c" />
            <rect x="29" y="8" width="1" height="1" fill="#c94f2c" />
            <rect x="24" y="11" width="3" height="1" fill="#d95634" />
            <rect x="24" y="6" width="3" height="3" fill="#f59e0b" />
            <rect x="25" y="7" width="1" height="1" fill="#fde68a" />
          </g>
          <g className="grow g5 plant-bee">
            <g className="bee-float">
              <rect x="5" y="5" width="1" height="1" fill="#ffffff" />
              <rect x="7" y="5" width="1" height="1" fill="#ffffff" />
              <rect x="6" y="6" width="2" height="2" fill="#f59e0b" />
              <rect x="6" y="7" width="2" height="1" fill="#1a1712" />
            </g>
          </g>
          <g className="grow g5">
            <rect x="3" y="3" width="1" height="1" fill="#6ee7b7" />
            <rect x="9" y="9" width="1" height="1" fill="#28a99e" />
            <rect x="28" y="2" width="1" height="1" fill="#6ee7b7" />
            <rect x="2" y="12" width="1" height="1" fill="#fde68a" />
          </g>
        </g>

        <g className="plant-drops" aria-hidden="true">
          <rect className="plant-drop d1" x="15" y="1" width="2" height="2" fill="#38bdf8" />
          <rect className="plant-drop d2" x="18" y="0" width="1" height="2" fill="#22d3ee" />
          <rect className="plant-drop d3" x="13" y="1" width="1" height="2" fill="#6ee7b7" />
          <rect className="plant-drop d4" x="20" y="1" width="1" height="2" fill="#38bdf8" />
          <rect className="plant-drop d5" x="16" y="0" width="1" height="2" fill="#22d3ee" />
        </g>
        <g className="plant-splash" aria-hidden="true">
          <rect className="splash splash-1" x="13" y="21" width="1" height="1" fill="#38bdf8" />
          <rect className="splash splash-2" x="18" y="21" width="1" height="1" fill="#6ee7b7" />
          <rect className="splash splash-3" x="15" y="20" width="1" height="1" fill="#22d3ee" />
          <rect className="splash splash-4" x="17" y="21" width="1" height="1" fill="#38bdf8" />
        </g>

        <g className="plant-pot">
          <rect x="10" y="22" width="12" height="1" fill="#6d4527" />
          <rect x="12" y="22" width="2" height="1" fill="#55341c" />
          <rect x="18" y="22" width="2" height="1" fill="#55341c" />
          <rect x="9" y="23" width="14" height="1" fill="#5b3a24" />
          <rect className="soil-wet" x="9" y="22" width="14" height="2" fill="#2b170c" />
          <rect x="8" y="24" width="16" height="1" fill="#cf7a52" />
          <rect x="8" y="25" width="16" height="1" fill="#b25f3a" />
          <rect x="9" y="26" width="14" height="3" fill="#b8613a" />
          <rect x="10" y="26" width="1" height="3" fill="#c97650" />
          <rect x="20" y="26" width="2" height="3" fill="#a1502f" />
          <rect x="10" y="29" width="12" height="1" fill="#9b4b2c" />
          <rect x="11" y="30" width="10" height="1" fill="#8f4526" />
        </g>
      </svg>
      <span className="plant-count" data-plant-count="">
        Water the plant
      </span>
    </button>
  );
}

export function HomePage() {
  return (
    <Document
      title="BrainRush"
      description="Tiny browser games, science puzzles, and weird little web toys made by Liz."
      canonical={`${siteUrl}/`}
      image={`${siteUrl}/og/hub.png`}
      schema={homeSchema()}
      pageCss="home"
      externalCssHref="/hub.css"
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
                  <div className="game-body-row">
                    <h2 className="game-title">{game.cardTitle}</h2>
                    <div className="game-tags">
                      {cardTags[game.slug].map((tag) => (
                        <span key={tag.label} className="game-chip">
                          <span className="game-chip-dot" style={{ background: tag.color }} aria-hidden="true" />
                          <span>{tag.label}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                  {game.cardLine ? <p className="game-line">{game.cardLine}</p> : null}
                </div>
              </a>
            ))}
          </section>
        </main>

        <footer className="hub-footer">
          <PlantToy />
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
