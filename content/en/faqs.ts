import type { FaqGroup } from '../types';

// Set `featured: true` on the questions you want shown in the home page FAQ preview.
export const faqs: FaqGroup[] = [
  {
    id: 'about-our-services',
    topic: 'About our services',
    items: [
      {
        question: 'What exactly does a financial concierge do?',
        answer:
          'We handle the day-to-day administration of your financial life: paying bills, reconciling accounts, organizing documents, tracking deadlines and coordinating with your advisors. Think of us as the operations team behind your household finances.',
        featured: true,
      },
      {
        question: 'Do you provide investment, tax or legal advice?',
        answer:
          'No. We are not a registered investment adviser, broker-dealer, CPA firm or law firm. We work alongside the professionals you already trust — or help you find appropriately qualified ones — and make their work easier.',
        featured: true,
      },
      {
        question: 'Can you work with my existing advisors?',
        answer:
          'Yes, and we prefer to. Most of our work involves coordinating with your attorney, CPA and wealth manager so everyone has what they need, when they need it.',
      },
    ],
  },
  {
    id: 'privacy-and-security',
    topic: 'Privacy & security',
    items: [
      {
        question: 'How do you protect my privacy?',
        answer:
          'Every engagement begins with a confidentiality agreement. We limit access to the minimum needed, prefer view-only permissions, and share information only with people you authorize.',
        featured: true,
      },
      {
        question: 'Will you hold or move my money?',
        answer:
          'Your assets remain in your own accounts, in your name. Where you ask us to pay bills, we do so within approval limits and rules you set, and every payment is documented.',
      },
      {
        question: 'Why does your contact form not ask about my finances?',
        answer:
          'By design. We never ask for account numbers, Social Security numbers or balances through our website or by email. Sensitive information is only exchanged once we are engaged, through secure channels we set up together.',
      },
    ],
  },
  {
    id: 'getting-started',
    topic: 'Getting started',
    items: [
      {
        question: 'What happens on the first call?',
        answer:
          'A relaxed, confidential conversation about your situation and what you would like taken off your plate. There is no obligation, and we will tell you honestly whether we are a good fit.',
        featured: true,
      },
      {
        question: 'How long does onboarding take?',
        answer:
          'It depends on complexity. Most households are fully onboarded within a few weeks; we phase the transition so nothing is disrupted along the way.',
      },
      {
        question: 'Do you work with clients outside one state?',
        answer:
          'Yes. We are a fully virtual firm serving clients across the United States, including families with homes in several states.',
      },
    ],
  },
  {
    id: 'engagement-and-fees',
    topic: 'Engagement & fees',
    items: [
      {
        question: 'How much does it cost?',
        answer:
          'Fees depend on the scope and complexity of your engagement. After an initial conversation, we provide a clear written proposal. Pricing is available on request.',
      },
      {
        question: 'Do you earn commissions or referral fees?',
        answer:
          'No. We are paid only by our clients, and we accept no commissions, referral fees or product incentives.',
      },
      {
        question: 'Can I change my engagement later?',
        answer: 'Of course. Many clients start with a focused scope and expand as trust and needs grow.',
      },
    ],
  },
];
