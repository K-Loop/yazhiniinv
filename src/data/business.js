// Business configuration for Yazhini Cards & Prints.
// Official Instagram URL, handle, and WhatsApp business number are left blank
// until supplied by the business owner (never invented).

export const BUSINESS_CONFIG = {
  brandName: 'Yazhini Cards & Prints',
  tagline: 'TRADITION • ELEGANCE • LOVE',
  shippingRegion: 'Shipping Available all over Tamil Nadu',
  instagramUrl: '', // e.g. 'https://www.instagram.com/your_official_handle/'
  instagramHandle: '', // e.g. '@yazhini_cards'
  whatsappNumber: '', // digits with country code, e.g. '9198XXXXXXXX'
};

export function buildWhatsAppUrl(message) {
  const encoded = encodeURIComponent(message);
  if (BUSINESS_CONFIG.whatsappNumber) {
    return `https://wa.me/${BUSINESS_CONFIG.whatsappNumber}?text=${encoded}`;
  }
  // Opens WhatsApp share composer with prefilled enquiry text without inventing a phone number.
  return `https://wa.me/?text=${encoded}`;
}
