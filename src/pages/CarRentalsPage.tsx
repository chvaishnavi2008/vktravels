import React, { useState } from 'react';
import { Phone, MessageCircle, Info } from 'lucide-react';
import { VEHICLE_FLEET } from '../data/vehicles';
import { ScenicVisual } from '../components/ScenicVisual';
import { VK_CALL_URL, VK_PHONE_DISPLAY, getVehicleWhatsAppUrl } from '../utils/whatsapp';

export const CarRentalsPage: React.FC = () => {
  const [highlightedVehicle, setHighlightedVehicle] = useState<string | null>(null);

  const handleViewTariff = (id: string) => {
    setHighlightedVehicle(id);
    const el = document.getElementById('tariff-comparison-table');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-[#F7FAFC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        {/* Header */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#FF762E]">
              Chauffeured Fleet · Tirupati & South India
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#073B5C] md:text-5xl">
              Car Rentals for Local Circuits & Outstation Tours
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A6274] md:text-base">
              Clean, well-maintained vehicles with experienced chauffeurs for Tirupati temple darshans, airport transfers, family holidays, and multi-state road travel.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={VK_CALL_URL}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#073B5C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#087EAA] transition-colors"
              >
                <Phone className="h-4 w-4 text-[#F5B84B]" aria-hidden="true" />
                <span className="tabular-nums">Call {VK_PHONE_DISPLAY}</span>
              </a>
              <a
                href="#tariff-comparison-table"
                className="inline-flex min-h-[44px] items-center rounded-md border border-[#073B5C]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#073B5C] hover:bg-[#073B5C]/5 transition-colors"
              >
                Jump to Tariff Table
              </a>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-xl border border-[#073B5C]/12 bg-white">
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
          <h2 id="fleet-heading" className="font-display text-3xl font-semibold text-[#073B5C]">
            Available Vehicle Categories
          </h2>

          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {VEHICLE_FLEET.map((vehicle, index) => (
              <article
                key={vehicle.id}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#073B5C]/15 bg-white"
              >
                <div>
                  <ScenicVisual
                    imageSrc={vehicle.photo}
                    alt={vehicle.name}
                    theme={vehicle.scenicTheme}
                    seed={index + 2}
                    className="aspect-[16/10] w-full"
                  />
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#4A6274]">
                      {vehicle.categoryLabel} · {vehicle.seatingNote}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#073B5C]">
                      {vehicle.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4A6274]">
                      {vehicle.description}
                    </p>
                    <p className="mt-3 text-xs font-medium text-[#087EAA]">
                      Ideal for: {vehicle.idealFor}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#073B5C]/10 p-5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={getVehicleWhatsAppUrl(vehicle.name)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md btn-primary-gradient px-3 py-2 text-xs font-semibold text-white transition-colors"
                    >
                      <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>WhatsApp Enquiry</span>
                    </a>
                    <a
                      href={VK_CALL_URL}
                      className="inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-md border border-[#073B5C]/25 px-3 py-2 text-xs font-semibold text-[#073B5C] hover:bg-[#073B5C]/5 transition-colors"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Call Now</span>
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleViewTariff(vehicle.id)}
                    className="inline-flex min-h-[38px] w-full items-center justify-center rounded-md bg-[#F7FAFC] text-xs font-semibold text-[#073B5C] hover:bg-[#EAF5FA] transition-colors"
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
          className="mt-16 rounded-xl border border-[#073B5C]/15 bg-white p-6 md:p-8"
        >
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#FF762E]">
                Draft Reference Tariff
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#073B5C]">
                Car Rental Tariff Comparison
              </h2>
            </div>
            <p className="text-xs text-[#4A6274]">
              Draft tariff information — subject to confirmation on enquiry
            </p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#073B5C]/15 bg-[#F7FAFC] text-xs font-semibold uppercase tracking-wider text-[#073B5C]">
                  <th className="px-4 py-3.5">Vehicle</th>
                  <th className="px-4 py-3.5 font-mono">4H / 40KM</th>
                  <th className="px-4 py-3.5 font-mono">6H / 60KM</th>
                  <th className="px-4 py-3.5 font-mono">8H / 80KM</th>
                  <th className="px-4 py-3.5 font-mono">10H / 100KM</th>
                  <th className="px-4 py-3.5 font-mono">12H / 120KM</th>
                  <th className="px-4 py-3.5 font-mono">Outstation / km</th>
                  <th className="px-4 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#073B5C]/10 font-mono tabular-nums">
                {VEHICLE_FLEET.map((v) => {
                  const isHighlighted = highlightedVehicle === v.id;
                  return (
                    <tr
                      key={v.id}
                      className={`transition-colors ${
                        isHighlighted ? 'bg-[#FF762E]/10' : 'hover:bg-[#EAF5FA]/60'
                      }`}
                    >
                      <td className="px-4 py-4 font-sans font-semibold text-[#073B5C]">
                        {v.name}
                      </td>
                      <td className="px-4 py-4 text-[#172B3A]">{v.tariff.h4km40}</td>
                      <td className="px-4 py-4 text-[#172B3A]">{v.tariff.h6km60}</td>
                      <td className="px-4 py-4 text-[#172B3A]">{v.tariff.h8km80}</td>
                      <td className="px-4 py-4 text-[#172B3A]">{v.tariff.h10km100}</td>
                      <td className="px-4 py-4 text-[#172B3A]">{v.tariff.h12km120}</td>
                      <td className="px-4 py-4 font-semibold text-[#087EAA]">
                        {v.tariff.outstationPerKm}
                      </td>
                      <td className="px-4 py-4 text-right font-sans">
                        <a
                          href={getVehicleWhatsAppUrl(v.name)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center rounded-md bg-[#073B5C] px-3 py-1.5 text-xs font-semibold text-white whitespace-nowrap hover:bg-[#087EAA]"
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

          <div className="mt-5 flex items-start gap-2.5 rounded-lg bg-[#F7FAFC] p-4 text-xs leading-relaxed text-[#4A6274]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#FF762E]" aria-hidden="true" />
            <p>
              Note: Above figures represent draft local & outstation reference tariffs subject to client confirmation. Applicable toll charges, interstate permits, parking, night driver allowance, and exact extra hour/km terms are shared directly upon enquiry for your chosen route.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};
