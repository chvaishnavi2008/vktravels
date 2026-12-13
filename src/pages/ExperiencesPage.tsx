import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { TRAVEL_EXPERIENCES } from '../data/experiences';
import { ALL_DESTINATIONS } from '../data/destinations';
import { ScenicVisual } from '../components/ScenicVisual';

export const ExperiencesPage: React.FC = () => {
  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            Curated Travel Styles
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
            Travel Experiences Across India & Abroad
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
            Whether you are planning a quiet hill retreat, sacred pilgrimage circuit, coastal honeymoon, or multi-generational family getaway, explore destinations shaped around your travel style.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRAVEL_EXPERIENCES.map((exp) => {
            const linkedDestinations = exp.recommendedSlugs
              .map((s) => ALL_DESTINATIONS.find((d) => d.slug === s))
              .filter((d): d is NonNullable<typeof d> => Boolean(d));

            return (
              <article
                id={exp.slug}
                key={exp.slug}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#35245F]/15 bg-white"
              >
                <div>
                  <ScenicVisual
                    imageSrc={exp.photo}
                    alt={exp.title}
                    theme={exp.scenicTheme}
                    seed={exp.paletteSeed}
                    className="aspect-[16/9] w-full"
                  />
                  <div className="p-5">
                    <p className="text-xs font-medium text-[#087EAA]">{exp.subtitle}</p>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#35245F]">
                      {exp.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#54526D]">
                      {exp.description}
                    </p>

                    <div className="mt-4 border-t border-[#35245F]/10 pt-3.5">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#54526D]">
                        Suggested Destinations
                      </p>
                      <div className="mt-1.5 flex flex-wrap gap-x-2 gap-y-1 text-xs font-medium text-[#35245F]">
                        {linkedDestinations.map((dest, idx) => (
                          <React.Fragment key={dest.slug}>
                            <Link
                              to={`/destinations/${dest.slug}`}
                              className="hover:text-[#087EAA] hover:underline"
                            >
                              {dest.name}
                            </Link>
                            {idx < linkedDestinations.length - 1 && (
                              <span aria-hidden="true" className="text-[#54526D]">
                                ·
                              </span>
                            )}
                          </React.Fragment>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {exp.categoryFilter && (
                  <div className="border-t border-[#35245F]/10 bg-[#F5F8FC] px-5 py-3">
                    <Link
                      to={`/packages?category=${encodeURIComponent(exp.categoryFilter)}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#35245F] hover:text-[#087EAA]"
                    >
                      <span>View {exp.categoryFilter} Packages</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
};
