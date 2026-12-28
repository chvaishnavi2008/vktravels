export const SITE_ORIGIN = 'https://vktravels.in';

export type SeoStructuredData = Record<string, unknown> | Record<string, unknown>[];

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalUrl: string;
  image?: string;
  robots?: string;
  type?: 'website' | 'article';
  structuredData?: SeoStructuredData;
}

export interface NormalizedSeoMetadata extends SeoMetadata {
  image: string;
  robots: string;
  type: 'website' | 'article';
}

export function serializeSeoStructuredData(data: SeoStructuredData): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function normalizeSeoMetadata(metadata: SeoMetadata): NormalizedSeoMetadata {
  const title = metadata.title.trim() || 'VK Travels | For Your Joy';
  const fullDescription =
    metadata.description.replace(/\s+/g, ' ').trim() ||
    'Discover curated holidays, custom itineraries, and reliable travel services with VK Travels, Tirupati.';
  const description =
    fullDescription.length <= 160
      ? fullDescription
      : `${fullDescription.slice(0, 157).trimEnd()}...`;

  return {
    ...metadata,
    title,
    description,
    canonicalUrl: metadata.canonicalUrl || SITE_ORIGIN,
    image: new URL(
      metadata.image || '/assets/aistudio/vk-favicon.png',
      SITE_ORIGIN
    ).href,
    robots: metadata.robots || 'index, follow',
    type: metadata.type || 'website',
  };
}

function setMetaAttribute(
  selector: string,
  attribute: 'name' | 'property',
  key: string,
  content: string
): void {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.content = content;
}

export function updateSeoMetadata(metadata: SeoMetadata): void {
  const { title, description, canonicalUrl, image, robots, type, structuredData } =
    normalizeSeoMetadata(metadata);

  document.title = title;
  setMetaAttribute('meta[name="description"]', 'name', 'description', description);
  setMetaAttribute(
    'meta[name="robots"]',
    'name',
    'robots',
    robots
  );
  setMetaAttribute('meta[property="og:title"]', 'property', 'og:title', title);
  setMetaAttribute(
    'meta[property="og:description"]',
    'property',
    'og:description',
    description
  );
  setMetaAttribute(
    'meta[property="og:type"]',
    'property',
    'og:type',
    type
  );
  setMetaAttribute('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMetaAttribute('meta[property="og:image"]', 'property', 'og:image', image);
  setMetaAttribute(
    'meta[name="twitter:card"]',
    'name',
    'twitter:card',
    'summary_large_image'
  );
  setMetaAttribute('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  setMetaAttribute(
    'meta[name="twitter:description"]',
    'name',
    'twitter:description',
    description
  );
  setMetaAttribute('meta[name="twitter:image"]', 'name', 'twitter:image', image);

  let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.rel = 'canonical';
    document.head.appendChild(canonical);
  }
  canonical.href = canonicalUrl;

  const existingStructuredData =
    document.head.querySelector<HTMLScriptElement>('script[data-seo-jsonld]');
  if (structuredData) {
    const script = existingStructuredData || document.createElement('script');
    script.type = 'application/ld+json';
    script.dataset.seoJsonld = 'true';
    script.textContent = serializeSeoStructuredData(structuredData);
    if (!existingStructuredData) document.head.appendChild(script);
  } else {
    existingStructuredData?.remove();
  }
}
