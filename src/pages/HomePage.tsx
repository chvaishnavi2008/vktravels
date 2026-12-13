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
  { label: 'Family Holidays', icon: Users, bg: 'bg-[#E1F3FA]', color: 'text-[#1F5D9A]' },
  { label: 'Honeymoon', icon: Heart, bg: 'bg-[#FDE9E7]', color: 'text-[#E54D4D]' },
  { label: 'Adventure', icon: Compass, bg: 'bg-[#E5EEFB]', color: 'text-[#2563EB]' },
  { label: 'Beach Holidays', icon: Waves, bg: 'bg-[#E1F6F3]', color: 'text-[#0D8A7B]' },
  { label: 'Hill Stations', icon: Mountain, bg: 'bg-[#FEF3DC]', color: 'text-[#D98A12]' },
  { label: 'Temple Tours', icon: Landmark, bg: 'bg-[#FFEDE2]', color: 'text-[#E07536]' },
  { label: 'Cultural Experiences', icon: Sparkles, bg: 'bg-[#E6F1FA]', color: 'text-[#413075]' },
  { label: 'Cruise Holidays', icon: Ship, bg: 'bg-[#E3EFF8]', color: 'text-[#1F5D9A]' },
  { label: 'Weekend Getaways', icon: CalendarDays, bg: 'bg-[#FFF2DC]', color: 'text-[#C86124]' },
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
    <div className="bg-[#F7F8FC]">
      {/* 1. HERO SLIDESHOW */}
      <HeroSlideshow onPlanJourney={scrollToPlanner} />

      {/* 2. FLOATING SMART HOLIDAY SEARCH PANEL + LAYERED CATEGORY STRIP */}
      <div className="relative z-20 bg-gradient-to-b from-white via-white to-[#F7F8FC] border-b border-[#413075]/8">
        {/* Subtle decorative ocean-blue corner wave accents */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-10 w-full opacity-90 sm:h-12"
        >
          <path
            d="M0,24 C140,80 280,82 420,84 L0,84 Z"
            fill="#1F5D9A"
            fillOpacity="0.14"
          />
          <path
            d="M1440,18 C1290,78 1140,82 990,84 L1440,84 Z"
            fill="#1F5D9A"
            fillOpacity="0.14"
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
          <div className="grid grid-cols-3 gap-x-2 gap-y-5 sm:grid-cols-5 lg:grid-cols-9 lg:divide-x lg:divide-[#413075]/10">
            {CATEGORY_SHORTCUTS.map(({ label, icon: Icon, bg, color }) => (
              <Link
                key={label}
                to={`/packages?category=${encodeURIComponent(label)}`}
                className="group flex flex-col items-center gap-2 px-2 text-center transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07536]"
              >
                <span
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${bg} ${color} shadow-[0_4px_12px_rgba(65,48,117,0.06)] ring-1 ring-white transition-all duration-200 group-hover:scale-110 group-hover:shadow-[0_8px_18px_rgba(65,48,117,0.12)]`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11.5px] font-semibold leading-tight text-[#241C40] transition-colors group-hover:text-[#1F5D9A]">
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
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E07536]">
              Domestic Discovery · India
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#413075] md:text-4xl">
              Explore India, State by State
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#565270] md:text-base">
              From sacred hills in Tirupati and misty coffee slopes in Araku Valley to Kerala backwaters, Nilgiri peaks, and Andaman coral islands.
            </p>
          </div>
          <Link
            to="/destinations?scope=domestic"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#413075] hover:text-[#E07536] whitespace-nowrap shrink-0 transition-colors"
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
              className={`group relative overflow-hidden rounded-2xl border border-[#413075]/10 bg-white shadow-[0_8px_28px_rgba(65,48,117,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(65,48,117,0.16)] ${
                idx === 0 ? 'md:col-span-7 min-h-[340px]' : idx === 1 ? 'md:col-span-5 min-h-[340px]' : 'md:col-span-4 min-h-[280px]'
              }`}
            >
              <ScenicVisual
                imageSrc={dest.heroImage}
                alt={`${dest.name}, ${dest.stateOrRegion}`}
                theme={dest.scenicTheme}
                seed={dest.paletteSeed}
                className="h-full w-full saturate-[1.08] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2C1F52]/80 via-[#2C1F52]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
                <p className="text-xs font-semibold text-[#F2994A]">
                  {dest.stateOrRegion} · {dest.suggestedDuration}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-white md:text-3xl hero-text-shadow">
                  {dest.name}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/90">
                  {dest.tagline}
                </p>
              </div>
            </Link>
          ))}
        </div>

        {/* State-wise Quick Directory Strip */}
        <div className="mt-8 rounded-xl border border-[#413075]/12 bg-white p-5 md:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#413075]/10">
            <h3 className="font-display text-xl font-semibold text-[#413075]">
              Indian States & Regions Directory
            </h3>
            <Link to="/destinations" className="text-xs font-semibold text-[#E07536] hover:underline">
              Open interactive state directory
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {DOMESTIC_STATE_DIRECTORY.slice(0, 8).map((group) => (
              <div key={group.state} className="space-y-1.5">
                <p className="text-xs font-semibold text-[#413075]">{group.state}</p>
                <p className="text-xs leading-relaxed text-[#565270]">
                  {group.destinations.map((d, i) => (
                    <React.Fragment key={d.slug}>
                      <Link to={`/destinations/${d.slug}`} className="hover:text-[#E07536] hover:underline">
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
      <section className="bg-[#413075] py-16 text-[#F7F8FC] lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#F2994A]">
                International Holidays
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-white md:text-4xl">
                Explore International Destinations
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#F7F8FC]/80 md:text-base">
                Tailored overseas journeys with visa guidance, airport transfers, and balanced sightseeing across Asia and the Middle East.
              </p>
            </div>
            <Link
              to="/destinations?scope=international"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#F2994A] hover:text-white whitespace-nowrap shrink-0 transition-colors"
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
                className="group overflow-hidden rounded-2xl border border-white/14 bg-[#2C1F52] shadow-[0_10px_28px_rgba(4,26,42,0.35)] transition-all duration-300 hover:-translate-y-1 hover:border-[#F2994A]/60 hover:shadow-[0_16px_38px_rgba(4,26,42,0.5)]"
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
                  <p className="text-xs font-semibold text-[#F2994A]">
                    {dest.country} · {dest.suggestedDuration.split(',')[0]}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold text-white">
                    {dest.name}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-white/80">
                    {dest.tagline}
                  </p>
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
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E07536]">
              Curated Itineraries
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#413075] md:text-4xl">
              Featured Holiday Packages
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#565270] md:text-base">
              Each package duration has its own detailed digital brochure. Custom departures available from Tirupati, Chennai, Bengaluru, and Hyderabad.
            </p>
          </div>
          <Link
            to="/packages"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#413075] hover:text-[#E07536] whitespace-nowrap shrink-0 transition-colors"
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
                  imageSrc={pkg.heroImage}
                  alt={pkg.title}
                  theme={pkg.scenicTheme}
                  seed={pkg.paletteSeed}
                  className="h-full w-full saturate-[1.08] group-hover:scale-105 transition-transform duration-700 ease-out"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <p className="text-xs font-medium text-[#565270]">
                    {pkg.scope === 'domestic' ? 'Domestic' : 'International'} · {pkg.durationLabel}
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-semibold text-[#413075]">
                    {pkg.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#565270]">
                    {pkg.shortDescription}
                  </p>
                  <p className="mt-3 text-xs font-semibold text-[#E07536]">
                    {pkg.verifiedPriceInr ? `Starting ${pkg.verifiedPriceInr}` : 'Price on Enquiry · Custom Quote'}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 border-t border-[#413075]/10 pt-4">
                  <Link
                    to={`/packages/${pkg.slug}`}
                    className="inline-flex min-h-[42px] items-center justify-center rounded-md bg-[#413075] px-3 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 hover:bg-[#1F5D9A] transition-colors"
                  >
                    View Itinerary
                  </Link>
                  <a
                    href={getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#413075]/25 px-3 py-2 text-xs font-semibold text-[#413075] whitespace-nowrap shrink-0 hover:bg-[#413075]/5 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#E07536]" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 6. CAR RENTAL SHOWCASE (EQUAL PROMINENCE) */}
      <section className="border-y border-[#413075]/12 bg-[#EDF1F9] py-16 lg:py-20">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E07536]">
                Chauffeured Fleet · Tirupati & Outstation
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#413075] md:text-4xl">
                Reliable Car Rentals for Every Journey
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#565270] md:text-base">
                Whether booking a Tirumala temple circuit, airport pickup, or multi-day South India family road trip, choose from well-kept Sedans, XUVs, Innova / Tavera, Innova Crysta, and Tempo Travellers.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/car-rentals"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#413075] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1F5D9A] transition-colors"
                >
                  <span>View Full Tariff Table</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={VK_CALL_URL}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#413075]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#413075] hover:bg-[#F7F8FC] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#E07536]" aria-hidden="true" />
                  <span className="tabular-nums">{VK_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-xl border border-[#413075]/12 bg-white">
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
                  />
                  <p className="mt-3 text-[11px] font-medium text-[#565270]">
                    {vehicle.categoryLabel}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-[#413075]">
                    {vehicle.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#565270]">
                    {vehicle.idealFor}
                  </p>
                  <p className="mt-2.5 font-mono text-xs text-[#413075] tabular-nums">
                    Draft: {vehicle.tariff.h4km40} (4H/40KM) · {vehicle.tariff.outstationPerKm}/km
                  </p>
                </div>

                <div className="mt-4 flex flex-col gap-2 border-t border-[#413075]/10 pt-3">
                  <a
                    href={getVehicleWhatsAppUrl(vehicle.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-md btn-primary-gradient px-3 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Enquire Now</span>
                  </a>
                  <Link
                    to="/car-rentals"
                    className="inline-flex min-h-[36px] items-center justify-center text-xs font-semibold text-[#413075] hover:text-[#E07536]"
                  >
                    View Tariff Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-4 text-xs text-[#565270]">
            Note: Displayed car rental tariff rates are draft reference figures subject to confirmation by VK Travels upon route and date enquiry.
          </p>
        </div>
      </section>

      {/* 7. WHY CHOOSE VK TRAVELS & POPULAR EXPERIENCES */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E07536]">
              Why Choose VK Travels
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold text-[#413075] md:text-4xl">
              Personalised Planning Rooted in Tirupati
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#565270] md:text-base">
              We work directly with families, pilgrims, honeymooners, and corporate travellers—combining local Tirupati ground knowledge with domestic and international holiday coordination.
            </p>

            <div className="mt-6 space-y-5">
              <div className="flex items-start gap-3.5">
                <Compass className="mt-1 h-5 w-5 shrink-0 text-[#E07536]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#413075]">Tailored Itineraries, Never Cookie-Cutter</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#565270]">
                    Every schedule adapts to your departure city, hotel comfort level, senior-friendly pace, and dietary needs.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <Car className="mt-1 h-5 w-5 shrink-0 text-[#E07536]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#413075]">Dedicated Fleet & Local Drivers</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#565270]">
                    Direct access to Sedans, XUVs, Innova Crysta, and Tempo Travellers for Tirupati darshan circuits and outstation tours.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[#E07536]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#413075]">Transparent Quotations Before Commitment</h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#565270]">
                    Exact hotel names, inclusions, visa requirements, and payment terms are confirmed in writing before any payment.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#E07536]">
                  Travel Styles
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[#413075]">
                  Popular Travel Experiences
                </h2>
              </div>
              <Link
                to="/experiences"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#413075] hover:text-[#E07536] whitespace-nowrap shrink-0"
              >
                <span>All 12 experiences</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {featuredExperiences.map((exp) => (
                <Link
                  key={exp.slug}
                  to={`/experiences#${exp.slug}`}
                  className="group flex items-center gap-4 rounded-xl border border-[#413075]/12 bg-white p-3.5 transition-colors hover:border-[#E07536]/45"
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
                    <h3 className="font-display text-xl font-semibold text-[#413075]">
                      {exp.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#565270]">{exp.subtitle}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. TRAVEL INSPIRATION GALLERY PREVIEW */}
      <section className="border-t border-[#413075]/10 bg-white py-16">
        <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E07536]">
                Visual Inspiration
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#413075] md:text-4xl">
                Destinations Across Horizons
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#413075] hover:text-[#E07536]"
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
                className="group relative overflow-hidden rounded-xl border border-[#413075]/10"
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
                <div className="p-4 bg-[#F7F8FC]">
                  <p className="text-[11px] font-medium text-[#565270]">
                    {item.category} · {item.location}
                  </p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold text-[#413075]">
                    {item.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CUSTOM JOURNEY ENQUIRY & FINAL CTA */}
      <section className="mx-auto max-w-[1360px] px-5 py-16 lg:px-8 lg:py-20">
        <CustomJourneyPlanner id="home-custom-planner" />

        <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-xl border border-[#413075]/15 bg-white p-6 md:flex-row md:items-center md:p-8">
          <div>
            <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#E07536]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Tirupati · Hotel & Holiday Desk</span>
            </p>
            <h2 className="mt-1 font-display text-2xl font-semibold text-[#413075] md:text-3xl">
              Need hotel options or immediate cab assistance?
            </h2>
            <p className="mt-1 text-sm text-[#565270]">
              Speak directly with VK Travels on {VK_PHONE_DISPLAY} or send your dates via WhatsApp.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/hotels"
              className="inline-flex min-h-[44px] items-center rounded-md border border-[#413075]/25 px-5 py-2.5 text-sm font-semibold text-[#413075] hover:bg-[#413075]/5 transition-colors"
            >
              Hotel Enquiry
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md btn-primary-gradient px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
