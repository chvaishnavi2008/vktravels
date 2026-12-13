import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Compass, Car, Building2, Globe } from 'lucide-react';
import { ScenicVisual } from '../components/ScenicVisual';
import { VK_CALL_URL, VK_PHONE_DISPLAY, getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              About VK Travels · Tirupati, Andhra Pradesh
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
              Thoughtful Travel Planning From Tirupati to the World
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#25243A]">
              Based in Tirupati, Andhra Pradesh, VK Travels is a dedicated travel services agency helping families, pilgrims, honeymooners, and groups plan domestic Indian journeys, international holidays, hotel stays, and private car rentals.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#54526D]">
              We believe great travel begins with listening carefully. Every itinerary—whether a short pilgrimage circuit around Tirumala and Sri Kalahasti, an Eastern Ghats trip to Araku Valley, or a multi-day overseas holiday in Singapore, Bali, Thailand, or Dubai—is coordinated directly with clear communication prior to confirmation.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md btn-whatsapp px-5 py-2.5 text-sm font-semibold text-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                <span>WhatsApp Our Desk</span>
              </a>
              <a
                href={VK_CALL_URL}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#35245F]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#35245F] hover:bg-[#35245F]/5"
              >
                <Phone className="h-4 w-4 text-[#087EAA]" aria-hidden="true" />
                <span className="tabular-nums">{VK_PHONE_DISPLAY}</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
              <ScenicVisual
                imageSrc="/src/assets/images/dest_araku_valley_1797001241262.jpg"
                alt="Scenic Eastern Ghats valley in Andhra Pradesh"
                theme="eastern-ghats"
                seed={1}
                className="aspect-[16/10] w-full"
              />
            </div>
          </div>
        </div>

        {/* Core Services */}
        <section className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-[#35245F]/12 bg-white p-6">
            <Compass className="h-6 w-6 text-[#087EAA]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#35245F]">
              Domestic Holidays
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
              State-wise itineraries across Andhra Pradesh, Tamil Nadu, Kerala, Karnataka, Goa, Rajasthan, Himachal, Kashmir, Ladakh, North-East, and Andaman.
            </p>
          </div>

          <div className="rounded-xl border border-[#35245F]/12 bg-white p-6">
            <Globe className="h-6 w-6 text-[#087EAA]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#35245F]">
              International Tours
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
              Curated multi-duration holidays for Singapore, Thailand, Malaysia, Bali, Dubai, Maldives, Sri Lanka, and Nepal.
            </p>
          </div>

          <div className="rounded-xl border border-[#35245F]/12 bg-white p-6">
            <Car className="h-6 w-6 text-[#087EAA]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#35245F]">
              Car Rentals
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
              Chauffeured Sedans, XUVs, Innova / Tavera, Innova Crysta, and Tempo Travellers for local Tirupati darshan circuits and outstation travel.
            </p>
          </div>

          <div className="rounded-xl border border-[#35245F]/12 bg-white p-6">
            <Building2 className="h-6 w-6 text-[#087EAA]" aria-hidden="true" />
            <h2 className="mt-4 font-display text-2xl font-semibold text-[#35245F]">
              Hotel & Custom Planning
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
              Personalised stay recommendations and custom pacing confirmed directly with you before any booking commitment.
            </p>
          </div>
        </section>

        <div className="mt-12 rounded-xl bg-[#35245F] p-8 text-[#F5F8FC] flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="font-display text-3xl font-semibold text-white">
              Ready to discuss your upcoming trip?
            </h2>
            <p className="mt-1 text-sm text-[#F5F8FC]/80">
              Reach our Tirupati desk directly by phone or WhatsApp for honest recommendations and custom quotes.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              to="/packages"
              className="inline-flex min-h-[44px] items-center rounded-md bg-white px-5 py-2.5 text-sm font-semibold text-[#35245F]"
            >
              Browse Packages
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-[44px] items-center rounded-md btn-primary-gradient px-5 py-2.5 text-sm font-semibold text-white"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
