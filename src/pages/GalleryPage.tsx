import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { ArrowRight } from 'lucide-react';
import { TRAVEL_GALLERY, GalleryItem } from '../data/experiences';
import { ScenicVisual } from '../components/ScenicVisual';

const GALLERY_CATEGORIES: ('All' | GalleryItem['category'])[] = [
  'All',
  'Indian Destinations',
  'International Destinations',
  'Beaches',
  'Mountains',
  'Heritage',
  'Culture',
  'Nature & Wildlife',
];

export const GalleryPage: React.FC = () => {
  const [selected, setSelected] = useState<'All' | GalleryItem['category']>('All');

  const items =
    selected === 'All'
      ? TRAVEL_GALLERY
      : TRAVEL_GALLERY.filter((g) => g.category === selected);

  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            Travel Inspiration Gallery
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
            Visual Journeys Across India & Worldwide
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
            Curated destination photography and editorial landscape plates illustrating the valleys, backwaters, coastlines, and heritage cities you can explore with VK Travels.
          </p>
        </div>

        {/* Category Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {GALLERY_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelected(cat)}
              className={`rounded-md px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                selected === cat
                  ? 'bg-[#35245F] text-white'
                  : 'border border-[#35245F]/15 bg-white text-[#54526D] hover:text-[#35245F]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.id}
              to={`/destinations/${item.slug}`}
              className="group overflow-hidden rounded-xl border border-[#35245F]/15 bg-white transition-colors hover:border-[#087EAA]/50"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <ScenicVisual
                  imageSrc={item.photo}
                  alt={item.title}
                  theme={item.scenicTheme}
                  seed={item.paletteSeed}
                  className="h-full w-full group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>
              <div className="p-5">
                <p className="text-xs text-[#54526D]">
                  {item.category} · {item.location}
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold text-[#35245F]">
                  {item.title}
                </h2>
                <p className="mt-1.5 text-xs leading-relaxed text-[#54526D]">{item.caption}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#087EAA]">
                  <span>Explore {item.location.split(',')[0]}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
