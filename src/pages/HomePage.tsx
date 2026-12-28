import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Phone,
  MessageCircle,
  Compass,
  MapPin,
  ShieldCheck,
  Car,
  Users,
  Heart,
  Mountain,
  Waves,
  Landmark,
  Sparkles,
  Ship,
  CalendarDays,
} from 'lucide-react';
import { SmartHolidaySearch } from '../components/SmartHolidaySearch';
import { ScenicVisual } from '../components/ScenicVisual';
import { CustomJourneyPlanner } from '../components/CustomJourneyPlanner';
import { HeroSlideshow } from '../components/HeroSlideshow';
import {
  DOMESTIC_FLAGSHIP_DESTINATIONS,
  DOMESTIC_STATE_DIRECTORY,
  INTERNATIONAL_DESTINATIONS,
} from '../data/destinations';
import { HOLIDAY_PACKAGES } from '../data/packages';
import {
  formatStartingPrice,
  getDestinationStartingPrice,
} from '../data/destinationPricing';
import { VEHICLE_FLEET } from '../data/vehicles';
import { TRAVEL_EXPERIENCES, TRAVEL_GALLERY } from '../data/experiences';
import {
  VK_CALL_URL,
  VK_PHONE_DISPLAY,
  getGeneralWhatsAppUrl,
  getPackageWhatsAppUrl,
  getVehicleWhatsAppUrl,
} from '../utils/whatsapp';

const CATEGORY_SHORTCUTS = [
  { label: 'Family Holidays', icon: Users, bg: 'bg-[#E3F2F8]', color: 'text-[#087EAA]' },
  { label: 'Honeymoon', icon: Heart, bg: 'bg-[#EFEBF8]', color: 'text-[#35245F]' },
  { label: 'Adventure', icon: Compass, bg: 'bg-[#E3F2F8]', color: 'text-[#066287]' },
  { label: 'Beach Holidays', icon: Waves, bg: 'bg-[#E1F3F7]', color: 'text-[#087EAA]' },
  { label: 'Hill Stations', icon: Mountain, bg: 'bg-[#F6F1DF]', color: 'text-[#35245F]' },
  { label: 'Temple Tours', icon: Landmark, bg: 'bg-[#EFEBF8]', color: 'text-[#35245F]' },
  { label: 'Cultural Experiences', icon: Sparkles, bg: 'bg-[#F6F1DF]', color: 'text-[#35245F]' },
  { label: 'Cruise Holidays', icon: Ship, bg: 'bg-[#E3F2F8]', color: 'text-[#087EAA]' },
  { label: 'Weekend Getaways', icon: CalendarDays, bg: 'bg-[#EBF1F8]', color: 'text-[#35245F]' },
];

