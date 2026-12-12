# Test results

All results below were produced by actually running the commands/tests in a Linux sandbox with headless Chromium. The sandbox had **no general internet access**, so Google Fonts could not load (see Performance caveat). Nothing here measures real-world rankings or real-user Core Web Vitals.

## Build
- `yarn build` (craco build + automatic `postbuild` prerender): **Compiled successfully**, no warnings.
- Prerender output: 7 service pages + homepage head + `sitemap.xml`.
- Main JS bundle, gzipped: **135.06 kB before → 157.89 kB after** (+22.8 kB). CSS 10.99 → 11.41 kB.
  - Added: React Router (~43 KB raw), service-page content and components (~60 KB raw source).
  - Removed: unused TanStack Query provider (~22 KB raw).
- Frontend unit tests: none exist in the project. Backend contact API tests: **9 passed**.

## `yarn seo:check` (build/ output)
`Checked 8 routes, 56 internal links. All SEO checks passed.` It verifies, per route: exactly one `<title>`, description and canonical (all unique and correct); no `noindex`; `og:url`/`og:image` correct and the image file exists; JSON-LD parses and every `@id` reference resolves; exactly one `<h1>` and no skipped heading levels on prerendered pages; no `<img>` without `alt`; no links without accessible text; every internal link resolves to a built file with a trailing slash; no orphan pages; sitemap equals the route list; `robots.txt` has the sitemap line and doesn't block assets; favicon files exist and are non-empty.
Negative test: deliberately breaking a canonical and adding a second H1 made the script fail with exit code 1 (then restored).

Warnings/limits: the homepage has no static `<h1>` in the raw HTML (client-rendered; only the `<noscript>` has one).

## Browser tests (headless Chromium, served with Cloudflare-Pages-style routing)
| Check | Result |
|---|---|
| Direct load of each of the 7 pages | HTTP 200, one H1, one title/description/canonical, 1 JSON-LD block, **no console errors or hydration warnings** |
| `/ai-agents` (no trailing slash) | redirects to `/ai-agents/` |
| Unknown URL | HTTP **404** with the 404 page (`noindex`) |
| JavaScript disabled | page content, H1 and FAQ present (870 words on `/ai-agents/`) |
| Client-side navigation home → service → service → home | `<title>`, description, canonical, OG tags and JSON-LD update each time; no duplicate head tags; homepage head and JSON-LD restored on return |
| Hash CTAs from inner pages (`/#contact`) | navigate home and scroll to the contact section |
| Landing on an inner page, then going home | cinematic intro does **not** replay |
| Horizontal overflow (desktop 1366 / mobile 390) | none |
| Favicons, apple-touch-icon, og.png, sitemap.xml, robots.txt | all HTTP 200 with correct content types |
| Earlier cinematic-intro tests re-run | intro ends in ~2.8 s measured from page load (2.1 s animation + 0.32 s fade); skip works; reduced-motion skips it; scrolling resumes; no errors |

## Lighthouse (mobile emulation, simulated slow-4G throttling, local server, median of 3)
| Page | Perf | SEO | A11y | Best practices | LCP | TBT | CLS |
|---|---|---|---|---|---|---|---|
| `/` before (previous production build) | 89 | 100 | 100 | 96 | 3.66 s | 0 ms | 0 |
| `/` after | 88 | 100 | 100 | 96 | 3.90 s | 0 ms | 0 |
| `/ai-agents/` (new) | 84 | 100 | 100 | 96 | 4.43 s | 0 ms | 0 |
| `/erpnext-implementation/` (new) | 84 | 100 | 100 | 96 | 4.43 s | 0 ms | 0 |

**Caveats — please read:** (1) Google Fonts were unreachable in the sandbox, which stalls text rendering in the simulation; the LCP element on the new pages is plain text (the intro paragraph) with ~90 % "render delay", i.e. a font artefact, so the LCP values are almost certainly pessimistic. (2) The test server doesn't gzip. (3) One of three runs on one page failed (score 0) and was excluded by the median. **Re-measure with PageSpeed Insights after deploying.** The homepage change (-1 point, +0.24 s) is within normal run-to-run variation but is consistent with ~23 kB more JavaScript.

## Accessibility
Lighthouse accessibility audit: 100 on all tested pages. Also verified: semantic landmarks, breadcrumb `aria-current`, `<details>`-based FAQ and mobile menu are keyboard-operable, skip button is first tab stop during the intro, reduced motion respected. **Not done:** a manual screen-reader pass and a full manual colour-contrast review (only the automated Lighthouse/axe subset ran).

## Not tested
Real Google indexing/rendering (needs live URL + Search Console), real-user Core Web Vitals, Safari/Firefox (only Chromium), tablet-specific breakpoint screenshots (desktop 1366 and mobile 390 only), the Cloudflare deployment itself.
