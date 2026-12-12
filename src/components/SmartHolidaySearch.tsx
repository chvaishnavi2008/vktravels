import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight, RotateCcw } from 'lucide-react';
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
    <div className="rounded-xl border border-[#0D3B3E]/15 bg-white p-5 shadow-lg md:p-7">
      <form onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {/* Destination */}
          <div className="lg:col-span-2">
            <label htmlFor="search-dest" className="block text-xs font-semibold text-[#0D3B3E]">
              Destination
            </label>
            <input
              id="search-dest"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tirupati, Araku, Kerala, Singapore..."
              className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:bg-white focus:outline-none"
            />
          </div>

          {/* Domestic / International */}
          <div>
            <label htmlFor="search-scope" className="block text-xs font-semibold text-[#0D3B3E]">
              Region
            </label>
            <select
              id="search-scope"
              value={scope}
              onChange={(e) => setScope(e.target.value as 'all' | TravelScope)}
              className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-3 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:bg-white focus:outline-none"
            >
              <option value="all">Domestic & International</option>
              <option value="domestic">Domestic (India)</option>
              <option value="international">International</option>
            </select>
          </div>

          {/* Category */}
          <div>
            <label htmlFor="search-cat" className="block text-xs font-semibold text-[#0D3B3E]">
              Travel Category
            </label>
            <select
              id="search-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as 'all' | TravelCategory)}
              className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-3 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:bg-white focus:outline-none"
            >
              <option value="all">All Categories</option>
              {TRAVEL_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Duration */}
          <div>
            <label htmlFor="search-dur" className="block text-xs font-semibold text-[#0D3B3E]">
              Duration
            </label>
            <select
              id="search-dur"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-3 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:bg-white focus:outline-none"
            >
              {DURATION_FILTERS.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {/* Travel Dates + Travellers */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label htmlFor="search-date" className="block text-xs font-semibold text-[#0D3B3E]">
                Travel Date
              </label>
              <input
                id="search-date"
                type="date"
                value={travelDate}
                onChange={(e) => setTravelDate(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-2.5 py-2.5 text-xs text-[#172121] focus:border-[#D96B27] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label htmlFor="search-pax" className="block text-xs font-semibold text-[#0D3B3E]">
                Travellers
              </label>
              <input
                id="search-pax"
                type="number"
                min={1}
                max={60}
                value={travellers}
                onChange={(e) => setTravellers(e.target.value)}
                className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-2.5 py-2.5 text-sm tabular-nums text-[#172121] focus:border-[#D96B27] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#0D3B3E]/10 pt-4">
          <p className="text-xs text-[#526060]">
            Showing live matches across {ALL_DESTINATIONS.length} destinations and {HOLIDAY_PACKAGES.length} curated packages
            {travelDate ? ` · Target date: ${travelDate}` : ''}
            {travellers ? ` · ${travellers} traveller(s)` : ''}
          </p>
          <div className="flex items-center gap-3">
            {showLiveResults && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#0D3B3E]/20 px-3.5 py-2 text-xs font-semibold text-[#0D3B3E] hover:bg-[#0D3B3E]/5"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
            <button
              type="submit"
              className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#D96B27] px-5 py-2 text-sm font-semibold text-white hover:bg-[#BF5819] transition-colors"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Find Journeys</span>
            </button>
          </div>
        </div>
      </form>

      {/* Live Filtered Results Panel */}
      {showLiveResults && (
        <div className="mt-6 border-t border-[#0D3B3E]/12 pt-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Matching Packages */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-[#0D3B3E]">
                  Matching Packages ({filteredPackages.length})
                </h3>
                <Link
                  to={`/packages?scope=${scope}&category=${encodeURIComponent(category)}&q=${encodeURIComponent(query)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#D96B27] hover:underline"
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
                      className="flex items-center justify-between gap-3 rounded-lg border border-[#0D3B3E]/12 bg-[#FAF8F4] px-4 py-3 hover:border-[#D96B27]/40 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#0D3B3E]">{pkg.title}</p>
                        <p className="text-xs text-[#526060]">
                          {pkg.destinationName} · {pkg.durationLabel}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#D96B27] whitespace-nowrap shrink-0">
                        View Itinerary
                      </span>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#526060]">
                  No fixed-template package matches these filters. Explore matching destinations or request a custom itinerary.
                </p>
              )}
            </div>

            {/* Matching Destinations */}
            <div>
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-semibold text-[#0D3B3E]">
                  Matching Destinations ({filteredDestinations.length})
                </h3>
                <Link
                  to={`/destinations?scope=${scope}&q=${encodeURIComponent(query)}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#D96B27] hover:underline"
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
                      className="rounded-lg border border-[#0D3B3E]/12 bg-[#FAF8F4] px-3.5 py-2.5 hover:border-[#D96B27]/40 transition-colors"
                    >
                      <p className="text-sm font-semibold text-[#0D3B3E]">{dest.name}</p>
                      <p className="text-xs text-[#526060]">
                        {dest.stateOrRegion} · {dest.country}
                      </p>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="mt-3 text-xs text-[#526060]">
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