export const HomePage: React.FC = () => {
  const featuredPackages = HOLIDAY_PACKAGES.filter((p) => p.featured);
  const featuredIndia = DOMESTIC_FLAGSHIP_DESTINATIONS.slice(0, 5);
  const featuredExperiences = TRAVEL_EXPERIENCES.slice(0, 6);
  const featuredGallery = TRAVEL_GALLERY.slice(0, 6);

  const scrollToPlanner = () => {
    const el = document.getElementById('home-custom-planner');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F5F8FC]">
      {/* 1. HERO SLIDESHOW */}
      <HeroSlideshow onPlanJourney={scrollToPlanner} />

      {/* 2. FLOATING SMART HOLIDAY SEARCH PANEL + LAYERED CATEGORY STRIP */}
      <div className="relative z-20 bg-gradient-to-b from-white via-white to-[#F5F8FC] border-b border-[#35245F]/8">
        {/* Subtle decorative ocean-blue corner wave accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full opacity-90 sm:h-12"
        >
          <path
            d="M0,24 C140,80 280,82 420,84 L0,84 Z"
            fill="#087EAA"
            fillOpacity="0.12"
          />
          <path
            d="M1440,18 C1290,78 1140,82 990,84 L1440,84 Z"
            fill="#087EAA"
            fillOpacity="0.12"
          />
        </svg>

        <section
          aria-label="Holiday Search"
          className="relative -mt-12 mx-auto max-w-[1360px] px-4 sm:px-5 lg:px-8"
        >
          <SmartHolidaySearch />
        </section>

        {/* Travel Category Icon Strip */}
        <section
          aria-label="Browse by Travel Category"
          className="relative mx-auto max-w-[1360px] px-4 pt-7 pb-6 sm:px-5 lg:px-8"
        >
          <div className="grid grid-cols-3 gap-x-2 gap-y-5 sm:grid-cols-5 lg:grid-cols-9 lg:divide-x lg:divide-[#35245F]/10">
            {CATEGORY_SHORTCUTS.map(({ label, icon: Icon, bg, color }) => (
              <Link
                key={label}
                to={`/packages?category=${encodeURIComponent(label)}`}
                className="group flex flex-col items-center gap-2 px-2 text-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EAA]"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${bg} ${color} shadow-[0_4px_12px_rgba(53,36,95,0.06)] ring-1 ring-white transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_8px_18px_rgba(53,36,95,0.12)]`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11.5px] font-semibold leading-tight text-[#25243A] transition-colors group-hover:text-[#087EAA]">
                  {label}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>

      {/* 3. EXPLORE INDIA (DOMESTIC DESTINATIONS) */}
      <section className="mx-auto max-w-[1360px] px-5 pt-14 pb-12 lg:px-8 lg:pt-18">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Domestic Discovery · India
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
              Explore India, State by State
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#54526D] md:text-base">
              From sacred hills in Tirupati and misty coffee slopes in Araku Valley to Kerala backwaters, Nilgiri peaks, and Andaman coral islands.
            </p>
          </div>
          <Link
            to="/destinations?scope=domestic"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#35245F] hover:text-[#087EAA] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>Browse all Indian states</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Asymmetric Editorial Grid for Flagship India */}
        <div className="mt-8 grid gap-5 md:grid-cols-12">
          {featuredIndia.map((dest, idx) => (
            <Link
              key={dest.slug}
              to={`/destinations/${dest.slug}`}
              className={`group relative overflow-hidden rounded-2xl border border-[#35245F]/10 bg-white shadow-[0_8px_28px_rgba(53,36,95,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(53,36,95,0.16)] ${
                idx === 0 ? 'md:col-span-7 min-h-[340px]' : idx === 1 ? 'md:col-span-5 min-h-[340px]' : 'md:col-span-4 min-h-[280px]'
              }`}
            >
              <ScenicVisual
                imageSrc={dest.heroImage}
                alt={`${dest.name}, ${dest.stateOrRegion}`}
                theme={dest.scenicTheme}
                seed={dest.paletteSeed}
                imageClassName={dest.slug === 'tirupati' ? 'object-[72%_center] md:object-[66%_center]' : undefined}
                className="h-full w-full saturate-[1.08] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241843]/80 via-[#241843]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-semibold text-[#E8D9A8]">
                  {dest.stateOrRegion} · {dest.suggestedDuration}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl hero-text-shadow">
                  {dest.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/90">
                  {dest.tagline}
                </p>
                {getDestinationStartingPrice(dest.slug) && (
                  <p className="mt-2 inline-flex rounded-full border border-[#E8D9A8]/40 bg-[#241843]/55 px-3 py-1 text-[11px] font-semibold text-[#FFF2C2]">
                    {getDestinationStartingPrice(dest.slug)}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>

        {/* State-wise Quick Directory Strip */}
        <div className="mt-8 rounded-xl border border-[#35245F]/12 bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#35245F]/10">
            <h3 className="font-display text-xl font-semibold text-[#35245F]">
              Indian States & Regions Directory
            </h3>
            <Link to="/destinations" className="text-xs font-semibold text-[#087EAA] hover:underline">
              Open interactive state directory
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {DOMESTIC_STATE_DIRECTORY.slice(0, 8).map((group) => (
              <div key={group.state} className="space-y-1.5">
                <p className="text-xs font-semibold text-[#35245F]">{group.state}</p>
                <p className="text-xs leading-relaxed text-[#54526D]">
                  {group.destinations.map((d, i) => (
                    <React.Fragment key={d.slug}>
                      <Link to={`/destinations/${d.slug}`} className="hover:text-[#087EAA] hover:underline">
                        {d.name}
                      </Link>
                      {i < group.destinations.length - 1 ? ' · ' : ''}
                    </React.Fragment>
                  ))}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. EXPLORE INTERNATIONAL DESTINATIONS */}
      <section className="bg-[#35245F] py-16 text-[#F5F8FC] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
                International Holidays
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-white md:text-4xl">
                Explore International Destinations
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F5F8FC]/80 md:text-base">
                Tailored overseas journeys with visa guidance, airport transfers, and balanced sightseeing across Asia and the Middle East.
              </p>
            </div>
            <Link
              to="/destinations?scope=international"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#E8D9A8] hover:text-white whitespace-nowrap shrink-0 transition-colors"
            >
              <span>Explore international collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {INTERNATIONAL_DESTINATIONS.map((dest) => (
              <Link
                key={dest.slug}
                to={`/destinations/${dest.slug}`}
                className="group overflow-hidden rounded-2xl border border-white/14 bg-[#241843] shadow-[0_10px_28px_rgba(36,24,67,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#E8D9A8]/60 hover:shadow-[0_16px_38px_rgba(36,24,67,0.5)]"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <ScenicVisual
                    imageSrc={dest.heroImage}
                    alt={`${dest.name} holiday destination`}
                    theme={dest.scenicTheme}
                    seed={dest.paletteSeed}
                    className="h-full w-full saturate-[1.08] group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>
                <div className="p-4 sm:p-5">
                  <p className="text-xs font-semibold text-[#E8D9A8]">
                    {dest.suggestedDuration
                      ? `${dest.country} · ${dest.suggestedDuration.split(',')[0]}`
                      : dest.stateOrRegion}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {dest.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {dest.tagline}
                  </p>
                  {getDestinationStartingPrice(dest.slug) && (
                    <p className="mt-3 inline-flex rounded-full border border-[#E8D9A8]/35 bg-[#241843]/70 px-3 py-1.5 text-xs font-semibold text-[#FFF2C2]">
                      {getDestinationStartingPrice(dest.slug)}
                    </p>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED HOLIDAY PACKAGES */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Curated Itineraries
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
              Featured Holiday Packages
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#54526D] md:text-base">
              Each package duration has its own detailed digital brochure. Custom departures available from Tirupati, Chennai, Bengaluru, and Hyderabad.
            </p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#35245F] hover:text-[#087EAA] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>View all {HOLIDAY_PACKAGES.length} packages</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredPackages.map((pkg) => (
            <article
              key={pkg.slug}
              className="group vk-card flex flex-col overflow-hidden rounded-2xl"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <ScenicVisual
                  imageSrc={pkg.cardImage || pkg.heroImage}
                  alt={pkg.title}
                  theme={pkg.scenicTheme}
                  seed={pkg.paletteSeed}
                  className="h-full w-full saturate-[1.08] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-[#54526D]">
                    {pkg.scope === 'domestic' ? 'Domestic' : 'International'} · {pkg.durationLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#35245F]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
                    {pkg.shortDescription}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#087EAA]">
                    {pkg.verifiedPriceInr ? formatStartingPrice(pkg.verifiedPriceInr) : 'Price on Enquiry · Custom Quote'}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#35245F]/10 pt-4">
                  <Link
                    to={`/packages/${pkg.slug}`}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#35245F] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#087EAA] transition-colors"
                  >
                    View Itinerary
                  </Link>
                  <a
                    href={getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md btn-whatsapp px-3 py-2 text-xs font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. CAR RENTAL SHOWCASE (EQUAL PROMINENCE) */}
      <section className="border-y border-[#35245F]/12 bg-[#EBF1F8] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Chauffeured Fleet · Tirupati & Outstation
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
                Reliable Car Rentals for Every Journey
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
                Whether booking a Tirumala temple circuit, airport pickup, or multi-day South India family road trip, choose from well-kept Sedans, XUVs, Innova / Tavera, Innova Crysta, and Tempo Travellers.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/car-rentals"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#35245F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087EAA] transition-colors"
                >
                  <span>View Full Tariff Table</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={VK_CALL_URL}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#35245F]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#35245F] hover:bg-[#F5F8FC] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#087EAA]" aria-hidden="true" />
                  <span className="tabular-nums">{VK_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
                <div className="aspect-[16/9]">
                  <ScenicVisual
                    imageSrc="/src/assets/images/fleet_innova_crysta_1797001242589.jpg"
                    alt="VK Travels Executive Touring MPV on scenic hill highway"
                    theme="innova-profile"
                    seed={4}
                    className="h-full w-full"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* 5 Vehicle Category Cards */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {VEHICLE_FLEET.map((vehicle, index) => (
              <div
                key={vehicle.id}
                className="group vk-card flex flex-col justify-between rounded-2xl p-4"
              >
                <div>
                  <ScenicVisual
                    imageSrc={vehicle.photo}
                    alt={vehicle.name}
                    theme={vehicle.scenicTheme}
                    seed={index + 2}
                    className="aspect-[16/10] w-full rounded-xl group-hover:scale-[1.03] transition-transform duration-500"
                    imageClassName={
                      vehicle.id === 'innova-crysta'
                        ? 'object-contain bg-white p-1.5'
                        : 'object-cover object-center'
                    }
                  />
                  <p className="mt-3 text-[11px] font-medium text-[#54526D]">
                    {vehicle.categoryLabel}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-[#35245F]">
                    {vehicle.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#54526D]">
                    {vehicle.idealFor}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-[#35245F] tabular-nums">
                    Draft: {vehicle.tariff.h4km40} (4H/40KM) · {vehicle.tariff.outstationPerKm}/km
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t border-[#35245F]/10 pt-3">
                  <a
                    href={getVehicleWhatsAppUrl(vehicle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md btn-whatsapp px-3 py-2 text-xs font-semibold text-[#FFFFFF]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
                    <span>Enquire Now</span>
                  </a>
                  <Link
                    to="/car-rentals"
                    className="inline-flex min-h-[36px] items-center justify-center text-xs font-semibold text-[#35245F] hover:text-[#087EAA]"
                  >
                    View Tariff Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#54526D]">
            Note: Displayed car rental tariff rates are draft reference figures subject to confirmation by VK Travels upon route and date enquiry.
          </p>
        </div>
      </section>

      {/* 7. WHY CHOOSE VK TRAVELS & POPULAR EXPERIENCES */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Why Choose VK Travels
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
              Personalised Planning Rooted in Tirupati
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
              We work directly with families, pilgrims, honeymooners, and corporate travellers—combining local Tirupati ground knowledge with domestic and international holiday coordination.
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Compass className="mt-1 h-5 w-5 shrink-0 text-[#087EAA]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#35245F]">Tailored Itineraries, Never Cookie-Cutter</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                    Every schedule adapts to your departure city, hotel comfort level, senior-friendly pace, and dietary needs.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Car className="mt-1 h-5 w-5 shrink-0 text-[#087EAA]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#35245F]">Dedicated Fleet & Local Drivers</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                    Direct access to Sedans, XUVs, Innova Crysta, and Tempo Travellers for Tirupati darshan circuits and outstation tours.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#087EAA]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#35245F]">Transparent Quotations Before Commitment</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                    Exact hotel names, inclusions, visa requirements, and payment terms are confirmed in writing before any payment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Travel Styles
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#35245F]">
                Popular Travel Experiences
              </h2>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {featuredExperiences.map((exp) => (
                <Link
                  key={exp.slug}
                  to={
                    exp.categoryFilter
                      ? `/packages?category=${encodeURIComponent(exp.categoryFilter)}`
                      : '/packages'
                  }
                  className="group flex items-center gap-4 rounded-xl border border-[#35245F]/12 bg-white p-3.5 transition-colors hover:border-[#087EAA]/45"
                >
                  <div className="h-20 w-24 shrink-0 overflow-hidden rounded-lg">
                    <ScenicVisual
                      imageSrc={exp.photo}
                      alt={exp.title}
                      theme={exp.scenicTheme}
                      seed={exp.paletteSeed}
                      className="h-full w-full group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#35245F]">
                      {exp.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#54526D]">{exp.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRAVEL INSPIRATION GALLERY PREVIEW */}
      <section className="border-t border-[#35245F]/10 bg-white py-16">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Visual Inspiration
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
                Destinations Across Horizons
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#35245F] hover:text-[#087EAA]"
            >
              <span>Open full gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredGallery.map((item) => (
              <Link
                key={item.id}
                to={`/destinations/${item.slug}`}
                className="group relative overflow-hidden rounded-xl border border-[#35245F]/10"
              >
                <div className="aspect-[4/3]">
                  <ScenicVisual
                    imageSrc={item.photo}
                    alt={item.title}
                    theme={item.scenicTheme}
                    seed={item.paletteSeed}
                    className="h-full w-full group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-4 bg-[#F5F8FC]">
                  <p className="text-[11px] font-medium text-[#54526D]">
                    {item.category} · {item.location}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-[#35245F]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-[#35245F]/10 bg-white py-12 sm:py-14">
        <div className="mx-auto grid max-w-[1360px] gap-7 px-5 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Local Travel Planning · Tirupati, Andhra Pradesh
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#35245F] md:text-4xl">
              Looking for the best travel agency in Tirupati?
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#54526D] md:text-base">
              VK Travels has helped travellers plan journeys from Tirupati since January 2012. When comparing tour operators in Tirupati, look for clear itineraries, coordinated local transfers, and a direct point of contact.
            </p>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#54526D] md:text-base">
              Explore Tirupati tour packages, arrange cab services and car rentals in Tirupati for temple visits, airport pickups, and outstation travel, or speak with our holiday trip planners in Tirupati about a custom route.
            </p>
          </div>
          <nav
            aria-label="Tirupati travel services"
            className="flex flex-wrap gap-x-5 gap-y-3 text-sm font-semibold text-[#35245F] lg:col-span-4 lg:justify-end"
          >
            <Link to="/packages" className="hover:text-[#087EAA] hover:underline">
              Tirupati tour packages
            </Link>
            <Link to="/car-rentals" className="hover:text-[#087EAA] hover:underline">
              Cab services & car rentals
            </Link>
            <Link to="/destinations/tirupati" className="hover:text-[#087EAA] hover:underline">
              Tirupati travel guide
            </Link>
            <Link to="/contact" className="hover:text-[#087EAA] hover:underline">
              Talk to our trip planners
            </Link>
          </nav>
        </div>
      </section>

      {/* 9. CUSTOM JOURNEY ENQUIRY & FINAL CTA */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 lg:px-8 lg:py-20">
        <CustomJourneyPlanner id="home-custom-planner" />

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#35245F]/15 bg-white p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tirupati · Hotel & Holiday Desk</span>
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#35245F] md:text-3xl">
              Need hotel options or immediate cab assistance?
            </h2>
            <p className="mt-1 text-sm text-[#54526D]">
              Speak directly with VK Travels on {VK_PHONE_DISPLAY} or send your dates via WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/hotels"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#35245F]/25 px-5 py-2.5 text-sm font-semibold text-[#35245F] hover:bg-[#35245F]/5 transition-colors"
            >
              Hotel Enquiry
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md btn-whatsapp px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
