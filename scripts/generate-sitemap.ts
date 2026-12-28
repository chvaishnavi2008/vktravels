import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ALL_DESTINATIONS } from '../src/data/destinations.ts';
import { HOLIDAY_PACKAGES } from '../src/data/packages.ts';
import { SITE_ORIGIN } from '../src/utils/seo.ts';

const staticRoutes = [
  '/',
  '/destinations',
  '/packages',
  '/car-rentals',
  '/hotels',
  '/gallery',
  '/about',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];

const escapeXml = (value: string): string =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');

const urls = [
  ...staticRoutes.map((route) =>
    new URL(route === '/' ? route : `${route}/`, SITE_ORIGIN).href
  ),
  ...ALL_DESTINATIONS.map((destination) =>
    new URL(
      `/destinations/${encodeURIComponent(destination.slug)}/`,
      SITE_ORIGIN
    ).href
  ),
  ...HOLIDAY_PACKAGES.map((holidayPackage) =>
    new URL(
      `/packages/${encodeURIComponent(holidayPackage.slug)}/`,
      SITE_ORIGIN
    ).href
  ),
];

const uniqueUrls = [...new Set(urls)];
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueUrls.map((url) => `  <url><loc>${escapeXml(url)}</loc></url>`),
  '</urlset>',
  '',
].join('\n');
const robots = `User-agent: *\nAllow: /\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`;
const publicDirectory = join(dirname(fileURLToPath(import.meta.url)), '..', 'public');

await mkdir(publicDirectory, { recursive: true });
await Promise.all([
  writeFile(join(publicDirectory, 'sitemap.xml'), sitemap, 'utf8'),
  writeFile(join(publicDirectory, 'robots.txt'), robots, 'utf8'),
]);

console.log(`Generated sitemap with ${uniqueUrls.length} URLs.`);
