# Repository Instructions — Forex Broker Technology

## Working model
- The parent GitHub repository is the single source of truth.
- Do not require a local checkout, local dependency installation, or local terminal workflow from the user.
- Make source changes directly through GitHub-managed files, branches and commits.
- Use GitHub Actions for dependency installation, linting, type checking, build verification and any later automated tests.
- The Next.js App Router application is located at the repository root.

## Application conventions
- Use Next.js App Router, React and TypeScript.
- Prefer Server Components; use Client Components only for interactions, browser APIs or state.
- Keep all styles in Tailwind CSS 4 and the custom global stylesheet unless a clear component-specific reason exists.
- Keep page content and navigation catalogues in `lib/site-data.ts`.
- Use local media under `public/media/`; do not add third-party CDNs or animation libraries.
- Respect reduced-motion preferences and keyboard navigation.
- Keep the header shrink behaviour and the global navigation structure consistent across pages.
- All page routes should be discoverable through `generateStaticParams` when statically generated.

## Business and compliance copy
- Do not claim licences, regulatory approvals, banking relationships, PSP approval, liquidity contracts, execution performance, client counts or other business credentials unless the owner supplies verifiable evidence.
- Clearly distinguish technology coordination from regulated financial services, investment advice, legal advice, tax advice and compliance advice.
- Do not imply that company incorporation gives permission to conduct regulated activities.
- Never guarantee a regulator, bank, PSP or other third party will accept an application.
- Treat public reference-site copy as unverified until checked against the actual business site and owner-approved catalogue.

## Code quality
- Do not commit secrets, environment files, build output, `node_modules` or `.next`.
- Keep `package.json` and the dependency lockfile in sync when dependencies change.
- Before completion, review GitHub Actions results for lint, TypeScript and production build checks.
