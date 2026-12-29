/**
 * Content types. Every language file under /content/<locale>/ must satisfy these types,
 * so TypeScript will tell you if a translation is missing a field or a service.
 */

export const serviceSlugs = [
  'bill-pay-household-management',
  'cash-flow-budgeting',
  'tax-preparation-coordination',
  'estate-document-organization',
  'insurance-review',
  'real-estate-property-finance',
  'major-purchase-concierge',
  'elder-family-financial-care',
  'medical-bill-claim-advocacy',
  'life-transition-support',
  'business-owner-executive-support',
  'advisor-coordination',
] as const;

export type ServiceSlug = (typeof serviceSlugs)[number];

export type IconName =
  | 'household'
  | 'cashflow'
  | 'tax'
  | 'vault'
  | 'shield'
  | 'property'
  | 'key'
  | 'family'
  | 'medical'
  | 'signpost'
  | 'briefcase'
  | 'network';

/** Language-independent service settings (see /content/services.ts). */
export interface ServiceBase {
  slug: ServiceSlug;
  icon: IconName;
  related: ServiceSlug[];
}

export interface Step {
  title: string;
  body: string;
}

/** Translatable service text (see /content/<locale>/services.ts). */
export interface ServiceText {
  title: string;
  summary: string;
  metaDescription: string;
  whatItIs: string[];
  whoItsFor: string[];
  included: string[];
  howItWorks: Step[];
}

export type Service = ServiceBase & ServiceText;

export interface FaqItem {
  question: string;
  answer: string;
  /** Shown in the FAQ preview on the home page. */
  featured?: boolean;
}

export interface FaqGroup {
  id: string;
  topic: string;
  items: FaqItem[];
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  initials: string;
  /** Optional: path to a photo in /public, e.g. "/team/jane.jpg". Shown with next/image. */
  photo?: string;
}

export interface Testimonial {
  quote: string;
  attribution: string;
  context: string;
}

export interface EngagementTier {
  id: 'essential' | 'private';
  name: string;
  tagline: string;
  idealFor: string;
  scope: string[];
  pricing: string;
}

export interface EngagementContent {
  tiers: EngagementTier[];
  shared: string[];
  note: string;
}

export interface ProcessStep {
  title: string;
  summary: string;
  details: string[];
}

export interface TitledText {
  title: string;
  body: string;
}

/** A group of people we serve, with the services most relevant to them (linked on the page). */
export interface Audience extends TitledText {
  services: ServiceSlug[];
}

export interface CompanyContent {
  philosophy: string[];
  /** "Why METRON" on the About page. Wrap a word in *asterisks* to set it in italics. */
  nameMeaning: {
    greek: string;
    gloss: string;
    paragraphs: string[];
  };
  values: TitledText[];
  audiences: Audience[];
  trustPoints: TitledText[];
  /** Optional line under the trust points (real memberships, background checks, bonding, insurance). Shown only when set. */
  credentials?: string;
  /** Footer disclaimer — FOR CLIENT REVIEW before launch. */
  disclaimer: string;
  hours: string;
  location: string;
}

/** A type of professional who refers clients to us (For Professionals page). */
export interface PartnerGroup {
  id: string;
  title: string;
  /** The situation this professional's clients are often in. */
  challenge: string;
  /** How we help. */
  help: string;
  points: string[];
  services: ServiceSlug[];
}

export interface PartnersContent {
  groups: PartnerGroup[];
  principles: TitledText[];
}

export interface LegalDocument {
  title: string;
  description: string;
  lastUpdated: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export interface LegalContent {
  privacy: LegalDocument;
  terms: LegalDocument;
  disclosures: LegalDocument;
}

export interface LocaleContent {
  services: Record<ServiceSlug, ServiceText>;
  faqs: FaqGroup[];
  team: TeamMember[];
  testimonials: Testimonial[];
  engagement: EngagementContent;
  process: ProcessStep[];
  company: CompanyContent;
  partners: PartnersContent;
  legal: LegalContent;
}
