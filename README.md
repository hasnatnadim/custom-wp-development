# Sunny Fintech

**Technology for the business behind every trade.**

The canonical preview is https://sunny-fintech.vercel.app/. A multi-page FinTech consultancy website for forex brokerage technology, implementation planning and business setup coordination. The application runs from the root of this repository.

## Application

- **Framework:** Next.js 16 App Router
- **UI:** React and TypeScript, with Font Awesome 7 Free Solid icons
- **Styling:** Tailwind CSS 4 plus a responsive custom design system
- **Motion:** restrained CSS transitions and IntersectionObserver reveals; no 3D card effects
- **Media:** service-matched professional photography from Unsplash, descriptive alternative text and Next.js image optimization; the old SVG illustration set has been removed.
- **Navigation:** Home, About, Services, Solutions, Company Formation, News & Updates, FAQs and Contact Us

## Page catalogue

- **About:** About Us, Why Choose Us
- **Services:** Trading Platform Setup; White Label & Grey Label; Forex CRM & Client Portal; Liquidity & Bridge Integration; Broker Websites & Mobile Apps
- **Solutions:** Turnkey Brokerage Launch; Back Office & Operations; Payments, KYC & Onboarding; Risk & Dealing Technology; IB, Affiliate & Copy Trading
- **Company Formation:** Jurisdiction & Structure Planning; Company Incorporation; Licensing & Regulatory Support; Banking & PSP Readiness; Corporate & Compliance Documents
- **Other pages:** News & Updates, FAQs and Contact Us

Each service, solution and formation workstream has a dedicated route generated from the central catalogue in `lib/site-data.ts`.

## GitHub-first development and CI

This project is maintained through GitHub. No local development environment is required for the intended workflow.

The workflow in `.github/workflows/nextjs-ci.yml` downloads the source archive through GitHub's API (rather than cloning the repository), sets up Node.js 22, generates or refreshes `package-lock.json`, persists lockfile changes to `main` through GitHub's Contents API, installs with `npm ci`, and runs:

1. ESLint
2. TypeScript validation
3. A production Next.js build

The archive approach is deliberate because this repository uses GitHub's SHA-256 object format, which is not compatible with the standard SHA-1 checkout flow used by the previous workflow. Lockfile-only commits use GitHub's `[skip ci]` marker to avoid a redundant build.

## Contact form delivery

The Contact Us form now posts to `/api/contact` and sends an enquiry email through the Resend API. No third-party npm package is required. Configure these Vercel Project Environment Variables before accepting live enquiries:

- `RESEND_API_KEY` — Resend API key (keep this secret; never use a `NEXT_PUBLIC_` prefix).
- `CONTACT_INBOX` — the real Sunny Fintech inbox that should receive enquiries.
- `CONTACT_FROM` — a sender identity verified in the Resend account, for example `Sunny Fintech <enquiries@your-verified-domain>`.

Add the variables to the Vercel project for **Production** and **Preview**, then redeploy. The endpoint validates fields, bounds input sizes, checks the required consent flag, uses a hidden honeypot field, escapes HTML email content and returns an explicit setup error when mail credentials are missing. It does not persist enquiry data in a database or claim that an email was sent when the provider is not configured. Add a durable rate-limit or CAPTCHA service before a high-volume public launch, and publish a privacy notice approved by the business owner.

## Legal-page status

The website now includes provisional `/privacy-policy` and `/terms-of-use` pages. They describe the current form flow, the absence of website-side database storage, the configured Resend email delivery path, the informational nature of the consultancy site and the limits of third-party outcomes. These pages contain explicit placeholders for the legal operator, privacy contact, retention schedule, effective date and governing law. They are **drafts, not approved legal advice**; complete the placeholders and have qualified counsel review them against the actual business, contracts and jurisdictions before public launch.

## Image sources

Service, solution and company-formation photography is served from the Unsplash CDN. Selected source examples include a free-to-use trading workstation photo and free-to-use data-centre and professional meeting photos. The Unsplash License permits broad reuse; please retain original image credits where available and replace any image before launch if the business requires an exclusive or owned media library.

## Important business scope notes

Service content is an editable website draft based on broad brokerage-technology categories. The public `sunny-fintech.vercel.app` reference site is the current canonical preview domain. Service copy remains an editable draft and should be checked against the owner's approved service catalogue before launch.

Company formation, licensing, tax, regulatory, banking and payment-provider decisions are jurisdiction- and provider-specific. This website describes project coordination only, not legal, tax, regulatory or investment advice. No licence, bank account, PSP approval or other third-party outcome is promised.

## Repository structure

```text
custom-wp-development/
├── .github/workflows/nextjs-ci.yml
├── app/
│   ├── [...slug]/page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
├── lib/site-data.ts
├── public/media/
├── AGENTS.md
├── package.json
└── README.md
```
