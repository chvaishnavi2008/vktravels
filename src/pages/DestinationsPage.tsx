import React, { useMemo, useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { ChevronDown, ChevronUp, Search, ArrowRight } from 'lucide-react';
import {
  ALL_DESTINATIONS,
  DOMESTIC_STATE_DIRECTORY,
  INTERNATIONAL_DESTINATIONS,
} from '../data/destinations';
import { getDestinationStartingPrice } from '../data/destinationPricing';
import { ScenicVisual } from '../components/ScenicVisual';
import { TravelCategory } from '../types/travel';

const CATEGORIES: ('All' | TravelCategory)[] = [
  'All',
  'Hill Stations',
  'Beach Holidays',
  'Temple Tours',
  'Family Holidays',
  'Honeymoon',
  'Adventure',
  'Cultural Experiences',
  'Cruise Holidays',
  'Weekend Getaways',
];

const REGIONS = [
  'All Regions',
  'South India',
  'West & Central India',
  'North & Himalayas',
  'East & North-East India',
] as const;

export const DestinationsPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const initialScope = searchParams.get('scope');
  const initialQuery = searchParams.get('q') || '';

  const [scopeTab, setScopeTab] = useState<'all' | 'domestic' | 'international'>(
    initialScope === 'domestic' || initialScope === 'international' ? initialScope : 'all'
  );
  const [searchText, setSearchText] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState<'All' | TravelCategory>('All');
  const [selectedRegion, setSelectedRegion] = useState<string>('All Regions');
  const [expandedStates, setExpandedStates] = useState<Record<string, boolean>>({
    'Andhra Pradesh': true,
    'Tamil Nadu': true,
    Kerala: true,
    Karnataka: true,
    Goa: true,
    Rajasthan: true,
    'Himachal Pradesh': false,
    Uttarakhand: false,
    'Jammu & Kashmir': false,
    Ladakh: false,
    Meghalaya: false,
    'Other Indian Destinations & States': false,
  });

  useEffect(() => {
    if (initialScope === 'domestic' || initialScope === 'international') {
      setScopeTab(initialScope);
    }
  }, [initialScope]);

  const toggleState = (state: string) => {
    setExpandedStates((prev) => ({ ...prev, [state]: !prev[state] }));
  };

  const filteredDomesticGroups = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return DOMESTIC_STATE_DIRECTORY.filter((group) => {
      if (selectedRegion !== 'All Regions' && group.region !== selectedRegion) return false;
      return true;
    })
      .map((group) => {
        const filteredDests = group.destinations.filter((d) => {
          if (selectedCategory !== 'All' && !d.categories.includes(selectedCategory)) return false;
          if (q) {
            const match =
              d.name.toLowerCase().includes(q) ||
              group.state.toLowerCase().includes(q) ||
              d.highlight.toLowerCase().includes(q);
            if (!match) return false;
          }
          return true;
        });
        return { ...group, destinations: filteredDests };
      })
      .filter((group) => group.destinations.length > 0);
  }, [searchText, selectedCategory, selectedRegion]);

  const filteredInternational = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return INTERNATIONAL_DESTINATIONS.filter((dest) => {
      if (selectedCategory !== 'All' && !dest.categories.includes(selectedCategory)) return false;
      if (q) {
        return (
          dest.name.toLowerCase().includes(q) ||
          dest.country.toLowerCase().includes(q) ||
          dest.tagline.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [searchText, selectedCategory]);

  const totalDomesticCount = filteredDomesticGroups.reduce((acc, g) => acc + g.destinations.length, 0);

  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        {/* Page Intro */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            Destination Directory
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
            Explore Destinations from Tirupati Across India & Abroad
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
            Browse domestic and international destination guides for journeys planned from Tirupati. Open a guide for attractions, local highlights, and relevant holiday packages. Planning a local transfer too?{' '}
            <Link to="/car-rentals" className="font-semibold text-[#087EAA] hover:underline">
              Explore Tirupati cab services.
            </Link>
          </p>
        </div>

        {/* Filter Controls */}
        <div className="mt-8 rounded-xl border border-[#35245F]/15 bg-white p-5">
          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            {/* Search Input */}
            <div className="relative md:col-span-5">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#54526D]"
                aria-hidden="true"
              />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search state, city, or country..."
                aria-label="Search destinations"
                className="w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] py-2.5 pl-10 pr-4 text-sm text-[#25243A] focus:border-[#087EAA] focus:bg-white focus:outline-none"
              />
            </div>

            {/* Scope Segmented Switch */}
            <div className="md:col-span-4 flex items-center gap-1 rounded-lg bg-[#EBF1F8] p-1">
              {(['all', 'domestic', 'international'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setScopeTab(tab)}
                  className={`flex-1 rounded-md px-3 py-2 text-xs font-semibold capitalize whitespace-nowrap transition-colors ${
                    scopeTab === tab
                      ? 'bg-white text-[#35245F] shadow-sm'
                      : 'text-[#54526D] hover:text-[#35245F]'
                  }`}
                >
                  {tab === 'all' ? 'All' : tab === 'domestic' ? 'India (Domestic)' : 'International'}
                </button>
              ))}
            </div>

            {/* Category Select */}
            <div className="md:col-span-3">
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as 'All' | TravelCategory)}
                aria-label="Filter by travel category"
                className="w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm text-[#25243A] focus:border-[#087EAA] focus:bg-white focus:outline-none"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Travel Categories' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* SECTION 1: DOMESTIC DESTINATIONS (INDIA — STATE-WISE) */}
        {(scopeTab === 'all' || scopeTab === 'domestic') && (
          <section className="mt-12" aria-labelledby="domestic-heading">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between border-b border-[#35245F]/12 pb-5">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                  Domestic Directory · India
                </p>
                <h2
                  id="domestic-heading"
                  className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
                >
                  Explore India by State ({totalDomesticCount} Destinations)
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {REGIONS.map((region) => (
                  <button
                    key={region}
                    type="button"
                    onClick={() => setSelectedRegion(region)}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                      selectedRegion === region
                        ? 'bg-[#35245F] text-white'
                        : 'bg-white text-[#54526D] border border-[#35245F]/15 hover:text-[#35245F]'
                    }`}
                  >
                    {region}
                  </button>
                ))}
              </div>
            </div>

            {filteredDomesticGroups.length > 0 ? (
              <div className="mt-6 space-y-4">
                {filteredDomesticGroups.map((group) => {
                  const isOpen =
                    searchText.trim().length > 0 ||
                    selectedCategory !== 'All' ||
                    selectedRegion !== 'All Regions' ||
                    !!expandedStates[group.state];

                  return (
                    <div
                      key={group.state}
                      className="overflow-hidden rounded-xl border border-[#35245F]/15 bg-white"
                    >
                      <button
                        type="button"
                        onClick={() => toggleState(group.state)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#F5F8FC] transition-colors"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="font-display text-2xl font-semibold text-[#35245F]">
                              {group.state}
                            </h3>
                            <span className="text-xs text-[#54526D]">
                              · {group.region} · {group.destinations.length} places
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-[#54526D]">{group.summary}</p>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-5 w-5 shrink-0 text-[#35245F]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-5 w-5 shrink-0 text-[#35245F]" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="border-t border-[#35245F]/10 bg-[#F5F8FC]/70 p-5">
                          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                            {group.destinations.map((item) => {
                              const fullDest = ALL_DESTINATIONS.find((d) => d.slug === item.slug);
                              return (
                                <Link
                                  key={item.slug}
                                  to={`/destinations/${item.slug}`}
                                  className="group overflow-hidden rounded-lg border border-[#35245F]/12 bg-white transition-colors hover:border-[#087EAA]/50"
                                >
                                  <div className="aspect-[16/10] overflow-hidden">
                                    <ScenicVisual
                                      imageSrc={fullDest?.heroImage}
                                      alt={`${item.name}, ${group.state}`}
                                      theme={item.theme}
                                      seed={fullDest?.paletteSeed || item.name.length}
                                      className="h-full w-full group-hover:scale-[1.03] transition-transform duration-500"
                                    />
                                  </div>
                                  <div className="p-3.5">
                                    <h4 className="font-display text-xl font-semibold text-[#35245F]">
                                      {item.name}
                                    </h4>
                                    <p className="mt-1 line-clamp-2 text-xs text-[#54526D]">
                                      {item.highlight}
                                    </p>
                                    {getDestinationStartingPrice(item.slug) && (
                                      <p className="mt-2 inline-flex rounded-full bg-[#F6F1DF] px-2.5 py-1 text-[11px] font-semibold text-[#35245F]">
                                        {getDestinationStartingPrice(item.slug)}
                                      </p>
                                    )}
                                    <span className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#087EAA]">
                                      <span>Explore Guide</span>
                                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                    </span>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-[#35245F]/12 bg-white p-8 text-center">
                <p className="text-sm text-[#54526D]">
                  No Indian destinations match your current filters.
                </p>
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: INTERNATIONAL DESTINATIONS */}
        {(scopeTab === 'all' || scopeTab === 'international') && (
          <section className="mt-16" aria-labelledby="intl-heading">
            <div className="border-b border-[#35245F]/12 pb-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Global Collection
              </p>
              <h2
                id="intl-heading"
                className="mt-1 font-display text-3xl font-semibold text-[#35245F]"
              >
                International Destinations ({filteredInternational.length})
              </h2>
            </div>

            {filteredInternational.length > 0 ? (
              <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredInternational.map((dest) => (
                  <Link
                    key={dest.slug}
                    to={`/destinations/${dest.slug}`}
                    className="group overflow-hidden rounded-xl border border-[#35245F]/15 bg-white transition-colors hover:border-[#087EAA]/50"
                  >
                    <div className="aspect-[4/3] overflow-hidden">
                      <ScenicVisual
                        imageSrc={dest.heroImage}
                        alt={`${dest.name}, ${dest.country}`}
                        theme={dest.scenicTheme}
                        seed={dest.paletteSeed}
                        className="h-full w-full group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    </div>
                    <div className="p-4">
                      <p className="text-xs text-[#54526D]">
                        {dest.country} · {dest.bestTime.split('(')[0].trim()}
                      </p>
                      <h3 className="mt-1 font-display text-2xl font-semibold text-[#35245F]">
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
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#087EAA]">
                        <span>View Destination Guide</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="mt-6 rounded-xl border border-[#35245F]/12 bg-white p-8 text-center">
                <p className="text-sm text-[#54526D]">
                  No international destinations match your current filters.
                </p>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
};
