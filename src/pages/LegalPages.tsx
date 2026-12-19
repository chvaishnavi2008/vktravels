import React from 'react';
import { Link } from 'react-router-dom';
import { BackButton } from '../components/BackButton';
import { VK_PHONE_DISPLAY } from '../utils/whatsapp';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="bg-[#F5F8FC] pt-28 pb-20">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
          Legal Information
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F]">
          Privacy Policy
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#25243A]">
          <p>
            VK Travels respects your privacy. Enquiry details you enter in custom itinerary, hotel, or contact forms on this website are formatted locally in your browser so you can send them directly to VK Travels via WhatsApp (+91 8977675136).
          </p>
          <p>
            This website does not store customer accounts, payment card details, or personal databases on public web servers. Any personal travel documentation shared later during trip coordination is used solely for preparing quotations and coordinating travel arrangements with your consent.
          </p>
          <p>
            For questions regarding your travel enquiries, reach VK Travels directly at {VK_PHONE_DISPLAY}.
          </p>
        </div>
        <div className="mt-8">
          <Link to="/" className="text-sm font-semibold text-[#087EAA] hover:underline">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};

export const TermsPage: React.FC = () => {
  return (
    <div className="bg-[#F5F8FC] pt-28 pb-20">
      <div className="mx-auto max-w-3xl px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
          Legal Information
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F]">
          Terms & Conditions
        </h1>
        <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#25243A]">
          <p>
            Information displayed across VK Travels destination guides, holiday itineraries, indicative INR budgets, and draft car rental tariff tables is provided for travel planning guidance and enquiry purposes.
          </p>
          <p>
            Submitting an enquiry via website forms, phone, or WhatsApp does not constitute a confirmed booking. Exact package pricing, hotel availability, vehicle assignment, visa rules, payment schedules, and cancellation terms are confirmed directly in writing by VK Travels prior to confirmation.
          </p>
          <p>
            Travellers are responsible for carrying valid government-issued identification and, for international journeys, valid passports and applicable visas or entry authorizations.
          </p>
        </div>
        <div className="mt-8">
          <Link to="/" className="text-sm font-semibold text-[#087EAA] hover:underline">
            Return to Homepage
          </Link>
        </div>
      </div>
    </div>
  );
};
