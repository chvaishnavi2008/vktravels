import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';
import { VK_CALL_URL, getGeneralWhatsAppUrl } from '../utils/whatsapp';

export const FloatingActions: React.FC = () => {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex items-center gap-2.5">
      <a
        href={VK_CALL_URL}
        aria-label="Call VK Travels"
        className="md:hidden inline-flex h-11 items-center gap-2 rounded-full border border-[#35245F]/20 bg-[#F5F8FC] px-4 text-xs font-semibold text-[#35245F] shadow-lg transition-transform active:scale-95"
      >
        <Phone className="h-4 w-4 text-[#087EAA]" aria-hidden="true" />
        <span>Call Now</span>
      </a>
      <a
        href={getGeneralWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire on WhatsApp with VK Travels"
        className="inline-flex h-11 items-center gap-2 rounded-full bg-[#087EAA] px-4 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#066287] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#35245F]"
      >
        <MessageCircle className="h-4 w-4 text-[#E8D9A8]" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
    </div>
  );
};
