import type { EngagementContent, ProcessStep } from '../types';

export const engagement: EngagementContent = {
  tiers: [
    {
      id: 'essential',
      name: 'Essential',
      tagline: 'Core financial administration, handled reliably.',
      idealFor: 'Individuals and families who want their day-to-day financial administration taken care of, with a clear monthly view.',
      scope: [
        'Bill pay and household financial management',
        'Monthly account reconciliation and summary',
        'Cash flow overview and spending review',
        'Tax document collection for your CPA',
        'Insurance renewal and policy tracking',
        'Dedicated point of contact during business hours',
      ],
      pricing: 'Pricing on request',
    },
    {
      id: 'private',
      name: 'Private',
      tagline: 'Comprehensive, white-glove coverage for complex lives.',
      idealFor: 'Multi-home families, executives and business owners who want broad, proactive coordination across every part of their financial life.',
      scope: [
        'Everything in Essential',
        'Multi-property and household staff coordination',
        'Estate and document organization with vault guidance',
        'Major purchase concierge',
        'Elder and family financial care',
        'Proactive coordination with all of your advisors',
        'Priority response and extended availability',
      ],
      pricing: 'Pricing on request',
    },
  ],
  shared: [
    'Written confidentiality agreement',
    'No commissions or product sales',
    'Approval rules you control',
    'Plain-language reporting',
  ],
  note: 'Every engagement is tailored. After an initial conversation, we provide a written proposal with a clear scope and fee.',
};

export const process: ProcessStep[] = [
  {
    title: 'Discovery call',
    summary: 'A confidential conversation about your situation, priorities and what you would like handled.',
    details: [
      'Typically 30–45 minutes, by phone or video',
      'No sensitive financial details are needed at this stage',
      'An honest view of whether we are the right fit',
    ],
  },
  {
    title: 'Personalized plan',
    summary: 'A written proposal setting out scope, responsibilities, approval rules and fees.',
    details: [
      'Tailored to your household, not a standard package',
      'Clear boundaries on what we do — and do not do',
      'Time to review with your own advisors',
    ],
  },
  {
    title: 'Onboarding',
    summary: 'A careful, phased transition of accounts, documents and routines.',
    details: [
      'Confidentiality agreement signed before any information is shared',
      'Secure channels established for documents and access',
      'Introductions to your existing advisors, with your permission',
    ],
  },
  {
    title: 'Ongoing concierge support',
    summary: 'Steady, responsive management with regular check-ins on your preferred cadence.',
    details: [
      'A dedicated point of contact who knows your situation',
      'Monthly or quarterly reporting in plain language',
      'Scope adjusted as your life changes',
    ],
  },
];
