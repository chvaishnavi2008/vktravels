import { getDestinationBySlug } from '../data/destinations';
import { getPackageBySlug } from '../data/packages';
import { SITE_ORIGIN, type SeoMetadata } from './seo';

const STATIC_PAGE_METADATA: Record<
  string,
  Pick<SeoMetadata, 'title' | 'description'>
> = {
  '/': {
    title: 'VK Travels | Travel Agency & Tour Operators in Tirupati',
    description:
      'VK Travels is a Tirupati travel agency for Tirupati tour packages, temple trips, local cab services, outstation car rentals and custom holidays.',
  },
  '/destinations': {
    title: 'Travel Destinations from Tirupati | VK Travels',
    description:
      'Explore India and overseas destination guides from VK Travels, a Tirupati-based travel agency planning custom holidays and local trip connections.',
  },
  '/packages': {
    title: 'Tirupati Tour Packages & Holiday Planning | VK Travels',
    description:
      'Browse Tirupati tour packages and custom holidays planned from Tirupati, with itineraries across India and abroad from VK Travels.',
  },
  '/car-rentals': {
    title: 'Cab Services & Car Rentals in Tirupati | VK Travels',
    description:
      'Arrange cab services in Tirupati, temple transfers, airport pickups and outstation car rentals with VK Travels. Explore vehicle options and enquire.',
  },
  '/hotels': {
    title: 'Hotel Booking Assistance in Tirupati & Beyond | VK Travels',
    description:
      'Enquire about hotel stays in Tirupati and across India to complement your pilgrimage, local transfers or holiday itinerary with VK Travels.',
  },
  '/gallery': {
    title: 'Travel Gallery | VK Travels',
    description:
      'Browse travel inspiration from destinations and holidays featured by VK Travels.',
  },
  '/about': {
    title: 'VK Travels | Tirupati Travel Planners Since 2012',
    description:
      'Get to know VK Travels, established in January 2012 in Tirupati, Andhra Pradesh, for curated holidays, local cab coordination and custom travel planning.',
  },
  '/contact': {
    title: 'Contact VK Travels | Tirupati Travel Agency & Enquiries',
    description:
      'Contact VK Travels in Tirupati for holiday trip planning, Tirupati tour packages, cab services, car rentals and hotel enquiries.',
  },
  '/privacy-policy': {
    title: 'Privacy Policy | VK Travels',
    description:
      'Read the VK Travels privacy policy to understand how information submitted through travel enquiries is handled.',
  },
  '/terms-and-conditions': {
    title: 'Terms & Conditions | VK Travels',
    description:
      'Review the terms and conditions for travel information, enquiries, quotations, and bookings with VK Travels.',
  },
};

const STATIC_BREADCRUMB_NAMES: Record<string, string> = {
  '/destinations': 'Destinations',
  '/packages': 'Holiday Packages',
  '/car-rentals': 'Car Rentals',
  '/hotels': 'Hotels',
  '/gallery': 'Travel Gallery',
  '/about': 'About VK Travels',
  '/contact': 'Contact VK Travels',
  '/privacy-policy': 'Privacy Policy',
  '/terms-and-conditions': 'Terms & Conditions',
};

const LOCAL_BUSINESS_SCHEMA: Record<string, unknown> = {
  '@type': ['TravelAgency', 'LocalBusiness'],
  '@id': `${SITE_ORIGIN}/#travel-agency`,
  name: 'VK Travels',
  url: `${SITE_ORIGIN}/`,
  description:
    'Tirupati-based travel agency offering holiday planning, tour packages and local travel coordination.',
  foundingDate: '2012-01',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2nd Floor, Leelamhal Circle',
    addressLocality: 'Tirupati',
    addressRegion: 'Andhra Pradesh',
    postalCode: '517501',
    addressCountry: 'IN',
  },
};

interface BreadcrumbEntry {
  name: string;
  url: string;
}

function withLocalBusinessSchema(
  metadata: SeoMetadata,
  breadcrumbs?: BreadcrumbEntry[]
): SeoMetadata {
  const graph: Record<string, unknown>[] = [LOCAL_BUSINESS_SCHEMA];

  if (breadcrumbs?.length) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((breadcrumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: breadcrumb.name,
        item: breadcrumb.url,
      })),
    });
  }

  return {
    ...metadata,
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': graph,
    },
  };
}

export function getRouteSeoMetadata(pathname: string): SeoMetadata {
  const path = pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = `${SITE_ORIGIN}${path === '/' ? '/' : `${path}/`}`;

  if (path.startsWith('/destinations/')) {
    const slug = path.slice('/destinations/'.length);
    const destination =
      slug && !slug.includes('/') ? getDestinationBySlug(slug) : undefined;

    return destination
      ? withLocalBusinessSchema(
          {
            title:
              destination.seoTitle ||
              `${destination.name} Travel Guide | ${destination.country} | VK Travels`,
            description: destination.seoDescription || destination.overview,
            canonicalUrl,
            image: destination.heroImage,
            type: 'article',
          },
          [
            { name: 'Home', url: `${SITE_ORIGIN}/` },
            { name: 'Destinations', url: `${SITE_ORIGIN}/destinations/` },
            { name: destination.name, url: canonicalUrl },
          ]
        )
      : {
          title: 'Destination Not Found | VK Travels',
          description: 'The requested destination guide could not be found.',
          canonicalUrl,
          robots: 'noindex, follow',
        };
  }

  if (path.startsWith('/packages/')) {
    const slug = path.slice('/packages/'.length);
    const holidayPackage =
      slug && !slug.includes('/') ? getPackageBySlug(slug) : undefined;

    return holidayPackage
      ? withLocalBusinessSchema(
          {
            title:
              holidayPackage.seoTitle ||
              `${holidayPackage.title} (${holidayPackage.durationLabel}) | VK Travels`,
            description:
              holidayPackage.seoDescription || holidayPackage.shortDescription,
            canonicalUrl,
            image: holidayPackage.heroImage || holidayPackage.cardImage,
            type: 'article',
          },
          [
            { name: 'Home', url: `${SITE_ORIGIN}/` },
            { name: 'Holiday Packages', url: `${SITE_ORIGIN}/packages/` },
            { name: holidayPackage.title, url: canonicalUrl },
          ]
        )
      : {
          title: 'Package Not Found | VK Travels',
          description: 'The requested holiday package could not be found.',
          canonicalUrl,
          robots: 'noindex, follow',
        };
  }

  const staticPage = STATIC_PAGE_METADATA[path];
  if (!staticPage) {
    return {
      title: 'Page Not Found | VK Travels',
      description: 'The requested page could not be found.',
      canonicalUrl,
      robots: 'noindex, follow',
    };
  }

  const metadata = { ...staticPage, canonicalUrl };
  return withLocalBusinessSchema(
    metadata,
    path === '/'
      ? undefined
      : [
          { name: 'Home', url: `${SITE_ORIGIN}/` },
          {
            name: STATIC_BREADCRUMB_NAMES[path],
            url: canonicalUrl,
          },
        ]
  );
}
