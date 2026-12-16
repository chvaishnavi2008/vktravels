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

  const hasHeroBanner =
    location.pathname === '/' ||
    location.pathname === '/about' ||
    /^\/destinations\/[^/]+$/.test(location.pathname) ||
    /^\/packages\/[^/]+$/.test(location.pathname);
  const isTransparent = hasHeroBanner && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
        isTransparent
          ? 'transparent-header'
          : scrolled
            ? 'white-header-scrolled'
            : 'white-header'
      }`}
    >
      {/* Subtle brand accent hairline at top (hidden while floating transparently over hero) */}
      <div
        aria-hidden="true"
        className={`h-[3px] w-full bg-gradient-to-r from-[#35245F] via-[#087EAA] to-[#087EAA] transition-opacity duration-300 ${
          isTransparent ? 'opacity-0' : 'opacity-100'
        }`}
      />

      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 lg:px-4 xl:px-5 min-[1360px]:px-6">
        <div
          className={`flex items-center justify-between gap-2 xl:gap-2.5 min-[1360px]:gap-3 transition-all duration-300 ${
            scrolled
              ? 'h-[66px] sm:h-[72px] lg:h-[76px]'
              : 'h-[74px] sm:h-[82px] lg:h-[86px]'
          }`}
        >
          {/* Official VK Travels Logo — Enlarged Dimensions, Exact Aspect Ratio & Original Colours */}
          <Link
            to="/"
            aria-label="VK Travels — Home"
            className={`flex items-center shrink-0 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAA] ${
              isTransparent
                ? 'rounded-lg bg-white/94 px-1.5 py-1 xl:px-2 shadow-[0_6px_22px_rgba(24,16,44,0.28)]'
                : ''
            }`}
          >
            <img
              src="/assets/aistudio/image_008ed9e2.png"
              alt="VK Travels — For your joy"
              className={`w-auto object-contain object-left transition-all duration-300 ${
                scrolled
                  ? 'h-9 sm:h-11 lg:h-[40px] xl:h-[45px] min-[1360px]:h-[50px] max-w-[168px] min-[390px]:max-w-[186px] sm:max-w-[238px] lg:max-w-[222px] xl:max-w-[250px] min-[1360px]:max-w-[278px]'
                  : 'h-10 sm:h-12 lg:h-[44px] xl:h-[50px] min-[1360px]:h-[56px] max-w-[176px] min-[390px]:max-w-[196px] sm:max-w-[258px] lg:max-w-[244px] xl:max-w-[278px] min-[1360px]:max-w-[310px]'
              }`}
            />
          </Link>

          {/* Desktop Navigation Items */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-0 xl:gap-0.5 min-[1360px]:gap-1.5"
          >
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `group/link relative px-1.5 xl:px-2 min-[1360px]:px-2.5 py-2 text-[13px] xl:text-[13.5px] tracking-[0.01em] whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EAA] ${
                    isTransparent
                      ? isActive
                        ? 'text-white font-bold hero-text-shadow'
                        : 'text-white/92 font-medium hero-text-shadow hover:text-[#E8D9A8]'
                      : isActive
                        ? 'text-[#35245F] font-bold'
                        : 'text-[#25243A]/85 font-medium hover:text-[#087EAA]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-1.5 right-1.5 xl:left-2 xl:right-2 min-[1360px]:left-2.5 min-[1360px]:right-2.5 bottom-0.5 h-[2.5px] rounded-full origin-center transition-transform duration-250 ease-out ${
                        isTransparent
                          ? 'bg-[#E8D9A8]'
                          : 'bg-gradient-to-r from-[#35245F] via-[#087EAA] to-[#087EAA]'
                      } ${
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

          {/* Desktop Contact Area (Phone + WhatsApp CTA) */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2 min-[1360px]:gap-2.5 shrink-0">
            <a
              href={VK_CALL_URL}
              aria-label={`Call VK Travels at ${VK_PHONE_DISPLAY}`}
              title={`Call ${VK_PHONE_DISPLAY}`}
              className={`group inline-flex items-center gap-2 rounded-full border px-2.5 xl:px-3 py-2 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EAA] ${
                isTransparent
                  ? 'border-white/40 bg-[#241843]/38 text-white backdrop-blur-md hover:border-[#E8D9A8] hover:bg-[#241843]/60'
                  : 'border-[#35245F]/15 bg-[#F5F8FC] text-[#35245F] hover:border-[#087EAA]/40 hover:bg-[#EBF1F8] hover:text-[#087EAA]'
              }`}
            >
              <Phone
                className={`h-3.5 w-3.5 transition-transform duration-200 group-hover:-rotate-12 ${
                  isTransparent ? 'text-[#E8D9A8]' : 'text-[#087EAA]'
                }`}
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
              className={`group inline-flex items-center gap-1.5 xl:gap-2 rounded-full btn-whatsapp font-semibold text-[#FFFFFF] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] ${
                scrolled
                  ? 'px-3.5 xl:px-4 py-2 text-[12.5px]'
                  : 'px-3.5 xl:px-4 min-[1360px]:px-5 py-2 xl:py-2.5 text-[12.5px] xl:text-[13px]'
              }`}
            >
              <MessageCircle
                className="h-4 w-4 text-[#FFFFFF] transition-transform duration-200 group-hover:scale-110"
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
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isTransparent
                  ? 'border-white/40 bg-[#241843]/38 text-white backdrop-blur-md hover:border-[#E8D9A8]'
                  : 'border-[#35245F]/18 bg-[#F5F8FC] text-[#35245F] hover:bg-[#EBF1F8]'
              }`}
            >
              <Phone
                className={`h-4 w-4 ${isTransparent ? 'text-[#E8D9A8]' : 'text-[#087EAA]'}`}
                aria-hidden="true"
              />
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp VK Travels"
              className="inline-flex h-9 items-center gap-1.5 rounded-full btn-whatsapp px-3.5 text-xs font-semibold text-[#FFFFFF]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EAA] ${
                isTransparent
                  ? 'border-white/40 bg-[#241843]/38 text-white backdrop-blur-md hover:border-[#E8D9A8]'
                  : 'border-[#35245F]/20 bg-white text-[#35245F] hover:border-[#087EAA] hover:bg-[#EBF1F8]'
              }`}
            >
              <span className="relative h-3.5 w-4" aria-hidden="true">
                <span
                  className={`absolute left-0 right-0 h-[2px] rounded-full bg-current transition-all duration-250 ease-out ${
                    mobileOpen ? 'top-[6px] rotate-45 bg-[#087EAA]' : 'top-0'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 top-[6px] h-[2px] rounded-full bg-current transition-all duration-200 ease-out ${
                    mobileOpen ? 'opacity-0 scale-x-50' : 'opacity-100'
                  }`}
                />
                <span
                  className={`absolute left-0 right-0 h-[2px] rounded-full bg-current transition-all duration-250 ease-out ${
                    mobileOpen ? 'top-[6px] -rotate-45 bg-[#087EAA]' : 'top-[12px]'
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
        className={`lg:hidden overflow-hidden border-t border-[#35245F]/10 bg-white transition-all duration-300 ease-out ${
          mobileOpen
            ? 'pointer-events-auto max-h-[600px] opacity-100 shadow-[0_20px_40px_rgba(53,36,95,0.14)]'
            : 'pointer-events-none max-h-0 opacity-0 border-t-0'
        }`}
      >
        <div className="mx-auto max-w-[1380px] px-4 py-4">
          <nav className="flex flex-col divide-y divide-[#35245F]/8" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                tabIndex={mobileOpen ? 0 : -1}
                className={({ isActive }) =>
                  `flex min-h-[46px] items-center justify-between rounded-lg px-3 text-[15px] transition-colors duration-150 ${
                    isActive
                      ? 'text-[#35245F] font-bold bg-[#EBF1F8]/70'
                      : 'text-[#25243A] font-medium hover:bg-[#F5F8FC] hover:text-[#087EAA]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className={`h-[2px] rounded-full transition-all duration-200 ${
                          isActive ? 'w-5 bg-[#087EAA]' : 'w-2 bg-[#35245F]/25'
                        }`}
                      />
                      <span>{item.label}</span>
                    </span>
                    <ChevronRight
                      className={`h-4 w-4 transition-colors ${
                        isActive ? 'text-[#087EAA]' : 'text-[#35245F]/35'
                      }`}
                      aria-hidden="true"
                    />
                  </>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-[#35245F]/10 pt-4">
            <a
              href={VK_CALL_URL}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#35245F]/25 bg-[#F5F8FC] px-4 py-2.5 text-sm font-semibold text-[#35245F] transition-colors hover:bg-[#EBF1F8]"
            >
              <Phone className="h-4 w-4 text-[#087EAA]" aria-hidden="true" />
              <span className="tabular-nums">Call Now</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full btn-whatsapp px-4 py-2.5 text-sm font-semibold text-[#FFFFFF]"
            >
              <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          <p className="mt-3 text-center text-xs tabular-nums text-[#54526D]">
            {VK_PHONE_DISPLAY} · Tirupati, Andhra Pradesh
          </p>
        </div>
      </div>
    </header>
  );
};
