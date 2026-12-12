import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  RotateCcw,
  MapPin,
  Globe2,
  Star,
  Clock,
  Calendar,
  Users,
} from 'lucide-react';
import { TravelCategory, TravelScope } from '../types/travel';
import { HOLIDAY_PACKAGES } from '../data/packages';
import { ALL_DESTINATIONS } from '../data/destinations';

const TRAVEL_CATEGORIES: TravelCategory[] = [
  'Family Holidays',
  'Honeymoon',
  'Adventure',
  'Beach Holidays',
  'Hill Stations',
  'Temple Tours',
  'Cultural Experiences',
  'Cruise Holidays',
  'Weekend Getaways',
];

const DURATION_FILTERS = [
  { value: 'all', label: 'Any Duration' },
  { value: 'short', label: '2–3 Nights (Weekend)' },
  { value: 'medium', label: '4–5 Nights' },
  { value: 'long', label: '6+ Nights' },
];

export const SmartHolidaySearch: React.FC = () => {
  const [query, setQuery] = useState('');
  const [scope, setScope] = useState<'all' | TravelScope>('all');
  const [category, setCategory] = useState<'all' | TravelCategory>('all');
  const [duration, setDuration] = useState('all');
  const [travelDate, setTravelDate] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [hasSearched, setHasSearched] = useState(false);

  const filteredPackages = useMemo(() => {
    return HOLIDAY_PACKAGES.filter((pkg) => {
      if (scope !== 'all' && pkg.scope !== scope) return false;
      if (category !== 'all' && !pkg.categories.includes(category)) return false;
      if (duration === 'short' && pkg.nights > 3) return false;
      if (duration === 'medium' && (pkg.nights < 4 || pkg.nights > 5)) return false;
      if (duration === 'long' && pkg.nights < 6) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const matches =
          pkg.title.toLowerCase().includes(q) ||
          pkg.destinationName.toLowerCase().includes(q) ||
          pkg.regionLabel.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [query, scope, category, duration]);

  const filteredDestinations = useMemo(() => {
    return ALL_DESTINATIONS.filter((dest) => {
      if (scope !== 'all' && dest.scope !== scope) return false;
      if (category !== 'all' && !dest.categories.includes(category)) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const matches =
          dest.name.toLowerCase().includes(q) ||
          dest.stateOrRegion.toLowerCase().includes(q) ||
          dest.country.toLowerCase().includes(q);
        if (!matches) return false;
      }
      return true;
    });
  }, [query, scope, category]);

  const showLiveResults =
    hasSearched ||
    query.trim().length > 0 ||
    scope !== 'all' ||
    category !== 'all' ||
    duration !== 'all';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setHasSearched(true);
  };

  const handleReset = () => {
    setQuery('');
    setScope('all');
    setCategory('all');
    setDuration('all');
    setTravelDate('');
    setTravellers('2');
    setHasSearched(false);
  };

  return (
    <div className="search-float-panel rounded-2xl p-4 sm:p-5">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-[minmax(190px,1.45fr)_minmax(150px,1.1fr)_minmax(150px,1.1fr)_minmax(130px,0.95fr)_minmax(140px,1fr)_minmax(96px,0.68fr)_auto] xl:items-end xl:gap-2.5">
          {/* Destination */}
          <div>
            <label htmlFor="search-dest" className="block text-[11px] font-bold tracking-[0.01em] text-[#073B5C]">
              Destination
            </label>
            <div className="relative mt-1.5">
              <MapPin
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#087EAA]"
                aria-hidden="true"
              />
              <input
                id="search-dest"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search destinations..."
                className="h-[44px] w-full rounded-xl border border-[#073B5C]/15 bg-[#F7FAFC] pl-9 pr-3 text-[13px] font-medium text-[#172B3A] placeholder:text-[#4A6274]/75 focus:border-[#FF762E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF762E]/15 transition-all"
              />
            </div>
          </div>

          {/* Domestic / International */}
          <div>
            <label htmlFor="search-scope" className="block text-[11px] font-bold tracking-[0.01em] text-[#073B5C]">
              Domestic / International
            </label>
            <div className="relative mt-1.5">
              <Globe2
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#073B5C]/75"
                aria-hidden="true"
              />
              <select
                id="search-scope"
                value={scope}
                onChange={(e) => setScope(e.target.value as 'all' | TravelScope)}
                className="h-[44px] w-full rounded-xl border border-[#073B5C]/15 bg-[#F7FAFC] pl-9 pr-2.5 text-[13px] font-medium text-[#172B3A] focus:border-[#FF762E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF762E]/15 transition-all"
              >
                <option value="all">Select Region</option>
                <option value="domestic">Domestic (India)</option>
                <option value="international">International</option>
              </select>
            </div>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="search-cat" className="block text-[11px] font-bold tracking-[0.01em] text-[#073B5C]">
              Travel Category
            </label>
            <div className="relative mt-1.5">
              <Star
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#F5B84B] fill-[#F5B84B]"
                aria-hidden="true"
              />
              <select
                id="search-cat"
                value={category}
                onChange={(e) => setCategory(e.target.value as 'all' | TravelCategory)}
                className="h-[44px] w-full rounded-xl border border-[#073B5C]/15 bg-[#F7FAFC] pl-9 pr-2.5 text-[13px] font-medium text-[#172B3A] focus:border-[#FF762E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF762E]/15 transition-all"
              >
                <option value="all">All Categories</option>
                {TRAVEL_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preferred Duration */}
          <div>
            <label htmlFor="search-dur" className="block text-[11px] font-bold tracking-[0.01em] text-[#073B5C]">
              Duration
            </label>
            <div className="relative mt-1.5">
              <Clock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#087EAA]"
                aria-hidden="true"
              />
              <select
                id="search-dur"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="h-[44px] w-full rounded-xl border border-[#073B5C]/15 bg-[#F7FAFC] pl-9 pr-2 text-[13px] font-medium text-[#172B3A] focus:border-[#FF762E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF762E]/15 transition-all"
              >
                {DURATION_FILTERS.map((d) => (
                  <option key={d.value} value={d.value}>
                    {d.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Travel Date */}
          <div>
            <label htmlFor="search-date" className="block text-[11px] font-bold tracking-[0.01em] text-[#073B5C]">
              Travel Date
            </label>
            <div className="relative mt-1.5">
              <Calendar
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#087EAA]"
                aria-hidden="true"
              />
              <input
                id="search-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="h-[44px] w-full rounded-xl border border-[#073B5C]/15 bg-[#F7FAFC] pl-9 pr-2 text-[12.5px] font-medium text-[#172B3A] focus:border-[#FF762E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF762E]/15 transition-all"
              />
            </div>
          </div>

          {/* Travellers */}
          <div>
            <label htmlFor="search-pax" className="block text-[11px] font-bold tracking-[0.01em] text-[#073B5C]">
              Travellers
            </label>
            <div className="relative mt-1.5">
              <Users
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#087EAA]"
                aria-hidden="true"
              />
              <input
                id="search-pax"
                type="number"
                min={1}
                max={60}
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="h-[44px] w-full rounded-xl border border-[#073B5C]/15 bg-[#F7FAFC] pl-9 pr-2.5 text-[13px] font-semibold tabular-nums text-[#172B3A] focus:border-[#FF762E] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#FF762E]/15 transition-all"
              />
            </div>
          </div>

          {/* Inline Find Packages Button */}
          <div className="sm:col-span-2 lg:col-span-3 xl:col-span-1 flex items-center gap-2 pt-1 xl:pt-0">
            <button
              type="submit"
              className="inline-flex h-[46px] w-full xl:w-auto xl:min-w-[162px] items-center justify-center gap-2 rounded-xl btn-primary-gradient px-6 text-sm font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF762E]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Find Packages</span>
            </button>
          </div>
        </div>

        {/* Show subtle filter status & reset only when active */}
        {showLiveResults && (
          <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#073B5C]/10 pt-3">
            <p className="text-xs text-[#4A6274]">
              Live matches across {ALL_DESTINATIONS.length} destinations and {HOLIDAY_PACKAGES.length} curated packages
              {travelDate ? ` · Target date: ${travelDate}` : ''}
              {travellers ? ` · ${travellers} traveller(s)` : ''}
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#073B5C]/20 px-3 py-1.5 text-xs font-semibold text-[#073B5C] hover:bg-[#EAF5FA] transition-colors"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              <span>Reset filters</span>
            </button>
          </div>
        )}
      </form>

      {/* Live Filtered Results Panel */}
      {showLiveResults && (
        <div className="mt-6 border-t border-[#073B5C]/12 pt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Matching Packages */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-[#073B5C]">
                  Matching Packages ({filteredPackages.length})
                </h3>
                <Link
                  to={`/packages?scope=${scope}&category=${encodeURIComponent(category)}&q=${encodeURIComponent(query)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF762E] hover:underline"
                >
                  <span>Browse all</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              {filteredPackages.length > 0 ? (
                <div className="mt-3 space-y-2.5">
                  {filteredPackages.slice(0, 4).map((pkg) => (
                    <Link
                      key={pkg.slug}
                      to={`/packages/${pkg.slug}`}
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#073B5C]/12 bg-[#F7FAFC] px-4 py-3 hover:border-[#FF762E]/40 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#073B5C]">{pkg.title}</p>
                        <p className="text-xs text-[#4A6274]">
                          {pkg.destinationName} · {pkg.durationLabel}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#FF762E] whitespace-nowrap shrink-0">
                        View Itinerary
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#4A6274]">
                  No fixed-template package matches these filters. Explore matching destinations or request a custom itinerary.
                </p>
              )}
            </div>

            {/* Matching Destinations */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-[#073B5C]">
                  Matching Destinations ({filteredDestinations.length})
                </h3>
                <Link
                  to={`/destinations?scope=${scope}&q=${encodeURIComponent(query)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF762E] hover:underline"
                >
                  <span>Full directory</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              {filteredDestinations.length > 0 ? (
                <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {filteredDestinations.slice(0, 6).map((dest) => (
                    <Link
                      key={dest.slug}
                      to={`/destinations/${dest.slug}`}
                      className="rounded-lg border border-[#073B5C]/12 bg-[#F7FAFC] px-3.5 py-2.5 hover:border-[#FF762E]/40 transition-colors"
                    >
                      <p className="text-sm font-semibold text-[#073B5C]">{dest.name}</p>
                      <p className="text-xs text-[#4A6274]">
                        {dest.stateOrRegion} · {dest.country}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#4A6274]">
                  No destinations matched "{query}". Try clearing filters or searching another Indian state or country.
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
