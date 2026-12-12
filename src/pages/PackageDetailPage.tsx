import React, { useState } from 'react';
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
} from 'lucide-react';
import { HOLIDAY_PACKAGES, getPackageBySlug } from '../data/packages';
import { ScenicVisual } from '../components/ScenicVisual';
import { VK_CALL_URL, VK_PHONE_DISPLAY, getPackageWhatsAppUrl } from '../utils/whatsapp';

export const PackageDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const pkg = getPackageBySlug(slug);
  const [openPolicy, setOpenPolicy] = useState<'payment' | 'cancellation' | null>(null);

  if (!pkg) {
    return (
      <div className="bg-[#FAF8F4] pt-32 pb-24">
        <div className="mx-auto max-w-2xl px-5 text-center">
          <h1 className="font-display text-4xl font-semibold text-[#0D3B3E]">
            Package Not Found
          </h1>
          <p className="mt-3 text-sm text-[#526060]">
            This holiday package brochure could not be located. Browse all available itineraries below.
          </p>
          <Link
            to="/packages"
            className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#0D3B3E] px-5 py-2.5 text-sm font-semibold text-white"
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
    <div className="bg-[#FAF8F4]">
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
          <div className="absolute inset-0 bg-gradient-to-t from-[#08282A]/92 via-[#08282A]/55 to-[#08282A]/30" />
        </div>

        <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 lg:px-8 text-[#FAF8F4]">
          <Link
            to="/packages"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FAF8F4]/80 hover:text-[#C6A258]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>All Holiday Packages</span>
          </Link>

          <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#C6A258]">
            {pkg.scope === 'domestic' ? 'Domestic Package' : 'International Package'} · {pkg.regionLabel}
          </p>
          <h1 className="mt-1 font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-semibold leading-tight text-white">
            {pkg.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 text-sm text-[#FAF8F4]/90">
            <span className="inline-flex items-center gap-2 font-mono">
              <Clock className="h-4 w-4 text-[#C6A258]" aria-hidden="true" />
              {pkg.durationLabel}
            </span>
            <Link
              to={`/destinations/${pkg.destinationSlug}`}
              className="inline-flex items-center gap-1.5 hover:text-[#C6A258] underline-offset-4 hover:underline"
            >
              <MapPin className="h-4 w-4 text-[#C6A258]" aria-hidden="true" />
              <span>{pkg.destinationName} Destination Guide</span>
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-5 py-12 lg:px-8">
        {/* Other Durations Switcher if multiple durations exist for this destination */}
        {sameDestinationOtherDurations.length > 0 && (
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#0D3B3E]/15 bg-white px-5 py-4">
            <p className="text-xs font-semibold text-[#0D3B3E]">
              Other durations available for {pkg.destinationName}:
            </p>
            <div className="flex flex-wrap gap-2.5">
              {sameDestinationOtherDurations.map((alt) => (
                <Link
                  key={alt.slug}
                  to={`/packages/${alt.slug}`}
                  className="rounded-md border border-[#0D3B3E]/20 bg-[#FAF8F4] px-3.5 py-2 text-xs font-semibold text-[#0D3B3E] hover:border-[#D96B27] hover:text-[#D96B27] transition-colors"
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
            <section className="rounded-xl border border-[#0D3B3E]/12 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Package Overview
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#0D3B3E]">
                Journey Highlights
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#172121]">{pkg.overview}</p>

              <ul className="mt-6 grid gap-3 sm:grid-cols-2 border-t border-[#0D3B3E]/10 pt-5">
                {pkg.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-2.5 text-sm text-[#172121]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#144A3F]" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Day-Wise Editorial Timeline */}
            <section className="rounded-xl border border-[#0D3B3E]/12 bg-white p-6 md:p-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                Day-by-Day Brochure
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#0D3B3E]">
                Detailed Itinerary ({pkg.durationLabel})
              </h2>

              <div className="mt-6 space-y-6">
                {pkg.days.map((day) => (
                  <div
                    key={day.day}
                    className="grid gap-5 border-b border-[#0D3B3E]/10 pb-6 last:border-b-0 last:pb-0 md:grid-cols-12"
                  >
                    <div className="md:col-span-2">
                      <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
                        Day {String(day.day).padStart(2, '0')}
                      </span>
                    </div>
                    <div className="md:col-span-7 space-y-2.5">
                      <h3 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                        {day.title}
                      </h3>
                      <p className="text-xs font-medium text-[#526060]">{day.placesCovered}</p>
                      <ul className="space-y-1.5 text-sm text-[#172121]">
                        {day.activities.map((a, idx) => (
                          <li key={idx}>• {a}</li>
                        ))}
                      </ul>
                      <div className="pt-2 text-xs text-[#526060] space-y-1">
                        <p><strong className="text-[#172121]">Transfer:</strong> {day.travelInfo}</p>
                        <p><strong className="text-[#172121]">Meals:</strong> {day.meals}</p>
                        <p><strong className="text-[#172121]">Overnight:</strong> {day.overnight}</p>
                      </div>
                    </div>
                    <div className="md:col-span-3">
                      <ScenicVisual
                        imageSrc={day.image}
                        alt={`Day ${day.day}: ${day.title}`}
                        theme={day.theme}
                        seed={pkg.paletteSeed + day.day}
                        className="aspect-[4/3] w-full rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Meals & Accommodation + Visa */}
            <section className="rounded-xl border border-[#0D3B3E]/12 bg-white p-6 md:p-8 space-y-6">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                  Meals & Accommodation Details
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#526060]">
                  {pkg.mealsAndStayNote}
                </p>
              </div>

              {pkg.visaInfo && (
                <div className="border-t border-[#0D3B3E]/10 pt-5">
                  <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#0D3B3E]">
                    <FileCheck className="h-5 w-5 text-[#D96B27]" aria-hidden="true" />
                    <span>Visa & Travel Documentation</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#526060]">
                    {pkg.visaInfo}
                  </p>
                </div>
              )}

              <div className="border-t border-[#0D3B3E]/10 pt-5">
                <h3 className="flex items-center gap-2 font-display text-2xl font-semibold text-[#0D3B3E]">
                  <Info className="h-5 w-5 text-[#D96B27]" aria-hidden="true" />
                  <span>Important Travel Information</span>
                </h3>
                <ul className="mt-2.5 space-y-1.5 text-sm text-[#526060]">
                  {pkg.importantInfo.map((info) => (
                    <li key={info}>• {info}</li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Inclusions & Exclusions */}
            <section className="grid gap-6 md:grid-cols-2">
              <div className="rounded-xl border border-[#0D3B3E]/12 bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                  Inclusions
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#172121]">
                  {pkg.inclusions.map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#144A3F]" aria-hidden="true" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-[#0D3B3E]/12 bg-white p-6">
                <h2 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                  Exclusions
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-[#526060]">
                  {pkg.exclusions.map((exc) => (
                    <li key={exc} className="flex items-start gap-2.5">
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D96B27]" aria-hidden="true" />
                      <span>{exc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Expandable Payment & Cancellation Policies */}
            <section className="space-y-3">
              <div className="rounded-xl border border-[#0D3B3E]/12 bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setOpenPolicy(openPolicy === 'payment' ? null : 'payment')
                  }
                  aria-expanded={openPolicy === 'payment'}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-display text-xl font-semibold text-[#0D3B3E]">
                    Payment Policy
                  </span>
                  {openPolicy === 'payment' ? (
                    <ChevronUp className="h-4 w-4 text-[#0D3B3E]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#0D3B3E]" aria-hidden="true" />
                  )}
                </button>
                {openPolicy === 'payment' && (
                  <div className="border-t border-[#0D3B3E]/10 px-6 py-4 text-sm leading-relaxed text-[#526060]">
                    {pkg.paymentPolicy}
                  </div>
                )}
              </div>

              <div className="rounded-xl border border-[#0D3B3E]/12 bg-white">
                <button
                  type="button"
                  onClick={() =>
                    setOpenPolicy(openPolicy === 'cancellation' ? null : 'cancellation')
                  }
                  aria-expanded={openPolicy === 'cancellation'}
                  className="flex w-full items-center justify-between px-6 py-4 text-left"
                >
                  <span className="font-display text-xl font-semibold text-[#0D3B3E]">
                    Cancellation & Refund Policy
                  </span>
                  {openPolicy === 'cancellation' ? (
                    <ChevronUp className="h-4 w-4 text-[#0D3B3E]" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-[#0D3B3E]" aria-hidden="true" />
                  )}
                </button>
                {openPolicy === 'cancellation' && (
                  <div className="border-t border-[#0D3B3E]/10 px-6 py-4 text-sm leading-relaxed text-[#526060]">
                    {pkg.cancellationPolicy}
                  </div>
                )}
              </div>
            </section>
          </div>

          {/* RIGHT STICKY ENQUIRY SIDEBAR */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 space-y-6">
            <div className="rounded-xl border border-[#0D3B3E]/15 bg-[#0D3B3E] p-6 text-[#FAF8F4]">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A258]">
                Direct Enquiry & Custom Quote
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-semibold text-white">
                {pkg.verifiedPriceInr ? pkg.verifiedPriceInr : 'Price on Enquiry'}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#FAF8F4]/80">
                {pkg.priceNote}
              </p>

              <div className="mt-5 space-y-2 border-t border-white/15 pt-5 text-xs text-[#FAF8F4]/85">
                <p>· Duration: {pkg.durationLabel}</p>
                <p>· Categories: {pkg.categories.join(', ')}</p>
                <p>· Customizable departure city & hotel tier</p>
              </div>

              <div className="mt-6 space-y-3">
                <a
                  href={getPackageWhatsAppUrl(pkg.title, pkg.durationLabel)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#D96B27] px-5 py-3 text-sm font-semibold text-white hover:bg-[#BF5819] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <a
                  href={VK_CALL_URL}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#C6A258]" aria-hidden="true" />
                  <span className="tabular-nums">Call {VK_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </aside>
        </div>

        {/* Related Packages */}
        {relatedPackages.length > 0 && (
          <section className="mt-16 border-t border-[#0D3B3E]/12 pt-12">
            <h2 className="font-display text-3xl font-semibold text-[#0D3B3E]">
              Related Holiday Packages
            </h2>
            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {relatedPackages.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/packages/${rel.slug}`}
                  className="group overflow-hidden rounded-xl border border-[#0D3B3E]/12 bg-white transition-colors hover:border-[#D96B27]/50"
                >
                  <ScenicVisual
                    imageSrc={rel.heroImage}
                    alt={rel.title}
                    theme={rel.scenicTheme}
                    seed={rel.paletteSeed}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="p-4">
                    <p className="text-xs text-[#526060]">
                      {rel.destinationName} · {rel.durationLabel}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-semibold text-[#0D3B3E]">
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
