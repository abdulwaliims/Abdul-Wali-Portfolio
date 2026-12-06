# Final pre-publishing QA report

## Latest content-improvement verification

Completed after the owner requested the CGPA, Python Programmer title, richer project descriptions, photo placeholder and optional certificate links:

- `npm --prefix artifacts/portfolio run build`: passed.
- Portfolio TypeScript check: passed.
- Rendered-state assertions: exact hero title, CGPA, 5th Semester, honest placeholder, all six unchanged project destinations and correct email links passed.
- Certificate fixtures (in memory only, never saved to the website): the action rendered with a configured HTTP(S) verification URL and stayed hidden with null, empty or unsafe-scheme values. Actual certification URLs remain null.
- Photo replacement markup: a configured local path renders an image with the intended alt text. No actual photo was supplied, so current UI remains an explicitly labelled icon placeholder.
- External HTTP checks: supplied GitHub profile, immigration repository, OIBSIP repository and LinkedIn URL each returned HTTP 200.
- Served CV SHA-256 matched the original PDF; browser download-link click left the page unchanged. OS-level file saving was not observable.
- Browser checked the updated hero, About placeholder, CGPA, six project cards, certification actions, email destinations and disconnected-form notice.
- Browser recorded the correct `mailto:` click using a capture listener that prevented external navigation. Default OS mail-client launch was not tested.
- Viewports 375 / 768 / 1440 had document/body scroll widths of 360 / 753 / 1425 respectively, matching available client widths with the vertical scrollbar. Programmatic scans found no visible text outside the viewport.
- Mobile/tablet/desktop hero screenshots and mobile About/Education screenshots were inspected. The browser did not visually scroll every section at every width; whole-document checks were programmatic plus spot screenshots.
- Desktop About and mobile Education navigation worked, and a keyboard-focused link showed a visible cyan outline. This was not another full navigation/tab-order suite.
- No portfolio browser errors were captured.
- Minor remaining decorative observation: the mobile code illustration has a small glyph overlap; no text-content overflow or blocking interaction issue was found.

Photo-replacement and certificate-link setup instructions are in the README. No real photo or verification URLs were supplied, so neither was invented.

## Result

The portfolio passed the full-page browser review and the targeted confirmations of the issues fixed during QA. No blocking application defect remains in the tested flows. The original visual design, six navigation labels, content and project destinations were preserved.

The supplied CV is included unchanged at `public/cv/AbdulWali_CV.pdf`. Publishing was not performed.

## Executed checks

| Check | Result | Evidence / scope |
| --- | --- | --- |
| Entire page | PASS | Scrolled from Home through About, Skills, Projects, Education, Certifications, GitHub, Contact and Footer. All sections rendered. |
| Header navigation | PASS | Clicked all six targets; correct sections landed 80px beneath the fixed header with the correct active indication. |
| Footer navigation | PASS | Individually clicked all six footer anchors at 375px; correct hashes, scroll destinations and active states. |
| Hero and logo | PASS | View My Projects, Contact Me, logo and skip link reached their expected targets. |
| Project cards | PASS | All six rendered; each GitHub action opened its exact supplied destination in a new tab with `noopener noreferrer`. Immigration card hover lifted 6px. |
| GitHub section | PASS | Clicked profile and both featured repository actions; new tabs opened the expected profile/repository URLs. |
| Social / contact links | PASS WITH LIMIT | GitHub opened correctly. LinkedIn opened its supplied URL and redirected to its sign-up wall. Email `mailto:` destinations were verified without opening an external mail client or sending anything. |
| Mobile menu | PASS | Open and close toggle, section selection, Escape, Enter, tab order, focus styles and `aria-expanded`. Selecting About by keyboard focuses its section; Escape from a focused menu link returns focus to the hamburger. |
| Empty contact form | PASS | Four required-field errors, `aria-invalid`, focus moved to Full Name. |
| Invalid email | PASS | `qa@example` produced the email-specific error and focused the email field. |
| Valid contact input | PASS | Explicitly stated that input passed validation but was not sent. Retained input, made zero new network requests and showed no fake delivery success. |
| Form notice | PASS | Exact visible text: “Form is not yet connected to an email service.” |
| Keyboard / focus | PASS | Skip link first, actual focus to MAIN on activation; nav/hero/form/footer focus sequence and visible indicators; mobile menu keyboard activation and focus restoration. |
| Contact hover | PASS | Email contact card border changed to indigo and arrow to cyan. |
| Back to top | PASS | Scroll to zero, URL changed to `#home`, hero title focused and Home active. |
| CV available | PASS WITH LIMIT | HEAD and GET returned HTTP 200, `application/pdf`, 339350 bytes and `%PDF-` signature. Enabled anchor had the expected download filename. Click caused no navigation/new tab. OS-level file save could not be observed. |
| CV absent | PASS IN SIMULATION | Browser-only fetch shim supplied HTML-200 and 404 responses for the availability HEAD probe. Button became `aria-disabled`, had no link, showed tooltip on hover/keyboard focus, and did nothing on click/Enter. Removed shim restored real-PDF availability. No shipped file was removed. |
| Browser console | PASS | No portfolio-origin page errors. Vite connection/reconnection messages and React DevTools notice only. Third-party LinkedIn scripts logged warnings/errors in its separate tab. |
| Fresh production build | PASS | `npm --prefix artifacts/portfolio run build` succeeded after the final code fixes. |
| TypeScript | PASS | `pnpm --filter @workspace/portfolio run typecheck` succeeded after the final code fixes. |
| Original CV integrity | PASS | Byte comparison matched uploaded PDF, public PDF and final build PDF. |

