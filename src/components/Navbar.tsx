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
      className={`fixed top-0 left-0 right-0 z-50 bg-white transition-all duration-300 ease-out ${
        scrolled ? 'white-header-scrolled' : 'white-header'
      }`}
    >
      {/* Subtle brand accent hairline at top */}
      <div
        aria-hidden="true"
        className="h-[3px] w-full bg-gradient-to-r from-[#35245F] via-[#087EAA] to-[#087EAA]"
      />

      <div className="mx-auto max-w-[1380px] px-3 sm:px-5 lg:px-4 xl:px-5 min-[1360px]:px-6">
        <div
          className={`flex items-center justify-between gap-2 xl:gap-2.5 min-[1360px]:gap-3 transition-all duration-300 ${
            scrolled
              ? 'h-[66px] sm:h-[72px] lg:h-[76px]'
              : 'h-[74px] sm:h-[82px] lg:h-[86px]'
          }`}
        >
          {/* Official VK Travels Logo — Enlarged Globe Symbol (~28%) + Original Text & Tagline */}
          <Link
            to="/"
            aria-label="VK Travels — Home"
            className="flex items-center gap-1.5 sm:gap-2 shrink-0 border-0 bg-transparent p-0 shadow-none transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#087EAA]"
          >
            <img
              src="/assets/aistudio/vk-logo-globe.png"
              alt=""
              aria-hidden="true"
              className={`block w-auto shrink-0 border-0 bg-transparent shadow-none outline-none object-contain transition-all duration-300 ${
                scrolled
                  ? 'h-[31px] min-[390px]:h-[34px] sm:h-[45px] lg:h-[41px] xl:h-[46px] min-[1360px]:h-[52px]'
                  : 'h-[33px] min-[390px]:h-[37px] sm:h-[49px] lg:h-[45px] xl:h-[52px] min-[1360px]:h-[58px]'
              }`}
            />
            <img
              src="/assets/aistudio/vk-logo-wordmark.png"
              alt="VK Travels — For your joy"
              className={`block w-auto shrink-0 border-0 bg-transparent shadow-none outline-none object-contain object-left transition-all duration-300 ${
                scrolled
                  ? 'h-[26px] min-[390px]:h-[29px] sm:h-[38px] lg:h-[34px] xl:h-[39px] min-[1360px]:h-[43px]'
                  : 'h-[27px] min-[390px]:h-[31px] sm:h-[41px] lg:h-[38px] xl:h-[43px] min-[1360px]:h-[48px]'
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
                    isActive
                      ? 'text-[#35245F] font-bold'
                      : 'text-[#25243A] font-medium hover:text-[#087EAA]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute left-1.5 right-1.5 xl:left-2 xl:right-2 min-[1360px]:left-2.5 min-[1360px]:right-2.5 bottom-0.5 h-[2.5px] rounded-full bg-gradient-to-r from-[#35245F] via-[#087EAA] to-[#087EAA] origin-center transition-transform duration-250 ease-out ${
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
              className="group inline-flex items-center gap-2 rounded-full border border-[#35245F]/15 bg-[#F5F8FC] px-2.5 xl:px-3 py-2 text-[13px] font-semibold text-[#35245F] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#087EAA]/40 hover:bg-[#EBF1F8] hover:text-[#087EAA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EAA]"
            >
              <Phone
                className="h-3.5 w-3.5 text-[#087EAA] transition-transform duration-200 group-hover:-rotate-12"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#35245F]/18 bg-[#F5F8FC] text-[#35245F] transition-colors hover:bg-[#EBF1F8]"
            >
              <Phone className="h-4 w-4 text-[#087EAA]" aria-hidden="true" />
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#35245F]/20 bg-white text-[#35245F] transition-colors hover:border-[#087EAA] hover:bg-[#EBF1F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#087EAA]"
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
