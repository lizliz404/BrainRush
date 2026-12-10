import { readFileSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const hubCss = readFileSync(new URL('./hub.css', import.meta.url), 'utf8');

const safeJsonLd = (value: unknown): string =>
  JSON.stringify(value, null, 2).replaceAll('<', '\\u003c');

const gtagInit = `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-TXVLTJJ878');`;

export interface DocumentProps {
  title: string;
  description: string;
  canonical?: string;
  image: string;
  schema: unknown;
  robots?: string;
  bodyClass?: string;
  children: React.ReactNode;
}

export function Document({
  title,
  description,
  canonical,
  image,
  schema,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  bodyClass,
  children,
}: DocumentProps) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={robots} />
        <meta name="theme-color" content="#070b18" />
        {canonical ? <link rel="canonical" href={canonical} /> : null}
        <link rel="preload" href="/fonts/silkscreen-latin-700-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/jetbrains-mono-latin-wght-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="icon" href="/favicon.ico" sizes="32x32" />
        <link rel="icon" href="/brain-rush-icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="sitemap" type="application/xml" href="/sitemap.xml" />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="BrainRush" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        {canonical ? <meta property="og:url" content={canonical} /> : null}
        <meta property="og:image" content={image} />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
        <meta name="twitter:image" content={image} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
        />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TXVLTJJ878" />
        <script dangerouslySetInnerHTML={{ __html: gtagInit }} />
        <style dangerouslySetInnerHTML={{ __html: hubCss }} />
      </head>
      <body className={bodyClass}>{children}</body>
    </html>
  );
}

export function HubFooter() {
  return (
    <footer className="hub-footer">
      <span className="hub-footer-credit">
        BrainRush · by <a href="https://lizliz.xyz/">Liz</a>
      </span>
      <span className="hub-footer-meta">
        <a href="/llms.txt">llms.txt</a>
        <span aria-hidden="true">·</span>
        <a href="/robots.txt">robots.txt</a>
      </span>
    </footer>
  );
}

export function renderDocument(element: React.ReactElement): string {
  return `<!doctype html>\n${renderToStaticMarkup(element)}\n`;
}
