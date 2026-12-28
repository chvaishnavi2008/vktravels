import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import {
  Calendar,
  Clock,
  MapPin,
  Utensils,
  Compass,
  IndianRupee,
  ArrowRight,
  MessageCircle,
  ArrowLeft,
  Sparkles,
  Globe,
} from 'lucide-react';
import { ALL_DESTINATIONS, getDestinationBySlug } from '../data/destinations';
import { getPackagesForDestination } from '../data/packages';
import {
  formatStartingPrice,
  getDestinationStartingPrice,
} from '../data/destinationPricing';
import { ScenicVisual } from '../components/ScenicVisual';
import { DayByDayPlanner } from '../components/DayByDayPlanner';
import { CustomJourneyPlanner } from '../components/CustomJourneyPlanner';
import { getDestinationWhatsAppUrl, getPackageWhatsAppUrl } from '../utils/whatsapp';

export const DestinationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const destination = getDestinationBySlug(slug);
  const destinationStartingPrice = destination
    ? getDestinationStartingPrice(destination.slug)
    : undefined;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (!destination) {
    return (
      <div className="bg-[#F5F8FC] pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h1 className="font-display text-4xl font-semibold text-[#35245F]">
            Destination Not Found
          </h1>
          <p className="mt-3 text-sm text-[#54526D]">
            The destination guide you requested is unavailable. Browse our complete India and International directory below.
          </p>
          <Link
            to="/destinations"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#35245F] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to All Destinations</span>
          </Link>
        </div>
      </div>
    );
  }

  const matchingPackages = getPackagesForDestination(destination.slug);
  const nearbyDestinations = destination.nearbySlugs
    .map((s) => ALL_DESTINATIONS.find((d) => d.slug === s))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));

  return (
    <div className="bg-[#F5F8FC]">
      {/* A. DESTINATION HERO */}
      <section className="relative min-h-[480px] lg:min-h-[560px] flex flex-col justify-between pt-24 sm:pt-28 pb-12">
        <div className="absolute inset-0">
          <ScenicVisual
            imageSrc={destination.heroImage}
            alt={`${destination.name}, ${destination.country}`}
            theme={destination.scenicTheme}
            seed={destination.paletteSeed}
            priority
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241843]/92 via-[#241843]/50 to-[#241843]/25" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8 pt-2">
          <BackButton fallbackTo="/destinations" tone="dark" />
        </div>

        <div className="relative z-10 mx-auto mt-10 w-full max-w-[1360px] px-5 lg:px-8 text-[#F5F8FC]">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F8FC]/80 hover:text-[#E8D9A8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Destinations</span>
          </Link>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
            {destination.stateOrRegion} · {destination.country}
          </p>
          <h1 className="mt-1 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-tight text-white">
            {destination.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#F5F8FC]/90">
            {destination.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/15 pt-5 text-xs text-[#F5F8FC]/90">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
              <span>Best Time: {destination.bestTime}</span>
            </div>
            {!destination.isOverviewOnly && destination.suggestedDuration && (
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                <span>Suggested Stay: {destination.suggestedDuration}</span>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('destination-overview')}
              className="inline-flex min-h-[44px] items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#35245F] hover:bg-[#F5F8FC] transition-colors"
            >
              Explore Guide
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('destination-custom-planner')}
              className="inline-flex min-h-[44px] items-center rounded-md btn-primary-gradient px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] space-y-14 px-5 py-14 lg:px-8">
        {/* B. DESTINATION OVERVIEW + G. SUGGESTED DURATION & INDICATIVE BUDGET */}
        <section
          id="destination-overview"
          className="grid gap-8 lg:grid-cols-12 lg:items-start"
        >
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Destination Overview
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
              Discover {destination.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#25243A]">
              {destination.overview}
            </p>
            <p className="mt-4 text-xs text-[#54526D]">
              Experiences: {destination.categories.join(' · ')}
            </p>
          </div>

          {/* G. Suggested Duration & Indicative Budget (or Travel Snapshot for overview-only guides) */}
          {destination.isOverviewOnly ? (
            <aside className="lg:col-span-5 rounded-xl border border-[#35245F]/15 bg-white p-6">
              <h3 className="font-display text-2xl font-semibold text-[#35245F]">
                Destination Snapshot
              </h3>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3 border-b border-[#35245F]/10 pb-3.5">
                  <Globe className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#35245F]">Region</p>
                    <p className="mt-0.5 text-[#54526D]">{destination.stateOrRegion}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-b border-[#35245F]/10 pb-3.5">
                  <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#35245F]">Best Time to Visit</p>
                    <p className="mt-0.5 text-[#54526D]">{destination.bestTime}</p>
                  </div>
                </div>
                {destinationStartingPrice && (
                  <div className="flex items-start gap-3 border-b border-[#35245F]/10 pb-3.5">
                    <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                    <div>
                      <p className="font-semibold text-[#35245F]">Brochure Starting Price</p>
                      <p className="mt-0.5 font-semibold tabular-nums text-[#087EAA]">
                        {destinationStartingPrice}
                      </p>
                    </div>
                  </div>
                )}
                <p className="text-xs leading-relaxed text-[#54526D]">
                  This is a destination overview guide. Connect with VK Travels directly on WhatsApp to discuss seasonal options and travel planning tailored to your preferences.
                </p>
              </div>
              <a
                href={getDestinationWhatsAppUrl(destination.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md btn-whatsapp px-4 py-2.5 text-xs font-semibold text-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                <span>Enquire About {destination.name} on WhatsApp</span>
              </a>
            </aside>
          ) : (
            <aside className="lg:col-span-5 rounded-xl border border-[#35245F]/15 bg-white p-6">
              <h3 className="font-display text-2xl font-semibold text-[#35245F]">
                {destinationStartingPrice
                  ? 'Suggested Duration & Starting Price'
                  : 'Suggested Duration & Indicative Budget'}
              </h3>
              <div className="mt-4 space-y-4 text-sm">
                <div className="flex items-start gap-3 border-b border-[#35245F]/10 pb-3.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#35245F]">Suggested Travel Duration</p>
                    <p className="mt-0.5 text-[#54526D]">{destination.suggestedDuration}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3 border-b border-[#35245F]/10 pb-3.5">
                  <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#35245F]">
                      {destinationStartingPrice ? 'Brochure Starting Price' : 'Indicative Budget Estimate'}
                    </p>
                    <p className="mt-0.5 tabular-nums text-[#54526D]">
                      {destinationStartingPrice ?? destination.indicativeBudgetInr}
                    </p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[#54526D]">
                  {destinationStartingPrice
                    ? 'Starting prices are per person and subject to travel dates, availability, and final confirmation by VK Travels.'
                    : 'Note: Estimates are indicative guidance only, subject to travel season, hotel selection, and transport mode—not an official fixed VK Travels package tariff.'}
                </p>
              </div>
              <a
                href={getDestinationWhatsAppUrl(destination.name)}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md btn-whatsapp px-4 py-2.5 text-xs font-semibold text-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                <span>Enquire Exact Quote on WhatsApp</span>
              </a>
            </aside>
          )}
        </section>

        {/* C. POPULAR ATTRACTIONS */}
        <section aria-labelledby="attractions-heading">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            Must-Visit Landmarks
          </p>
          <h2
            id="attractions-heading"
            className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
          >
            Popular Attractions in {destination.name}
          </h2>

          <div
            className={`mt-6 grid gap-5 sm:grid-cols-2 ${
              destination.attractions.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'
            }`}
          >
            {destination.attractions.map((attr, idx) => (
              <div
                key={attr.name}
                className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white"
              >
                <ScenicVisual
                  imageSrc={attr.image}
                  alt={attr.name}
                  theme={attr.theme}
                  seed={destination.paletteSeed + idx + 3}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-4">
                  <p className="flex items-center gap-1 text-[11px] font-medium text-[#54526D]">
                    <MapPin className="h-3 w-3 text-[#087EAA]" aria-hidden="true" />
                    <span>{attr.location}</span>
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#35245F]">
                    {attr.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#54526D]">
                    {attr.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* D. KEY EXPERIENCES & E. SUGGESTED TRAVEL HIGHLIGHTS / LOCAL FOOD */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-[#35245F]/12 bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Activities & Experiences</span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F]">
              {destination.travelHighlights && destination.travelHighlights.length > 0
                ? 'Key Experiences'
                : 'Things to Do'}
            </h2>
            <div className="mt-5 space-y-4">
              {destination.thingsToDo.map((todo) => (
                <div
                  key={todo.title}
                  className="border-b border-[#35245F]/10 pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087EAA]">
                    {todo.category}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-[#35245F]">
                    {todo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                    {todo.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {destination.travelHighlights && destination.travelHighlights.length > 0 ? (
            <div className="lg:col-span-6 rounded-xl border border-[#35245F]/12 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Travel Overview</span>
              </div>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F]">
                Suggested Travel Highlights
              </h2>
              <div className="mt-5 space-y-4">
                {destination.travelHighlights.map((highlight) => (
                  <div
                    key={highlight.title}
                    className="border-b border-[#35245F]/10 pb-4 last:border-b-0 last:pb-0"
                  >
                    <h3 className="text-base font-semibold text-[#35245F]">
                      {highlight.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                      {highlight.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="lg:col-span-6 rounded-xl border border-[#35245F]/12 bg-white p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                <span>Culinary Notes</span>
              </div>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F]">
                Local Food Recommendations
              </h2>
              <div className="mt-5 space-y-4">
                {destination.localFood.map((dish) => (
                  <div
                    key={dish.name}
                    className="border-b border-[#35245F]/10 pb-4 last:border-b-0 last:pb-0"
                  >
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-[#087EAA]">
                      {dish.type}
                    </p>
                    <h3 className="mt-0.5 text-base font-semibold text-[#35245F]">
                      {dish.name}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                      {dish.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* H. AVAILABLE TOUR PACKAGES */}
        <section aria-labelledby="dest-packages-heading">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            {destination.isOverviewOnly && matchingPackages.length === 0
              ? 'Personalised Planning'
              : 'Curated Itineraries'}
          </p>
          <h2
            id="dest-packages-heading"
            className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
          >
            {destination.isOverviewOnly && matchingPackages.length === 0
              ? `Enquire About ${destination.name}`
              : `Available Packages for ${destination.name}`}
          </h2>

          {matchingPackages.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchingPackages.map((pkg) => (
                <div
                  key={pkg.slug}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#35245F]/15 bg-white"
                >
                  <div>
                    <ScenicVisual
                      imageSrc={pkg.cardImage || pkg.heroImage}
                      alt={pkg.title}
                      theme={pkg.scenicTheme}
                      seed={pkg.paletteSeed}
                      className="aspect-[16/10] w-full"
                    />
                    <div className="p-5">
                      <p className="text-xs font-medium text-[#54526D]">{pkg.durationLabel}</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#35245F]">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#54526D]">
                        {pkg.shortDescription}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#087EAA]">
                        {pkg.verifiedPriceInr ? formatStartingPrice(pkg.verifiedPriceInr) : 'Price on Enquiry'}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#35245F]/10 p-4">
                    <Link
                      to={`/packages/${pkg.slug}`}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#35245F] px-3 py-2 text-xs font-semibold text-white hover:bg-[#087EAA]"
                    >
                      View Itinerary
                    </Link>
                    <a
                      href={getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md btn-whatsapp px-3 py-2 text-xs font-semibold text-[#FFFFFF]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#35245F]/15 bg-white p-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#35245F]">
                  {destination.isOverviewOnly
                    ? `Plan a ${destination.name} Holiday with VK Travels`
                    : `Custom ${destination.name} Itinerary on Request`}
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[#54526D]">
                  {destination.isOverviewOnly
                    ? `Share your preferred travel dates, group size, and interests with our team. We will discuss available options and travel guidance directly with you.`
                    : `We design ${destination.name} trips to order based on your departure city, travel dates, and preferred vehicle or hotel standard.`}
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('destination-custom-planner')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md btn-primary-gradient px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 "
              >
                <span>{destination.isOverviewOnly ? 'Send Enquiry' : 'Request Custom Itinerary'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>

        {/* I. DAY-TO-DAY TRAVEL PLANNER — COLLAPSED BY DEFAULT (omitted for overview-only pages) */}
        {!destination.isOverviewOnly && (
          <DayByDayPlanner
            destinationName={destination.name}
            dayItinerary={destination.dayItinerary}
            onJumpToPlanner={() => scrollToSection('destination-custom-planner')}
          />
        )}

        {/* F. NEARBY DESTINATIONS */}
        {nearbyDestinations.length > 0 && (
          <section aria-labelledby="nearby-heading">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Continue Exploring
            </p>
            <h2
              id="nearby-heading"
              className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
            >
              Nearby & Combinable Destinations
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nearbyDestinations.map((near) => (
                <Link
                  key={near.slug}
                  to={`/destinations/${near.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#35245F]/12 bg-white transition-colors hover:border-[#087EAA]/45"
                >
                  <ScenicVisual
                    imageSrc={near.heroImage}
                    alt={near.name}
                    theme={near.scenicTheme}
                    seed={near.paletteSeed}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="p-4">
                    <p className="text-[11px] text-[#54526D]">{near.stateOrRegion}</p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-[#35245F]">
                      {near.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#087EAA]">
                      <span>Explore</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* J. CUSTOM JOURNEY PLANNER */}
        <CustomJourneyPlanner
          id="destination-custom-planner"
          defaultDestination={destination.name}
        />
      </div>
    </div>
  );
};
