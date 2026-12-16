import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  Car,
  Compass,
  Globe2,
  HeartHandshake,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  PlaneTakeoff,
  UserCheck,
  Users,
  UsersRound,
} from 'lucide-react';
import { ScenicVisual } from '../components/ScenicVisual';
import { ScenicTheme } from '../types/travel';
import {
  VK_CALL_URL,
  VK_PHONE_DISPLAY,
  getGeneralWhatsAppUrl,
} from '../utils/whatsapp';

import aboutHeroBg from '../assets/images/dest_araku_valley_1797001241262.jpg';
import aboutStoryImg from '../assets/images/about_story_nature_1797186352756.jpg';
import serviceHolidaysImg from '../assets/images/hero_kerala_daylight_1797179006029.jpg';
import serviceFlightsImg from '../assets/images/about_service_flights_1797186353617.jpg';
import serviceCharterImg from '../assets/images/about_service_charter_1797186353559.jpg';
import serviceHotelImg from '../assets/images/about_service_hotel_1797186353668.jpg';
import serviceCorporateImg from '../assets/images/about_service_corporate_1797186354334.jpg';
import serviceCabImg from '../assets/images/fleet_innova_crysta_1797001242589.jpg';
import domesticImg from '../assets/images/hero_tirupati_bright_1797179002209.jpg';
import internationalImg from '../assets/images/dest_bali_coast_1797001241830.jpg';
import philosophyBg from '../assets/images/hero_andaman_daylight_1797179005851.jpg';

