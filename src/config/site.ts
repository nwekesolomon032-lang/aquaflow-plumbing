export type PageRoute = '/' | '/about' | '/services' | '/projects' | '/contact';

export interface SiteConfig {
  companyName: string;
  shortBrand: string;
  tagline: string;
  phoneDisplay: string;
  phoneHref: string;
  emergencyPhoneDisplay: string;
  email: string;
  addressLine1: string;
  addressLine2: string;
  whatsappNumber: string;
  whatsappDefaultMessage: string;
  serviceHours: string;
  emergencyHours: string;
  serviceArea: string;
}

export const SITE_CONFIG: SiteConfig = {
  companyName: 'Aquaflow Plumbing & Maintenance',
  shortBrand: 'Aquaflow Plumbing',
  tagline: 'Reliable Plumbing. Professional Solutions.',
  phoneDisplay: '+1 (555) 234-8910',
  phoneHref: 'tel:+15552348910',
  emergencyPhoneDisplay: '+1 (555) 234-8999',
  email: 'dispatch@aquaflowplumbing.example',
  addressLine1: '420 Meridian Trade Park, Suite 14',
  addressLine2: 'Northgate Commercial District, NY 10018',
  // Digits only with country code for wa.me deep links; update per deployment
  whatsappNumber: '15552348910',
  whatsappDefaultMessage:
    'Hello Aquaflow Plumbing & Maintenance, I would like to inquire about a plumbing service.',
  serviceHours: 'Mon – Sat: 7:00 AM – 7:00 PM',
  emergencyHours: 'Emergency Dispatch: 24 Hours / 7 Days',
  serviceArea: 'Metro Residential & Commercial Districts',
};

export function buildWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(customMessage || SITE_CONFIG.whatsappDefaultMessage);
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
}

export const ROUTE_META: Record<PageRoute, {title: string; description: string}> = {
  '/': {
    title: 'Aquaflow Plumbing & Maintenance – Reliable Plumbing Solutions',
    description:
      'From emergency repairs to complete plumbing installations, our experienced team delivers dependable plumbing solutions for homes and businesses.',
  },
  '/about': {
    title: 'About Us | Aquaflow Plumbing & Maintenance',
    description:
      'Learn about Aquaflow Plumbing & Maintenance: licensed workmanship, safety standards, residential care, and commercial facility maintenance.',
  },
  '/services': {
    title: 'Plumbing Services | Aquaflow Plumbing & Maintenance',
    description:
      'Explore emergency plumbing, pipe replacement, bathroom & kitchen plumbing, drain cleaning, water heaters, leak detection, and commercial maintenance.',
  },
  '/projects': {
    title: 'Project Portfolio | Aquaflow Plumbing & Maintenance',
    description:
      'Inspect sample residential and commercial plumbing case studies, water system installations, bathroom fit-outs, and preventative maintenance programs.',
  },
  '/contact': {
    title: 'Request a Service | Aquaflow Plumbing & Maintenance',
    description:
      'Book a licensed plumber or request a commercial maintenance quote via our service form, telephone, or WhatsApp.',
  },
};
