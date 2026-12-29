import type { ServiceSlug, ServiceText } from '../types';

export const services: Record<ServiceSlug, ServiceText> = {
  'bill-pay-household-management': {
    title: 'Bill Pay & Household Financial Management',
    summary:
      'We run the financial side of your household — bills, household payroll, subscriptions and accounts — so nothing is missed and nothing needs your attention unless it should.',
    metaDescription:
      'Discreet bill pay, household payroll and vendor negotiation for busy families and executives. Every payment on time, every account reconciled.',
    whatItIs: [
      'A dedicated team manages the steady flow of household obligations on your behalf: utilities, property bills, memberships, staff payments, tuition, and the dozens of small items that accumulate across multiple homes.',
      'You approve how much authority we hold. We pay, reconcile, flag anything unusual and give you a clear monthly summary — so you always know where things stand without having to look.',
    ],
    whoItsFor: [
      'Families managing more than one residence or household staff',
      'Executives and founders whose time is better spent elsewhere',
      'Anyone who wants a second set of eyes catching errors, duplicate charges and missed renewals',
    ],
    included: [
      'Scheduled and on-demand bill payment under approval rules you set',
      'Monthly reconciliation of bank and credit card accounts',
      'Review of invoices and statements for errors or unusual activity',
      'Household payroll for nannies, housekeepers and landscapers, run through your payroll provider',
      'Review of recurring bills and negotiation with vendors and service providers for better terms',
      'Subscription, membership and renewal tracking',
      'A concise monthly summary in plain language',
    ],
    howItWorks: [
      { title: 'Map', body: 'We inventory every recurring obligation, account and payee, and agree approval thresholds with you.' },
      { title: 'Transition', body: 'We move bills to a calm, predictable schedule — without disrupting anything that already works.' },
      { title: 'Run', body: 'We handle payments and reconciliation each month and bring you only what needs a decision.' },
    ],
  },

  'cash-flow-budgeting': {
    title: 'Cash Flow, Budgeting & Spending Oversight',
    summary:
      'A clear, current view of what comes in, what goes out and what is planned — built around how you actually live, not a generic template.',
    metaDescription:
      'Private cash flow management, budgeting and spending oversight for high-net-worth households. Clarity without the spreadsheets.',
    whatItIs: [
      'We bring together income, spending and upcoming commitments across your accounts into one clear picture, updated on a regular rhythm.',
      'The aim is not restriction. It is clarity: knowing that liquidity is in place for taxes, large purchases and the unexpected, and that spending matches your intentions.',
    ],
    whoItsFor: [
      'Households with irregular income such as bonuses, distributions or business draws',
      'Families who want shared visibility without sharing every login',
      'Clients preparing for a major change — a sale, a move, a new chapter',
    ],
    included: [
      'Consolidated cash flow view across accounts you choose to include',
      'A practical spending plan aligned with your priorities',
      'Liquidity planning for tax payments and known large expenses',
      'Monthly or quarterly spending reviews',
      'Early alerts when balances or spending drift from plan',
      'Coordination with your wealth manager on cash needs',
    ],
    howItWorks: [
      { title: 'Understand', body: 'We review the last twelve months to see real patterns, not assumptions.' },
      { title: 'Plan', body: 'Together we set a spending and liquidity plan that reflects what matters to you.' },
      { title: 'Oversee', body: 'We monitor against the plan and meet with you on the cadence you prefer.' },
    ],
  },

  'tax-preparation-coordination': {
    title: 'Tax Preparation Coordination',
    summary:
      'We gather, organize and deliver everything your CPA needs — on time and complete — and keep track of estimated payments and deadlines throughout the year.',
    metaDescription:
      'Tax preparation coordination that works alongside your CPA. Organized documents, tracked deadlines and fewer last-minute requests.',
    whatItIs: [
      'Tax season is often less about tax and more about paperwork. We collect statements, receipts and forms from every source, organize them the way your CPA prefers, and follow up on anything missing.',
      'We do not prepare returns or give tax advice. We make your CPA’s work easier and your involvement lighter.',
    ],
    whoItsFor: [
      'Clients with multiple entities, properties, partnerships or K-1s',
      'Anyone who has filed an extension because documents arrived late',
      'Families who want estimated payments tracked and never missed',
    ],
    included: [
      'Year-round collection and organization of tax documents',
      'A document checklist built with your CPA',
      'Tracking of estimated tax payments and filing deadlines',
      'Follow-up with institutions for missing or corrected forms',
      'Secure delivery of a complete package to your CPA',
      'Coordination of CPA questions so you only answer once',
    ],
    howItWorks: [
      { title: 'Align', body: 'We meet with your CPA to agree exactly what they need and in what format.' },
      { title: 'Collect', body: 'Throughout the year we gather and file documents as they arrive.' },
      { title: 'Deliver', body: 'We hand over a complete, organized package and manage follow-up questions.' },
    ],
  },

  'estate-document-organization': {
    title: 'Estate & Document Organization',
    summary:
      'Your important documents — estate plans, deeds, policies, titles and account records — organized, current and findable by the right people at the right time.',
    metaDescription:
      'Estate and document organization and a secure family records vault. Know where everything is, and who can access it.',
    whatItIs: [
      'We build a well-structured record of your important documents and the information your family and advisors would need in an emergency.',
      'We set up and maintain a secure family records vault for your critical documents, agree who should have access, and keep it current as life changes. We do not draft legal documents; we work with your attorney.',
    ],
    whoItsFor: [
      'Families who have estate plans but are unsure where every document is',
      'Clients who want a clear, secure plan for “if something happens to me”',
      'Executors and trustees who need order brought to existing records',
    ],
    included: [
      'Inventory of key legal, property, insurance and financial documents',
      'Set-up and ongoing upkeep of a secure family records vault',
      'An access plan agreed with you and your attorney',
      'An emergency information summary for designated family members',
      'Annual review prompts for documents that need updating',
      'Coordination with your estate attorney on missing items',
    ],
    howItWorks: [
      { title: 'Inventory', body: 'We locate and catalogue what exists today — and note what is missing.' },
      { title: 'Organize', body: 'We set up your family records vault in a logical structure and agree who can see what.' },
      { title: 'Maintain', body: 'We keep records current and prompt reviews as circumstances change.' },
    ],
  },

  'insurance-review': {
    title: 'Insurance Review & Policy Management',
    summary:
      'A complete view of your coverage — homes, vehicles, collections, liability, life and health — with renewals tracked and gaps raised with your broker.',
    metaDescription:
      'Insurance review and policy management for complex households. Track renewals, organize policies and surface coverage gaps for your broker.',
    whatItIs: [
      'Affluent households often hold many policies with several carriers, each renewing on a different date. We gather them into one organized schedule and keep it current.',
      'We are not an insurance agency and do not sell policies. We help you and your broker see the whole picture so decisions are made deliberately.',
    ],
    whoItsFor: [
      'Owners of multiple properties, vehicles, boats or valuable collections',
      'Families whose coverage has not been reviewed since a major life change',
      'Clients who want renewals and premium payments handled reliably',
    ],
    included: [
      'A consolidated schedule of all policies, limits and renewal dates',
      'Renewal reminders and premium payment coordination',
      'Questions and potential gaps documented for your broker',
      'Support with claims paperwork and follow-up',
      'Appraisal and inventory record keeping for valuables',
      'Annual coverage review meeting with your broker',
    ],
    howItWorks: [
      { title: 'Gather', body: 'We collect every policy and declarations page into one place.' },
      { title: 'Review', body: 'We summarize coverage and list questions for your broker.' },
      { title: 'Manage', body: 'We track renewals, payments and claims on an ongoing basis.' },
    ],
  },

  'real-estate-property-finance': {
    title: 'Real Estate & Property Finance Coordination',
    summary:
      'The financial administration of your properties — mortgages, property taxes, HOA dues, managers and records — coordinated in one place.',
    metaDescription:
      'Real estate and property finance coordination for owners of multiple homes. Mortgages, property taxes, managers and records handled.',
    whatItIs: [
      'Each property brings its own lenders, tax authorities, associations, vendors and managers. We coordinate the financial side across all of them.',
      'We keep payment schedules, records and paperwork organized and act as a single point of contact for property managers and vendors when you would prefer not to be.',
    ],
    whoItsFor: [
      'Owners of primary, vacation and investment properties',
      'Families with residences in more than one state or country',
      'Clients with rental property who want clean, organized records',
    ],
    included: [
      'Mortgage, property tax and HOA payment coordination',
      'Property-level income and expense records',
      'Liaison with property managers and key vendors',
      'Tracking of assessments, appeals deadlines and escrow changes',
      'Organized records to support your CPA and attorney',
      'Support during refinancing and lender document requests',
    ],
    howItWorks: [
      { title: 'Profile', body: 'We build a financial profile for each property and its obligations.' },
      { title: 'Coordinate', body: 'We set schedules and become the point of contact you designate.' },
      { title: 'Report', body: 'You receive a clear view of each property’s costs and paperwork.' },
    ],
  },

  'major-purchase-concierge': {
    title: 'Major Purchase Concierge',
    summary:
      'Calm, organized support for significant acquisitions — homes, vehicles, art and yachts — from paperwork and funding logistics to insurance and closing.',
    metaDescription:
      'Major purchase concierge for homes, vehicles, art and yachts. Paperwork, funding logistics, insurance and closing coordinated discreetly.',
    whatItIs: [
      'Large purchases involve many moving parts: documentation, transfers, deadlines, insurance, registration and the advisors involved in each. We keep them coordinated.',
      'We do not negotiate on your behalf or advise on whether to buy. We make sure the administrative path from decision to ownership is smooth and nothing falls through.',
    ],
    whoItsFor: [
      'Buyers of second homes, aircraft, yachts, fine art or collector vehicles',
      'Clients purchasing across state lines or through entities',
      'Anyone who wants one organized point of contact through closing',
    ],
    included: [
      'A purchase timeline and checklist shared with your advisors',
      'Coordination of document requests and signatures',
      'Funding logistics planning with your bank and wealth manager',
      'Insurance coordination before possession',
      'Title, registration and ownership records organization',
      'Post-purchase setup: payments, storage, maintenance schedules',
    ],
    howItWorks: [
      { title: 'Prepare', body: 'We set out each step, deadline and party involved.' },
      { title: 'Coordinate', body: 'We manage paperwork and communication through to closing.' },
      { title: 'Settle in', body: 'We set up ongoing payments, records and insurance for the new asset.' },
    ],
  },

  'elder-family-financial-care': {
    title: 'Elder & Family Financial Care',
    summary:
      'Gentle, respectful support for aging parents and family members — bills, benefits, care costs, medical claims and paperwork — that helps them stay independent without placing the burden on their adult children.',
    metaDescription:
      'Elder financial care: support for aging parents with bills, fraud watch, medical claims and paperwork, preserving independence without burdening family.',
    whatItIs: [
      'When a parent or relative needs help with their finances, families often struggle with distance, time and difficult conversations. We step in carefully and with dignity.',
      'We manage day-to-day finances, watch for fraud and scams, flag unusual activity, sort out medical bills and keep designated family members informed — always within the authority that has been properly granted. Parents stay in charge of their own lives, and their children gain peace of mind instead of a second job.',
    ],
    whoItsFor: [
      'Adult children supporting a parent from a distance',
      'Families coordinating care costs among several siblings',
      'Individuals planning ahead for their own later years',
    ],
    included: [
      'Bill pay and account oversight for the family member',
      'Watching for fraud and scams, with unusual activity flagged promptly',
      'Organization of medical, care and benefit paperwork',
      'Medical bill and insurance claim follow-up',
      'Coordination with care providers on billing',
      'Regular updates to designated family members',
      'Coordination with the family’s attorney on authority documents',
    ],
    howItWorks: [
      { title: 'Listen', body: 'We meet with the family — and, where possible, the person we will support.' },
      { title: 'Establish', body: 'We confirm proper authority and agree how updates will be shared.' },
      { title: 'Care', body: 'We handle the day-to-day and keep everyone appropriately informed.' },
    ],
  },

  'medical-bill-claim-advocacy': {
    title: 'Medical Bill & Claim Advocacy',
    summary:
      'We check medical bills against what your insurer says you owe, catch errors and follow up with providers and insurers until each claim is resolved — so you are not the one on hold.',
    metaDescription:
      'Medical bill and insurance claim advocacy: bills checked against insurer statements, billing errors caught, claims and appeal paperwork followed through.',
    whatItIs: [
      'Medical billing is confusing even when everything goes right. Statements arrive from several providers, insurers explain benefits in their own language, and errors are common. We organize it all and make sure you pay only what you actually owe.',
      'With your written authorization, we speak with providers and insurers on your behalf, track every open claim and prepare appeal paperwork when a claim is denied. We do not give legal or medical advice and cannot guarantee the outcome of any claim or appeal.',
    ],
    whoItsFor: [
      'Families dealing with a hospital stay, surgery or ongoing treatment',
      'Aging parents receiving care from several providers',
      'Busy professionals with no time to dispute bills or wait on hold',
    ],
    included: [
      'Matching each medical bill against your insurer’s explanation of benefits',
      'Spotting duplicate charges, billing errors and out-of-network surprises',
      'Follow-up calls and letters with providers and insurers',
      'Tracking of every open claim through to resolution',
      'Preparation of appeal paperwork for denied claims',
      'Payment of confirmed balances under approval rules you set',
    ],
    howItWorks: [
      { title: 'Gather', body: 'We collect bills, insurance statements and the authorizations we need to act for you.' },
      { title: 'Review', body: 'We compare what was billed, covered and owed, and list anything that looks wrong.' },
      { title: 'Resolve', body: 'We follow up until each claim is settled, then pay only what is correctly due.' },
    ],
  },

  'life-transition-support': {
    title: 'Life Transition Support',
    summary:
      'Calm, step-by-step financial organization after the loss of a spouse, a divorce or an inheritance — when there is a great deal to handle and little energy to handle it.',
    metaDescription:
      'Life transition support after widowhood, divorce or inheritance: accounts inventoried, claims filed and paperwork organized step by step with your attorney.',
    whatItIs: [
      'Major life changes arrive with a wave of paperwork: accounts to locate, benefits and policies to claim, titles to change and deadlines that do not wait. It all lands at the moment you are least able to face it.',
      'We bring order gently and at your pace: a clear inventory, a step-by-step checklist and a calendar of what is due, coordinated with your attorney, CPA and wealth manager. We do not give legal, tax or investment advice; we make sure nothing is missed while you take the time you need.',
    ],
    whoItsFor: [
      'Surviving spouses taking over finances their partner used to manage',
      'Individuals separating their finances during or after a divorce',
      'Heirs and executors receiving or settling an inheritance',
    ],
    included: [
      'An inventory of accounts, policies, debts and recurring bills',
      'A step-by-step checklist and a calendar of deadlines',
      'Help filing life insurance, pension and benefit claims',
      'Coordination of retitling and beneficiary paperwork with your attorney',
      'Uninterrupted bill pay so nothing lapses during the transition',
      'Organized records for your attorney, CPA and wealth manager',
    ],
    howItWorks: [
      { title: 'Steady', body: 'We make sure essential bills are paid and nothing urgent is missed.' },
      { title: 'Inventory', body: 'We locate and list every account, policy and obligation.' },
      { title: 'Settle', body: 'We work through the checklist with your advisors, one step at a time.' },
    ],
  },

  'business-owner-executive-support': {
    title: 'Business Owner & Executive Financial Support',
    summary:
      'Personal financial administration designed around the realities of founders, owners and executives — complex compensation, entities and very little spare time.',
    metaDescription:
      'Financial support for business owners and executives: personal finances organized around equity, entities, travel and demanding schedules.',
    whatItIs: [
      'For owners and executives, personal and business finances tend to intertwine. We keep the personal side organized and the boundaries clear.',
      'We track equity events, deferred compensation deadlines, personal obligations and the paperwork that follows a busy career — and coordinate with your company’s finance team and your own advisors.',
    ],
    whoItsFor: [
      'Founders and owners of privately held businesses',
      'Executives with equity, deferred compensation or relocation packages',
      'Professionals whose schedule leaves little room for personal administration',
    ],
    included: [
      'Calendar of compensation events, elections and deadlines',
      'Clear separation and records of personal versus business expenses',
      'Personal bill pay and cash flow oversight',
      'Coordination with your company’s finance team and your CPA',
      'Organized records for owner distributions and reimbursements',
      'Executive-level reporting in a format you prefer',
    ],
    howItWorks: [
      { title: 'Discover', body: 'We understand your compensation, entities and existing advisors.' },
      { title: 'Structure', body: 'We set up clear processes, calendars and records.' },
      { title: 'Support', body: 'We run the personal side so you can focus on the business.' },
    ],
  },

  'advisor-coordination': {
    title: 'Coordination With Your Advisors',
    summary:
      'We work alongside your attorneys, CPAs and wealth managers — keeping information flowing, deadlines aligned and everyone working from the same facts.',
    metaDescription:
      'Coordination with your existing attorneys, CPAs and wealth managers. One organized point of contact keeping your advisory team aligned.',
    whatItIs: [
      'Most clients already have excellent advisors. What is often missing is someone to connect them — making sure the CPA knows what the attorney changed and the wealth manager knows about the upcoming tax payment.',
      'We do not replace your advisors or offer their advice. We make their work more effective and your life simpler.',
    ],
    whoItsFor: [
      'Families with several advisors who rarely speak to each other',
      'Clients tired of repeating the same information to different firms',
      'Anyone navigating an event that involves several advisors at once',
    ],
    included: [
      'A single, organized point of contact for your advisory team',
      'Shared calendar of key deadlines and review meetings',
      'Preparation of information requests and meeting agendas',
      'Follow-up on action items after advisor meetings',
      'Secure document sharing practices across firms',
      'An up-to-date directory of your advisors and their roles',
    ],
    howItWorks: [
      { title: 'Introduce', body: 'With your permission, we introduce ourselves to each advisor.' },
      { title: 'Align', body: 'We agree how information and documents will be shared.' },
      { title: 'Coordinate', body: 'We keep the team connected and follow through on next steps.' },
    ],
  },
};
