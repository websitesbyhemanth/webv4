export type TemplateData = {
  slug: string;
  name: string;
  category: string;
  description: string;
  accent: string;
  accentSoft: string;
  font: string;
  business: string;
  tagline: string;
  sections: string[];
};

export const templates: TemplateData[] = [
  {
    slug: 'minimalist-modern',
    name: 'Minimalist Modern',
    category: 'General business',
    description:
      'Generous whitespace, restrained type, and one clear call to action. For brands that want to feel calm and confident.',
    accent: '#2f6fed',
    accentSoft: '#e8effe',
    font: 'font-display',
    business: 'Northfield Studio',
    tagline: 'Thoughtful work, made simply.',
    sections: ['Overview', 'Services', 'Selected Work', 'Contact'],
  },
  {
    slug: 'corporate-professional',
    name: 'Corporate Professional',
    category: 'Consulting & finance',
    description:
      'Structured, credible, and built for trust — ideal for consultancies, financial services, and B2B firms.',
    accent: '#1e54c8',
    accentSoft: '#eef2fb',
    font: 'font-display',
    business: 'Aldergate Partners',
    tagline: 'Clarity for complex decisions.',
    sections: ['Capabilities', 'Industries', 'Leadership', 'Insights'],
  },
  {
    slug: 'creative-portfolio',
    name: 'Creative Portfolio',
    category: 'Design & photography',
    description:
      'Image-led layout with bold typography, made for showing off work — photographers, artists, and designers.',
    accent: '#e0546b',
    accentSoft: '#fdeef0',
    font: 'font-display',
    business: 'Marlowe Visuals',
    tagline: 'Frames worth a second look.',
    sections: ['Gallery', 'Projects', 'About', 'Booking'],
  },
  {
    slug: 'ecommerce-storefront',
    name: 'E-commerce Storefront',
    category: 'Retail & products',
    description:
      'Product-grid homepage with cart-ready layout patterns — built for stores that sell physical or digital goods.',
    accent: '#c98a2c',
    accentSoft: '#fbf1e2',
    font: 'font-display',
    business: 'Harlow & Finch',
    tagline: 'Everyday goods, well made.',
    sections: ['New Arrivals', 'Collections', 'Bestsellers', 'Reviews'],
  },
  {
    slug: 'restaurant-hospitality',
    name: 'Restaurant & Hospitality',
    category: 'Food & hospitality',
    description:
      'Warm imagery, a menu-first layout, and a reservation button front and center for restaurants and cafés.',
    accent: '#b5502e',
    accentSoft: '#fbece5',
    font: 'font-display',
    business: 'Ember & Oak',
    tagline: 'Seasonal plates, open flame.',
    sections: ['Menu', 'Reservations', 'Private Events', 'Location'],
  },
  {
    slug: 'saas-landing',
    name: 'SaaS Landing',
    category: 'Software & startups',
    description:
      'Feature-driven layout with a product screenshot hero, pricing tiers, and a strong sign-up path.',
    accent: '#5b8cff',
    accentSoft: '#eaf0ff',
    font: 'font-display',
    business: 'Loopstack',
    tagline: 'Ship product, not spreadsheets.',
    sections: ['Features', 'Workflow', 'Pricing', 'Sign Up'],
  },
  {
    slug: 'real-estate',
    name: 'Real Estate',
    category: 'Property & listings',
    description:
      'Listing-forward homepage with search and filter patterns, built for agents and small brokerages.',
    accent: '#2c7a5b',
    accentSoft: '#e9f5ee',
    font: 'font-display',
    business: 'Somerset Realty',
    tagline: 'Homes that fit your next chapter.',
    sections: ['Listings', 'Neighborhoods', 'Agents', 'Sell With Us'],
  },
  {
    slug: 'medical-healthcare',
    name: 'Medical & Healthcare',
    category: 'Clinics & practices',
    description:
      'Reassuring, accessible layout with prominent booking and provider information, for clinics and practices.',
    accent: '#2f8f8f',
    accentSoft: '#e8f5f5',
    font: 'font-display',
    business: 'Willow Family Health',
    tagline: 'Care built around you.',
    sections: ['Services', 'Providers', 'Patient Info', 'Book a Visit'],
  },
  {
    slug: 'law-firm-legal',
    name: 'Law Firm & Legal',
    category: 'Legal services',
    description:
      'Serious, authoritative type and dark accents that convey experience — for firms and independent attorneys.',
    accent: '#8a7a3c',
    accentSoft: '#f6f2e6',
    font: 'font-display',
    business: 'Grayson & Cole LLP',
    tagline: 'Measured counsel. Firm results.',
    sections: ['Practice Areas', 'Case Results', 'Attorneys', 'Consultation'],
  },
  {
    slug: 'nonprofit-community',
    name: 'Nonprofit & Community',
    category: 'Nonprofits & causes',
    description:
      'Mission-first storytelling with a prominent donate button, built to build trust and drive contributions.',
    accent: '#c2483f',
    accentSoft: '#fbeceb',
    font: 'font-display',
    business: 'The Riverbend Project',
    tagline: 'Neighbors helping neighbors.',
    sections: ['Our Mission', 'Programs', 'Volunteer', 'Donate'],
  },
];

export function getTemplate(slug: string) {
  return templates.find((t) => t.slug === slug);
}
