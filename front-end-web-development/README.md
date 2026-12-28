# Front-End Web Development

A modern front-end application workspace powered by **Next.js 16**, **React**, **TypeScript**, and **Tailwind CSS 4**.

The npm package name and directory slug are `front-end-web-development`; the project display name is **Front-End Web Development**.

## Requirements

- Node.js 22.13.0 or newer
- npm 10 or newer

## Getting started

From this directory:

```bash
npm install
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000).

## Available scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the local development server with Turbopack |
| `npm run build` | Create an optimized production build |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run the TypeScript compiler without emitting files |

## Project structure

```text
front-end-web-development/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── public/
├── .gitignore
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── postcss.config.mjs
└── tsconfig.json
```

## Notes

- Uses the Next.js App Router.
- Tailwind CSS 4 is configured through the official PostCSS integration.
- The project is kept in its own directory so the repository can continue to host WordPress themes, plugins, and other development projects independently.
- Run `npm install` in this directory to generate the local `package-lock.json` and install dependencies. Do not commit `node_modules` or build output.
