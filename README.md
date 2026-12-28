# Custom WordPress Development

A GitHub-first development workspace for custom WordPress themes, plugins, and modern front-end applications.

The repository root is the **Next.js application workspace**. The current front-end project is titled **Front-End Web Development**.

## Technology stack

- Next.js 16.5.3 (App Router)
- React 19.3.1
- TypeScript
- Tailwind CSS 4
- ESLint

## GitHub-first development

All project source and configuration are maintained directly in this repository. GitHub Actions installs dependencies and runs the automated quality checks; no local development environment is required for the repository workflow.

On pushes to `main`, pull requests, and manual workflow dispatches, the CI workflow:

1. Sets up Node.js 22.
2. Generates the npm lockfile when it is missing or out of date.
3. Commits lockfile updates to `main` when appropriate.
4. Installs the locked dependencies with `npm ci`.
5. Runs ESLint, TypeScript checks, and a production build.

See [the GitHub Actions workflow](.github/workflows/nextjs-ci.yml) for the authoritative pipeline.

## Repository structure

```text
custom-wp-development/
├── .github/
│   └── workflows/
│       └── nextjs-ci.yml
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── AGENTS.md
├── .gitignore
├── .nvmrc
├── eslint.config.mjs
├── next-env.d.ts
├── next.config.ts
├── package.json
├── postcss.config.mjs
├── tsconfig.json
└── README.md
```

## Project identity

- Repository: `hasnatnadim/custom-wp-development`
- Application display name: **Front-End Web Development**
- npm package name: `custom-wp-development`
- Application root: repository root
