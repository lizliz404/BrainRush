import { readFileSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { hubIdentity, type GameIcon } from './catalog.ts';

export function minifyCss(css: string): string {
  return css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{}:;,>])\s*/g, '$1')
    .replace(/;}/g, '}')
    .trim();
}

const rawHubCss = readFileSync(new URL('./hub.css', import.meta.url), 'utf8');

function parseCssSections(css: string): Record<string, string> {
  const sections: Record<string, string> = {};
  const parts = css.split(/\/\*\s*@section:([a-z0-9-]+)\s*\*\//i);
  for (let i = 1; i < parts.length; i += 2) {
    sections[parts[i]] = minifyCss(parts[i + 1] ?? '');
  }
  return sections;
}

const cssSections = parseCssSections(rawHubCss);
export const hubHomeCss = cssSections.home ?? '';
export type PageCssKind = 'home' | 'game' | '404';
const pageCssMap: Record<PageCssKind, string> = {
  home: `${cssSections.base ?? ''}${cssSections.brand ?? ''}`,
  game: `${cssSections.base ?? ''}${cssSections.game ?? ''}`,
  404: `${cssSections.base ?? ''}${cssSections.brand ?? ''}${cssSections['404'] ?? ''}`,
};

const safeJsonLd = (value: unknown): string =>
  JSON.stringify(value).replaceAll('<', '\\u003c');

const gtagInit = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-TXVLTJJ878');`;

export interface DocumentProps {
  title: string;
  description: string;
  canonical?: string;
  image: string;
  schema: unknown;
  robots?: string;
  themeColor?: string;
  icons?: readonly GameIcon[];
  viewport?: string;
  preloadDisplayFont?: boolean;
  markdownAlternate?: string;
  pageCss?: PageCssKind;
  externalCssHref?: string;
  inlineCss?: string;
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
  themeColor = hubIdentity.themeColor,
  icons = hubIdentity.icons,
  viewport = 'width=device-width, initial-scale=1.0',
  preloadDisplayFont = false,
  markdownAlternate,
  pageCss = 'home',
  externalCssHref,
  inlineCss,
  bodyClass,
  children,
}: DocumentProps) {
  const resolvedCss = inlineCss ?? pageCssMap[pageCss];

  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content={viewport} />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={robots} />
        <meta name="theme-color" content={themeColor} />
        {canonical ? <link rel="canonical" href={canonical} /> : null}
        {markdownAlternate ? (
          <link rel="alternate" type="text/markdown" href={markdownAlternate} />
        ) : null}
        {preloadDisplayFont ? (
          <link
            rel="preload"
            href="/fonts/silkscreen-latin-700-normal.woff2"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
          />
        ) : null}
        {icons.map((icon) => (
          <link
            key={`${icon.rel ?? 'icon'}-${icon.href}`}
            rel={icon.rel ?? 'icon'}
            href={icon.href}
            type={icon.type}
            sizes={icon.sizes}
          />
        ))}
        {externalCssHref ? <link rel="stylesheet" href={externalCssHref} /> : null}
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
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-TXVLTJJ878" />
        <script dangerouslySetInnerHTML={{ __html: gtagInit }} />
        <style dangerouslySetInnerHTML={{ __html: resolvedCss }} />
      </head>
      <body className={bodyClass}>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
        />
      </body>
    </html>
  );
}

export function renderDocument(element: React.ReactElement, earlyHeadHtml?: string): string {
  let html = `<!doctype html>\n${renderToStaticMarkup(element)}\n`;
  if (earlyHeadHtml) {
    html = html.replace('<title>', `${earlyHeadHtml}<title>`);
  }
  return html;
}