### Full-page horizontal-overflow measurements

The tester scrolled the entire page at all three requested widths, inspected text/layout and checked offscreen elements despite `body { overflow-x: hidden }`. Offscreen boxes were decorative shapes/SVGs, not user-facing text.

| Requested viewport | innerWidth | clientWidth | document scrollWidth | body scrollWidth | Result |
| --- | ---: | ---: | ---: | ---: | --- |
| Mobile | 375 | 360 | 360 | 360 | PASS |
| Tablet | 768 | 753 | 753 | 753 | PASS |
| Desktop | 1440 | 1425 | 1425 | 1425 | PASS |

The 15px difference is the testing browser's vertical scrollbar. After fixing the small decorative code text, the 375px code line measured 235px visible / 235px scroll width and its `pre` measured 267px / 267px.

## Issues found and corrected

1. Skip link moved the reading position but left DOM focus on BODY. Added a programmatically focusable main landmark; browser confirmation now focuses MAIN.
2. Back to top left a stale URL hash. It now updates to `#home`; browser confirmation passed.
3. The first decorative code line clipped at 375px. Reduced only the narrow-screen illustration text; browser width measurements now fit.
4. Education incorrectly remained active while reading Certifications/GitHub. Active-section tracking now recognizes all sections while preserving the original six menu items; browser confirmation showed no false active link.
5. Keyboard menu selection could leave focus on BODY. It now focuses the selected section; Escape restores focus to the toggle. Both behaviors passed the targeted browser confirmation.
6. The decorative terminal chip could cover code text. Repositioned only that chip below the editor text; desktop screenshot showed it below the panel.

## Email consistency update

The owner supplied a new professional email after the QA review. The shared portfolio contact address has been updated, covering the Contact section, footer, all mailto links and the form's not-sent message. The supplied CV already contains that same address, so its bytes and formatting were left unchanged.

## Limits and checks not claimed

- OS-level PDF save dialogs/download folders are not observable with this browser tool. File serving, bytes, PDF signature, download link attributes and click behavior were verified instead.
- Missing-PDF behavior was tested with a browser-only HEAD-response simulation, not physical file removal or genuine network interception.
- LinkedIn sign-in and external mail-client behavior were intentionally not exercised.
- GitHub destinations were opened and checked for their expected URLs/titles; this is not an audit of the repositories' source code.
- This was a development-preview browser test, not a test of a published production deployment.
- Tests used the automated browser, not physical iOS/Android devices or multiple browser engines.
- Screenshots document selected states, not every section at every width. Entire-page scrolling and overflow measurements covered all three widths.

## Supporting screenshot references

- Valid form not-sent status: `lfs2dh`
- Invalid email: `dtmrtd`
- Mobile footer: `713590`
- Tablet lower-page form/footer: `3nr1za`
- Missing CV hover/focus simulation: `prur1k`, `fzurz2`
- Correct GitHub section active state: `h0awa3`
- Keyboard mobile-menu focus/selection: `rfq0o0`, `59wsr1`, `ettsyh`
- GitHub profile/repository actions: `38ppko`, `l34lp0`

These identifiers refer to screenshots from the QA browser session.
