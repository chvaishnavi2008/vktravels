import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, Phone } from 'lucide-react';
import { ScenicTheme } from '../types/travel';
import { ScenicVisual } from './ScenicVisual';
import { VK_CALL_URL } from '../utils/whatsapp';

interface HeroSlide {
  id: string;
  kicker: string;
  destination: string;
  titlePrefix: string;
  titleAccent: string;
  titleSuffix?: string;
  accentColor?: 'gold' | 'orange';
  subtitle: string;
  packagesUrl: string;
  destinationUrl: string;
  imageSrc: string;
  alt: string;
  theme: ScenicTheme;
  seed: number;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'tirupati-south-india',
    kicker: 'Tirupati, Andhra Pradesh · Sacred South India',
    destination: 'Tirupati',
    titlePrefix: 'Your Journey Begins with ',
    titleAccent: 'VK Travels.',
    accentColor: 'gold',
    subtitle:
      'Discover sacred temple hills, tranquil lakes, and thoughtfully paced family journeys crafted from our Tirupati base.',
    packagesUrl: '/packages?scope=domestic&q=Tirupati',
    destinationUrl: '/destinations/tirupati',
    imageSrc: '/src/assets/images/hero_vk_travels_1797001239374.jpg',
    alt: 'Misty emerald South Indian hills with a tranquil reflective lake and temple gopuram at sunrise',
    theme: 'temple-gopuram',
    seed: 1,
  },
  {
    id: 'araku-valley',
    kicker: 'Eastern Ghats · Andhra Pradesh',
    destination: 'Araku Valley',
    titlePrefix: 'Misty Ridges of ',
    titleAccent: 'Araku Valley.',
    accentColor: 'gold',
    subtitle:
      'Trace winding mountain roads past organic coffee estates, Borra Caves, and golden dawn valleys above Visakhapatnam.',
    packagesUrl: '/packages?scope=domestic&q=Araku',
    destinationUrl: '/destinations/araku-valley',
    imageSrc: '/src/assets/images/dest_araku_valley_1797001241262.jpg',
    alt: 'Terraced green coffee plantations and rolling misty Eastern Ghats mountains in Araku Valley at dawn',
    theme: 'eastern-ghats',
    seed: 2,
  },
  {
    id: 'kerala-backwaters',
    kicker: 'Alleppey & Munnar · Kerala',
    destination: 'Kerala',
    titlePrefix: 'Serene Waters of ',
    titleAccent: 'Kerala.',
    accentColor: 'orange',
    subtitle:
      'Glide across emerald backwater canals aboard traditional wooden houseboats paired with misty Western Ghats tea slopes.',
    packagesUrl: '/packages?scope=domestic&q=Kerala',
    destinationUrl: '/destinations/kerala',
    imageSrc: '/src/assets/images/dest_kerala_backwaters_1797001242919.jpg',
    alt: 'Traditional wooden kettuvallam houseboat gliding across calm Kerala backwaters at golden sunset',
    theme: 'coastal-palm',
    seed: 3,
  },
  {
    id: 'singapore',
    kicker: 'International Holiday · South-East Asia',
    destination: 'Singapore',
    titlePrefix: 'Iconic Horizons of ',
    titleAccent: 'Singapore.',
    accentColor: 'gold',
    subtitle:
      'Experience Marina Bay twilight lights, Sentosa Island adventures, and multicultural heritage quarters with seamless planning.',
    packagesUrl: '/packages?scope=international&q=Singapore',
    destinationUrl: '/destinations/singapore',
    imageSrc: '/src/assets/images/dest_singapore_skyline_1797001240527.jpg',
    alt: 'Singapore Marina Bay skyline and illuminated tropical gardens reflecting on calm bay water at twilight',
    theme: 'city-skyline',
    seed: 6,
  },
  {
    id: 'bali',
    kicker: 'International Holiday · Indonesia',
    destination: 'Bali',
    titlePrefix: 'Timeless Cliffs of ',
    titleAccent: 'Bali.',
    accentColor: 'orange',
    subtitle:
      'Unwind across dramatic Uluwatu ocean cliffs, emerald Ubud rice terraces, and warm tropical sunsets curated for couples and families.',
    packagesUrl: '/packages?scope=international&q=Bali',
    destinationUrl: '/destinations/bali',
    imageSrc: '/src/assets/images/dest_bali_coast_1797001241830.jpg',
    alt: 'Dramatic coastal stone cliff overlooking clear turquoise ocean waves in Bali at sunset',
    theme: 'island-cliff',
    seed: 7,
  },
  {
    id: 'andaman-islands',
    kicker: 'Bay of Bengal · Island Escape',
    destination: 'Andaman Islands',
    titlePrefix: 'Turquoise Lagoons of ',
    titleAccent: 'Andaman.',
    accentColor: 'gold',
    subtitle:
      'Sail between Havelock and Neil Island for powdery crescent beaches, coral reef shallows, and unhurried coastal calm.',
    packagesUrl: '/packages?scope=domestic&q=Andaman',
    destinationUrl: '/destinations/andaman',
    imageSrc: '/src/assets/images/hero_andaman_lagoon_1797069064508.jpg',
    alt: 'Aerial view of a turquoise coral lagoon and white-sand crescent beach in the Andaman Islands at sunrise',
    theme: 'tropical-lagoon',
    seed: 5,
  },
];

