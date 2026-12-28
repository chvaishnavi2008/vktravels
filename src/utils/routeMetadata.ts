import { getDestinationBySlug } from '../data/destinations';
import { getPackageBySlug } from '../data/packages';
import { SITE_ORIGIN, type SeoMetadata } from './seo';

const STATIC_PAGE_METADATA: Record<
  string,
  Pick<SeoMetadata, 'title' | 'description'>
> = {
  '/': {
    title: 'VK Travels — Curated Holidays, Car Rentals & Custom Journeys | Tirupati',
    description:
      'VK Travels in Tirupati, Andhra Pradesh offers curated domestic and international holiday packages, customized itineraries, car rentals, and hotel enquiries across India and worldwide.',
  },
  '/destinations': {
    title: 'Travel Destinations in India & Abroad | VK Travels',
    description:
      'Explore domestic and international destinations with VK Travels. Find travel guides, highlights, and ideas for your next custom holiday.',
  },
  '/packages': {
    title: 'Holiday Packages & Custom Trips | VK Travels',
    description:
      'Browse VK Travels holiday packages across India and abroad, with curated itineraries, trip details, and custom travel enquiries.',
  },
  '/car-rentals': {
    title: 'Car Rentals & Outstation Cabs in Tirupati | VK Travels',
    description:
      'Explore local and outstation car rental options from VK Travels in Tirupati, with dependable transport for sightseeing and travel.',
  },
  '/hotels': {
    title: 'Hotel Enquiries & Stay Planning | VK Travels',
    description:
      'Plan your stay with VK Travels. Enquire about hotel options to complement your holiday itinerary and travel plans.',
  },
  '/gallery': {
    title: 'Travel Gallery | VK Travels',
    description:
      'Browse travel inspiration from destinations and holidays featured by VK Travels.',
  },
  '/about': {
    title: 'About VK Travels | For Your Joy',
    description:
      'Learn about VK Travels, a Tirupati-based travel company creating curated holidays, custom itineraries, and dependable travel experiences.',
  },
  '/contact': {
    title: 'Contact VK Travels | Tirupati Travel Enquiries',
    description:
      'Contact VK Travels in Tirupati for holiday packages, custom itineraries, car rentals, hotel enquiries, and travel assistance.',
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

export function getRouteSeoMetadata(pathname: string): SeoMetadata {
  const path = pathname.replace(/\/+$/, '') || '/';
  const canonicalUrl = `${SITE_ORIGIN}${path === '/' ? '/' : `${path}/`}`;

  if (path.startsWith('/destinations/')) {
    const slug = path.slice('/destinations/'.length);
    const destination =
      slug && !slug.includes('/') ? getDestinationBySlug(slug) : undefined;

    return destination
      ? {
          title:
            destination.seoTitle ||
            `${destination.name} Travel Guide | ${destination.country} | VK Travels`,
          description: destination.seoDescription || destination.overview,
          canonicalUrl,
          image: destination.heroImage,
          type: 'article',
        }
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
      ? {
          title:
            holidayPackage.seoTitle ||
            `${holidayPackage.title} (${holidayPackage.durationLabel}) | VK Travels`,
          description:
            holidayPackage.seoDescription || holidayPackage.shortDescription,
          canonicalUrl,
          image: holidayPackage.heroImage || holidayPackage.cardImage,
          type: 'article',
        }
      : {
          title: 'Package Not Found | VK Travels',
          description: 'The requested holiday package could not be found.',
          canonicalUrl,
          robots: 'noindex, follow',
        };
  }

  const staticPage = STATIC_PAGE_METADATA[path];
  return staticPage
    ? { ...staticPage, canonicalUrl }
    : {
        title: 'Page Not Found | VK Travels',
        description: 'The requested page could not be found.',
        canonicalUrl,
        robots: 'noindex, follow',
      };
}
