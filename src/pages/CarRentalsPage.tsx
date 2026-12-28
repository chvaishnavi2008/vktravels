import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, Info } from 'lucide-react';
import { VEHICLE_FLEET } from '../data/vehicles';
import { ScenicVisual } from '../components/ScenicVisual';
import { BackButton } from '../components/BackButton';
import { VK_CALL_URL, VK_PHONE_DISPLAY, getVehicleWhatsAppUrl } from '../utils/whatsapp';

export const CarRentalsPage: React.FC = () => {
  const [highlightedVehicle, setHighlightedVehicle] = useState<string | null>(null);

  const handleViewTariff = (id: string) => {
    setHighlightedVehicle(id);
    const el = document.getElementById('tariff-comparison-table');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Chauffeured Fleet · Tirupati & South India
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
              Cab Services & Car Rentals in Tirupati
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
              Choose a well-maintained vehicle for local cab services in Tirupati, temple darshans, airport transfers, family holidays, and outstation road travel. Ask VK Travels about a vehicle and route that fit your plans. Planning a longer holiday?{' '}
              <Link to="/packages" className="font-semibold text-[#087EAA] hover:underline">
                Explore Tirupati tour packages.
              </Link>
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={VK_CALL_URL}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#35245F] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087EAA] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
                <span className="tabular-nums">Call {VK_PHONE_DISPLAY}</span>
              </a>
              <a
                href="#tariff-comparison-table"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#35245F]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#35245F] hover:bg-[#35245F]/5 transition-colors"
              >
                Jump to Tariff Table
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#35245F]/12 bg-white">
              <ScenicVisual
                imageSrc="/src/assets/images/fleet_innova_crysta_1797001242589.jpg"
                alt="VK Travels Executive MPV fleet on hill highway"
                theme="innova-profile"
                seed={4}
                priority
                className="aspect-[16/9] w-full"
              />
            </div>
          </div>
        </div>

        {/* 5 Vehicle Category Cards */}
        <section className="mt-14" aria-labelledby="fleet-heading">
          <h2 id="fleet-heading" className="font-display text-3xl font-semibold text-[#35245F]">
            Available Vehicle Categories
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VEHICLE_FLEET.map((vehicle, index) => (
              <article
                key={vehicle.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#35245F]/15 bg-white"
              >
                <div>
                  <ScenicVisual
                    imageSrc={vehicle.photo}
                    alt={vehicle.name}
                    theme={vehicle.scenicTheme}
                    seed={index + 2}
                    className="aspect-[16/10] w-full"
                    imageClassName={
                      vehicle.id === 'innova-crysta'
                        ? 'object-contain bg-white p-2'
                        : 'object-cover object-center'
                    }
                  />
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#54526D]">
                      {vehicle.categoryLabel} · {vehicle.seatingNote}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#35245F]">
                      {vehicle.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
                      {vehicle.description}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#087EAA]">
                      Ideal for: {vehicle.idealFor}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#35245F]/10 p-5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={getVehicleWhatsAppUrl(vehicle.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md btn-whatsapp px-3 py-2 text-xs font-semibold text-[#FFFFFF]"
                    >
                      <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <a
                      href={VK_CALL_URL}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#35245F]/25 px-3 py-2 text-xs font-semibold text-[#35245F] hover:bg-[#35245F]/5 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewTariff(vehicle.id)}
                    className="inline-flex min-h-[38px] w-full items-center justify-center rounded-md bg-[#F5F8FC] text-xs font-semibold text-[#35245F] hover:bg-[#EBF1F8] transition-colors"
                  >
                    View Tariff
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Responsive Tariff Comparison Table */}
        <section
          id="tariff-comparison-table"
          className="mt-16 scroll-mt-20 rounded-xl border border-[#35245F]/15 bg-white p-6 md:scroll-mt-24 md:p-8"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
                Draft Reference Tariff
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#35245F]">
                Cab Rates for Local and Outstation Trips in Tirupati
              </h2>
            </div>
            <p className="text-xs text-[#54526D]">
              Draft tariff information — subject to confirmation on enquiry
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#35245F]/15 bg-[#F5F8FC] text-xs font-semibold uppercase tracking-wider text-[#35245F]">
                  <th className="px-4 py-3.5">Vehicle</th>
                  <th className="px-4 py-3.5 font-mono">6H / 60KM</th>
                  <th className="px-4 py-3.5 font-mono">8H / 80KM</th>
                  <th className="px-4 py-3.5 font-mono">10H / 100KM</th>
                  <th className="px-4 py-3.5 font-mono">12H / 120KM</th>
                  <th className="px-4 py-3.5 font-mono">Outstation / km</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#35245F]/10 font-mono tabular-nums">
                {VEHICLE_FLEET.map((v) => {
                  const isHighlighted = highlightedVehicle === v.id;
                  return (
                    <tr
                      key={v.id}
                      className={`transition-colors ${
                        isHighlighted ? 'bg-[#087EAA]/10' : 'hover:bg-[#EBF1F8]/60'
                      }`}
                    >
                      <td className="px-4 py-4 font-sans font-semibold text-[#35245F]">
                        {v.name}
                      </td>
                      <td className="px-4 py-4 text-[#25243A]">{v.tariff.h6km60}</td>
                      <td className="px-4 py-4 text-[#25243A]">{v.tariff.h8km80}</td>
                      <td className="px-4 py-4 text-[#25243A]">{v.tariff.h10km100}</td>
                      <td className="px-4 py-4 text-[#25243A]">{v.tariff.h12km120}</td>
                      <td className="px-4 py-4 font-semibold text-[#087EAA]">
                        {v.tariff.outstationPerKm}
                      </td>
                      <td className="px-4 py-4 text-right font-sans">
                        <a
                          href={getVehicleWhatsAppUrl(v.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-md btn-whatsapp px-3 py-1.5 text-xs font-semibold text-[#FFFFFF] whitespace-nowrap"
                        >
                          Enquire
                        </a>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#F5F8FC] p-4 text-xs leading-relaxed text-[#54526D]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
            <p>
              Note: Above figures represent draft local & outstation reference tariffs subject to client confirmation. Applicable toll charges, interstate permits, parking, night driver allowance, and exact extra hour/km terms are shared directly upon enquiry for your chosen route.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
