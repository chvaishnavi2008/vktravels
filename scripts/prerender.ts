import { existsSync } from 'node:fs';
import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { basename, dirname, extname, join, parse, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import {
  normalizeSeoMetadata,
  serializeSeoStructuredData,
  SITE_ORIGIN,
  type SeoMetadata,
} from '../src/utils/seo.ts';
import { getRouteSeoMetadata } from '../src/utils/routeMetadata.ts';

interface PrerenderEntry {
  renderRoute(path: string): string;
}

interface RenderedPage {
  pathname: string;
  html: string;
}

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const distDirectory = resolve(scriptDirectory, '..', 'dist');
const sitemapPath = join(distDirectory, 'sitemap.xml');
const builtAssetsDirectory = join(distDirectory, 'assets');
const locationPattern = /<loc>([\s\S]*?)<\/loc>/g;

function decodeXml(value: string): string {
  return value
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&gt;/g, '>')
    .replace(/&lt;/g, '<')
    .replace(/&amp;/g, '&');
}

function escapeHtmlAttribute(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function replaceExactlyOne(
  html: string,
  pattern: RegExp,
  replacement: string,
  description: string
): string {
  const matches = html.match(pattern);
  if (!matches || matches.length !== 1) {
    throw new Error(`Expected one ${description} in the Vite HTML template; found ${matches?.length ?? 0}.`);
  }
  return html.replace(pattern, replacement);
}

function replaceMeta(
  html: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
): string {
  const pattern = new RegExp(
    `<meta\\b(?=[^>]*\\b${attribute}\\s*=\\s*["']${escapeRegExp(key)}["'])[^>]*>`,
    'gi'
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeHtmlAttribute(content)}" />`;
  return replaceExactlyOne(html, pattern, tag, `meta ${attribute}="${key}" tag`);
}

function withMetadata(html: string, metadata: SeoMetadata): string {
  const normalized = normalizeSeoMetadata(metadata);
  let output = replaceExactlyOne(
    html,
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlAttribute(normalized.title)}</title>`,
    'title tag'
  );

  output = replaceMeta(output, 'name', 'description', normalized.description);
  output = replaceMeta(output, 'name', 'robots', normalized.robots);
  output = replaceMeta(output, 'property', 'og:title', normalized.title);
  output = replaceMeta(output, 'property', 'og:description', normalized.description);
  output = replaceMeta(output, 'property', 'og:type', normalized.type);
  output = replaceMeta(output, 'property', 'og:url', normalized.canonicalUrl);
  output = replaceMeta(output, 'property', 'og:image', normalized.image);
  output = replaceMeta(output, 'name', 'twitter:card', 'summary_large_image');
  output = replaceMeta(output, 'name', 'twitter:title', normalized.title);
  output = replaceMeta(output, 'name', 'twitter:description', normalized.description);
  output = replaceMeta(output, 'name', 'twitter:image', normalized.image);

  const canonicalPattern = new RegExp(
    `<link\\b(?=[^>]*\\brel\\s*=\\s*["']canonical["'])[^>]*>`,
    'gi'
  );
  output = replaceExactlyOne(
    output,
    canonicalPattern,
    `<link rel="canonical" href="${escapeHtmlAttribute(normalized.canonicalUrl)}" />`,
    'canonical link'
  );

  const structuredDataPattern =
    /<script\b(?=[^>]*\bdata-seo-jsonld\b)[^>]*>[\s\S]*?<\/script>/gi;
  output = output.replace(structuredDataPattern, '');
  if (normalized.structuredData) {
    const structuredDataScript = `<script type="application/ld+json" data-seo-jsonld="true">${serializeSeoStructuredData(normalized.structuredData)}</script>`;
    output = replaceExactlyOne(
      output,
      /<\/head>/i,
      `${structuredDataScript}</head>`,
      'closing head tag'
    );
  }

  return output;
}

function injectMarkup(html: string, markup: string): string {
  return replaceExactlyOne(
    html,
    /<div id=["']root["']><\/div>/i,
    `<div id="root" data-prerendered="true">${markup}</div>`,
    'empty root element'
  );
}

function resolveOutputPath(pathname: string): string {
  if (pathname === '/') return join(distDirectory, 'index.html');

  const segments = pathname.split('/').filter(Boolean);
  if (
    segments.length === 0 ||
    segments.some((segment) => segment === '.' || segment === '..' || segment.includes('\\'))
  ) {
    throw new Error(`Unsafe sitemap route path: ${pathname}`);
  }
  return join(distDirectory, ...segments, 'index.html');
}

function removeReactResourceHints(markup: string): string {
  return markup.replace(
    /<link\b(?=[^>]*\brel=["']preload["'])[^>]*\/?>/gi,
    ''
  );
}

async function rewriteAssetUrls(markup: string): Promise<string> {
  const assetUrlPattern = /\/src\/assets\/([^"'\s<>]+)/g;
  const sourcePaths = [
    ...new Set(
      [...markup.matchAll(assetUrlPattern)].map((match) =>
        decodeURIComponent(match[1])
      )
    ),
  ];
  const builtAssetNames = await readdir(builtAssetsDirectory);
  const resolvedAssets = new Map<string, string>();

  for (const sourcePath of sourcePaths) {
    const sourceName = basename(sourcePath);
    const sourceExtension = extname(sourceName);
    const sourceBaseName = parse(sourceName).name;
    const matches = builtAssetNames.filter(
      (assetName) =>
        assetName.startsWith(`${sourceBaseName}-`) &&
        extname(assetName) === sourceExtension
    );

    if (matches.length === 0) {
      const copiedAssetPath = join(distDirectory, 'src', 'assets', sourcePath);
      if (existsSync(copiedAssetPath)) {
        resolvedAssets.set(
          `/src/assets/${sourcePath}`,
          `/src/assets/${sourcePath}`
        );
        continue;
      }
      throw new Error(
        `Could not find a production asset for /src/assets/${sourcePath}.`
      );
    }

    if (matches.length !== 1) {
      throw new Error(
        `Expected one production asset for /src/assets/${sourcePath}; found ${matches.length}.`
      );
    }

    resolvedAssets.set(
      `/src/assets/${sourcePath}`,
      `/assets/${matches[0]}`
    );
  }

  return markup.replace(assetUrlPattern, (sourceUrl) => {
    const productionUrl = resolvedAssets.get(sourceUrl);
    if (!productionUrl) {
      throw new Error(`Could not resolve prerendered asset URL: ${sourceUrl}`);
    }
    return productionUrl;
  });
}

const template = await readFile(join(distDirectory, 'index.html'), 'utf8');
const sitemap = await readFile(sitemapPath, 'utf8');
const sitemapUrls = [...sitemap.matchAll(locationPattern)].map((match) =>
  decodeXml(match[1])
);

if (sitemapUrls.length === 0) {
  throw new Error(`No <loc> entries found in ${sitemapPath}.`);
}

if (new Set(sitemapUrls).size !== sitemapUrls.length) {
  throw new Error('The sitemap contains duplicate URLs; refusing to prerender duplicates.');
}

const routes = sitemapUrls.map((value) => {
  const url = new URL(value);
  if (url.origin !== SITE_ORIGIN || url.search || url.hash) {
    throw new Error(`Sitemap URL is not a canonical route: ${value}`);
  }
  return decodeURIComponent(url.pathname);
});

const vite = await createServer({
  server: {
    middlewareMode: true,
    hmr: false,
  },
});

try {
  const prerenderEntry = (await vite.ssrLoadModule(
    '/src/prerenderEntry.tsx'
  )) as PrerenderEntry;
  const renderedPages: RenderedPage[] = [];

  for (const pathname of routes) {
    const metadata = getRouteSeoMetadata(pathname);
    if (metadata.robots?.startsWith('noindex')) {
      throw new Error(`The sitemap contains a non-indexable route: ${pathname}`);
    }

    const markup = await rewriteAssetUrls(
      removeReactResourceHints(prerenderEntry.renderRoute(pathname))
    );
    let html = withMetadata(template, metadata);
    html = injectMarkup(html, markup);
    renderedPages.push({ pathname, html });
  }

  const notFoundPath = '/__not_found__';
  const notFoundMetadata = getRouteSeoMetadata(notFoundPath);
  let notFoundHtml = withMetadata(template, notFoundMetadata);
  notFoundHtml = injectMarkup(
    notFoundHtml,
    await rewriteAssetUrls(
      removeReactResourceHints(prerenderEntry.renderRoute(notFoundPath))
    )
  );

  await Promise.all(
    renderedPages.map(async ({ pathname, html }) => {
      const outputPath = resolveOutputPath(pathname);
      await mkdir(join(outputPath, '..'), { recursive: true });
      await writeFile(outputPath, html, 'utf8');
    })
  );
  await writeFile(join(distDirectory, '404.html'), notFoundHtml, 'utf8');

  console.log(`Prerendered ${renderedPages.length} sitemap routes and a noindex 404 page.`);
} finally {
  await vite.close();
}
