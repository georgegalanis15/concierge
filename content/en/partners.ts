import type { PartnersContent } from '../types';

// For Professionals page (/partners). Confirm every statement reflects your actual practices before launch.
export const partners: PartnersContent = {
  groups: [
    {
      id: 'attorneys',
      title: 'Estate & elder law attorneys',
      challenge: 'Surviving spouses, aging clients and executors are often overwhelmed by the paperwork that follows your advice.',
      help: 'We gather statements, organize documents, keep bills paid and follow through on the administrative steps of an estate or care plan, so your clients arrive at meetings prepared and your guidance is acted on.',
      points: [
        'Inventories of accounts, policies and obligations for executors',
        'Document gathering and follow-up with financial institutions',
        'Uninterrupted bill pay after a death or incapacity',
        'Organized records delivered in the format you prefer',
      ],
      services: ['life-transition-support', 'estate-document-organization', 'elder-family-financial-care'],
    },
    {
      id: 'cpas',
      title: 'CPAs & tax preparers',
      challenge: 'Some of your most valuable clients are also your most disorganized.',
      help: 'We turn the shoebox of receipts and scattered accounts into clean, reconciled records and a complete document package, delivered well before April rather than the week of the deadline.',
      points: [
        'Year-round collection of tax documents',
        'Reconciled bank and credit card records',
        'Document checklists built around how you work',
        'One point of contact for your follow-up questions',
      ],
      services: ['tax-preparation-coordination', 'bill-pay-household-management', 'business-owner-executive-support'],
    },
    {
      id: 'wealth-advisors',
      title: 'Independent wealth advisors (RIAs)',
      challenge: 'Your top clients expect family-office service, and building it in-house means hiring staff.',
      help: 'We act as your outsourced back office for household administration, so you can offer family-office-style concierge support to the clients who matter most without adding headcount.',
      points: [
        'Bill pay, cash flow and household administration for your clients',
        'Coordination with you on cash needs, tax payments and documents',
        'Discreet service that keeps you at the center of the relationship',
        'No investment advice and no product sales, so we never compete with you',
      ],
      services: ['advisor-coordination', 'cash-flow-budgeting', 'bill-pay-household-management'],
    },
    {
      id: 'care-managers',
      title: 'Aging life care managers & senior living directors',
      challenge: 'Older adults are frequent targets of fraud, and many struggle to keep up with bills and medical claims.',
      help: 'We handle day-to-day finances for the people in your care: paying bills, watching for fraud and scams, and sorting out medical claims, with clear updates for their families.',
      points: [
        'Bill pay and account oversight',
        'Watching for fraud and unusual activity',
        'Medical bill and insurance claim follow-up',
        'Regular updates for designated family members',
      ],
      services: ['elder-family-financial-care', 'medical-bill-claim-advocacy', 'bill-pay-household-management'],
    },
  ],
  principles: [
    {
      title: 'Your relationship comes first',
      body: 'We work within the scope you and your client agree, keep you informed with your client’s permission, and refer questions of advice back to you.',
    },
    {
      title: 'Confidential by default',
      body: 'Every engagement begins with a written confidentiality agreement, and we share information only with people the client authorizes.',
    },
    {
      title: 'Clear lines between roles',
      body: 'We are not an investment, tax or law firm. We never compete with your advice; we help clients act on it.',
    },
    {
      title: 'No referral fees, either way',
      body: 'We neither pay nor accept referral fees or commissions. Clients engage us directly, and our only incentive is good work.',
    },
  ],
};
