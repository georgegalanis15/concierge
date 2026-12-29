import type { CompanyContent } from '../types';
import { site } from '../site';

// NOTE: Confirm that every trust statement below reflects your actual practices before launch.
export const company: CompanyContent = {
  philosophy: [
    'Wealth brings opportunity, and it also brings administration: accounts, properties, policies, deadlines and people to coordinate. Left unattended, that administration quietly consumes the time and attention it was meant to protect.',
    'METRON exists to carry that weight with care. We work in the background, keep things in order, and bring you only what genuinely needs your judgment. Our measure of success is simple: fewer things on your mind.',
    'We are deliberately not an investment firm, a tax practice or a law firm. That independence lets us sit beside your trusted advisors, not compete with them — and focus entirely on keeping your financial life running well.',
  ],
  nameMeaning: {
    greek: 'μέτρον',
    gloss: 'Ancient Greek · noun · “measure”',
    paragraphs: [
      'The word *metron* is ancient Greek for “measure”, the root of the English word “meter”. It echoes the Greek saying *metron ariston*, “moderation is best”, a maxim attributed to Cleobulus, one of the Seven Sages of ancient Greece.',
      'We chose it because it describes how we work: precision in the details and balance in the whole. Every payment reconciled, every deadline tracked and every document in its place, handled with a calm, proportionate approach that brings you only what needs your attention.',
      'It is also the standard we hold ourselves to: everything in good measure, nothing overlooked and nothing overdone.',
    ],
  },
  values: [
    {
      title: 'Discretion',
      body: 'Your affairs are private. We share information only with the people you authorize, keep our own access to the minimum required, and never discuss clients — by name or by detail.',
    },
    {
      title: 'Fiduciary mindset',
      body: 'We act in your interest, not ours. We accept no commissions, referral fees or product incentives, and we tell you plainly when something is outside our role.',
    },
    {
      title: 'Responsiveness',
      body: 'You have a dedicated point of contact who knows your situation. Questions are answered promptly, and nothing waits until the next scheduled review if it needs attention now.',
    },
  ],
  audiences: [
    {
      title: 'Executives & founders',
      body: 'Dual-income professionals, executives and founders with little time to spare. Reclaim hours every month and never miss a household bill or tax deadline.',
      services: ['business-owner-executive-support', 'bill-pay-household-management', 'tax-preparation-coordination'],
    },
    {
      title: 'Multi-home families',
      body: 'Households with several properties, household staff and many policies, run from one calm, organized center.',
      services: ['real-estate-property-finance', 'bill-pay-household-management', 'insurance-review'],
    },
    {
      title: 'Aging parents & their families',
      body: 'Support that helps parents stay independent — watching for fraud and sorting out medical bills — without placing the burden on their adult children.',
      services: ['elder-family-financial-care', 'medical-bill-claim-advocacy', 'estate-document-organization'],
    },
    {
      title: 'Life transitions',
      body: 'After the loss of a spouse, a divorce or an inheritance: calm, step-by-step financial organization at a time when everything feels like too much.',
      services: ['life-transition-support', 'estate-document-organization', 'advisor-coordination'],
    },
  ],
  trustPoints: [
    {
      title: 'Confidentiality by default',
      body: 'Every engagement begins with a written confidentiality agreement. Team members are bound by it individually.',
    },
    {
      title: 'Least-privilege access',
      body: 'We request only the access a task requires, prefer view-only wherever possible, and document every permission you grant.',
    },
    {
      title: 'No custody of your assets',
      body: 'Your money stays in your accounts, at your institutions, in your name. We operate within approval limits you set.',
    },
    {
      title: 'Independent of product sales',
      body: 'We sell no investments, insurance or financial products, so our only interest is that things are done well.',
    },
  ],
  credentialsPlaceholder:
    'Placeholder — professional memberships, background checks, bonding and insurance details to be added here.',
  disclaimer: `${site.name} provides financial administration and concierge services and is not a registered investment adviser, broker-dealer, CPA firm, or law firm. We do not provide investment, tax, or legal advice.`,
  hours: 'Monday–Friday, 9:00am–6:00pm ET (placeholder)',
  location: 'Serving clients nationwide — fully virtual',
};
