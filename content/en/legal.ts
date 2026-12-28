import type { LegalContent } from '../types';
import { site } from '../site';

/**
 * PLACEHOLDER LEGAL TEXT — FOR ATTORNEY REVIEW.
 * This is illustrative structure only, not legal advice. Have a qualified attorney
 * draft or approve the final wording before the site goes live.
 */
const PH = '[Placeholder — for attorney review]';

export const legal: LegalContent = {
  privacy: {
    title: 'Privacy Policy',
    description: `How ${site.name} collects, uses and protects information submitted through this website.`,
    lastUpdated: 'Last updated: [date] — placeholder',
    sections: [
      {
        heading: 'Information we collect',
        paragraphs: [
          `${PH} Through this website we collect only the information you choose to submit in our contact form: your name, email address, optional phone number, preferred contact method, services of interest, a general indication of household complexity and your message.`,
          'We do not request account numbers, Social Security numbers, balances or other sensitive financial information through this website.',
        ],
      },
      {
        heading: 'How we use information',
        paragraphs: [`${PH} We use the information you submit solely to respond to your enquiry and to arrange a consultation.`],
      },
      {
        heading: 'Sharing',
        paragraphs: [`${PH} We do not sell personal information. Describe any service providers (for example, email or hosting providers) that process data on your behalf.`],
      },
      {
        heading: 'Cookies and analytics',
        paragraphs: [`${PH} Describe any cookies, analytics or tracking technologies used on this website, or state that none are used.`],
      },
      {
        heading: 'Data retention and security',
        paragraphs: [`${PH} Describe how long enquiries are retained and the safeguards used to protect them.`],
      },
      {
        heading: 'Your rights',
        paragraphs: [`${PH} Describe applicable state privacy rights (for example, under California law) and how to exercise them.`],
      },
      {
        heading: 'Contact',
        paragraphs: [`${PH} Questions about this policy may be sent to ${site.email}.`],
      },
    ],
  },
  terms: {
    title: 'Terms of Use',
    description: `The terms that govern use of the ${site.name} website.`,
    lastUpdated: 'Last updated: [date] — placeholder',
    sections: [
      {
        heading: 'Acceptance of terms',
        paragraphs: [`${PH} By accessing this website you agree to these terms.`],
      },
      {
        heading: 'Informational purposes only',
        paragraphs: [
          `${PH} Content on this website is for general information only and does not constitute investment, tax, legal or other professional advice. Using this website or contacting us does not create a client relationship.`,
        ],
      },
      {
        heading: 'Intellectual property',
        paragraphs: [`${PH} Describe ownership of website content, marks and design.`],
      },
      {
        heading: 'Limitation of liability',
        paragraphs: [`${PH} Insert limitation of liability and disclaimer of warranties language.`],
      },
      {
        heading: 'Governing law',
        paragraphs: [`${PH} Specify governing law and venue.`],
      },
    ],
  },
  disclosures: {
    title: 'Disclosures',
    description: `Important information about the nature and limits of the services ${site.name} provides.`,
    lastUpdated: 'Last updated: [date] — placeholder',
    sections: [
      {
        heading: 'Nature of services',
        paragraphs: [
          `${PH} ${site.name} provides financial administration and concierge services and is not a registered investment adviser, broker-dealer, CPA firm, or law firm. We do not provide investment, tax, or legal advice.`,
        ],
      },
      {
        heading: 'Third-party professionals',
        paragraphs: [`${PH} Clients remain responsible for engaging appropriately licensed professionals for investment, tax and legal matters. Describe how referrals, if any, are handled and confirm that no referral compensation is received.`],
      },
      {
        heading: 'Custody of assets',
        paragraphs: [`${PH} Describe that client assets remain in accounts held in the client’s name and the scope of any payment authority granted.`],
      },
      {
        heading: 'Testimonials',
        paragraphs: [`${PH} Any testimonials shown on this website are placeholders until replaced with approved client statements. Add any required disclosures regarding testimonials.`],
      },
    ],
  },
};