interface ServiceItem {
  title: string;
  description: string;
  imageSrc: string;
  alt: string;
  theme: ScenicTheme;
  seed: number;
  href: string;
  ctaLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const SERVICES: ServiceItem[] = [
  {
    title: 'Holiday Trips',
    description:
      'Thoughtfully planned domestic and international holidays designed around natural beauty, comfortable stays, and unhurried pacing.',
    imageSrc: serviceHolidaysImg,
    alt: 'Sunlit Kerala backwaters with palm-lined waterways and a wooden houseboat',
    theme: 'coastal-palm',
    seed: 12,
    href: '/packages',
    ctaLabel: 'Explore Packages',
    icon: Compass,
  },
  {
    title: 'Flight Tickets',
    description:
      'Convenient domestic and international air ticketing coordinated with your travel dates, routes, and onward connections.',
    imageSrc: serviceFlightsImg,
    alt: 'Aircraft wing soaring above sunlit white clouds against a clear blue sky',
    theme: 'city-skyline',
    seed: 24,
    href: '/contact',
    ctaLabel: 'Enquire Now',
    icon: Plane,
  },
  {
    title: 'Flight Charter',
    description:
      'Private charter flight coordination tailored for exclusive family travel, executive schedules, and bespoke itineraries.',
    imageSrc: serviceCharterImg,
    alt: 'Sleek white private charter jet parked against sunlit mountain peaks',
    theme: 'himalayan-peaks',
    seed: 36,
    href: '/contact',
    ctaLabel: 'Enquire Now',
    icon: PlaneTakeoff,
  },
  {
    title: 'Hotel Booking',
    description:
      'Curated stays across scenic resorts, family-friendly hotels, and city properties suited to your comfort and itinerary.',
    imageSrc: serviceHotelImg,
    alt: 'Bright luxury resort infinity pool overlooking lush green hills and ocean water',
    theme: 'tropical-lagoon',
    seed: 48,
    href: '/hotels',
    ctaLabel: 'View Hotels',
    icon: Building2,
  },
  {
    title: 'Corporate Tours',
    description:
      'Organised team offsites, executive retreats, and business group travel managed smoothly from departure to return.',
    imageSrc: serviceCorporateImg,
    alt: 'Modern glass-walled coastal retreat lounge overlooking calm blue sea',
    theme: 'city-skyline',
    seed: 60,
    href: '/contact',
    ctaLabel: 'Plan a Retreat',
    icon: UsersRound,
  },
  {
    title: 'Cab Service',
    description:
      'Well-maintained chauffeur-driven sedans, SUVs, and group vehicles for airport transfers, sightseeing, and outstation drives.',
    imageSrc: serviceCabImg,
    alt: 'Clean modern silver SUV prepared for chauffeur-driven travel',
    theme: 'innova-profile',
    seed: 72,
    href: '/car-rentals',
    ctaLabel: 'View Fleet',
    icon: Car,
  },
];

const TRAVELLER_TYPES = [
  {
    title: 'Families',
    description:
      'Comfortable itineraries paced gently for elders, children, and multi-generational holidays.',
    icon: HeartHandshake,
  },
  {
    title: 'Friends',
    description:
      'Scenic getaways, coastal escapes, and hill retreats built for shared memories together.',
    icon: Users,
  },
  {
    title: 'Groups',
    description:
      'Coordinated transport, stays, and sightseeing for large gatherings and corporate tours.',
    icon: UsersRound,
  },
  {
    title: 'Solo Travellers',
    description:
      'Clear schedules, dependable local transfers, and reassuring support at every step.',
    icon: UserCheck,
  },
];

export const AboutPage: React.FC = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = 'About Us — VK Travels | For Your Joy';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <main className="bg-[#F5F8FC] text-[#25243A]">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#241843] pt-32 pb-24 sm:pt-36 sm:pb-28 lg:pt-44 lg:pb-32">
        <img
          src={aboutHeroBg}
          alt="Sunlit green hills and scenic valley landscape"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#241843]/92 via-[#35245F]/76 to-[#241843]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241843]/70 via-transparent to-[#241843]/30"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="hero-copy-enter max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8D9A8]">
              VK Travels · For Your Joy · Est. January 2012
            </p>
            <h1 className="hero-text-shadow mt-4 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Every Journey Begins with a{' '}
              <span className="hero-gold-accent">Beautiful Story</span>
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/90 sm:text-lg">
              Discover the world, experience nature and create memories with VK
              Travels.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/packages"
                className="btn-hero-ocean inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <span>Explore Packages</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
              >
                <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#35245F]/10 shadow-[0_18px_46px_rgba(53,36,95,0.12)]">
                <ScenicVisual
                  imageSrc={aboutStoryImg}
                  alt="Winding scenic mountain road overlooking tea hills, a serene blue lake, and distant mountain peaks"
                  theme="eastern-ghats"
                  seed={5}
                  className="aspect-[4/3] w-full"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087EAA]">
                Our Story
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#35245F] sm:text-4xl lg:text-[2.75rem]">
                Sharing the Beauty of Nature Since January 2012
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#54526D]">
                <p>
                  VK Travels began in January 2012 as a holiday trip planning
                  company rooted in a simple, heartfelt vision: showcasing the
                  beauty of nature to everyone through travel. From quiet hill
                  roads and misty valleys to vibrant coastlines and cultural
                  landmarks, every journey we design invites travellers to slow
                  down and take in the world around them.
                </p>
                <p>
                  Over the years, we have had the privilege of serving thousands
                  of travellers across both domestic and international trips.
                  Whether it is a relaxed getaway for families, a lively escape
                  with friends, a coordinated group itinerary, or a personal
                  journey for solo travellers, our focus remains thoughtful
                  planning and genuine care.
                </p>
              </div>

              <div className="mt-8 grid grid-cols-1 gap-4 border-t border-[#35245F]/10 pt-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087EAA]">
                    Established
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#35245F]">
                    January 2012
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087EAA]">
                    Focus
                  </p>
                  <p className="mt-1 font-serif text-xl font-semibold text-[#35245F]">
                    Holiday Planning
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#087EAA]">
                    Based In
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 font-serif text-xl font-semibold text-[#35245F]">
                    <MapPin className="h-4 w-4 text-[#087EAA]" aria-hidden="true" />
                    Tirupati, A.P
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Meet Our Founder */}
      <section className="bg-[#F5F8FC] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="order-2 lg:order-1 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087EAA]">
                Meet Our Founder
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#35245F] sm:text-4xl lg:text-[2.65rem]">
                Vijay Kumar{' '}
                <span className="font-normal text-[#54526D]">(Vijay Naidu)</span>
              </h2>
              <p className="mt-1.5 text-sm font-semibold uppercase tracking-[0.16em] text-[#087EAA]">
                Founder, VK Travels
              </p>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#54526D]">
                <p>
                  Vijay Kumar (Vijay Naidu) founded VK Travels in January 2012
                  with a clear belief that travel should bring people closer to
                  nature and leave them with lasting joy. Built as a dedicated
                  holiday trip planning company, VK Travels reflects his
                  commitment to honest guidance, careful route planning, and
                  warm personal attention.
                </p>
                <p>
                  With a focus on making every journey feel effortless for
                  families, friends, groups, and solo travellers alike, his
                  approach has guided VK Travels in helping thousands of guests
                  experience memorable domestic and international destinations.
                </p>
              </div>

              <blockquote className="mt-8 border-l-2 border-[#087EAA] pl-5 font-serif text-2xl italic leading-snug text-[#35245F]">
                “For your joy — helping every traveller experience the beauty of
                nature through a journey planned with care.”
              </blockquote>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-5">
              {/* Dignified premium portrait placeholder awaiting the authentic founder photograph */}
              <div
                aria-label="Founder photograph placeholder for Vijay Kumar (Vijay Naidu)"
                className="relative mx-auto flex aspect-[4/5] w-full max-w-[380px] flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-[#35245F] via-[#2B1D4E] to-[#241843] p-8 text-center shadow-[0_22px_50px_rgba(36,24,67,0.22)]"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 rounded-xl border border-[#E8D9A8]/35"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full bg-[#087EAA]/20 blur-3xl"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-20 -left-20 h-56 w-56 rounded-full bg-[#E8D9A8]/12 blur-3xl"
                />

                <div className="relative z-10 flex flex-col items-center">
                  <span className="font-serif text-6xl font-semibold tracking-[0.14em] text-[#E8D9A8] sm:text-7xl">
                    VK
                  </span>
                  <span
                    aria-hidden="true"
                    className="my-5 h-px w-16 bg-[#E8D9A8]/55"
                  />
                  <p className="font-serif text-2xl font-medium text-white">
                    Vijay Kumar
                  </p>
                  <p className="mt-0.5 text-xs tracking-[0.14em] text-[#E8D9A8]/90 uppercase">
                    Vijay Naidu · Founder
                  </p>
                  <p className="mt-6 text-[11px] font-medium uppercase tracking-[0.22em] text-white/60">
                    Founder Photograph · Coming Soon
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Services */}
      <section className="bg-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xl font-semibold uppercase tracking-[0.16em] text-[#087EAA] sm:text-2xl lg:text-[1.75rem]">
              Our Services
            </p>
            <h2 className="mt-2.5 font-serif text-3xl font-semibold leading-tight text-[#35245F] sm:text-4xl lg:text-[2.75rem]">
              Complete Travel Solutions Under One Roof
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#54526D]">
              From scenic holiday itineraries and hotel stays to flight tickets,
              charters, corporate tours, and local cabs, we coordinate every
              detail of your trip.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="vk-card group flex flex-col overflow-hidden rounded-2xl"
                >
                  <div className="overflow-hidden">
                    <ScenicVisual
                      imageSrc={service.imageSrc}
                      alt={service.alt}
                      theme={service.theme}
                      seed={service.seed}
                      className="aspect-[4/3] w-full group-hover:[&_img]:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center gap-2.5 text-[#087EAA]">
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <h3 className="font-serif text-2xl font-semibold text-[#35245F]">
                        {service.title}
                      </h3>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-[#54526D]">
                      {service.description}
                    </p>
                    <div className="mt-5 border-t border-[#35245F]/8 pt-4">
                      <Link
                        to={service.href}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087EAA] transition-colors hover:text-[#066287]"
                      >
                        <span>{service.ctaLabel}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Our Travel Experience */}
      <section className="bg-[#F5F8FC] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#087EAA]">
              Our Travel Experience
            </p>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-[#35245F] sm:text-4xl lg:text-[2.75rem]">
              Domestic &amp; International Journeys for Every Traveller
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#54526D]">
              Since January 2012, VK Travels has planned trips across India and
              international destinations, tailoring every itinerary to the
              people travelling together.
            </p>
          </div>

          {/* Domestic & International Split Cards */}
          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            <Link
              to="/packages?scope=domestic"
              className="group relative flex min-h-[300px] items-end overflow-hidden rounded-2xl bg-[#241843] p-8 shadow-[0_16px_40px_rgba(53,36,95,0.14)]"
            >
              <img
                src={domesticImg}
                alt="Sunlit hills, lake, and temple architecture in South India"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#241843]/90 via-[#35245F]/45 to-transparent"
              />
              <div className="relative z-10 max-w-lg">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Across India
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
                  Domestic Holidays
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/88">
                  Sacred temple circuits, lush hill valleys, backwaters, and
                  island retreats planned seamlessly from departure to return.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8D9A8]">
                  Explore Domestic Trips
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>

            <Link
              to="/packages?scope=international"
              className="group relative flex min-h-[300px] items-end overflow-hidden rounded-2xl bg-[#241843] p-8 shadow-[0_16px_40px_rgba(53,36,95,0.14)]"
            >
              <img
                src={internationalImg}
                alt="Bright scenic coastal cliffs and blue waters abroad"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#241843]/90 via-[#35245F]/45 to-transparent"
              />
              <div className="relative z-10 max-w-lg">
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E8D9A8]">
                  <Globe2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Beyond Borders
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-white">
                  International Journeys
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/88">
                  Guided holidays to scenic international coastlines, vibrant
                  cities, and island destinations with organised stays and
                  transfers.
                </p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#E8D9A8]">
                  Explore International Trips
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          </div>

          {/* Who We Serve */}
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRAVELLER_TYPES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#35245F]/8 bg-white p-6 shadow-[0_6px_22px_rgba(53,36,95,0.05)]"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EBF1F8] text-[#087EAA]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#35245F]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Our Philosophy */}
      <section className="relative overflow-hidden bg-[#241843] py-24 lg:py-32">
        <img
          src={philosophyBg}
          alt="Crystal-clear turquoise island bay surrounded by green coastline"
          className="absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#241843]/94 via-[#35245F]/86 to-[#066287]/78"
        />

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E8D9A8]">
            Our Philosophy
          </p>
          <h2 className="hero-text-shadow mt-4 font-serif text-3xl font-semibold leading-[1.1] text-white sm:text-5xl">
            We Believe Every Journey Should Be{' '}
            <span className="hero-gold-accent">Beautiful</span>
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-white/88 sm:text-lg">
            From the day VK Travels began in January 2012, our guiding purpose
            has remained unchanged: to help people step away from routine,
            experience the beauty of nature, and return home carrying memories
            filled with joy.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              to="/packages"
              className="btn-hero-ocean inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Browse Packages</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="hero-glass-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <span>Contact Us</span>
            </Link>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4 text-white" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
            <a
              href={VK_CALL_URL}
              className="hero-glass-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
            >
              <Phone className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
              <span className="tabular-nums">{VK_PHONE_DISPLAY}</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
