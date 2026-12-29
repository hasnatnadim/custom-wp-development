# Sunny Fintech

**Technology for the business behind every trade.**

The canonical preview is https://sunny-fintech.vercel.app/. A multi-page FinTech consultancy website for forex brokerage technology, implementation planning and business setup coordination. The application runs from the root of this repository.

## Application

- **Framework:** Next.js 16 App Router
- **UI:** React and TypeScript
- **Styling:** Tailwind CSS 4 plus a responsive custom design system
- **Motion:** native CSS transitions, IntersectionObserver reveals and pointer-driven 3D card tilt
- **Media:** locally stored original SVG illustrations in `public/media/`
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

## Contact form status

The Contact Us page currently provides a browser-side consultation brief builder. It copies the enquiry to the visitor's clipboard; it does **not** send email, store submissions or connect to a CRM. A secure server-side form endpoint and privacy/consent implementation are required before accepting live enquiries.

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
