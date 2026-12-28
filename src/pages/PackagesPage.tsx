import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { ArrowRight, Search, MessageCircle, Clock, RotateCcw } from 'lucide-react';
import { HOLIDAY_PACKAGES } from '../data/packages';
import { INTERNATIONAL_DESTINATIONS } from '../data/destinations';
import {
  formatStartingPrice,
  getDestinationStartingPrice,
} from '../data/destinationPricing';
import { ScenicVisual } from '../components/ScenicVisual';
import { HolidayPackage, TravelCategory } from '../types/travel';
import {
  buildWhatsAppUrl,
  getDestinationWhatsAppUrl,
  getPackageWhatsAppUrl,
} from '../utils/whatsapp';

const CATEGORIES: ('All' | TravelCategory)[] = [
  'All',
  'Family Holidays',
  'Honeymoon',
  'Hill Stations',
  'Beach Holidays',
  'Temple Tours',
  'Adventure',
  'Cultural Experiences',
  'Cruise Holidays',
  'Weekend Getaways',
];

export const PackagesPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [scope, setScope] = useState<'all' | 'domestic' | 'international'>('all');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<'All' | TravelCategory>('All');
  const [durationFilter, setDurationFilter] = useState<'all' | 'short' | 'medium' | 'long'>('all');
  const [budgetFilter, setBudgetFilter] = useState<'all' | 'custom-quote'>('all');

  useEffect(() => {
    const s = searchParams.get('scope');
    const c = searchParams.get('category');
    const q = searchParams.get('q');
    if (s === 'domestic' || s === 'international') setScope(s);
    if (c && CATEGORIES.includes(c as TravelCategory)) setCategory(c as TravelCategory);
    if (q) setQuery(q);
  }, [searchParams]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return HOLIDAY_PACKAGES.filter((pkg) => {
      if (scope !== 'all' && pkg.scope !== scope) return false;
      if (category !== 'All' && !pkg.categories.includes(category)) return false;
      if (durationFilter === 'short' && pkg.nights > 3) return false;
      if (durationFilter === 'medium' && (pkg.nights < 4 || pkg.nights > 5)) return false;
      if (durationFilter === 'long' && pkg.nights < 6) return false;
      if (budgetFilter === 'custom-quote' && pkg.verifiedPriceInr) return false;
      if (q) {
        const hit =
          pkg.title.toLowerCase().includes(q) ||
          pkg.destinationName.toLowerCase().includes(q) ||
          pkg.regionLabel.toLowerCase().includes(q) ||
          pkg.durationLabel.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [scope, category, durationFilter, budgetFilter, query]);

  const domesticPackages = filtered.filter((p) => p.scope === 'domestic');
  const keralaGatewayPackages = domesticPackages.filter(
    (p) => p.collectionGroup === 'kerala-family-gateway'
  );
  const southIndiaGetaways = domesticPackages.filter(
    (p) => p.collectionGroup === 'south-india-getaways'
  );
  const otherDomesticPackages = domesticPackages.filter(
    (p) => !p.collectionGroup
  );
  const internationalPackages = filtered.filter((p) => p.scope === 'international');
  const dubaiPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'dubai'
  );
  const baliPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'bali'
  );
  const malaysiaPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'malaysia'
  );
  const maldivesPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'maldives'
  );
  const vietnamPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'vietnam'
  );
  const europePackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'europe'
  );
  const nepalPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'nepal'
  );
  const sriLankaPackages = internationalPackages.filter(
    (p) => p.destinationSlug === 'sri-lanka'
  );
  const otherInternationalPackages = internationalPackages.filter(
    (p) =>
      p.destinationSlug !== 'dubai' &&
      p.destinationSlug !== 'maldives' &&
      p.destinationSlug !== 'malaysia' &&
      p.destinationSlug !== 'bali' &&
      p.destinationSlug !== 'vietnam' &&
      p.destinationSlug !== 'europe' &&
      p.destinationSlug !== 'nepal' &&
      p.destinationSlug !== 'sri-lanka'
  );
  const filteredInternationalDestinations = useMemo(() => {
    const q = query.trim().toLowerCase();
    return INTERNATIONAL_DESTINATIONS.filter((dest) => {
      if (category !== 'All' && !dest.categories.includes(category)) return false;
      if (q) {
        return (
          dest.name.toLowerCase().includes(q) ||
          dest.country.toLowerCase().includes(q) ||
          dest.stateOrRegion.toLowerCase().includes(q) ||
          dest.tagline.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, query]);

  const resetFilters = () => {
    setScope('all');
    setQuery('');
    setCategory('All');
    setDurationFilter('all');
    setBudgetFilter('all');
  };

  const renderPackageCard = (pkg: HolidayPackage) => (
    <article
      key={pkg.slug}
      className="flex flex-col overflow-hidden rounded-xl border border-[#35245F]/15 bg-white"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <ScenicVisual
          imageSrc={pkg.cardImage || pkg.heroImage}
          alt={`${pkg.title} — ${pkg.durationLabel}`}
          theme={pkg.scenicTheme}
          seed={pkg.paletteSeed}
          className="h-full w-full"
        />
      </div>
      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#54526D]">
            <span>{pkg.destinationName}</span>
            <span className="inline-flex items-center gap-1 font-mono text-[#35245F]">
              <Clock className="h-3.5 w-3.5 text-[#087EAA]" aria-hidden="true" />
              {pkg.durationLabel}
            </span>
          </div>
          <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#35245F]">
            {pkg.title}
          </h3>
          <p className="mt-2 text-xs leading-relaxed text-[#54526D]">
            {pkg.shortDescription}
          </p>
          {pkg.showHighlightsOnCard && pkg.highlights.length > 0 && (
            <ul className="mt-2.5 space-y-1 border-t border-[#35245F]/8 pt-2.5 text-[11px] leading-snug text-[#25243A]">
              {pkg.highlights.slice(0, 3).map((hl) => (
                <li key={hl} className="flex items-start gap-1.5">
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#087EAA]"
                    aria-hidden="true"
                  />
                  <span className="line-clamp-2">{hl}</span>
                </li>
              ))}
            </ul>
          )}
          {pkg.accommodationSummary && (
            <p className="mt-2 text-[11px] font-semibold text-[#35245F]">
              Stay: {pkg.accommodationSummary}
            </p>
          )}
          <p className="mt-2.5 text-xs font-semibold text-[#087EAA]">
            {pkg.verifiedPriceInr ? formatStartingPrice(pkg.verifiedPriceInr) : 'Price on Enquiry · Custom Quote'}
          </p>
        </div>

        <div
          className={`mt-5 grid gap-2 border-t border-[#35245F]/10 pt-4 ${
            pkg.showHighlightsOnCard
              ? 'grid-cols-1 xl:grid-cols-[1fr_1.45fr]'
              : 'grid-cols-2 gap-2.5'
          }`}
        >
          <Link
            to={`/packages/${pkg.slug}`}
            className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#35245F] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#087EAA] transition-colors"
          >
            View Package
          </Link>
          <a
            href={
              pkg.whatsappMessage
                ? buildWhatsAppUrl(pkg.whatsappMessage)
                : getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md btn-whatsapp px-3 py-2 text-xs font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0 text-[#FFFFFF]" aria-hidden="true" />
            <span>{pkg.showHighlightsOnCard ? 'Enquire on WhatsApp' : 'WhatsApp'}</span>
          </a>
        </div>
      </div>
    </article>
  );

  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            Holiday Packages
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
            Tirupati Tour Packages & Holidays Across India and Abroad
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
            Explore Tirupati tour packages alongside domestic and international itineraries. Each duration opens its own digital brochure with day-by-day sightseeing, inclusions, exclusions, and enquiry notes. Departures can be planned from Tirupati, Chennai, Bengaluru, and Hyderabad. For local transfers,{' '}
            <Link to="/car-rentals" className="font-semibold text-[#087EAA] hover:underline">
              view cab services and car rentals in Tirupati.
            </Link>
          </p>
        </div>

        {/* Filters Panel */}
        <div className="mt-8 rounded-xl border border-[#35245F]/15 bg-white p-5">
          <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-12">
            <div className="relative lg:col-span-3">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#54526D]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Destination or package..."
                aria-label="Filter packages by destination"
                className="w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] py-2.5 pl-9 pr-3 text-sm text-[#25243A] focus:border-[#087EAA] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="lg:col-span-3 flex items-center gap-1 rounded-lg bg-[#EBF1F8] p-1">
              {(['all', 'domestic', 'international'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setScope(tab)}
                  className={`flex-1 rounded-md px-2.5 py-2 text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                    scope === tab
                      ? 'bg-white text-[#35245F] shadow-sm'
                      : 'text-[#54526D] hover:text-[#35245F]'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab}
                </button>
              ))}
            </div>

            <div className="lg:col-span-2">
              <select
                value={durationFilter}
                onChange={(e) => setDurationFilter(e.target.value as typeof durationFilter)}
                aria-label="Filter by duration"
                className="w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3 py-2.5 text-sm text-[#25243A] focus:border-[#087EAA] focus:bg-white focus:outline-none"
              >
                <option value="all">All Durations</option>
                <option value="short">2–3 Nights</option>
                <option value="medium">4–5 Nights</option>
                <option value="long">6+ Nights</option>
              </select>
            </div>

            <div className="lg:col-span-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as 'All' | TravelCategory)}
                aria-label="Filter by category"
                className="w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3 py-2.5 text-sm text-[#25243A] focus:border-[#087EAA] focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>

            <div className="lg:col-span-2 flex items-center gap-2">
              <select
                value={budgetFilter}
                onChange={(e) => setBudgetFilter(e.target.value as typeof budgetFilter)}
                aria-label="Filter by pricing type"
                className="w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3 py-2.5 text-sm text-[#25243A] focus:border-[#087EAA] focus:bg-white focus:outline-none"
              >
                <option value="all">All Quotes</option>
                <option value="custom-quote">Custom Quote Only</option>
              </select>
              <button
                type="button"
                onClick={resetFilters}
                title="Reset filters"
                aria-label="Reset package filters"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-md border border-[#35245F]/20 text-[#35245F] hover:bg-[#35245F]/5"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Domestic Packages */}
        {(scope === 'all' || scope === 'domestic') && (
          <section className="mt-12" aria-labelledby="dom-pkg-heading">
            <div className="border-b border-[#35245F]/12 pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Explore India
              </p>
              <h2
                id="dom-pkg-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
              >
                Domestic Holiday Packages ({domesticPackages.length})
              </h2>
            </div>

            {/* Dedicated Kerala Tour Packages Showcase (3 separate Family Gateway itineraries) */}
            {keralaGatewayPackages.length > 0 && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]">
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    God’s Own Country · Three Separate Itineraries
                  </p>
                  <h3 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Kerala</span> Tour Packages
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Choose between our hotel-based 3N/4D getaway, the 3N/4D Alleppey houseboat edition, or the extended 4N/5D Munnar, Thekkady &amp; houseboat circuit.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {keralaGatewayPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Dedicated South India Tour Packages Showcase (Ooty, Pondicherry, Madurai & Kodaikanal) */}
            {southIndiaGetaways.length > 0 && (
              <div className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]">
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    Hill Stations &amp; Coastal Escapes
                  </p>
                  <h3 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Ooty, Pondicherry</span> &amp; Kodaikanal
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Separate 2 Nights / 3 Days itineraries across the Nilgiri tea hills, Pondicherry’s French coast, and Madurai–Kodaikanal’s misty peaks.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {southIndiaGetaways.map(renderPackageCard)}
                </div>
              </div>
            )}

            {otherDomesticPackages.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherDomesticPackages.map(renderPackageCard)}
              </div>
            ) : domesticPackages.length === 0 ? (
              <p className="mt-6 text-sm text-[#54526D]">
                No domestic packages match your selected filters.
              </p>
            ) : null}
          </section>
        )}

        {/* International Packages */}
        {(scope === 'all' || scope === 'international') && (
          <section className="mt-16" aria-labelledby="intl-pkg-heading">
            <div className="border-b border-[#35245F]/12 pb-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Overseas Holidays
              </p>
              <h2
                id="intl-pkg-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
              >
                International Destinations ({filteredInternationalDestinations.length})
              </h2>
            </div>

            {filteredInternationalDestinations.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
                {filteredInternationalDestinations.map((dest) => (
                  <article
                    key={dest.slug}
                    className="group flex flex-col overflow-hidden rounded-xl border border-[#35245F]/15 bg-white transition-colors hover:border-[#087EAA]/50"
                  >
                    <Link
                      to={`/destinations/${dest.slug}`}
                      className="block aspect-[4/3] overflow-hidden"
                    >
                      <ScenicVisual
                        imageSrc={dest.heroImage}
                        alt={`${dest.name}, ${dest.country}`}
                        theme={dest.scenicTheme}
                        seed={dest.paletteSeed}
                        className="h-full w-full group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </Link>
                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <p className="text-[11px] font-medium text-[#54526D]">
                          {dest.stateOrRegion}
                        </p>
                        <h3 className="mt-0.5 font-display text-2xl font-semibold text-[#35245F]">
                          {dest.name}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#54526D]">
                          {dest.tagline}
                        </p>
                        {getDestinationStartingPrice(dest.slug) && (
                          <p className="mt-3 inline-flex rounded-full bg-[#F6F1DF] px-3 py-1.5 text-xs font-semibold text-[#35245F]">
                            {getDestinationStartingPrice(dest.slug)}
                          </p>
                        )}
                      </div>
                      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#35245F]/10 pt-3">
                        <Link
                          to={`/destinations/${dest.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#087EAA] hover:text-[#35245F] transition-colors"
                        >
                          <span>Explore Overview</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                        <a
                          href={getDestinationWhatsAppUrl(dest.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Enquire about ${dest.name} on WhatsApp`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md btn-whatsapp text-[#FFFFFF]"
                        >
                          <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <p className="mt-6 text-sm text-[#54526D]">
                No international destinations match your selected filters.
              </p>
            )}

            <div className="mt-12 border-b border-[#35245F]/12 pb-3">
              <h3 className="font-display text-2xl font-semibold text-[#35245F]">
                International Holiday Packages ({internationalPackages.length})
              </h3>
            </div>

            {/* Dubai Section under International Packages */}
            {dubaiPackages.length > 0 && (
              <div
                id="dubai-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    United Arab Emirates · Dubai Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Dubai</span> Holiday Packages ({dubaiPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Explore our 4N/5D and 5N/6D Dubai itineraries featuring Marina Dhow Cruises, Burj Khalifa 124th floor, Desert Safari BBQ dinners, Abu Dhabi Sheikh Zayed Grand Mosque, Dubai Aquarium, and Wild Wadi or Atlantis Aquaventure.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {dubaiPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Bali Section under International Packages */}
            {baliPackages.length > 0 && (
              <div
                id="bali-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    Indonesia · Island of the Gods · Bali Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Bali</span> Holiday Packages ({baliPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Explore our 3N/4D, 4N/5D, 5N/6D, and 6N/7D Bali itineraries spanning Ubud artisan villages, Kintamani volcano vistas, Nusa Dua, Seminyak pool cottages, East Bali heritage temples, and Nusa Penida coastal coves.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {baliPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Malaysia Section under International Packages */}
            {malaysiaPackages.length > 0 && (
              <div
                id="malaysia-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    South-East Asia · Malaysia Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Malaysia</span> Holiday Packages ({malaysiaPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Discover Kuala Lumpur night tours, Batu Caves, Genting Highlands, Sunway Lagoon, and Langkawi island-hopping &amp; Sky Bridge itineraries across 3N/4D, 4N/5D, and 5N/6D durations.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {malaysiaPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Maldives Section under International Packages */}
            {maldivesPackages.length > 0 && (
              <div
                id="maldives-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    Indian Ocean · Maldives Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Maldives</span> Holiday Packages ({maldivesPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Explore our coral atoll island getaways, family beach &amp; submarine holidays, and Beach Villa &amp; Water Villa stays across 3N/4D, 4N/5D, and 5N/6D itineraries.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {maldivesPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Vietnam Section under International Packages */}
            {vietnamPackages.length > 0 && (
              <div
                id="vietnam-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    South-East Asia · Vietnam Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Vietnam</span> Holiday Packages ({vietnamPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Discover Hanoi’s historic Old Quarter, overnight Halong Bay cruises, Ninh Binh &amp; Tam Coc limestone valleys, Ho Chi Minh City, Cu Chi Tunnels, and Phu Quoc Island across 3N/4D, 4N/5D, and 5N/6D itineraries.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {vietnamPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Europe Section under International Packages */}
            {europePackages.length > 0 && (
              <div
                id="europe-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    Multi-Country Grand Tour · Europe Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Europe</span> Holiday Packages ({europePackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Journey across 9 European countries—UK, France, The Netherlands, Belgium, Germany, Switzerland, Austria, Vatican City &amp; Italy—with Eurostar rail, Alpine peaks, Indian meals, and a dedicated Tour Manager.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {europePackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Nepal Section under International Packages */}
            {nepalPackages.length > 0 && (
              <div
                id="nepal-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    Himalayas · Nepal Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Nepal</span> Holiday Packages ({nepalPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Explore sacred Pashupatinath and Muktinath Temple pilgrimages alongside Kathmandu Valley heritage, Manakamana Temple, Jomsom mountain flights, and Pokhara’s Annapurna lakeside vistas.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {nepalPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {/* Sri Lanka Section under International Packages */}
            {sriLankaPackages.length > 0 && (
              <div
                id="sri-lanka-international-packages"
                className="mt-8 overflow-hidden rounded-2xl border border-[#35245F]/15 bg-white shadow-[0_14px_38px_rgba(53,36,95,0.08)]"
              >
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-7 sm:px-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                    South Asia · Sri Lanka Collection
                  </p>
                  <h4 className="hero-text-shadow mt-1.5 font-display text-3xl font-semibold text-white sm:text-4xl">
                    <span className="hero-gold-accent">Sri Lanka</span> Holiday Packages ({sriLankaPackages.length})
                  </h4>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/88">
                    Walk the sacred Ramayana heritage trail across Munneswaram, Sigiriya, Trincomalee Koneswaram Temple, Kandy Temple of the Tooth, Seetha Amman Temple, and Nuwara Eliya’s misty tea highlands.
                  </p>
                </div>
                <div className="grid gap-6 p-6 md:grid-cols-2 lg:grid-cols-3 sm:p-7">
                  {sriLankaPackages.map(renderPackageCard)}
                </div>
              </div>
            )}

            {otherInternationalPackages.length > 0 ? (
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherInternationalPackages.map(renderPackageCard)}
              </div>
            ) : internationalPackages.length === 0 ? (
              <p className="mt-6 text-sm text-[#54526D]">
                No international packages match your selected filters.
              </p>
            ) : null}
          </section>
        )}
      </div>
    </div>
  );
};
