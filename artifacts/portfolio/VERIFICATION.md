# Delivery verification

## Passed

- Portfolio TypeScript check (`pnpm --filter @workspace/portfolio run typecheck`).
- Standalone `npm install` in a temporary extracted copy outside the pnpm workspace.
- Standalone `npm run build`.
- Workspace production build (`PORT=21113 BASE_PATH=/ pnpm --filter @workspace/portfolio run build`).
- Running preview returned HTTP 200.
- Visual screenshots of the first viewport at **375px, 768px and 1440px**; no visible horizontal clipping in those views.
- Browser logs returned with those screenshots contained no runtime errors.
- Six validation cases executed against the actual contact validation function: valid input, empty fields, invalid email, whitespace message, whitespace subject, and trimmed email.
- Source assertions confirmed all six exact project URL mappings, internal navigation anchor targets, the exact disconnected form notice and external-link security attributes.
- HTTP checks followed redirects and returned 200 for the supplied GitHub profile, immigration repository, OIBSIP repository and LinkedIn URL. This confirms HTTP reachability, not access permissions for every visitor.
- Missing CV URL returned the host's HTML fallback, not a PDF. The availability hook rejects that response, and screenshots show the download control unavailable.

## Not performed

- No automated end-to-end browser interaction run.
- No claim that every button was clicked, the mobile menu was opened, every form interaction was exercised, or keyboard navigation was traversed in a browser.
- Screenshots at the requested widths covered the opening content, not the entire scrollable page. Lower-page grids and full-document horizontal overflow were reviewed in code, not measured in an interactive browser.
- No real email delivery, since no service is connected.
- No positive PDF download test, since the real CV has not been supplied.
- No production deployment or production-domain check; publishing remains user initiated.

## Build size

The workspace build produced approximately 316 KB JavaScript (99.5 KB gzip), 34.7 KB CSS (7.0 KB gzip), and 2 KB HTML. These are build sizes, not measured loading-time scores.
