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
  const isHome = location.pathname === '/';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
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

  const isTopHero = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 pointer-events-none transition-all duration-300 ease-out ${
        scrolled ? 'px-3 pt-2.5 sm:px-5 lg:px-6' : 'px-3 pt-3.5 sm:px-5 lg:px-6'
      }`}
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Floating Glassmorphism Pill Navigation Bar */}
        <div
          className={`pointer-events-auto relative flex items-center justify-between gap-3 rounded-full px-4 sm:px-5 lg:px-6 transition-all duration-300 ease-out ${
            isTopHero
              ? 'h-[66px] glass-nav-hero text-white'
              : scrolled
              ? 'h-[58px] glass-nav-scrolled text-white'
              : 'h-[62px] glass-nav-scrolled text-white'
          }`}
        >
          {/* Subtle top specular highlight */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
          />

          {/* Zone 1: Prominent VK Travels Brand Mark */}
          <Link
            to="/"
            className="group flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B84B]"
          >
            <span
              className={`inline-flex items-center justify-center rounded-full border border-[#F5B84B]/55 bg-gradient-to-br from-[#087EAA]/80 to-[#073B5C]/90 shadow-[0_4px_14px_rgba(8,126,170,0.45)] transition-all duration-300 group-hover:scale-105 ${
                scrolled ? 'h-9 w-9' : 'h-10 w-10'
              }`}
            >
              <svg
                viewBox="0 0 36 36"
                className={`shrink-0 text-[#F5B84B] transition-transform duration-300 ease-out group-hover:rotate-12 ${
                  scrolled ? 'h-6 w-6' : 'h-7 w-7'
                }`}
                fill="none"
                aria-hidden="true"
              >
                <circle cx="18" cy="18" r="15.5" stroke="currentColor" strokeWidth="1.4" opacity="0.7" />
                <circle cx="18" cy="18" r="11.5" stroke="currentColor" strokeWidth="1.35" />
                <polygon points="18,6.5 22,18 18,29.5 14,18" fill="currentColor" opacity="0.28" />
                <polygon points="18,6.5 21.6,18 18,16 14.4,18" fill="#FF762E" />
                <circle cx="18" cy="18" r="2.2" fill="#FFFFFF" />
              </svg>
            </span>
            <span
              className={`font-display font-bold tracking-[-0.015em] text-white transition-all duration-300 ${
                scrolled ? 'text-[23px] sm:text-[25px]' : 'text-[25px] sm:text-[29px]'
              }`}
            >
              VK Travels
            </span>
          </Link>

          {/* Zone 2: Desktop Navigation Items */}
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
                  `group/link relative px-2.5 xl:px-3 py-1.5 text-[13px] xl:text-[13.5px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B84B] ${
                    isActive
                      ? 'text-white font-semibold'
                      : 'text-white/85 hover:text-white'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    {/* Golden active & hover indicator */}
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-2.5 right-2.5 xl:left-3 xl:right-3 bottom-0 h-[2px] rounded-full origin-center bg-gradient-to-r from-[#FF762E] via-[#F5B84B] to-[#FF762E] transition-transform duration-250 ease-out ${
                        isActive
                          ? 'scale-x-100 opacity-100'
                          : 'scale-x-0 opacity-0 group-hover/link:scale-x-100 group-hover/link:opacity-85'
                      }`}
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Desktop Contact Area (Phone + Prominent Orange WhatsApp Pill) */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <a
              href={VK_CALL_URL}
              aria-label={`Call VK Travels at ${VK_PHONE_DISPLAY}`}
              title={`Call ${VK_PHONE_DISPLAY}`}
              className="group inline-flex items-center gap-2 rounded-full px-2.5 py-1.5 text-[13px] font-semibold text-white/95 whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-white/12 hover:text-[#F5B84B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B84B]"
            >
              <Phone
                className="h-3.5 w-3.5 text-[#F5B84B] transition-transform duration-200 group-hover:-rotate-12"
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
              className={`group inline-flex items-center gap-2 rounded-full btn-primary-gradient font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B84B] ${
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

          {/* Mobile & Tablet Quick Actions + Animated Hamburger */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <a
              href={VK_CALL_URL}
              aria-label={`Call VK Travels at ${VK_PHONE_DISPLAY}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5B84B]/45 bg-white/12 text-[#F5B84B] transition-colors hover:bg-white/22"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/12 text-white transition-colors hover:border-[#F5B84B]/60 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B84B]"
            >
              <span className="relative h-3.5 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 right-0 h-[1.75px] rounded-full bg-current transition-all duration-250 ease-out ${
                    mobileOpen ? 'top-[6px] rotate-45 bg-[#F5B84B]' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 top-[6px] h-[1.75px] rounded-full bg-current transition-all duration-200 ease-out ${
                    mobileOpen ? 'opacity-0 scale-x-50' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 h-[1.75px] rounded-full bg-current transition-all duration-250 ease-out ${
                    mobileOpen ? 'top-[6px] -rotate-45 bg-[#F5B84B]' : 'top-[12px]'
                  }`}
                />
              </span>
            </button>
          </div>
        </div>

        {/* Animated Floating Mobile Navigation Panel */}
        <div
          aria-hidden={!mobileOpen}
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-out ${
            mobileOpen
              ? 'pointer-events-auto mt-2.5 max-h-[600px] opacity-100 translate-y-0'
              : 'pointer-events-none mt-0 max-h-0 opacity-0 -translate-y-2'
          }`}
        >
          <div className="rounded-2xl border border-[#F5B84B]/28 bg-[#052A42]/95 p-4 text-[#F7FAFC] backdrop-blur-xl shadow-[0_20px_50px_rgba(7,59,92,0.45)]">
            <nav className="flex flex-col divide-y divide-white/[0.06]" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  tabIndex={mobileOpen ? 0 : -1}
                  className={({ isActive }) =>
                    `flex min-h-[46px] items-center justify-between rounded-lg px-3 text-[15px] font-medium transition-colors duration-150 ${
                      isActive
                        ? 'text-[#F5B84B]'
                        : 'text-[#F7FAFC]/88 hover:bg-white/[0.06] hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={`h-[1.5px] transition-all duration-200 ${
                            isActive ? 'w-5 bg-[#F5B84B]' : 'w-2 bg-white/25'
                          }`}
                        />
                        <span>{item.label}</span>
                      </span>
                      <ChevronRight
                        className={`h-4 w-4 transition-colors ${
                          isActive ? 'text-[#F5B84B]' : 'text-white/30'
                        }`}
                        aria-hidden="true"
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-white/12 pt-4">
              <a
                href={VK_CALL_URL}
                tabIndex={mobileOpen ? 0 : -1}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#F5B84B]/40 bg-white/[0.06] px-4 py-2.5 text-sm font-semibold text-[#F7FAFC] transition-colors hover:bg-white/12"
              >
                <Phone className="h-4 w-4 text-[#F5B84B]" aria-hidden="true" />
                <span className="tabular-nums">Call Now</span>
              </a>
              <a
                href={getGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? 0 : -1}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl btn-primary-gradient px-4 py-2.5 text-sm font-semibold text-white transition-colors "
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <p className="mt-3 text-center text-xs tabular-nums text-[#F7FAFC]/60">
              {VK_PHONE_DISPLAY} · Tirupati, Andhra Pradesh
            </p>
          </div>
        </div>
      </div>
    </header>
  );
};
