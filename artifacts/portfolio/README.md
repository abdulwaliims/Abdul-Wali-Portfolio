# Abdul Wali — Developer Portfolio

A responsive, frontend-only professional portfolio for Abdul Wali, a Software Engineering student at IMSciences and Flutter developer. Built from supplied academic and personal information without fabricated employment, statistics, awards, or live demos.

## Features

- Sticky navigation, active section indication, mobile menu and smooth anchor scrolling.
- Custom CSS/SVG code-editor hero and six illustrated project cards.
- About, categorized skills, education timeline, certifications and GitHub links.
- Accessible, client-validated contact form that **does not send email**.
- Download of the supplied original CV, with a safe disabled state if the PDF is removed.
- Subtle Framer Motion animations with reduced-motion support.
- Semantic landmarks, labelled inputs, keyboard focus styles, skip link and SVG favicon.
- Static title, description, Open Graph and Twitter metadata.

## Technology

Vite 6, React 18, TypeScript, Tailwind CSS 3, Framer Motion and Lucide React. Inter and Space Grotesk load from Google Fonts with local fallbacks; JetBrains Mono is used for code labels. There is no backend, database, authentication, GitHub API, image service, or required API key.

## Structure

```text
portfolio/
├── public/
│   ├── cv/                 # Original supplied AbdulWali_CV.pdf
│   └── favicon.svg
├── src/
│   ├── components/         # Shared navigation, links, illustrations and controls
│   ├── data/portfolio.ts   # Profile, skills, projects and education
│   ├── hooks/              # Active navigation and PDF availability
│   ├── sections/           # Individual page sections
│   ├── App.tsx
│   ├── main.tsx
│   └── index.css
├── index.html
├── postcss.config.js
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Develop in this Replit project

The project uses pnpm workspaces. From the repository root:

```sh
pnpm install
pnpm --filter @workspace/portfolio run typecheck
pnpm --filter @workspace/portfolio run build
```

Use the portfolio's Run workflow for the live preview. The managed workflow supplies its port and base path. No API server is needed for the portfolio.

## Standalone installation and local development

The `artifacts/portfolio` directory is also a self-contained application. Copy that directory outside the workspace, open a terminal inside it, and use Node.js 22 or newer:

```sh
npm install
npm run dev
```

Vite defaults to port 5173. Follow the local URL printed in the terminal.

### Production build

```sh
npm run typecheck
npm run build
npm run serve
```

Build output is `dist/public`. `serve` previews that output locally; it is not needed for static hosting. If deploying beneath a URL prefix, set `BASE_PATH` during the build. The registered Replit site uses `/`.

## Publishing on Replit

1. Review the running portfolio in Preview.
2. Open **Publish** and select the portfolio application.
3. This is a static application: its registered build command is `pnpm --filter @workspace/portfolio run build`, and the public directory is `artifacts/portfolio/dist/public` relative to the repository root.
4. Review publishing settings, then click **Publish**. Replit builds and hosts the static output.
5. Open the resulting public URL and check navigation, social links, fonts and the CV.

No secrets or email service are needed to publish. The existing API server and mockup sandbox are unrelated scaffolding and are not dependencies of this site. No production URL is assumed in the source. After publishing, use the verified public URL when adding canonical URLs, `og:url`, or a sitemap.

If deploying the extracted standalone directory instead, use `npm run build` and public directory `dist/public`.

## Supplied CV and future replacements

The original uploaded CV is included unchanged as `public/cv/AbdulWali_CV.pdf`. The download button enables when the server confirms the PDF is available.

1. Upload your actual CV PDF to `public/cv/AbdulWali_CV.pdf` inside this app.
2. Keep the capitalization exactly as shown.
3. Refresh the preview. The download button checks that `/cv/AbdulWali_CV.pdf` responds successfully with a PDF content type before enabling.
4. Publish again to include the PDF on the live site.

The browser download URL at the root is `/cv/AbdulWali_CV.pdf`. Missing files served as the HTML fallback do not activate the button. No placeholder CV is generated.

## Contact form and future EmailJS integration

The visible notice is intentional:

> Form is not yet connected to an email service.

Required-field and email validation runs in the browser. A valid submission does not make any network request or claim delivery; the visitor is directed to the email link instead.

The integration point is commented in `src/sections/Contact.tsx`. To connect it later:

1. Choose an email provider and set up an email template with `from_name`, `reply_to`, `subject` and `message`.
2. Install EmailJS with `pnpm --filter @workspace/portfolio add @emailjs/browser` (or `npm install @emailjs/browser` in a standalone copy).
3. Configure `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` and `VITE_EMAILJS_PUBLIC_KEY` through environment settings.
4. Replace the commented integration point with an awaited `emailjs.send` call and explicit pending, success and failure states.
5. Update the disconnected notice only once the service genuinely works. Show delivery confirmation only after the provider accepts the request.
6. Enable provider-side origin restrictions and abuse protection.

All `VITE_` variables are public in browser bundles. Only EmailJS's intended public key belongs there; never add private credentials to browser code or commit environment files. EmailJS is optional and is not currently installed.

## Content and links

Edit `src/data/portfolio.ts` for the profile and project information. Project links intentionally follow these rules:

- Immigration system → `https://github.com/abdulwaliims/country-immigration-system`
- Android to-do, calculator and quiz → `https://github.com/abdulwaliims/OIBSIP`
- WhatsApp UI and Flutter Calculator UI → `https://github.com/abdulwaliims`

External web links open in a new tab with `noopener noreferrer`. Email uses `mailto:`. Do not replace these with invented repositories or demo links.

### Replace the profile-photo placeholder

The About section deliberately shows a labelled icon placeholder, not a generated or stock photograph.

1. Add your actual photo to `public/profile/abdul-wali.jpg` (or another filename).
2. Set `profilePhoto.src` in `src/data/portfolio.ts` to `profile/abdul-wali.jpg` without the `public/` prefix.
3. Keep or update its descriptive `alt` text, refresh the preview, then republish.

The existing frame crops the image with `object-fit: cover` without changing the surrounding layout. Leave `src: null` to retain the placeholder. If a configured file fails to load, the card explicitly shows that the photo could not be loaded.

### Add certificate verification links

Each certification has a `verificationUrl` field in `src/data/portfolio.ts`, initially `null`. Replace it only with the actual provider-issued HTTP(S) verification URL. A verification action renders only when a nonempty HTTP(S) URL is configured; no placeholder button, fabricated credential or certificate ID is shown.

## Export and source-code backup to GitHub

For the entire Replit repository, use the Git/version-control panel to connect a GitHub repository, review changes, commit, and push. Publishing a website is separate from pushing its source.

For a standalone portfolio repository, copy this application directory (including dotfiles) and commit it:

```sh
git init
git add .
git commit -m "Add Abdul Wali portfolio"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```

Replace `YOUR_GITHUB_REPOSITORY_URL` with the actual empty repository you create. Authenticate using GitHub's supported flow, not credentials in source code. Keep `node_modules`, `dist` and environment files out of Git. Retain the package lockfile generated by your chosen package manager for repeatable installs.

## Verification

Run `npm run typecheck` and `npm run build` in a standalone copy (or the pnpm equivalents above). Before a real launch, review the mobile menu, all six project links, keyboard traversal, invalid and valid contact input, and CV state. Target viewport widths are 375px, 768px and 1440px; check the entire page for overflow, not only the hero. Refer to the delivery report for checks actually performed.