const AUTO_ADVANCE_MS = 4800;

interface HeroSlideshowProps {
  onPlanJourney: () => void;
}

export const HeroSlideshow: React.FC<HeroSlideshowProps> = ({ onPlanJourney }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const touchStartX = useRef<number | null>(null);

  const totalSlides = HERO_SLIDES.length;

  const goToNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goToPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Auto-advance timer; resets cleanly whenever activeIndex changes (manual nav)
  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goToNext, AUTO_ADVANCE_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, activeIndex, goToNext]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      goToNext();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      goToPrev();
    }
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 48) {
      if (delta < 0) goToNext();
      else goToPrev();
    }
    touchStartX.current = null;
  };

  const currentSlide = HERO_SLIDES[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Featured Destinations Slideshow"
      tabIndex={-1}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocusCapture={() => setIsPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="group relative min-h-[540px] sm:min-h-[580px] lg:min-h-[600px] xl:min-h-[630px] flex items-end pt-28 pb-28 sm:pb-32 md:items-center md:pb-24 overflow-hidden bg-[#413075]"
    >
      {/* Background Slides — Smooth Compositor Crossfade with Subtle Drift */}
      <div className="absolute inset-0">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const imgError = failedImages[slide.id];
          return (
            <div
              key={slide.id}
              aria-hidden={!isActive}
              className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
                isActive ? 'opacity-100 z-[1]' : 'opacity-0 z-0 pointer-events-none'
              }`}
            >
              {imgError ? (
                <ScenicVisual
                  alt={slide.alt}
                  theme={slide.theme}
                  seed={slide.seed}
                  priority={index === 0}
                  className="h-full w-full"
                />
              ) : (
                <img
                  src={slide.imageSrc}
                  alt={slide.alt}
                  loading="eager"
                  decoding={index === 0 ? 'sync' : 'async'}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                  }
                  className={`h-full w-full object-cover saturate-[1.14] contrast-[1.04] brightness-[1.03] transition-transform ease-out ${
                    isActive
                      ? 'scale-[1.04] duration-[5500ms]'
                      : 'scale-100 duration-1000'
                  }`}
                />
              )}
            </div>
          );
        })}

        {/* Light Localized Navy Scrims — Keeps Photos Vibrant & Text Crisp */}
        <div
          className="absolute inset-0 z-[2]"
          style={{
            background:
              'linear-gradient(95deg, rgba(44, 31, 82,0.68) 0%, rgba(65, 48, 117,0.36) 42%, rgba(65, 48, 117,0.08) 70%, rgba(65, 48, 117,0) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 top-0 z-[2] h-32 bg-gradient-to-b from-[#2C1F52]/38 via-[#413075]/14 to-transparent"
          aria-hidden="true"
        />
        <div
          className="absolute inset-x-0 bottom-0 z-[2] h-36 bg-gradient-to-t from-[#2C1F52]/50 via-[#413075]/16 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Editorial Copy (Crossfades per Active Slide) */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-14 xl:px-16">
        <div className="max-w-[740px]">
          <div key={currentSlide.id} aria-live="polite" aria-atomic="true" className="hero-copy-enter">
            <div className="inline-flex flex-col gap-1.5">
              <p className="hero-text-shadow text-[11px] sm:text-xs font-bold uppercase tracking-[0.22em] text-[#F2994A]">
                {currentSlide.kicker}
              </p>
              <span
                aria-hidden="true"
                className="h-[1.5px] w-28 bg-gradient-to-r from-[#E07536] via-[#F2994A] to-transparent"
              />
            </div>

            <h1 className="hero-text-shadow mt-4 font-display text-[clamp(2.7rem,5.4vw,4.7rem)] font-bold leading-[1.03] tracking-[-0.015em] text-white">
              {currentSlide.titlePrefix}
              <span
                className={
                  currentSlide.accentColor === 'orange'
                    ? 'text-[#EE833C]'
                    : 'text-[#F2994A]'
                }
              >
                {currentSlide.titleAccent}
              </span>
              {currentSlide.titleSuffix}
            </h1>

            <p className="hero-text-shadow mt-4 max-w-xl text-[15px] leading-relaxed text-white/95 sm:text-base md:text-lg">
              {currentSlide.subtitle}
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:gap-3.5">
            <Link
              to={currentSlide.packagesUrl}
              className="group/cta inline-flex min-h-[48px] items-center gap-2.5 rounded-full btn-primary-gradient px-7 py-3 text-sm font-bold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Packages</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                aria-hidden="true"
              />
            </Link>
            <button
              type="button"
              onClick={onPlanJourney}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full hero-glass-btn px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2994A]"
            >
              <Calendar className="h-4 w-4 text-[#F2994A]" aria-hidden="true" />
              <span>Plan Your Journey</span>
            </button>
            <span aria-hidden="true" className="hidden sm:inline-block h-7 w-px bg-white/30" />
            <a
              href={VK_CALL_URL}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full hero-glass-btn px-6 py-3 text-sm font-semibold whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2994A]"
            >
              <Phone className="h-4 w-4 text-[#EE833C]" aria-hidden="true" />
              <span>Call Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Desktop Edge Previous / Next Circular Glass Arrows */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous destination slide"
        className="hidden lg:inline-flex absolute left-5 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#2C1F52]/38 text-white backdrop-blur-md shadow-[0_6px_20px_rgba(44,31,82,0.28)] transition-all duration-200 hover:scale-105 hover:border-[#F2994A] hover:bg-[#413075]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2994A]"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={goToNext}
        aria-label="Next destination slide"
        className="hidden lg:inline-flex absolute right-5 top-1/2 z-20 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#2C1F52]/38 text-white backdrop-blur-md shadow-[0_6px_20px_rgba(44,31,82,0.28)] transition-all duration-200 hover:scale-105 hover:border-[#F2994A] hover:bg-[#413075]/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2994A]"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      {/* Bottom Centered Slide Dots (Cleanly above the overlapping Search Panel) */}
      <div className="absolute inset-x-0 bottom-[64px] sm:bottom-[68px] z-20">
        <div className="mx-auto flex max-w-[1360px] items-center justify-between lg:justify-center gap-4 px-5 lg:px-8">
          {/* Quiet Slide Label on Tablet+ */}
          <div className="hidden lg:flex absolute left-14 xl:left-16 items-center gap-2.5 text-xs text-white/90 hero-text-shadow">
            <span className="font-mono tabular-nums text-[#F2994A] font-semibold">
              {String(activeIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
            </span>
            <span aria-hidden="true" className="h-3 w-px bg-white/40" />
            <Link
              to={currentSlide.destinationUrl}
              className="font-medium hover:text-[#F2994A] transition-colors"
            >
              {currentSlide.destination}
            </Link>
          </div>

          {/* Centered Slide Indicator Dots */}
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Select destination slide">
            {HERO_SLIDES.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Show slide ${index + 1}: ${slide.destination}`}
                  onClick={() => goToSlide(index)}
                  className={`h-2.5 rounded-full transition-all duration-300 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2994A] ${
                    isActive
                      ? 'w-7 bg-gradient-to-r from-[#E07536] to-[#F2994A]'
                      : 'w-2.5 bg-white/65 hover:bg-white'
                  }`}
                />
              );
            })}
          </div>

          {/* Mobile & Tablet Compact Prev / Next Controls */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={goToPrev}
              aria-label="Previous destination slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#2C1F52]/45 text-white backdrop-blur-md transition-colors hover:border-[#F2994A]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              aria-label="Next destination slide"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/40 bg-[#2C1F52]/45 text-white backdrop-blur-md transition-colors hover:border-[#F2994A]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
