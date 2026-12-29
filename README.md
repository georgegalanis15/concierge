# METRON Private Services — marketing website

A bilingual (English / Spanish) marketing site for a private financial concierge firm.
Built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**, **next-intl** for translations and **zod** for form validation.
No paid or sign-up APIs are used.

- English lives at `/` (e.g. `/services`), Spanish at `/es` (e.g. `/es/services`). The language toggle in the header keeps you on the same page.
- Every page is pre-rendered to static HTML at build time. The only server code is the contact form handler (`/api/contact`), which runs as a small serverless function on Vercel or Netlify.

---

## 1. Setup

You need **Node.js 20.9 or newer** (install the LTS version from https://nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:3000 (Spanish: http://localhost:3000/es).

Optional: copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL` to your real domain. (On Vercel you can skip it: see section 4.)

| Command             | What it does                         |
| ------------------- | ------------------------------------ |
| `npm run dev`       | Local development server             |
| `npm run build`     | Production build (also type-checks)  |
| `npm run start`     | Serve the production build locally   |
| `npm run lint`      | ESLint                               |
| `npm run typecheck` | TypeScript check only                |

---

## 2. Editing content

All editable content lives in **`/content`** — you never need to touch the components.

```
content/
  site.ts            Brand name, email, phone, and the "show review markers" switch
  services.ts        Service order, icons and "related services" (shared by both languages)
  types.ts           The shape every content file must follow (and the list of service slugs)
  en/                English
    services.ts        Text for each service page
    company.ts         Philosophy, values, who we serve (with linked services), trust points, footer disclaimer, hours, location
    partners.ts        For Professionals page (/partners): referral partner types and how we work with them
    faqs.ts            FAQ groups and questions (featured: true → shown on the home page)
    people.ts          Team bios and testimonials (placeholders, not shown on the site at the moment)
    engagement.ts      Engagement tiers (Essential / Private) and the 4-step process
    legal.ts           Privacy Policy, Terms of Use, Disclosures (placeholders)
  es/                Spanish — same files, same structure
messages/
  en.json, es.json   Short interface text: navigation, headings, buttons, form labels, page titles/descriptions
```

**Tips**

- Edit the English file and the Spanish file together. TypeScript will refuse to build if one language is missing a field or a service, so it is hard to forget one.
- **Adding a service:** add its slug to `serviceSlugs` in `content/types.ts`, add an entry in `content/services.ts`, then add its text in `content/en/services.ts` and `content/es/services.ts`. A new page appears at `/services/<slug>` automatically, and it is added to the sitemap, footer and contact form.
- **Review markers:** `showReviewMarkers` in `content/site.ts` is now `false`, so the footer disclaimer no longer shows the "Draft — for review" label. Set it to `true` to bring the label back. (Legal pages always show their attorney-review banner until you remove it in `components/sections/LegalPage.tsx`.)

---

## 3. Connecting an email provider

The form posts to `app/api/contact/route.ts`. It validates with the same zod schema as the browser (`lib/contact-schema.ts`), drops honeypot spam, and **currently just logs the enquiry to the server console** (your terminal locally, or your host's function logs).

To receive enquiries by email:

1. Pick a provider (e.g. Resend, Postmark, SendGrid). **These require an account and an API key.**
2. Install its SDK, e.g. `npm install resend`.
3. In `app/api/contact/route.ts`, find the block marked **`EMAIL PROVIDER — PLUG IN HERE`** inside `deliverEnquiry()` and follow the commented example.
4. Add the keys as environment variables (see `.env.example`) in `.env.local` locally and in your host's dashboard — never commit them.
5. Consider removing the `console.log` once email works, so enquiries are not stored in hosting logs.

The form deliberately never asks for account numbers, SSNs or balances, and it rejects messages that appear to contain them.

---

## 4. Deploying

### Vercel (recommended)

1. Push this folder to a GitHub repository.
2. In Vercel: **Add New → Project → Import** the repository. The framework preset is detected as **Next.js**; leave the build settings at their defaults.
3. Optional: under **Environment Variables**, add `NEXT_PUBLIC_SITE_URL` = `https://your-domain.com`. If you leave it out, the site uses the production domain Vercel provides automatically (`VERCEL_PROJECT_PRODUCTION_URL`): your custom domain once you add one, otherwise the `*.vercel.app` address.
4. Deploy. Every push to the main branch redeploys automatically.

### Netlify

1. **Add new site → Import an existing project** and pick the repository.
2. Netlify detects Next.js automatically (build command `npm run build`). Add `NEXT_PUBLIC_SITE_URL` under environment variables.

---

## 5. SEO, accessibility and performance

- Per-page titles, descriptions, canonical URLs and `hreflang` alternates (`lib/seo.ts`).
- Open Graph / Twitter tags with a generated sharing image per language (`app/api/og/[locale]/route.tsx`).
- `sitemap.xml` (`app/sitemap.ts`) and `robots.txt` (`app/robots.ts`), both using the site URL from `lib/seo.ts` (`NEXT_PUBLIC_SITE_URL`, or Vercel's production domain when that is not set).
- JSON-LD: Organization on every page, Service on each service page (`lib/jsonld.ts`).
- Fonts (Instrument Serif for headings and the logo, Inter for body text) are self-hosted via `next/font`; imagery is inline SVG, so there are no heavy image downloads.
- Logo (the Arch): `components/layout/Logo.tsx` (header and footer), `app/icon.svg` (favicon), `app/apple-icon.tsx` (iOS home screen), and `public/brand/` (logo and mark as SVG with the lettering outlined, in navy for light backgrounds and `-reversed` for dark ones). Use the `public/brand/` files for print, email signatures and documents.
- Semantic HTML, skip link, visible focus states, keyboard-accessible menu and accordions (native `<details>`), labelled form fields with linked error messages, and AA colour contrast.
- Motion is limited to soft fades and is switched off for visitors who prefer reduced motion.

---

## 6. Placeholders to replace before launch

- [ ] `content/site.ts`: email address and phone number
- [ ] `content/*/company.ts`: hours, an optional `credentials` line (real memberships, background checks, bonding, insurance; hidden until you add it), and confirm every trust statement matches your actual practices
- [ ] `content/*/partners.ts`: confirm the For Professionals page reflects how you will actually work with referral partners (including "we neither pay nor accept referral fees")
- [ ] Service claims to back up with real processes before launch: the secure family records vault (which provider), vendor negotiation, household payroll provider, and written authorizations for medical claim advocacy
- [ ] Footer disclaimer wording (`content/*/company.ts` → `disclaimer`): **for your review**
- [ ] Team (About page) and client testimonials (home page) sections have been removed. To bring them back with real, approved content, fill in `content/*/people.ts` and restore the sections from git history
- [ ] `content/*/legal.ts`: all legal text: **for attorney review**
- [ ] Site URL: on Vercel it follows your production domain automatically (currently https://metronpfs.vercel.app); elsewhere set `NEXT_PUBLIC_SITE_URL`
- [ ] Spanish copy reviewed by a native speaker
- [ ] Email provider connected (section 3)
- [ ] Trademark clearance for the name "METRON" by a trademark attorney before launch (a first-pass USPTO search in Dec 2026 found about 12 live METRON marks, all in software, industrial and other non-financial fields, none for financial or business services), plus domain and state business-name checks
