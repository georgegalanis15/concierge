import type { CompanyContent } from '../types';
import { site } from '../site';

// NOTE: Confirm that every trust statement below reflects your actual practices before launch.
export const company: CompanyContent = {
  philosophy: [
    'Wealth brings opportunity, and it also brings administration: accounts, properties, policies, deadlines and people to coordinate. Left unattended, that administration quietly consumes the time and attention it was meant to protect.',
    'Clearbook exists to carry that weight with care. We work in the background, keep things in order, and bring you only what genuinely needs your judgment. Our measure of success is simple: fewer things on your mind.',
    'We are deliberately not an investment firm, a tax practice or a law firm. That independence lets us sit beside your trusted advisors, not compete with them — and focus entirely on keeping your financial life running well.',
  ],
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
      title: 'Private individuals',
      body: 'People who would rather spend their time on anything other than paperwork, statements and payment schedules.',
    },
    {
      title: 'Families',
      body: 'Multi-home, multi-generation households that need one calm, organized center for their financial life.',
    },
    {
      title: 'Executives',
      body: 'Leaders with complex compensation and demanding schedules who need their personal finances to simply run.',
    },
    {
      title: 'Business owners',
      body: 'Founders and owners who want clean separation — and smooth coordination — between business and personal finances.',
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
