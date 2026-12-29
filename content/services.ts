import type { ServiceBase } from './types';

/**
 * Service order, icons and "related services" links. Shared by all languages.
 * The text for each service lives in /content/en/services.ts and /content/es/services.ts.
 * To add a service: add its slug to `serviceSlugs` in ./types.ts, add an entry here,
 * then add its text to every language file (TypeScript will flag any you miss).
 */
export const servicesBase: ServiceBase[] = [
  {
    slug: 'bill-pay-household-management',
    icon: 'household',
    related: ['cash-flow-budgeting', 'estate-document-organization', 'elder-family-financial-care'],
  },
  {
    slug: 'cash-flow-budgeting',
    icon: 'cashflow',
    related: ['bill-pay-household-management', 'tax-preparation-coordination', 'major-purchase-concierge'],
  },
  {
    slug: 'tax-preparation-coordination',
    icon: 'tax',
    related: ['advisor-coordination', 'estate-document-organization', 'business-owner-executive-support'],
  },
  {
    slug: 'estate-document-organization',
    icon: 'vault',
    related: ['advisor-coordination', 'life-transition-support', 'elder-family-financial-care'],
  },
  {
    slug: 'insurance-review',
    icon: 'shield',
    related: ['real-estate-property-finance', 'estate-document-organization', 'major-purchase-concierge'],
  },
  {
    slug: 'real-estate-property-finance',
    icon: 'property',
    related: ['major-purchase-concierge', 'insurance-review', 'bill-pay-household-management'],
  },
  {
    slug: 'major-purchase-concierge',
    icon: 'key',
    related: ['real-estate-property-finance', 'insurance-review', 'cash-flow-budgeting'],
  },
  {
    slug: 'elder-family-financial-care',
    icon: 'family',
    related: ['medical-bill-claim-advocacy', 'bill-pay-household-management', 'estate-document-organization'],
  },
  {
    slug: 'medical-bill-claim-advocacy',
    icon: 'medical',
    related: ['elder-family-financial-care', 'insurance-review', 'bill-pay-household-management'],
  },
  {
    slug: 'life-transition-support',
    icon: 'signpost',
    related: ['estate-document-organization', 'advisor-coordination', 'cash-flow-budgeting'],
  },
  {
    slug: 'business-owner-executive-support',
    icon: 'briefcase',
    related: ['tax-preparation-coordination', 'cash-flow-budgeting', 'advisor-coordination'],
  },
  {
    slug: 'advisor-coordination',
    icon: 'network',
    related: ['tax-preparation-coordination', 'estate-document-organization', 'business-owner-executive-support'],
  },
];
