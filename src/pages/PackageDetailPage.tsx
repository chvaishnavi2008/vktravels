import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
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
  const [openPayment, setOpenPayment] = useState(true);
  const [openCancellation, setOpenCancellation] = useState(false);

  // Reset accordion state & sync page title/meta description per package route
  useEffect(() => {
    setOpenDays([1]);
    setOpenPayment(true);
    setOpenCancellation(false);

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
      <section className="relative min-h-[460px] lg:min-h-[520px] flex items-end pt-28 pb-12">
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

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8 text-[#F5F8FC]">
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
          <h1 className="mt-1 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-tight text-white">
            {pkg.title}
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

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-[#35245F]/10 pt-5">
                {pkg.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[#25243A]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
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
                          <div className="md:col-span-4">
                            <ScenicVisual
                              imageSrc={day.image}
                              alt={`Day ${day.day}: ${day.title} — ${pkg.destinationName}`}
                              theme={day.theme}
                              seed={pkg.paletteSeed + day.day}
                              className="aspect-[4/3] w-full rounded-lg"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>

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

            {/* Inclusions & Exclusions */}
            <section className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#35245F]/12 bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-[#35245F]">
                  Inclusions
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#25243A]">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#35245F]/12 bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-[#35245F]">
                  Exclusions
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#54526D]">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Expandable Payment & Cancellation Policies */}
            <section className="space-y-3">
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
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#E8D9A8]/60 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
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
                  className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[#E8D9A8]/55 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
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
                    imageSrc={rel.heroImage}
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
    </div>
  );
};
