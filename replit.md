# Abdul Wali Portfolio

A frontend-only professional portfolio showcasing Abdul Wali's software engineering studies, Flutter interests, academic projects and contact details.

## Run & Operate

- Main application: `artifacts/portfolio`, registered at `/`.
- Start the managed `artifacts/portfolio: web` workflow for Preview.
- `pnpm --filter @workspace/portfolio run typecheck`
- `pnpm --filter @workspace/portfolio run build`
- Documentation: `artifacts/portfolio/README.md`.

## Product constraints

- Preserve the existing dark indigo/cyan visual design, layout, animations and responsiveness; make scoped changes rather than redesigning.
- Use React 18, Vite, TypeScript, Tailwind CSS v3, Framer Motion and Lucide.
- No backend, GitHub API, paid service or external image dependency is needed.
- Use only supplied professional information; never fabricate experience, achievements, statistics or repositories.
- Keep all six projects and their explicitly supplied destination links.
- Contact form is client-validation only; retain the exact visible disconnected-service notice and never claim an email was sent.
- Do not generate a CV. Keep download disabled until the actual PDF is supplied.

## Structure

- `artifacts/portfolio/src/data/portfolio.ts`: manually configured portfolio content.
- `artifacts/portfolio/src/sections`: page sections.
- `artifacts/portfolio/src/components`: reusable UI and CSS/SVG illustrations.
- `artifacts/portfolio/public/cv`: location for the actual CV PDF.
- Other workspace API/database packages and mockup sandbox are starter scaffolding, not dependencies of this site.

## Publishing

The portfolio is registered as a static site with its build output in `artifacts/portfolio/dist/public`. Publishing is user initiated. Read the application README for standalone npm commands, CV upload, optional future EmailJS integration and GitHub source backup.
