export const VK_PHONE_DISPLAY = '+91 8977675136';
export const VK_PHONE_E164 = '918977675136';
export const VK_CALL_URL = 'tel:+918977675136';
export const VK_WEBSITE = 'https://www.vktravels.in/';

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${VK_PHONE_E164}?text=${encoded}`;
}

export function getGeneralWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    'Hello VK Travels, I would like to know more about your travel services.'
  );
}

export function getPackageWhatsAppUrl(packageName: string, duration?: string): string {
  const suffix = duration ? ` (${duration})` : '';
  return buildWhatsAppUrl(
    `Hello VK Travels, I am interested in the ${packageName}${suffix} package. Please share more details.`
  );
}

export function getDestinationWhatsAppUrl(destinationName: string): string {
  return buildWhatsAppUrl(
    `Hello VK Travels, I would like to plan a trip to ${destinationName}.`
  );
}

export function getVehicleWhatsAppUrl(vehicleName: string): string {
  return buildWhatsAppUrl(
    `Hello VK Travels, I would like to enquire about ${vehicleName}. Please share the tariff details.`
  );
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15;
}
