import React, { useState, useEffect } from 'react';
import { MessageCircle, CheckCircle2, AlertCircle } from 'lucide-react';
import { TravelCategory } from '../types/travel';
import { buildWhatsAppUrl, isValidEmail, isValidPhone } from '../utils/whatsapp';

interface CustomJourneyPlannerProps {
  defaultDestination?: string;
  id?: string;
}

const CATEGORIES: TravelCategory[] = [
  'Family Holidays',
  'Honeymoon',
  'Adventure',
  'Beach Holidays',
  'Hill Stations',
  'Temple Tours',
  'Cultural Experiences',
  'Cruise Holidays',
  'Weekend Getaways',
];

const BUDGET_OPTIONS = [
  'Under ₹15,000 per person',
  '₹15,000 – ₹30,000 per person',
  '₹30,000 – ₹60,000 per person',
  '₹60,000+ per person',
  'Flexible / Need recommendation',
];

export const CustomJourneyPlanner: React.FC<CustomJourneyPlannerProps> = ({
  defaultDestination = '',
  id = 'custom-journey-planner',
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [destination, setDestination] = useState(defaultDestination);
  const [travelDates, setTravelDates] = useState('');
  const [travellers, setTravellers] = useState('2');
  const [budget, setBudget] = useState(BUDGET_OPTIONS[1]);
  const [category, setCategory] = useState<TravelCategory>('Family Holidays');
  const [requirements, setRequirements] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  useEffect(() => {
    setDestination(defaultDestination);
    setPreparedUrl(null);
  }, [defaultDestination]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!email.trim() || !isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!phone.trim() || !isValidPhone(phone)) {
      nextErrors.phone = 'Please enter a valid 10+ digit phone number.';
    }
    if (!destination.trim()) {
      nextErrors.destination = 'Please specify your destination.';
    }
    if (!travelDates.trim()) {
      nextErrors.travelDates = 'Please share preferred travel dates or month.';
    }
    if (!travellers.trim() || Number(travellers) < 1) {
      nextErrors.travellers = 'Enter at least 1 traveller.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const message = [
      'Hello VK Travels, I would like a customized itinerary. Here are my travel requirements:',
      `• Name: ${name.trim()}`,
      `• Email: ${email.trim()}`,
      `• Phone: ${phone.trim()}`,
      `• Destination: ${destination.trim()}`,
      `• Preferred Dates: ${travelDates.trim()}`,
      `• Travellers: ${travellers.trim()}`,
      `• Budget Range: ${budget}`,
      `• Travel Category: ${category}`,
      requirements.trim() ? `• Special Requirements: ${requirements.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedUrl(buildWhatsAppUrl(message));
  };

  return (
    <section
      id={id}
      aria-labelledby="custom-planner-heading"
      className="rounded-xl bg-[#0D3B3E] p-6 text-[#FAF8F4] md:p-10"
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#C6A258]">
            Custom Journey Planner
          </p>
          <h2
            id="custom-planner-heading"
            className="mt-2 font-display text-3xl font-semibold text-white md:text-4xl"
          >
            {defaultDestination
              ? `Plan Your Trip to ${defaultDestination}`
              : 'Plan Your Custom Journey'}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#FAF8F4]/80 md:text-base">
            Tell us your travel preferences and let VK Travels help plan your journey. Every enquiry connects directly with our Tirupati travel desk—no automated bookings or hidden fees.
          </p>

          <div className="mt-8 space-y-3 border-t border-white/15 pt-6 text-sm text-[#FAF8F4]/85">
            <p>· Flexible departure cities (Tirupati, Chennai, Bengaluru, Hyderabad & pan-India)</p>
            <p>· Choice of hotel category, meal plan, and private cab or flight connections</p>
            <p>· Direct WhatsApp confirmation before any reservation is finalized</p>
          </div>
        </div>

        <div className="lg:col-span-7 rounded-xl bg-[#FAF8F4] p-5 text-[#172121] md:p-7">
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-name`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Customer Name *
                </label>
                <input
                  id={`${id}-name`}
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                />
                {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor={`${id}-phone`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Phone Number *
                </label>
                <input
                  id={`${id}-phone`}
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXXXXXXX"
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                />
                {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-email`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Email Address *
                </label>
                <input
                  id={`${id}-email`}
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                />
                {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
              </div>

              <div>
                <label htmlFor={`${id}-dest`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Destination *
                </label>
                <input
                  id={`${id}-dest`}
                  type="text"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="e.g., Araku Valley, Singapore, Kerala"
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                />
                {errors.destination && <p className="mt-1 text-xs text-red-700">{errors.destination}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-dates`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Preferred Travel Dates *
                </label>
                <input
                  id={`${id}-dates`}
                  type="text"
                  value={travelDates}
                  onChange={(e) => setTravelDates(e.target.value)}
                  placeholder="e.g., 18–22 Dec or January"
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                />
                {errors.travelDates && <p className="mt-1 text-xs text-red-700">{errors.travelDates}</p>}
              </div>

              <div>
                <label htmlFor={`${id}-travellers`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Number of Travellers *
                </label>
                <input
                  id={`${id}-travellers`}
                  type="number"
                  min={1}
                  max={60}
                  value={travellers}
                  onChange={(e) => setTravellers(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm tabular-nums text-[#172121] focus:border-[#D96B27] focus:outline-none"
                />
                {errors.travellers && <p className="mt-1 text-xs text-red-700">{errors.travellers}</p>}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor={`${id}-budget`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Budget Range (INR)
                </label>
                <select
                  id={`${id}-budget`}
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor={`${id}-category`} className="block text-xs font-semibold text-[#0D3B3E]">
                  Travel Category
                </label>
                <select
                  id={`${id}-category`}
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TravelCategory)}
                  className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label htmlFor={`${id}-req`} className="block text-xs font-semibold text-[#0D3B3E]">
                Special Requirements
              </label>
              <textarea
                id={`${id}-req`}
                rows={3}
                value={requirements}
                onChange={(e) => setRequirements(e.target.value)}
                placeholder="Hotel preference, pickup point (e.g. Tirupati / Chennai / Hyderabad), vegetarian meals, senior citizen pace..."
                className="mt-1.5 w-full rounded-md border border-[#0D3B3E]/20 bg-white px-3.5 py-2.5 text-sm text-[#172121] focus:border-[#D96B27] focus:outline-none"
              />
            </div>

            {Object.keys(errors).length > 0 && (
              <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Please review the highlighted fields before submitting your enquiry.</span>
              </div>
            )}

            <button
              type="submit"
              className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md bg-[#D96B27] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#BF5819] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D96B27]"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Request Custom Itinerary</span>
            </button>

            {preparedUrl && (
              <div className="rounded-lg border border-[#144A3F]/25 bg-[#144A3F]/8 p-4 text-sm text-[#172121]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#144A3F]" aria-hidden="true" />
                  <div className="space-y-2">
                    <p className="font-semibold text-[#0D3B3E]">
                      Your enquiry summary is ready for WhatsApp.
                    </p>
                    <p className="text-xs leading-relaxed text-[#526060]">
                      Sending this message opens a direct chat with VK Travels (+91 8977675136). Availability and quotations are confirmed directly by our team—no booking is finalized until you approve.
                    </p>
                    <a
                      href={preparedUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-md bg-[#144A3F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0D3B3E] transition-colors"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Send Enquiry on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
