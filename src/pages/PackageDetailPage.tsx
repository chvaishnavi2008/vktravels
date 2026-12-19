import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Check,
  XCircle,
  MessageCircle,
  Phone,
  ChevronDown,
  ChevronUp,
  Info,
  FileCheck,
  BedDouble,
  CalendarCheck,
  AlertCircle,
  Ship,
  UtensilsCrossed,
  Wind,
  Waves,
  X,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { HOLIDAY_PACKAGES, getPackageBySlug } from '../data/packages';
import { ScenicVisual } from '../components/ScenicVisual';
import {
  VK_CALL_URL,
  VK_PHONE_DISPLAY,
  buildWhatsAppUrl,
  getPackageWhatsAppUrl,
} from '../utils/whatsapp';

export const PackageDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getPackageBySlug(slug);
  const [openDays, setOpenDays] = useState<number[]>([1]);
  const [openHouseboat, setOpenHouseboat] = useState(true);
  const [openInclusions, setOpenInclusions] = useState(true);
  const [openExclusions, setOpenExclusions] = useState(false);
  const [openPayment, setOpenPayment] = useState(true);
  const [openCancellation, setOpenCancellation] = useState(false);
  const [openAdditionalTerms, setOpenAdditionalTerms] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Reset accordion state & sync page title/meta description per package route
  useEffect(() => {
    setOpenDays([1]);
    setOpenHouseboat(true);
    setOpenInclusions(true);
    setOpenExclusions(false);
    setOpenPayment(true);
    setOpenCancellation(false);
    setOpenAdditionalTerms(false);
    setLightboxIndex(null);

    if (!pkg) return;

    const prevTitle = document.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') || '';

    document.title = pkg.seoTitle || `${pkg.title} (${pkg.durationLabel}) | VK Travels`;
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        pkg.seoDescription || `${pkg.title} — ${pkg.shortDescription}`
      );
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc && prevDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [pkg]);

  // Keyboard navigation for sightseeing gallery lightbox
  useEffect(() => {
    if (lightboxIndex === null || !pkg?.gallery || pkg.gallery.length === 0) return;
    const total = pkg.gallery.length;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') setLightboxIndex((i) => (i === null ? null : (i + 1) % total));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) => (i === null ? null : (i - 1 + total) % total));
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, pkg]);

  if (!pkg) {
    return (
      <div className="bg-[#F5F8FC] pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h1 className="font-display text-4xl font-semibold text-[#35245F]">
            Package Not Found
          </h1>
          <p className="mt-3 text-sm text-[#54526D]">
            This holiday package brochure could not be located. Browse all available itineraries below.
          </p>
          <Link
            to="/packages"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#35245F] px-5 py-2.5 text-sm font-semibold text-white"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>View All Packages</span>
          </Link>
        </div>
      </div>
    );
  }

  // Other durations of same destination first, then same scope peers
  const sameDestinationOtherDurations = HOLIDAY_PACKAGES.filter(
    (p) => p.destinationSlug === pkg.destinationSlug && p.slug !== pkg.slug
  );
  const otherRelated = HOLIDAY_PACKAGES.filter(
    (p) => p.destinationSlug !== pkg.destinationSlug && p.scope === pkg.scope
  ).slice(0, 3 - Math.min(2, sameDestinationOtherDurations.length));
  const relatedPackages = [...sameDestinationOtherDurations, ...otherRelated].slice(0, 3);

  return (
    <div className="bg-[#F5F8FC]">
      {/* 1. HERO PHOTOGRAPH / BROCHURE HEADER */}
      <section className="relative min-h-[460px] lg:min-h-[520px] flex flex-col justify-between pt-24 sm:pt-28 pb-12">
        <div className="absolute inset-0">
          <ScenicVisual
            imageSrc={pkg.heroImage}
            alt={`${pkg.title} — ${pkg.durationLabel}`}
            theme={pkg.scenicTheme}
            seed={pkg.paletteSeed}
            priority
            className="h-full w-full"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#241843]/80 via-[#241843]/32 to-[#241843]/18" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8 pt-2">
          <BackButton
            fallbackTo={pkg.destinationSlug ? `/destinations/${pkg.destinationSlug}` : '/packages'}
            tone="dark"
          />
        </div>

        <div className="relative z-10 mx-auto mt-10 w-full max-w-[1360px] px-5 lg:px-8 text-[#F5F8FC]">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#F5F8FC]/80 hover:text-[#E8D9A8]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Holiday Packages</span>
          </Link>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
            {pkg.scope === 'domestic' ? 'Domestic Package' : 'International Package'} · {pkg.regionLabel}
          </p>
          <h1 className="hero-text-shadow mt-1 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-tight text-white">
            {pkg.title.toLowerCase().startsWith(pkg.destinationName.toLowerCase()) ? (
              <>
                <span className="hero-gold-accent">
                  {pkg.title.slice(0, pkg.destinationName.length)}
                </span>
                {pkg.title.slice(pkg.destinationName.length)}
              </>
            ) : (
              pkg.title
            )}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#F5F8FC]/90">
            <span className="inline-flex items-center gap-2 font-mono">
              <Clock className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
              {pkg.durationLabel}
            </span>
            {pkg.accommodationSummary && (
              <span className="inline-flex items-center gap-2">
                <BedDouble className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                {pkg.accommodationSummary}
              </span>
            )}
            <Link
              to={`/destinations/${pkg.destinationSlug}`}
              className="inline-flex items-center gap-1.5 hover:text-[#E8D9A8] underline-offset-4 hover:underline"
            >
              <MapPin className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
              <span>{pkg.destinationName} Destination Guide</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-5 py-12 lg:px-8">
        {/* Other Durations Switcher if multiple durations exist for this destination */}
        {sameDestinationOtherDurations.length > 0 && (
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#35245F]/15 bg-white px-5 py-4">
            <p className="text-xs font-semibold text-[#35245F]">
              Other durations available for {pkg.destinationName}:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {sameDestinationOtherDurations.map((alt) => (
                <Link
                  key={alt.slug}
                  to={`/packages/${alt.slug}`}
                  className="rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2 text-xs font-semibold text-[#35245F] hover:border-[#087EAA] hover:text-[#087EAA] transition-colors"
                >
                  {alt.durationLabel} · View Itinerary
                </Link>
              ))}
            </div>
          </div>
        )}

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* LEFT EDITORIAL COLUMN */}
          <div className="lg:col-span-8 space-y-10">
            {/* Overview & Highlights */}
            <section className="rounded-xl border border-[#35245F]/12 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Package Overview
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#35245F]">
                Journey Highlights
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#25243A]">{pkg.overview}</p>

              {pkg.packageTiers && pkg.packageTiers.length > 0 && (
                <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold text-[#54526D]">
                  <span className="uppercase tracking-wider text-[#087EAA]">
                    Package Categories:
                  </span>
                  <span className="text-[#35245F]">{pkg.packageTiers.join(' · ')}</span>
                </div>
              )}

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-[#35245F]/10 pt-5">
                {pkg.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[#25243A]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>

              {pkg.accommodationDetails && pkg.accommodationDetails.length > 0 && (
                <div className="mt-6 rounded-lg border border-[#35245F]/12 bg-[#F5F8FC] p-4 sm:p-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                    <BedDouble className="h-4 w-4" aria-hidden="true" />
                    <span>Accommodation</span>
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-sm text-[#25243A]">
                    {pkg.accommodationDetails.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35245F]" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </section>

            {/* Day-Wise Expandable Accordion Itinerary */}
            <section className="rounded-xl border border-[#35245F]/12 bg-white p-6 md:p-8">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                    Day-by-Day Brochure
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-semibold text-[#35245F]">
                    Detailed Itinerary ({pkg.durationLabel})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setOpenDays(
                      openDays.length === pkg.days.length
                        ? []
                        : pkg.days.map((d) => d.day)
                    )
                  }
                  className="text-xs font-semibold text-[#087EAA] hover:text-[#087EAA] transition-colors"
                >
                  {openDays.length === pkg.days.length ? 'Collapse All Days' : 'Expand All Days'}
                </button>
              </div>

              <div className="mt-6 space-y-3">
                {pkg.days.map((day) => {
                  const isOpen = openDays.includes(day.day);
                  return (
                    <div
                      key={day.day}
                      className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-[#F5F8FC]/50"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setOpenDays((prev) =>
                            prev.includes(day.day)
                              ? prev.filter((d) => d !== day.day)
                              : [...prev, day.day]
                          )
                        }
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-4 bg-white px-5 py-4 text-left hover:bg-[#EBF1F8]/45 transition-colors"
                      >
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
                          <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#087EAA]">
                            Day {String(day.day).padStart(2, '0')}
                          </span>
                          <h3 className="font-display text-xl font-semibold text-[#35245F] sm:text-2xl">
                            {day.title}
                          </h3>
                        </div>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-[#35245F]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#35245F]" aria-hidden="true" />
                        )}
                      </button>

                      {isOpen && (
                        <div className="grid gap-5 border-t border-[#35245F]/10 bg-white p-5 md:grid-cols-12">
                          <div className="md:col-span-8 space-y-3">
                            <p className="text-xs font-medium text-[#087EAA]">{day.placesCovered}</p>
                            <ul className="space-y-1.5 text-sm leading-relaxed text-[#25243A]">
                              {day.activities.map((a, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087EAA]" aria-hidden="true" />
                                  <span>{a}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="grid gap-1.5 pt-2 text-xs text-[#54526D] sm:grid-cols-3 border-t border-[#35245F]/8">
                              <p><strong className="text-[#35245F] block">Transfer</strong>{day.travelInfo}</p>
                              <p><strong className="text-[#35245F] block">Meals</strong>{day.meals}</p>
                              <p><strong className="text-[#35245F] block">Overnight</strong>{day.overnight}</p>
                            </div>
                          </div>
                          <div className="md:col-span-4 space-y-3">
                            <ScenicVisual
                              imageSrc={day.image}
                              alt={`Day ${day.day}: ${day.title} — ${pkg.destinationName}`}
                              theme={day.theme}
                              seed={pkg.paletteSeed + day.day}
                              className="aspect-[4/3] w-full rounded-lg"
                            />
                            {day.secondaryImage && (
                              <ScenicVisual
                                imageSrc={day.secondaryImage}
                                alt={day.secondaryImageAlt || `Day ${day.day}: ${day.placesCovered} — ${pkg.destinationName}`}
                                theme={day.theme}
                                seed={pkg.paletteSeed + day.day + 50}
                                className="aspect-[4/3] w-full rounded-lg"
                              />
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Expandable Houseboat Experience Section (Both Houseboat Packages) */}
            {pkg.houseboatExperience && (
              <section className="overflow-hidden rounded-xl border border-[#35245F]/15 bg-white shadow-[0_10px_28px_rgba(53,36,95,0.06)]">
                <button
                  type="button"
                  onClick={() => setOpenHouseboat((prev) => !prev)}
                  aria-expanded={openHouseboat}
                  className="flex w-full items-center justify-between gap-4 bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-5 text-left transition-opacity hover:opacity-95"
                >
                  <div>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D9A8]">
                      <Ship className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Included Onboard Experience</span>
                    </p>
                    <h2 className="hero-text-shadow mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                      {pkg.houseboatExperience.title}
                    </h2>
                    <p className="mt-0.5 text-xs text-white/80">
                      {pkg.houseboatExperience.subtitle}
                    </p>
                  </div>
                  {openHouseboat ? (
                    <ChevronUp className="h-5 w-5 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-5 w-5 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                  )}
                </button>

                {openHouseboat && (
                  <div className="space-y-6 p-6 md:p-8">
                    <div className="grid gap-6 md:grid-cols-12 md:items-start">
                      {pkg.houseboatExperience.imageSrc && (
                        <div className="md:col-span-5">
                          <ScenicVisual
                            imageSrc={pkg.houseboatExperience.imageSrc}
                            alt="Kerala houseboat cruising along sunlit Alleppey backwaters"
                            theme="coastal-palm"
                            seed={pkg.paletteSeed}
                            className="aspect-[4/3] w-full rounded-xl"
                          />
                        </div>
                      )}
                      <div className={pkg.houseboatExperience.imageSrc ? 'md:col-span-7' : 'md:col-span-12'}>
                        <h3 className="font-display text-2xl font-semibold text-[#35245F]">
                          Onboard Comfort &amp; Crew
                        </h3>
                        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-[#25243A]">
                          {pkg.houseboatExperience.features.map((feat) => (
                            <li key={feat} className="flex items-start gap-2.5">
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="border-t border-[#35245F]/10 pt-6">
                      <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#35245F]">
                        <UtensilsCrossed className="h-5 w-5 text-[#087EAA]" aria-hidden="true" />
                        <span>Houseboat Meal Details</span>
                      </h3>
                      <div className="mt-4 grid gap-4 sm:grid-cols-2">
                        {pkg.houseboatExperience.meals.map((meal) => (
                          <div
                            key={meal.label}
                            className="rounded-lg border border-[#35245F]/10 bg-[#F5F8FC] p-4"
                          >
                            <p className="text-xs font-bold uppercase tracking-wider text-[#087EAA]">
                              {meal.label}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[#25243A]">
                              {meal.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 rounded-lg border border-[#087EAA]/25 bg-[#EBF1F8] px-4 py-3.5 text-sm text-[#25243A]">
                      <Wind className="h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                      <span className="font-semibold text-[#35245F]">
                        {pkg.houseboatExperience.acTimingLabel}:
                      </span>
                      <span className="font-mono font-semibold text-[#087EAA]">
                        {pkg.houseboatExperience.acTiming}
                      </span>
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* Sightseeing Image Gallery */}
            {pkg.gallery && pkg.gallery.length > 0 && (
              <section className="rounded-xl border border-[#35245F]/12 bg-white p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                  Destination Views
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[#35245F]">
                  Sightseeing Image Gallery
                </h2>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {pkg.gallery.map((item, idx) => (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setLightboxIndex(idx)}
                      className="group flex flex-col overflow-hidden rounded-xl border border-[#35245F]/12 bg-[#F5F8FC] text-left transition-colors hover:border-[#087EAA]/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#087EAA]"
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <ScenicVisual
                          imageSrc={item.imageSrc}
                          alt={item.title}
                          theme={pkg.scenicTheme}
                          seed={pkg.paletteSeed + idx}
                          className="h-full w-full transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="p-3.5">
                        <p className="font-display text-lg font-semibold leading-snug text-[#35245F]">
                          {item.title}
                        </p>
                        {item.caption && (
                          <p className="mt-0.5 text-xs leading-relaxed text-[#54526D]">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              </section>
            )}

            {/* Optional Water Activities (Separate from Base Package) */}
            {pkg.optionalActivities && (
              <section className="overflow-hidden rounded-xl border border-[#087EAA]/25 bg-white">
                <div className="bg-gradient-to-r from-[#241843] via-[#35245F] to-[#066287] px-6 py-5">
                  <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#E8D9A8]">
                    <Waves className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Optional Add-Ons · Not Included in Base Package</span>
                  </p>
                  <h2 className="hero-text-shadow mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">
                    {pkg.optionalActivities.title}
                  </h2>
                  {pkg.optionalActivities.subtitle && (
                    <p className="mt-0.5 text-xs text-white/85">
                      {pkg.optionalActivities.subtitle}
                    </p>
                  )}
                </div>

                <div className="p-6 md:p-8 space-y-5">
                  {pkg.optionalActivities.imageSrc && (
                    <div className="overflow-hidden rounded-xl aspect-[21/9] w-full">
                      <ScenicVisual
                        imageSrc={pkg.optionalActivities.imageSrc}
                        alt={`Optional water activities in ${pkg.destinationName}`}
                        theme="tropical-lagoon"
                        seed={pkg.paletteSeed}
                        className="h-full w-full"
                      />
                    </div>
                  )}

                  {pkg.optionalActivities.items.length > 0 && (
                    <div className="divide-y divide-[#35245F]/10 border-t border-b border-[#35245F]/10">
                      {pkg.optionalActivities.items.map((activity) => (
                        <div
                          key={activity.name}
                          className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                        >
                          <span className="text-sm font-medium text-[#25243A]">
                            {activity.name}
                          </span>
                          {activity.price && (
                            <span className="shrink-0 font-mono text-sm font-semibold tabular-nums text-[#087EAA]">
                              {activity.price}
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <p className="flex items-start gap-2.5 rounded-lg border border-[#087EAA]/20 bg-[#EBF1F8]/70 px-4 py-3 text-xs leading-relaxed text-[#25243A]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                    <span>{pkg.optionalActivities.note}</span>
                  </p>
                </div>
              </section>
            )}

            {/* Ferry Information */}
            {pkg.ferryInfo && (
              <section className="rounded-xl border border-[#35245F]/12 bg-white p-6 md:p-8">
                <div className="grid gap-6 md:grid-cols-12 md:items-center">
                  {pkg.ferryInfo.imageSrc && (
                    <div className="md:col-span-5">
                      <ScenicVisual
                        imageSrc={pkg.ferryInfo.imageSrc}
                        alt="Inter-island ferry transfer in the Andaman Islands"
                        theme="tropical-lagoon"
                        seed={pkg.paletteSeed + 3}
                        className="aspect-[4/3] w-full rounded-xl"
                      />
                    </div>
                  )}
                  <div className={pkg.ferryInfo.imageSrc ? 'md:col-span-7 space-y-2.5' : 'md:col-span-12 space-y-2.5'}>
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                      <Ship className="h-4 w-4" aria-hidden="true" />
                      <span>Inter-Island Transfers</span>
                    </p>
                    <h2 className="font-display text-2xl font-semibold text-[#35245F]">
                      {pkg.ferryInfo.title}
                    </h2>
                    <p className="text-sm leading-relaxed text-[#25243A]">
                      {pkg.ferryInfo.description}
                    </p>
                    <p className="text-sm leading-relaxed text-[#54526D]">
                      {pkg.ferryInfo.optionsNote}
                    </p>
                    <p className="text-xs font-medium text-[#35245F] pt-1">
                      {pkg.ferryInfo.confirmationNote}
                    </p>
                  </div>
                </div>
              </section>
            )}

            {/* Seasonal & Confirmation Notices */}
            {(pkg.seasonalNote || (pkg.verificationNotes && pkg.verificationNotes.length > 0)) && (
              <section
                aria-label="Details requiring confirmation"
                className="rounded-xl border border-[#087EAA]/30 bg-[#EBF1F8]/75 p-5 sm:p-6 space-y-4"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#087EAA]" aria-hidden="true" />
                  <div className="space-y-3">
                    <h2 className="font-display text-2xl font-semibold text-[#35245F]">
                      Confirmation Notes
                    </h2>
                    {pkg.seasonalNote && (
                      <p className="text-sm leading-relaxed text-[#25243A]">
                        <strong className="text-[#35245F]">Seasonal Notice: </strong>
                        {pkg.seasonalNote}
                      </p>
                    )}
                    {pkg.verificationNotes && pkg.verificationNotes.length > 0 && (
                      <ul className="space-y-2 text-sm leading-relaxed text-[#25243A]">
                        {pkg.verificationNotes.map((note) => (
                          <li key={note} className="flex items-start gap-2.5">
                            <span
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#35245F]"
                              aria-hidden="true"
                            />
                            <span>{note}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </section>
            )}

            {/* Meals & Accommodation + Visa */}
            <section className="rounded-xl border border-[#35245F]/12 bg-white p-6 md:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#35245F]">
                  Meals & Accommodation Details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
                  {pkg.mealsAndStayNote}
                </p>
              </div>

              {pkg.visaInfo && (
                <div className="border-t border-[#35245F]/10 pt-5">
                  <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#35245F]">
                    <FileCheck className="h-5 w-5 text-[#087EAA]" aria-hidden="true" />
                    <span>Visa & Travel Documentation</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
                    {pkg.visaInfo}
                  </p>
                </div>
              )}

              <div className="border-t border-[#35245F]/10 pt-5">
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#35245F]">
                  <Info className="h-5 w-5 text-[#087EAA]" aria-hidden="true" />
                  <span>Important Travel Information</span>
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#54526D]">
                  {pkg.importantInfo.map((info) => (
                    <li key={info}>• {info}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Expandable Inclusions & Exclusions */}
            <section className="space-y-3">
              <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenInclusions((prev) => !prev)}
                  aria-expanded={openInclusions}
                  className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#EBF1F8]/40 transition-colors"
                >
                  <span className="font-display text-xl font-semibold text-[#35245F]">
                    Inclusions
                  </span>
                  {openInclusions ? (
                    <ChevronUp className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  )}
                </button>
                {openInclusions && (
                  <div className="border-t border-[#35245F]/10 px-6 py-4">
                    <ul className="space-y-2.5 text-sm text-[#25243A]">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex items-start gap-2.5">
                          <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                          <span>{inc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenExclusions((prev) => !prev)}
                  aria-expanded={openExclusions}
                  className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#EBF1F8]/40 transition-colors"
                >
                  <span className="font-display text-xl font-semibold text-[#35245F]">
                    Exclusions
                  </span>
                  {openExclusions ? (
                    <ChevronUp className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  )}
                </button>
                {openExclusions && (
                  <div className="border-t border-[#35245F]/10 px-6 py-4">
                    <ul className="space-y-2.5 text-sm text-[#54526D]">
                      {pkg.exclusions.map((exc) => (
                        <li key={exc} className="flex items-start gap-2.5">
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                          <span>{exc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>

            {/* Expandable Terms & Conditions: Payment, Cancellation & Additional Terms */}
            <section className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Terms &amp; Conditions
              </p>
              <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenPayment((prev) => !prev)}
                  aria-expanded={openPayment}
                  className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#EBF1F8]/40 transition-colors"
                >
                  <span className="font-display text-xl font-semibold text-[#35245F]">
                    Payment Policy
                  </span>
                  {openPayment ? (
                    <ChevronUp className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  )}
                </button>
                {openPayment && (
                  <div className="border-t border-[#35245F]/10 px-6 py-4 text-sm leading-relaxed text-[#54526D]">
                    {pkg.paymentPolicyPoints ? (
                      <ul className="space-y-2 text-[#25243A]">
                        {pkg.paymentPolicyPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087EAA]" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      pkg.paymentPolicy
                    )}
                  </div>
                )}
              </div>

              <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
                <button
                  type="button"
                  onClick={() => setOpenCancellation((prev) => !prev)}
                  aria-expanded={openCancellation}
                  className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#EBF1F8]/40 transition-colors"
                >
                  <span className="font-display text-xl font-semibold text-[#35245F]">
                    Refund & Cancellation Policy
                  </span>
                  {openCancellation ? (
                    <ChevronUp className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                  )}
                </button>
                {openCancellation && (
                  <div className="border-t border-[#35245F]/10 px-6 py-4 text-sm leading-relaxed text-[#54526D]">
                    {pkg.cancellationPolicyPoints ? (
                      <ul className="space-y-2 text-[#25243A]">
                        {pkg.cancellationPolicyPoints.map((pt) => (
                          <li key={pt} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087EAA]" aria-hidden="true" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      pkg.cancellationPolicy
                    )}
                  </div>
                )}
              </div>

              {pkg.additionalTerms && pkg.additionalTerms.length > 0 && (
                <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
                  <button
                    type="button"
                    onClick={() => setOpenAdditionalTerms((prev) => !prev)}
                    aria-expanded={openAdditionalTerms}
                    className="flex w-full items-center justify-between px-6 py-4 text-left hover:bg-[#EBF1F8]/40 transition-colors"
                  >
                    <span className="font-display text-xl font-semibold text-[#35245F]">
                      Additional Terms &amp; Booking Conditions
                    </span>
                    {openAdditionalTerms ? (
                      <ChevronUp className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-4 w-4 text-[#35245F]" aria-hidden="true" />
                    )}
                  </button>
                  {openAdditionalTerms && (
                    <div className="border-t border-[#35245F]/10 px-6 py-4 text-sm leading-relaxed text-[#25243A]">
                      <ul className="space-y-2">
                        {pkg.additionalTerms.map((term) => (
                          <li key={term} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#087EAA]" aria-hidden="true" />
                            <span>{term}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </section>

            {/* Prominent Bottom Booking / Contact Section */}
            <section
              id="package-booking-section"
              className="rounded-xl border border-[#35245F]/15 bg-[#35245F] p-6 md:p-8 text-[#F5F8FC]"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
                Ready to Plan Your Trip?
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-white">
                Book {pkg.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#F5F8FC]/82">
                Contact VK Travels directly for live availability, hotel tier options, flight assistance, and your official quotation.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    `Hello VK Travels, I would like to book the ${pkg.title}. Please confirm availability and the official quotation.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg btn-primary-gradient px-6 py-3 text-sm font-semibold text-white"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book This Package</span>
                </a>
                <a
                  href={
                    pkg.whatsappMessage
                      ? buildWhatsAppUrl(pkg.whatsappMessage)
                      : getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg btn-whatsapp px-6 py-3 text-sm font-semibold text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={VK_CALL_URL}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                  <span className="tabular-nums">Call Now · {VK_PHONE_DISPLAY}</span>
                </a>
              </div>
            </section>
          </div>

          {/* RIGHT STICKY ENQUIRY SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-xl border border-[#35245F]/15 bg-[#35245F] p-6 text-[#F5F8FC]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
                Direct Enquiry & Custom Quote
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-white">
                {pkg.verifiedPriceInr ? pkg.verifiedPriceInr : 'Price on Enquiry'}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#F5F8FC]/80">
                {pkg.priceNote}
              </p>

              <div className="mt-5 space-y-2 border-t border-white/15 pt-5 text-xs text-[#F5F8FC]/85">
                <p>· Duration: {pkg.durationLabel}</p>
                {pkg.accommodationSummary && (
                  <p>· Stay: {pkg.accommodationSummary}</p>
                )}
                <p>· Categories: {pkg.categories.join(', ')}</p>
                <p>· Customizable departure city & hotel tier</p>
              </div>

              <div className="mt-6 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(
                    `Hello VK Travels, I would like to book the ${pkg.title}. Please confirm availability and the official quotation.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg btn-primary-gradient px-5 py-3 text-sm font-semibold text-white"
                >
                  <CalendarCheck className="h-4 w-4" aria-hidden="true" />
                  <span>Book This Package</span>
                </a>
                <a
                  href={
                    pkg.whatsappMessage
                      ? buildWhatsAppUrl(pkg.whatsappMessage)
                      : getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg btn-whatsapp px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={VK_CALL_URL}
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                  <span className="tabular-nums">Call Now · {VK_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        {relatedPackages.length > 0 && (
          <section className="mt-16 border-t border-[#35245F]/12 pt-12">
            <h2 className="font-display text-3xl font-semibold text-[#35245F]">
              Related Holiday Packages
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedPackages.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/packages/${rel.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#35245F]/12 bg-white transition-colors hover:border-[#087EAA]/50"
                >
                  <ScenicVisual
                    imageSrc={rel.cardImage || rel.heroImage}
                    alt={rel.title}
                    theme={rel.scenicTheme}
                    seed={rel.paletteSeed}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="p-4">
                    <p className="text-xs text-[#54526D]">
                      {rel.destinationName} · {rel.durationLabel}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#35245F]">
                      {rel.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Sightseeing Gallery Lightbox */}
      {lightboxIndex !== null && pkg.gallery && pkg.gallery[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={pkg.gallery[lightboxIndex].title}
          onClick={() => setLightboxIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#18102C]/90 p-4 sm:p-8"
        >
          <button
            type="button"
            onClick={() => setLightboxIndex(null)}
            aria-label="Close image preview"
            className="absolute right-4 top-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-white/20 transition-colors"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          {pkg.gallery.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) =>
                    i === null ? null : (i - 1 + pkg.gallery!.length) % pkg.gallery!.length
                  );
                }}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-white/20 transition-colors sm:left-6"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setLightboxIndex((i) =>
                    i === null ? null : (i + 1) % pkg.gallery!.length
                  );
                }}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/40 text-white hover:bg-white/20 transition-colors sm:right-6"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-4xl w-full overflow-hidden rounded-xl bg-[#241843]"
          >
            <img
              src={pkg.gallery[lightboxIndex].imageSrc}
              alt={pkg.gallery[lightboxIndex].title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full object-contain bg-black/40"
            />
            <div className="px-5 py-4 text-white">
              <p className="font-display text-2xl font-semibold">
                {pkg.gallery[lightboxIndex].title}
              </p>
              {pkg.gallery[lightboxIndex].caption && (
                <p className="mt-1 text-sm text-white/80">
                  {pkg.gallery[lightboxIndex].caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
