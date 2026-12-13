import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Phone, MessageCircle, ChevronRight } from 'lucide-react';
import { VK_CALL_URL, VK_PHONE_DISPLAY, getGeneralWhatsAppUrl } from '../utils/whatsapp';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/destinations', label: 'Destinations' },
  { to: '/packages', label: 'Packages' },
  { to: '/car-rentals', label: 'Car Rentals' },
  { to: '/hotels', label: 'Hotels' },
  { to: '/experiences', label: 'Experiences' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        scrolled ? 'white-header-scrolled' : 'white-header'
      }`}
    >
      {/* Subtle brand accent hairline at top */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#413075] via-[#1F5D9A] to-[#E07536]"
      />

      <div className="mx-auto max-w-[1380px] px-4 sm:px-5 lg:px-6">
        <div
          className={`flex items-center justify-between gap-3 transition-all duration-300 ${
            scrolled ? 'h-[62px] sm:h-[66px]' : 'h-[68px] sm:h-[74px]'
          }`}
        >
          {/* Official VK Travels Logo — Exact Aspect Ratio, object-contain */}
          <Link
            to="/"
            aria-label="VK Travels — Home"
            className="flex items-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1F5D9A]"
          >
            <img
              src="/assets/aistudio/image_008ed9e2.png"
              alt="VK Travels — For your joy"
              className={`w-auto object-contain object-left transition-all duration-300 ${
                scrolled
                  ? 'h-8 sm:h-9 lg:h-10 max-w-[180px] sm:max-w-[210px] lg:max-w-[228px]'
                  : 'h-9 sm:h-10 lg:h-11 max-w-[196px] sm:max-w-[224px] lg:max-w-[252px]'
              }`}
            />
          </Link>

          {/* Desktop Navigation Items */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0.5 xl:gap-1.5"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group/link relative px-2.5 xl:px-3 py-2 text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5D9A] ${
                    isActive
                      ? 'text-[#413075] font-bold'
                      : 'text-[#241C40]/85 font-medium hover:text-[#1F5D9A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-2.5 right-2.5 xl:left-3 xl:right-3 bottom-0.5 h-[2.5px] rounded-full origin-center bg-gradient-to-r from-[#413075] via-[#1F5D9A] to-[#E07536] transition-transform duration-250 ease-out ${
                        isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0 group-hover/link:scale-x-100 group-hover/link:opacity-80'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Contact Area (Phone + Warm Orange WhatsApp CTA) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <a
              href={VK_CALL_URL}
              aria-label={`Call VK Travels at ${VK_PHONE_DISPLAY}`}
              title={`Call ${VK_PHONE_DISPLAY}`}
              className="group inline-flex items-center gap-2 rounded-full border border-[#413075]/15 bg-[#F7F8FC] px-3 py-2 text-[13px] font-semibold text-[#413075] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#1F5D9A]/40 hover:bg-[#EDF1F9] hover:text-[#1F5D9A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5D9A]"
            >
              <Phone
                className="h-3.5 w-3.5 text-[#E07536] transition-transform duration-200 group-hover:-rotate-12"
                aria-hidden="true"
              />
              <span className="hidden xl:inline tabular-nums tracking-[0.01em]">
                {VK_PHONE_DISPLAY}
              </span>
            </a>

            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className={`group inline-flex items-center gap-2 rounded-full btn-primary-gradient font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E07536] ${
                scrolled ? 'px-4 py-2 text-[12.5px]' : 'px-5 py-2.5 text-[13px]'
              }`}
            >
              <MessageCircle
                className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                aria-hidden="true"
              />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* Mobile & Tablet Quick Actions + Hamburger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={VK_CALL_URL}
              aria-label={`Call VK Travels at ${VK_PHONE_DISPLAY}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#413075]/18 bg-[#F7F8FC] text-[#413075] transition-colors hover:bg-[#EDF1F9]"
            >
              <Phone className="h-4 w-4 text-[#E07536]" aria-hidden="true" />
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp VK Travels"
              className="inline-flex h-9 items-center gap-1.5 rounded-full btn-primary-gradient px-3.5 text-xs font-semibold text-white"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#413075]/20 bg-white text-[#413075] transition-colors hover:border-[#1F5D9A] hover:bg-[#EDF1F9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5D9A]"
            >
              <span className="relative h-3.5 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 right-0 h-[2px] rounded-full bg-current transition-all duration-250 ease-out ${
                    mobileOpen ? 'top-[6px] rotate-45 bg-[#E07536]' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 top-[6px] h-[2px] rounded-full bg-current transition-all duration-200 ease-out ${
                    mobileOpen ? 'opacity-0 scale-x-50' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 h-[2px] rounded-full bg-current transition-all duration-250 ease-out ${
                    mobileOpen ? 'top-[6px] -rotate-45 bg-[#E07536]' : 'top-[12px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Responsive White Mobile Navigation Drawer */}
      <div
        aria-hidden={!mobileOpen}
        className={`lg:hidden overflow-hidden border-t border-[#413075]/10 bg-white transition-all duration-300 ease-out ${
          mobileOpen
            ? 'pointer-events-auto max-h-[600px] opacity-100 shadow-[0_20px_40px_rgba(65,48,117,0.14)]'
            : 'pointer-events-none max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 py-4">
          <nav className="flex flex-col divide-y divide-[#413075]/8" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={mobileOpen ? 0 : -1}
                className={({ isActive }) =>
                  `flex min-h-[46px] items-center justify-between rounded-lg px-3 text-[15px] transition-colors duration-150 ${
                    isActive
                      ? 'text-[#413075] font-bold bg-[#EDF1F9]/70'
                      : 'text-[#241C40] font-medium hover:bg-[#F7F8FC] hover:text-[#1F5D9A]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-[2px] rounded-full transition-all duration-200 ${
                          isActive ? 'w-5 bg-[#E07536]' : 'w-2 bg-[#413075]/25'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 transition-colors ${
                        isActive ? 'text-[#E07536]' : 'text-[#413075]/35'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#413075]/10 pt-4">
            <a
              href={VK_CALL_URL}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#413075]/25 bg-[#F7F8FC] px-4 py-2.5 text-sm font-semibold text-[#413075] transition-colors hover:bg-[#EDF1F9]"
            >
              <Phone className="h-4 w-4 text-[#E07536]" aria-hidden="true" />
              <span className="tabular-nums">Call Now</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full btn-primary-gradient px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="mt-3 text-center text-xs tabular-nums text-[#565270]">
            {VK_PHONE_DISPLAY} · Tirupati, Andhra Pradesh
          </p>
        </div>
      </div>
    </header>
  );
};
