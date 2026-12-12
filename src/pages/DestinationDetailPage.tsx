import React from 'react';
import { Link, useParams } from 'react-router-dom';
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
} from 'lucide-react';
import { ALL_DESTINATIONS, getDestinationBySlug } from '../data/destinations';
import { getPackagesForDestination } from '../data/packages';
import { ScenicVisual } from '../components/ScenicVisual';
import { DayByDayPlanner } from '../components/DayByDayPlanner';
import { CustomJourneyPlanner } from '../components/CustomJourneyPlanner';
import { getDestinationWhatsAppUrl, getPackageWhatsAppUrl } from '../utils/whatsapp';

export const DestinationDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const destination = getDestinationBySlug(slug);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  if (!destination) {
    return (
      <div className="bg-[#FAF8F4] pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h1 className="font-display text-4xl font-semibold text-[#0D3B3E]">
            Destination Not Found
          </h1>
          <p className="mt-3 text-sm text-[#526060]">
            The destination guide you requested is unavailable. Browse our complete India and International directory below.
          </p>
          <Link
            to="/destinations"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0D3B3E] px-5 py-2.5 text-sm font-semibold text-white"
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
    <div className="bg-[#FAF8F4]">
      {/* A. DESTINATION HERO */}
      <section className="relative min-h-[480px] lg:min-h-[560px] flex items-end pt-28 pb-12">
        <div className="absolute inset-0">
          <ScenicVisual
            imageSrc={destination.heroImage}
            alt={`${destination.name}, ${destination.country}`}
            theme={destination.scenicTheme}
            seed={destination.paletteSeed}
            priority
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#08282A]/92 via-[#08282A]/50 to-[#08282A]/25" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8 text-[#FAF8F4]">
          <Link
            to="/destinations"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F4]/80 hover:text-[#C6A258]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Destinations</span>
          </Link>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#C6A258]">
            {destination.stateOrRegion} · {destination.country}
          </p>
          <h1 className="mt-1 font-display text-[clamp(2.5rem,5vw,4.25rem)] font-semibold leading-tight text-white">
            {destination.name}
          </h1>
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#FAF8F4]/90">
            {destination.tagline}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-white/15 pt-5 text-xs text-[#FAF8F4]/90">
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-[#C6A258]" aria-hidden="true" />
              <span>Best Time: {destination.bestTime}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-[#C6A258]" aria-hidden="true" />
              <span>Suggested Stay: {destination.suggestedDuration}</span>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('destination-overview')}
              className="inline-flex min-h-[44px] items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#0D3B3E] hover:bg-[#FAF8F4] transition-colors"
            >
              Explore Guide
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('destination-custom-planner')}
              className="inline-flex min-h-[44px] items-center rounded-md bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BF5819] transition-colors"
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
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              Destination Overview
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#0D3B3E] md:text-4xl">
              Discover {destination.name}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#172121]">
              {destination.overview}
            </p>
            <p className="mt-4 text-xs text-[#526060]">
              Experiences: {destination.categories.join(' · ')}
            </p>
          </div>

          {/* G. Suggested Duration & Indicative Budget */}
          <aside className="lg:col-span-5 rounded-xl border border-[#0D3B3E]/15 bg-white p-6">
            <h3 className="font-display text-2xl font-semibold text-[#0D3B3E]">
              Suggested Duration & Indicative Budget
            </h3>
            <div className="mt-4 space-y-4 text-sm">
              <div className="flex items-start gap-3 border-b border-[#0D3B3E]/10 pb-3.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0D3B3E]">Suggested Travel Duration</p>
                  <p className="mt-0.5 text-[#526060]">{destination.suggestedDuration}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 border-b border-[#0D3B3E]/10 pb-3.5">
                <IndianRupee className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#0D3B3E]">Indicative Budget Estimate</p>
                  <p className="mt-0.5 tabular-nums text-[#526060]">
                    {destination.indicativeBudgetInr}
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed text-[#526060]">
                Note: Estimates are indicative guidance only, subject to travel season, hotel selection, and transport mode—not an official fixed VK Travels package tariff.
              </p>
            </div>
            <a
              href={getDestinationWhatsAppUrl(destination.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-md bg-[#0D3B3E] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#144A3F] transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Enquire Exact Quote on WhatsApp</span>
            </a>
          </aside>
        </section>

        {/* C. POPULAR ATTRACTIONS */}
        <section aria-labelledby="attractions-heading">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Must-Visit Landmarks
          </p>
          <h2
            id="attractions-heading"
            className="mt-1 font-display text-3xl font-semibold text-[#0D3B3E]"
          >
            Popular Attractions in {destination.name}
          </h2>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {destination.attractions.map((attr, idx) => (
              <div
                key={attr.name}
                className="overflow-hidden rounded-xl border border-[#0D3B3E]/12 bg-white"
              >
                <ScenicVisual
                  imageSrc={attr.image}
                  alt={attr.name}
                  theme={attr.theme}
                  seed={destination.paletteSeed + idx + 3}
                  className="aspect-[4/3] w-full"
                />
                <div className="p-4">
                  <p className="flex items-center gap-1 text-[11px] font-medium text-[#526060]">
                    <MapPin className="h-3 w-3 text-[#D96B27]" aria-hidden="true" />
                    <span>{attr.location}</span>
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#0D3B3E]">
                    {attr.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#526060]">
                    {attr.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* D. THINGS TO DO & E. LOCAL FOOD RECOMMENDATIONS */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6 rounded-xl border border-[#0D3B3E]/12 bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              <Compass className="h-4 w-4" aria-hidden="true" />
              <span>Activities & Experiences</span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#0D3B3E]">
              Things to Do
            </h2>
            <div className="mt-5 space-y-4">
              {destination.thingsToDo.map((todo) => (
                <div
                  key={todo.title}
                  className="border-b border-[#0D3B3E]/10 pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#144A3F]">
                    {todo.category}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-[#0D3B3E]">
                    {todo.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#526060]">
                    {todo.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6 rounded-xl border border-[#0D3B3E]/12 bg-white p-6">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              <Utensils className="h-4 w-4" aria-hidden="true" />
              <span>Culinary Notes</span>
            </div>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#0D3B3E]">
              Local Food Recommendations
            </h2>
            <div className="mt-5 space-y-4">
              {destination.localFood.map((dish) => (
                <div
                  key={dish.name}
                  className="border-b border-[#0D3B3E]/10 pb-4 last:border-b-0 last:pb-0"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#144A3F]">
                    {dish.type}
                  </p>
                  <h3 className="mt-0.5 text-base font-semibold text-[#0D3B3E]">
                    {dish.name}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#526060]">
                    {dish.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* H. AVAILABLE TOUR PACKAGES */}
        <section aria-labelledby="dest-packages-heading">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Curated Itineraries
          </p>
          <h2
            id="dest-packages-heading"
            className="mt-1 font-display text-3xl font-semibold text-[#0D3B3E]"
          >
            Available Packages for {destination.name}
          </h2>

          {matchingPackages.length > 0 ? (
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {matchingPackages.map((pkg) => (
                <div
                  key={pkg.slug}
                  className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#0D3B3E]/15 bg-white"
                >
                  <div>
                    <ScenicVisual
                      imageSrc={pkg.heroImage}
                      alt={pkg.title}
                      theme={pkg.scenicTheme}
                      seed={pkg.paletteSeed}
                      className="aspect-[16/10] w-full"
                    />
                    <div className="p-5">
                      <p className="text-xs font-medium text-[#526060]">{pkg.durationLabel}</p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#0D3B3E]">
                        {pkg.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#526060]">
                        {pkg.shortDescription}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#144A3F]">
                        {pkg.verifiedPriceInr ? `From ${pkg.verifiedPriceInr}` : 'Price on Enquiry'}
                      </p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5 border-t border-[#0D3B3E]/10 p-4">
                    <Link
                      to={`/packages/${pkg.slug}`}
                      className="inline-flex min-h-[40px] items-center justify-center rounded-md bg-[#0D3B3E] px-3 py-2 text-xs font-semibold text-white hover:bg-[#144A3F]"
                    >
                      View Itinerary
                    </Link>
                    <a
                      href={getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-md border border-[#0D3B3E]/25 px-3 py-2 text-xs font-semibold text-[#0D3B3E] hover:bg-[#0D3B3E]/5"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-xl border border-[#0D3B3E]/15 bg-white p-6 md:flex-row md:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                  Custom {destination.name} Itinerary on Request
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-[#526060]">
                  We design {destination.name} trips to order based on your departure city, travel dates, and preferred vehicle or hotel standard.
                </p>
              </div>
              <button
                type="button"
                onClick={() => scrollToSection('destination-custom-planner')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#BF5819]"
              >
                <span>Request Custom Itinerary</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </section>

        {/* I. DAY-TO-DAY TRAVEL PLANNER — COLLAPSED BY DEFAULT */}
        <DayByDayPlanner
          destinationName={destination.name}
          dayItinerary={destination.dayItinerary}
          onJumpToPlanner={() => scrollToSection('destination-custom-planner')}
        />

        {/* F. NEARBY DESTINATIONS */}
        {nearbyDestinations.length > 0 && (
          <section aria-labelledby="nearby-heading">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
              Continue Exploring
            </p>
            <h2
              id="nearby-heading"
              className="mt-1 font-display text-3xl font-semibold text-[#0D3B3E]"
            >
              Nearby & Combinable Destinations
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {nearbyDestinations.map((near) => (
                <Link
                  key={near.slug}
                  to={`/destinations/${near.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#0D3B3E]/12 bg-white transition-colors hover:border-[#D96B27]/45"
                >
                  <ScenicVisual
                    imageSrc={near.heroImage}
                    alt={near.name}
                    theme={near.scenicTheme}
                    seed={near.paletteSeed}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="p-4">
                    <p className="text-[11px] text-[#526060]">{near.stateOrRegion}</p>
                    <h3 className="mt-0.5 font-display text-xl font-semibold text-[#0D3B3E]">
                      {near.name}
                    </h3>
                    <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#D96B27]">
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
