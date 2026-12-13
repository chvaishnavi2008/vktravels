import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, MapPin, Globe } from 'lucide-react';
import { VK_CALL_URL, VK_PHONE_DISPLAY, VK_WEBSITE, getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#2C1F52] text-white border-t-[3px] border-[#E07536]">
      <div className="mx-auto max-w-[1360px] px-5 py-14 lg:px-8 lg:py-16">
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
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F8FC]/82">
              Based in Tirupati, Andhra Pradesh, VK Travels arranges tailored domestic and international holiday itineraries, car rentals, and hotel enquiries with direct personal assistance.
            </p>
            <div className="mt-6 space-y-2.5 text-sm text-[#F7F8FC]/85">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F2994A]" aria-hidden="true" />
                <span>Tirupati, Andhra Pradesh, India</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F2994A]" aria-hidden="true" />
                <a href={VK_CALL_URL} className="tabular-nums hover:text-[#F2994A] transition-colors">
                  {VK_PHONE_DISPLAY}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-[#F2994A]" aria-hidden="true" />
                <a
                  href={VK_WEBSITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F2994A] transition-colors"
                >
                  www.vktravels.in
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F2994A]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8FC]/80">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/packages" className="hover:text-white transition-colors">Holiday Packages</Link></li>
              <li><Link to="/destinations" className="hover:text-white transition-colors">Explore Destinations</Link></li>
              <li><Link to="/car-rentals" className="hover:text-white transition-colors">Car Rentals</Link></li>
              <li><Link to="/hotels" className="hover:text-white transition-colors">Hotel Enquiries</Link></li>
              <li><Link to="/experiences" className="hover:text-white transition-colors">Travel Experiences</Link></li>
            </ul>
          </div>

          {/* Domestic Highlights */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F2994A]">
              India Highlights
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8FC]/80">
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
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F2994A]">
              International
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8FC]/80">
              <li><Link to="/destinations/singapore" className="hover:text-white transition-colors">Singapore</Link></li>
              <li><Link to="/destinations/thailand" className="hover:text-white transition-colors">Thailand</Link></li>
              <li><Link to="/destinations/bali" className="hover:text-white transition-colors">Bali</Link></li>
              <li><Link to="/destinations/dubai" className="hover:text-white transition-colors">Dubai</Link></li>
              <li><Link to="/destinations/malaysia" className="hover:text-white transition-colors">Malaysia</Link></li>
              <li><Link to="/destinations/sri-lanka" className="hover:text-white transition-colors">Sri Lanka & Maldives</Link></li>
            </ul>
          </div>

          {/* Direct Enquiry */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-xs font-semibold uppercase tracking-wider text-[#F2994A]">
              Company & Enquiry
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F8FC]/80">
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
              className="mt-5 inline-flex items-center gap-2 rounded-md btn-primary-gradient px-4 py-2 text-xs font-semibold text-white transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/12 pt-8 text-xs text-[#F7F8FC]/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} VK Travels, Tirupati. All rights reserved.</p>
          <p>
            Indicative budgets and draft tariffs shown across pages are subject to final confirmation on quotation.
          </p>
        </div>
      </div>
    </footer>
  );
};
