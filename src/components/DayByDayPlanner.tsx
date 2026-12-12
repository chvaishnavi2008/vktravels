import React, { useState } from 'react';
import { ChevronDown, ChevronUp, MapPin, Compass, Utensils, Moon, MessageCircle } from 'lucide-react';
import { DayItineraryItem } from '../types/travel';
import { ScenicVisual } from './ScenicVisual';
import { getDestinationWhatsAppUrl } from '../utils/whatsapp';

interface DayByDayPlannerProps {
  destinationName: string;
  dayItinerary?: {
    isPackageOutline: boolean;
    note: string;
    days: DayItineraryItem[];
  };
  onJumpToPlanner?: () => void;
}

export const DayByDayPlanner: React.FC<DayByDayPlannerProps> = ({
  destinationName,
  dayItinerary,
  onJumpToPlanner,
}) => {
  // Collapsed by default per design specification
  const [isExpanded, setIsExpanded] = useState(false);
  const [openMobileDay, setOpenMobileDay] = useState<number | null>(1);

  return (
    <section
      aria-labelledby="day-planner-heading"
      className="rounded-xl border border-[#0D3B3E]/15 bg-white p-6 md:p-8"
    >
      {/* Compact Header Row — Visible by Default */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#D96B27]">
            Interactive Travel Outline
          </p>
          <h2
            id="day-planner-heading"
            className="mt-1 font-display text-3xl font-semibold text-[#0D3B3E] md:text-4xl"
          >
            Your Journey, Day by Day
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#526060] md:text-base">
            Explore how your travel experience unfolds, from arrival to departure.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          aria-expanded={isExpanded}
          className="inline-flex min-h-[44px] items-center justify-center gap-2.5 self-start rounded-md bg-[#0D3B3E] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#144A3F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27] md:self-center"
        >
          <span>{isExpanded ? 'Hide Day-by-Day Itinerary' : 'View Day-by-Day Itinerary'}</span>
          {isExpanded ? (
            <ChevronUp className="h-4 w-4" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Expandable Content */}
      {isExpanded && (
        <div className="mt-8 border-t border-[#0D3B3E]/12 pt-8 transition-opacity duration-200">
          {dayItinerary && dayItinerary.days.length > 0 ? (
            <>
              <p className="mb-6 rounded-lg bg-[#FAF8F4] px-4 py-3 text-xs leading-relaxed text-[#526060] border border-[#0D3B3E]/10">
                {dayItinerary.note}
              </p>

              {/* Desktop / Tablet Vertical Timeline */}
              <div className="hidden md:block space-y-6">
                {dayItinerary.days.map((item, idx) => (
                  <div
                    key={item.day}
                    className="relative grid grid-cols-12 gap-6 pb-6 border-b border-[#0D3B3E]/10 last:border-b-0 last:pb-0"
                  >
                    {/* Day Index Column */}
                    <div className="col-span-2 flex flex-col items-start">
                      <span className="font-mono text-xs font-medium uppercase tracking-wider text-[#D96B27]">
                        Day {String(item.day).padStart(2, '0')}
                      </span>
                      <span className="mt-1 text-xs text-[#526060]">
                        {idx === 0
                          ? 'Arrival'
                          : idx === dayItinerary.days.length - 1
                          ? 'Departure'
                          : 'Exploration'}
                      </span>
                    </div>

                    {/* Details Column */}
                    <div className="col-span-7 space-y-3">
                      <h3 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#526060]">
                        <MapPin className="h-3.5 w-3.5 text-[#D96B27]" aria-hidden="true" />
                        <span>{item.placesCovered}</span>
                      </div>
                      <ul className="space-y-1.5 text-sm leading-relaxed text-[#172121]">
                        {item.activities.map((act, aIdx) => (
                          <li key={aIdx} className="flex items-start gap-2">
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#0D3B3E]" aria-hidden="true" />
                            <span>{act}</span>
                          </li>
                        ))}
                      </ul>
                      <div className="grid grid-cols-3 gap-3 pt-2 text-xs text-[#526060]">
                        <div className="flex items-start gap-1.5">
                          <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D3B3E]" aria-hidden="true" />
                          <span>{item.travelInfo}</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <Utensils className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D3B3E]" aria-hidden="true" />
                          <span>{item.meals}</span>
                        </div>
                        <div className="flex items-start gap-1.5">
                          <Moon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0D3B3E]" aria-hidden="true" />
                          <span>{item.overnight}</span>
                        </div>
                      </div>
                    </div>

                    {/* Visual Plate */}
                    <div className="col-span-3">
                      <ScenicVisual
                        imageSrc={item.image}
                        alt={`${destinationName} Day ${item.day}: ${item.title}`}
                        theme={item.theme}
                        seed={item.day + 12}
                        className="aspect-[4/3] w-full rounded-lg"
                      />
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Individual Expandable Day Cards */}
              <div className="md:hidden space-y-3">
                {dayItinerary.days.map((item) => {
                  const open = openMobileDay === item.day;
                  return (
                    <div
                      key={item.day}
                      className="rounded-lg border border-[#0D3B3E]/15 bg-[#FAF8F4]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenMobileDay(open ? null : item.day)}
                        aria-expanded={open}
                        className="flex w-full min-h-[48px] items-center justify-between gap-3 px-4 py-3 text-left"
                      >
                        <div>
                          <span className="block font-mono text-[11px] font-medium uppercase tracking-wider text-[#D96B27]">
                            Day {String(item.day).padStart(2, '0')}
                          </span>
                          <span className="font-display text-lg font-semibold text-[#0D3B3E]">
                            {item.title}
                          </span>
                        </div>
                        {open ? (
                          <ChevronUp className="h-4 w-4 shrink-0 text-[#0D3B3E]" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0 text-[#0D3B3E]" aria-hidden="true" />
                        )}
                      </button>

                      {open && (
                        <div className="border-t border-[#0D3B3E]/10 bg-white px-4 py-4 space-y-3">
                          <ScenicVisual
                            imageSrc={item.image}
                            alt={`${destinationName} Day ${item.day}`}
                            theme={item.theme}
                            seed={item.day + 12}
                            className="aspect-[16/9] w-full rounded-md"
                          />
                          <p className="text-xs font-medium text-[#526060]">{item.placesCovered}</p>
                          <ul className="space-y-1.5 text-sm text-[#172121]">
                            {item.activities.map((act, aIdx) => (
                              <li key={aIdx}>• {act}</li>
                            ))}
                          </ul>
                          <div className="space-y-1 border-t border-[#0D3B3E]/10 pt-2.5 text-xs text-[#526060]">
                            <p><strong className="text-[#172121]">Travel:</strong> {item.travelInfo}</p>
                            <p><strong className="text-[#172121]">Meals:</strong> {item.meals}</p>
                            <p><strong className="text-[#172121]">Stay:</strong> {item.overnight}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <div className="rounded-lg border border-[#0D3B3E]/15 bg-[#FAF8F4] p-6">
              <h3 className="font-display text-2xl font-semibold text-[#0D3B3E]">
                Custom Day-by-Day Itinerary for {destinationName}
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#526060]">
                VK Travels crafts {destinationName} itineraries around your arrival city, preferred pace, hotel category, and travel dates rather than publishing fixed generic schedules. Share your trip details to receive a tailored day-wise plan.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                {onJumpToPlanner && (
                  <button
                    type="button"
                    onClick={onJumpToPlanner}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-md bg-[#D96B27] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#BF5819] transition-colors"
                  >
                    Customize Your {destinationName} Plan
                  </button>
                )}
                <a
                  href={getDestinationWhatsAppUrl(destinationName)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0D3B3E]/25 bg-white px-5 py-2.5 text-sm font-semibold text-[#0D3B3E] hover:bg-[#0D3B3E]/5 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Ask on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
