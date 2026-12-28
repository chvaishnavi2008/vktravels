import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Globe, Mail } from 'lucide-react';
import { VK_CALL_URL, VK_PHONE_DISPLAY, VK_WEBSITE, getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#241843] text-white border-t-[3px] border-[#087EAA]">
      <div className="mx-auto max-w-[1360px] px-5 pt-14 lg:px-8 lg:pt-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-4">
            <Link
              to="/"
              aria-label="VK Travels — Home"
              className="inline-flex items-center rounded-xl bg-white px-4 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-transform hover:scale-[1.02]"
            >
              <img
                src="/assets/aistudio/image_008ed9e2.png"
                alt="VK Travels — For your joy"
                className="h-9 sm:h-10 w-auto max-w-[230px] object-contain"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F8FC]/82">
              Based in Tirupati, Andhra Pradesh, VK Travels arranges tailored domestic and international holiday itineraries, car rentals, and hotel enquiries with direct personal assistance.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#F5F8FC]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                <span>Tirupati, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 tabular-nums">
                  <a href={VK_CALL_URL} className="whitespace-nowrap hover:text-[#E8D9A8] transition-colors">
                    {VK_PHONE_DISPLAY}
                  </a>
                  <span className="text-[#E8D9A8]/60 select-none" aria-hidden="true">|</span>
                  <a href="tel:+918686148632" className="whitespace-nowrap hover:text-[#E8D9A8] transition-colors">
                    8686148632
                  </a>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                <a
                  href="mailto:vktravels.tirupati@gmail.com"
                  className="hover:text-[#E8D9A8] transition-colors break-all"
                >
                  vktravels.tirupati@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                <a
                  href={VK_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#E8D9A8] transition-colors"
                >
                  www.vktravels.in
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F8FC]/80">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Holiday Packages</Link></li>
              <li><Link to="/destinations" className="hover:text-white transition-colors">Explore Destinations</Link></li>
              <li><Link to="/car-rentals" className="hover:text-white transition-colors">Car Rentals</Link></li>
              <li><Link to="/hotels" className="hover:text-white transition-colors">Hotel Enquiries</Link></li>
            </ul>
          </div>

          {/* Domestic Highlights */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
              India Highlights
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F8FC]/80">
              <li><Link to="/destinations/tirupati" className="hover:text-white transition-colors">Tirupati</Link></li>
              <li><Link to="/destinations/araku-valley" className="hover:text-white transition-colors">Araku Valley</Link></li>
              <li><Link to="/destinations/kerala" className="hover:text-white transition-colors">Kerala</Link></li>
              <li><Link to="/destinations/ooty" className="hover:text-white transition-colors">Ooty</Link></li>
              <li><Link to="/destinations/andaman" className="hover:text-white transition-colors">Andaman</Link></li>
              <li><Link to="/destinations" className="hover:text-white transition-colors">All Indian States</Link></li>
            </ul>
          </div>

          {/* International Highlights */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
              International
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F8FC]/80">
              <li><Link to="/destinations/singapore" className="hover:text-white transition-colors">Singapore</Link></li>
              <li><Link to="/destinations/thailand" className="hover:text-white transition-colors">Thailand</Link></li>
              <li><Link to="/destinations/bali" className="hover:text-white transition-colors">Bali</Link></li>
              <li><Link to="/destinations/dubai" className="hover:text-white transition-colors">Dubai</Link></li>
              <li><Link to="/destinations/malaysia" className="hover:text-white transition-colors">Malaysia</Link></li>
              <li><Link to="/destinations/maldives" className="hover:text-white transition-colors">Maldives</Link></li>
            </ul>
          </div>

          {/* Direct Enquiry */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#E8D9A8]">
              Company & Enquiry
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F8FC]/80">
              <li><Link to="/about" className="hover:text-white transition-colors">About VK Travels</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/gallery" className="hover:text-white transition-colors">Inspiration Gallery</Link></li>
              <li><Link to="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms-and-conditions" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
            </ul>
            <a
              href={getGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-md btn-whatsapp px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#FFFFFF]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Dedicated Our Office, Recognition & Follow Us row */}
      <div className="mt-10 bg-[#FFFFFF] pb-8">
        <div className="mx-auto grid max-w-[1360px] gap-8 border-t border-[#241843]/15 px-5 pt-8 md:grid-cols-2 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-5">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#241843]">
              Our Office
            </h3>
            <address className="mt-3 flex items-start gap-3 not-italic text-sm leading-relaxed text-[#241843]/88">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E8D9A8]/30 bg-white/8 text-[#E8D9A8]">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <p className="font-semibold text-[#241843]">VK Travels</p>
                <p className="text-[#241843]/82">
                  #20-3-125/2, 2nd Floor, Pillar No.67, Leelamhal Circle, Tirupati, A.P – 517501.
                </p>
                <p className="mt-1.5 text-[#241843]/90">
                  Office No:{' '}
                  <a href="tel:08772244336" className="tabular-nums font-medium hover:text-[#241843] transition-colors">
                    0877-2244336
                  </a>
                </p>
              </div>
            </address>
          </div>

          <div className="flex justify-center md:col-span-2 md:order-3 lg:order-2 lg:col-span-4">
            <div className="relative isolate inline-flex max-w-full items-center justify-center px-5 py-4 sm:px-6 sm:py-5">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-[-18%] inset-y-[-32%] z-0 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(232,217,168,0.2)_0%,rgba(232,217,168,0.08)_42%,transparent_74%)] blur-xl"
              />
              <div className="group relative z-10 max-w-full overflow-hidden">
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-[-30%] left-[-45%] z-10 w-1/3 -skew-x-[22deg] bg-gradient-to-r from-transparent via-[#FFF2C2]/45 to-transparent opacity-0 transition-[left,opacity] duration-700 ease-out group-hover:left-[120%] group-hover:opacity-100 motion-reduce:transition-none"
                />
                <img
                  src="/assets/aistudio/image_28a96e11_transparent.png"
                  alt="Recognised By Ministry of Tourism, Government of India"
                  referrerPolicy="no-referrer"
                  className="h-[76px] sm:h-[88px] lg:h-[96px] w-auto max-w-full object-contain"
                />
              </div>
            </div>
          </div>

          <div className="md:order-2 md:flex md:flex-col md:items-end lg:order-3 lg:col-span-3">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#241843]">
              Follow Us
            </h3>
            <div className="mt-3 flex items-center gap-3.5">
              <a
                href="https://www.instagram.com/vktravels.in?gwpx=MXJ0c3NzNHJjbnA3Mg=="
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow VK Travels on Instagram"
                title="Instagram"
                className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_14px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_24px_rgba(221,42,123,0.65),0_8px_20px_rgba(129,52,175,0.4)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D9A8]"
              >
                <svg viewBox="0 0 24 24" className="h-[20px] w-[20px] transition-transform duration-300 group-hover:scale-105" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
                  <circle cx="12" cy="12" r="4.2" />
                  <circle cx="17.6" cy="6.4" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/share/1JNmFkt5c3/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow VK Travels on Facebook"
                title="Facebook"
                className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#1877F2] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_14px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_24px_rgba(24,119,242,0.65),0_8px_20px_rgba(13,91,217,0.4)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D9A8]"
              >
                <svg viewBox="0 0 24 24" className="h-[20px] w-[20px] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
                  <path d="M13.5 21v-8.1h2.7l.4-3.2h-3.1V7.7c0-.9.3-1.6 1.6-1.6h1.7V3.2c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.3H7.4v3.2h2.7V21h3.4z" />
                </svg>
              </a>
              <a
                href="https://youtube.com/@vktravelsforyourjoy?si=s6efWrl0OTh-Vm3s"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe to VK Travels on YouTube"
                title="YouTube"
                className="group relative inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#FF0000] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_4px_14px_rgba(0,0,0,0.3)] transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:shadow-[0_0_24px_rgba(255,0,0,0.65),0_8px_20px_rgba(204,0,0,0.4)] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D9A8]"
              >
                <svg viewBox="0 0 24 24" className="h-[21px] w-[21px] transition-transform duration-300 group-hover:scale-105" fill="currentColor" aria-hidden="true">
                  <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 8.9 2 12 2 12s0 3.1.4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.7.4-4.8.4-4.8s0-3.1-.4-4.8zM10 15.1V8.9l5.2 3.1L10 15.1z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-10 max-w-[1360px] border-t border-[#241843]/15 px-5 lg:px-8" />
      </div>

      <div className="mx-auto max-w-[1360px] px-5 pb-14 lg:px-8 lg:pb-16">
        <div className="flex flex-col gap-4 text-xs text-[#F5F8FC]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VK Travels, Tirupati. All rights reserved.</p>
          <p>
            Indicative budgets and draft tariffs shown across pages are subject to final confirmation on quotation.
          </p>
        </div>
      </div>
    </footer>
  );
};
