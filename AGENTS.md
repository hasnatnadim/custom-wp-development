# Repository Development Instructions

This repository is maintained through GitHub as the primary development environment.

## Application architecture

- The Next.js application is located at the repository root.
- Use the Next.js App Router and TypeScript for application code.
- Prefer React Server Components; use Client Components only when browser state or event handling is required.
- Use Tailwind CSS 4 and the existing global stylesheet for styling.
- Keep components accessible, responsive, and production-conscious.

## GitHub-first workflow

- Make source and configuration changes directly through the repository and its branches or pull requests.
- Do not require a local checkout, local dependency installation, or local terminal workflow.
- Use the GitHub Actions workflow for dependency installation, linting, type checking, and production builds.
- Keep the npm lockfile committed and in sync with package.json.
- Review CI results before considering a change complete.

## Repository hygiene

- Do not commit node_modules, .next, build output, environment secrets, or local environment files.
- Avoid adding dependencies unless they provide clear value.
- Update package.json and the lockfile together whenever dependencies change.
