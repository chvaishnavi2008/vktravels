import React, { useState } from 'react';
import { Phone, MessageCircle, MapPin, Globe, CheckCircle2, AlertCircle } from 'lucide-react';
import { BackButton } from '../components/BackButton';
import {
  VK_CALL_URL,
  VK_PHONE_DISPLAY,
  VK_WEBSITE,
  buildWhatsAppUrl,
  getGeneralWhatsAppUrl,
  isValidEmail,
  isValidPhone,
} from '../utils/whatsapp';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [serviceType, setServiceType] = useState('Holiday Package');
  const [messageText, setMessageText] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [preparedUrl, setPreparedUrl] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!phone.trim() || !isValidPhone(phone)) {
      nextErrors.phone = 'Please enter a valid 10+ digit phone number.';
    }
    if (email.trim() && !isValidEmail(email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!messageText.trim()) {
      nextErrors.messageText = 'Please share your travel requirement or question.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setPreparedUrl(null);
      return;
    }

    const msg = [
      'Hello VK Travels, I have a travel enquiry:',
      `• Name: ${name.trim()}`,
      `• Phone: ${phone.trim()}`,
      email.trim() ? `• Email: ${email.trim()}` : '',
      `• Enquiry Type: ${serviceType}`,
      `• Details: ${messageText.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    setPreparedUrl(buildWhatsAppUrl(msg));
  };

  return (
    <div className="bg-[#F5F8FC] pt-24 pb-20">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-8">
        <div className="mb-5">
          <BackButton fallbackTo="/" />
        </div>
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#087EAA]">
            Contact VK Travels
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold text-[#35245F] md:text-5xl">
            Speak Directly With Our Tirupati Travel Desk
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#54526D] md:text-base">
            Have questions about a domestic holiday, international itinerary, car rental tariff, or hotel availability? Call us directly or send your requirement via WhatsApp.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-xl border border-[#35245F]/15 bg-[#35245F] p-6 text-[#F5F8FC]">
              <h2 className="font-display text-2xl font-semibold text-white">
                Direct Contact Information
              </h2>

              <div className="mt-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#F5F8FC]/70">Official Phone & WhatsApp</p>
                    <a
                      href={VK_CALL_URL}
                      className="mt-0.5 block text-lg font-semibold tabular-nums text-white hover:text-[#E8D9A8]"
                    >
                      {VK_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#F5F8FC]/70">Location</p>
                    <p className="mt-0.5 text-white">Tirupati, Andhra Pradesh, India</p>
                    <p className="mt-0.5 text-xs text-[#F5F8FC]/70">
                      Exact office directions shared directly upon appointment or call.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Globe className="mt-0.5 h-5 w-5 shrink-0 text-[#E8D9A8]" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#F5F8FC]/70">Website</p>
                    <a
                      href={VK_WEBSITE}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 block text-white hover:text-[#E8D9A8]"
                    >
                      https://www.vktravels.in/
                    </a>
                  </div>
                </div>
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/15 pt-5">
                <a
                  href={VK_CALL_URL}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-white px-4 py-2.5 text-xs font-semibold text-[#35245F]"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call Now</span>
                </a>
                <a
                  href={getGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md btn-whatsapp px-4 py-2.5 text-xs font-semibold text-[#FFFFFF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 rounded-xl border border-[#35245F]/15 bg-white p-6 md:p-8">
            <h2 className="font-display text-3xl font-semibold text-[#35245F]">
              Send Your Travel Requirement
            </h2>
            <p className="mt-1 text-xs text-[#54526D]">
              All enquiries are routed directly to VK Travels on WhatsApp for prompt personal response.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-semibold text-[#35245F]">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.name && <p className="mt-1 text-xs text-red-700">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#35245F]">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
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
                  <label htmlFor="contact-email" className="block text-xs font-semibold text-[#35245F]">
                    Email Address (Optional)
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  />
                  {errors.email && <p className="mt-1 text-xs text-red-700">{errors.email}</p>}
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold text-[#35245F]">
                    Service Required
                  </label>
                  <select
                    id="contact-service"
                    value={serviceType}
                    onChange={(e) => setServiceType(e.target.value)}
                    className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                  >
                    <option>Holiday Package</option>
                    <option>Custom Itinerary Planning</option>
                    <option>Car Rental</option>
                    <option>Hotel Enquiry</option>
                    <option>General Travel Question</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-semibold text-[#35245F]">
                  Travel Requirement Details *
                </label>
                <textarea
                  id="contact-msg"
                  rows={4}
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  placeholder="Share destination, travel dates, number of travellers, pickup city, or vehicle preference..."
                  className="mt-1.5 w-full rounded-md border border-[#35245F]/20 bg-[#F5F8FC] px-3.5 py-2.5 text-sm focus:border-[#087EAA] focus:bg-white focus:outline-none"
                />
                {errors.messageText && (
                  <p className="mt-1 text-xs text-red-700">{errors.messageText}</p>
                )}
              </div>

              {Object.keys(errors).length > 0 && (
                <div className="flex items-start gap-2 rounded-md border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-800">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Please review the highlighted fields.</span>
                </div>
              )}

              <button
                type="submit"
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-md btn-whatsapp px-6 py-3 text-sm font-semibold text-[#FFFFFF]"
              >
                <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                <span>Prepare WhatsApp Enquiry</span>
              </button>

              {preparedUrl && (
                <div className="rounded-lg border border-[#087EAA]/25 bg-[#087EAA]/8 p-4 text-sm">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#087EAA]" aria-hidden="true" />
                    <div className="space-y-2">
                      <p className="font-semibold text-[#35245F]">
                        Message prepared for VK Travels ({VK_PHONE_DISPLAY}).
                      </p>
                      <a
                        href={preparedUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-md btn-whatsapp px-4 py-2 text-xs font-semibold text-[#FFFFFF]"
                      >
                        <MessageCircle className="h-4 w-4 text-[#FFFFFF]" aria-hidden="true" />
                        <span>Open WhatsApp Chat</span>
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
