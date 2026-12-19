import React, { useState } from 'react';
import { MessageCircle, Phone, CheckCircle2, AlertCircle, Building2 } from 'lucide-react';
import { BackButton } from '../components/BackButton';
import {
  VK_CALL_URL,
  VK_PHONE_DISPLAY,
  buildWhatsAppUrl,
  isValidEmail,
  isValidPhone,
} from '../utils/whatsapp';

const HOTEL_PREFERENCES = [
  'Budget / Clean Comfort Stay',
  '3-Star Deluxe Hotel',
  '4-Star / Premium Resort',
  '5-Star Luxury / Pool Villa',
  'Temple Proximity / Pure Vegetarian Friendly',
  'Heritage Property / Hill View',
];

export const HotelsPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [destination, setDestination] = useState('');
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [rooms, setRooms] = useState('1');
  const [guests, setGuests] = useState('2');
  const [preference, setPreference] = useState(HOTEL_PREFERENCES[1]);
  const [specialReq, setSpecialReq] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your name.';
    if (!phone.trim() || !isValidPhone(phone)) {
      nextErrors.phone = 'Please enter a valid 10+ digit phone number.';
    }
    if (email.trim() && !isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!destination.trim()) nextErrors.destination = 'Please enter a city or destination.';
    if (!checkIn) nextErrors.checkIn = 'Select check-in date.';
    if (!checkOut) nextErrors.checkOut = 'Select check-out date.';
    if (checkIn && checkOut && checkOut <= checkIn) {
      nextErrors.checkOut = 'Check-out must be after check-in.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const message = [
      'Hello VK Travels, I would like to enquire about hotel accommodation:',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      email.trim() ? `• Email: ${email.trim()}` : '',
      `• Destination: ${destination.trim()}`,
      `• Check-in: ${checkIn}`,
      `• Check-out: ${checkOut}`,
      `• Rooms: ${rooms}`,
      `• Guests: ${guests}`,
      `• Hotel Preference: ${preference}`,
      specialReq.trim() ? `• Special Requirements: ${specialReq.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedUrl(buildWhatsAppUrl(message));
  };

  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Context Column */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
              Accommodation Assistance
            </p>
            <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
              Tailored Hotel Enquiries
            </h1>
            <p className="mt-4 text-sm leading-relaxed text-[#54526D] md:text-base">
              Share your destination, travel dates, and preferred comfort tier. Instead of automated generic room listings, VK Travels checks live room availability and shares curated hotel options suited to your family, pilgrimage schedule, or holiday itinerary.
            </p>

            <div className="mt-8 space-y-4 rounded-xl border border-[#35245F]/15 bg-white p-6">
              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#087EAA]" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-[#35245F]">
                    Verified Property Options Shared Directly
                  </h2>
                  <p className="mt-1 text-xs leading-relaxed text-[#54526D]">
                    Whether you need a family hotel near Tirupati temples, an Araku Valley hill resort, or city stays in Singapore, Kerala, or Dubai, exact property names and room tariffs are confirmed prior to booking.
                  </p>
                </div>
              </div>

              <div className="border-t border-[#35245F]/10 pt-4">
                <p className="text-xs font-semibold text-[#35245F]">Prefer speaking directly?</p>
                <a
                  href={VK_CALL_URL}
                  className="mt-2 inline-flex items-center gap-2 text-sm font-semibold text-[#087EAA] hover:underline"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">{VK_PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 rounded-xl border border-[#35245F]/15 bg-white p-6 md:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#35245F]">
              Hotel Enquiry Form
            </h2>
            <p className="mt-1 text-xs text-[#54526D]">
              Submitting prepares a direct WhatsApp message with your stay requirements.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hotel-name" className="block text-xs font-semibold text-[#35245F]">
                    Your Name *
                  </label>
                  <input
                    id="hotel-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>
                <div>
                  <label htmlFor="hotel-phone" className="block text-xs font-semibold text-[#35245F]">
                    Phone Number *
                  </label>
                  <input
                    id="hotel-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXXXXXXX"
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.phone && <p className="mt-1 text-xs text-red-700">{errors.phone}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hotel-email" className="block text-xs font-semibold text-[#35245F]">
                    Email Address (Optional)
                  </label>
                  <input
                    id="hotel-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>
                <div>
                  <label htmlFor="hotel-dest" className="block text-xs font-semibold text-[#35245F]">
                    Destination / City *
                  </label>
                  <input
                    id="hotel-dest"
                    type="text"
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    placeholder="e.g., Tirupati, Ooty, Munnar, Bali"
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.destination && <p className="mt-1 text-xs text-red-700">{errors.destination}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="hotel-checkin" className="block text-xs font-semibold text-[#35245F]">
                    Check-in Date *
                  </label>
                  <input
                    id="hotel-checkin"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.checkIn && <p className="mt-1 text-xs text-red-700">{errors.checkIn}</p>}
                </div>
                <div>
                  <label htmlFor="hotel-checkout" className="block text-xs font-semibold text-[#35245F]">
                    Check-out Date *
                  </label>
                  <input
                    id="hotel-checkout"
                    type="date"
                    value={checkOut}
                    onChange={(e) => setCheckOut(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.checkOut && <p className="mt-1 text-xs text-red-700">{errors.checkOut}</p>}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label htmlFor="hotel-rooms" className="block text-xs font-semibold text-[#35245F]">
                    Number of Rooms
                  </label>
                  <input
                    id="hotel-rooms"
                    type="number"
                    min={1}
                    max={30}
                    value={rooms}
                    onChange={(e) => setRooms(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm tabular-nums focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="hotel-guests" className="block text-xs font-semibold text-[#35245F]">
                    Number of Guests
                  </label>
                  <input
                    id="hotel-guests"
                    type="number"
                    min={1}
                    max={80}
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm tabular-nums focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="hotel-pref" className="block text-xs font-semibold text-[#35245F]">
                    Hotel Preference
                  </label>
                  <select
                    id="hotel-pref"
                    value={preference}
                    onChange={(e) => setPreference(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  >
                    {HOTEL_PREFERENCES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="hotel-req" className="block text-xs font-semibold text-[#35245F]">
                  Special Requirements
                </label>
                <textarea
                  id="hotel-req"
                  rows={3}
                  value={specialReq}
                  onChange={(e) => setSpecialReq(e.target.value)}
                  placeholder="Ground-floor rooms for elders, early check-in, extra bed, breakfast inclusion, temple proximity..."
                  className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                />
              </div>

              {Object.keys(errors).length > 0 && (
                <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Please complete all required hotel enquiry fields accurately.</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md btn-primary-gradient px-6 py-3 text-sm font-semibold text-white transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Prepare Hotel Enquiry</span>
              </button>

              {preparedUrl && (
                <div className="rounded-lg border border-[#087EAA]/25 bg-[#087EAA]/8 p-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                    <div className="space-y-2">
                      <p className="font-semibold text-[#35245F]">
                        Hotel enquiry ready for WhatsApp.
                      </p>
                      <p className="text-xs text-[#54526D]">
                        Our team will respond with available hotel options and confirmed rates—no reservation is made until you approve.
                      </p>
                      <a
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-md btn-whatsapp px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                        <span>Send via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
