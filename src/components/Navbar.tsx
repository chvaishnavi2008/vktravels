import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Phone, MessageCircle, X } from 'lucide-react';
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
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  const useTransparent = isHome && !scrolled && !mobileOpen;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        useTransparent
          ? 'bg-gradient-to-b from-[#08282A]/80 to-transparent text-[#FAF8F4]'
          : 'bg-[#FAF8F4]/95 backdrop-blur-md text-[#172121] border-b border-[#0D3B3E]/12'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-[1360px] items-center justify-between gap-6 px-5 lg:px-8">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D96B27]"
        >
          <svg
            viewBox="0 0 32 32"
            className={`h-7 w-7 shrink-0 ${useTransparent ? 'text-[#C6A258]' : 'text-[#0D3B3E]'}`}
            fill="none"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14" stroke="currentColor" strokeWidth="1.6" />
            <polygon points="16,6 20,16 16,26 12,16" fill="currentColor" opacity="0.22" />
            <polygon points="16,6 19.5,16 16,14.5 12.5,16" fill="#D96B27" />
            <circle cx="16" cy="16" r="2" fill="currentColor" />
          </svg>
          <span className="font-display text-2xl font-semibold tracking-tight">
            VK Travels
          </span>
        </Link>

        {/* Zone 2: Clean Single-Line Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6"
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-[13.5px] font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  useTransparent
                    ? isActive
                      ? 'text-[#FAF8F4]'
                      : 'text-[#FAF8F4]/85 hover:text-[#FAF8F4]'
                    : isActive
                    ? 'text-[#0D3B3E] font-semibold'
                    : 'text-[#526060] hover:text-[#0D3B3E]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  {item.label}
                  {isActive && (
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] ${
                        useTransparent ? 'bg-[#C6A258]' : 'bg-[#D96B27]'
                      }`}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Primary Action */}
        <div className="hidden lg:flex items-center gap-4 shrink-0">
          <a
            href={VK_CALL_URL}
            className={`inline-flex items-center gap-1.5 text-[13px] font-medium whitespace-nowrap shrink-0 transition-colors ${
              useTransparent
                ? 'text-[#FAF8F4]/90 hover:text-[#C6A258]'
                : 'text-[#0D3B3E] hover:text-[#D96B27]'
            }`}
          >
            <Phone className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="tabular-nums">{VK_PHONE_DISPLAY}</span>
          </a>
          <a
            href={getGeneralWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md bg-[#D96B27] px-4 py-2 text-[13px] font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#BF5819] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className={`lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-md transition-colors ${
            useTransparent ? 'text-[#FAF8F4] hover:bg-white/10' : 'text-[#0D3B3E] hover:bg-[#0D3B3E]/5'
          }`}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#0D3B3E]/12 bg-[#FAF8F4] text-[#172121] px-5 py-6 shadow-lg">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center justify-between rounded-md px-3 text-[15px] font-medium ${
                    isActive
                      ? 'bg-[#0D3B3E]/8 text-[#0D3B3E] font-semibold'
                      : 'text-[#172121] hover:bg-[#0D3B3E]/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#0D3B3E]/10 pt-5">
            <a
              href={VK_CALL_URL}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-[#0D3B3E]/25 bg-white px-4 py-2.5 text-sm font-semibold text-[#0D3B3E]"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-[#D96B27] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
