/**
 * Single source of truth for clinic-specific branding, contact details,
 * location, booking portal URL, and insurance partners.
 * To deploy this site for a new clinic, update ONLY the values below.
 */
export interface InsurancePartner {
  id: string;
  name: string;
  subtitle: string;
  initials: string;
}

export interface ClientConfig {
  clinicName: string;
  clinicFullName: string;
  location: string;
  phoneDisplay: string;
  phoneInternational: string;
  whatsappDigits: string;
  email: string;
  bookingUrl: string;
  logoSrc: string;
  mapEmbedUrl: string;
  mapExternalUrl: string;
  copyrightYear: number;
  hoursSummary: {
    weekdays: string;
    weekends: string;
  };
  insurancePartners: InsurancePartner[];
}

export const clientConfig: ClientConfig = {
  clinicName: 'UNIQUE DENTAL CLINIC',
  clinicFullName: 'Unique Dental Clinic',
  location: 'KN 102 St, Kigali, Rwanda',
  phoneDisplay: '0784 491 494',
  phoneInternational: '+250784491494',
  whatsappDigits: '250784491494',
  email: 'info@uniquedental.rw',
  bookingUrl: '/book',
  logoSrc: '/assets/aistudio/logo_47698d41.jpeg',
  mapEmbedUrl:
    'https://maps.google.com/maps?q=KN%20102%20St,%20Kigali,%20Rwanda&t=&z=16&ie=UTF8&iwloc=&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=KN+102+St,+Kigali,+Rwanda',
  copyrightYear: 2026,
  hoursSummary: {
    weekdays: 'Mon-Fri: 8AM - 8PM',
    weekends: 'Sat: 9AM - 4PM | Sun: 10AM - 4PM',
  },
  insurancePartners: [
    {
      id: 'eden-care',
      name: 'EDEN CARE',
      subtitle: 'Insurance Partner',
      initials: 'EC',
    },
    {
      id: 'rssb',
      name: 'RSSB',
      subtitle: 'Health Insurance Partner',
      initials: 'RS',
    },
  ],
};

export function getWhatsAppHref(message?: string): string {
  const base = `https://wa.me/${clientConfig.whatsappDigits}`;
  if (!message) return base;
  return `${base}?text=${encodeURIComponent(message)}`;
}

export function isExternalBookingUrl(url: string): boolean {
  return /^https?:\/\//i.test(url);
}
