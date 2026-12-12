# Cengen AI — SEO Audit

Audit of the repository at commit `ef36aba` (after the earlier metadata, intro and copy fixes), done before the changes described in `SEO_IMPLEMENTATION_REPORT.md`. Everything below was checked in the actual code/build, not assumed.

Severity: **Critical** (blocks visibility or is plainly broken) · **High** · **Medium** · **Low**.
Status: ✅ fixed in this pass · 🟡 partly addressed · ⏳ not done / needs owner action.

## 1. Existing strengths
- Unique, relevant homepage title and description; one canonical (`https://cengenai.in/`); full Open Graph and Twitter tags; `lang="en-IN"`.
- Organization + WebSite JSON-LD using only verified facts (no invented address, reviews or awards).
- `robots.txt` allows crawling and declares the sitemap. A real `404.html` exists (unknown URLs return HTTP 404, not the homepage).
- Strong security headers (`_headers`) and a strict CSP — nothing in the SEO work weakens it.
- Semantic structure on the homepage (one H1, ordered H2/H3, `<main>`, `<nav>`, `<footer>`), accessible navigation, `prefers-reduced-motion` respected.
- Cinematic intro now ~2.1 s, fail-safe, skipped for reduced motion.

## 2. Issues found

| # | Sev. | Issue | Status |
|---|------|-------|--------|
| 1 | **Critical** | `public/favicon.svg` is a **0-byte file** — the favicon was effectively missing everywhere it was referenced. | ✅ Real favicon set generated from the official mark (`.ico`, `.svg`, 32/48 px PNG, apple-touch-icon). |
| 2 | **Critical** | Only one indexable URL. None of the 7+ services had its own page, so the site could only compete for a handful of broad queries. | ✅ 7 service pages built, prerendered, in the sitemap. 🟡 Industry, location and blog pages not yet built. |
| 3 | High | Sitemap contained only the homepage. | ✅ Now lists all 8 canonical URLs; generated from the route list. |
| 4 | High | Homepage is client-rendered: the raw HTML contains no body content (only a `<noscript>` summary). Google renders JS, but Bing, social bots and AI crawlers often don't. | 🟡 Inner pages are now prerendered. `<noscript>` fallback expanded with service links. Full homepage prerender needs SSR-safe intro/scroll-reveal — see roadmap. |
| 5 | High | **Contact form only opens the visitor's email app (`mailto:`).** The Cloudflare Function `/api/contact` (Resend + Turnstile) exists but nothing calls it. Visitors without a configured mail app (common on phones and webmail) may think the form does nothing — a direct enquiry leak. The privacy policy correctly describes the current behaviour. | ⏳ Not changed (contact functionality was out of scope). Recommended: wire the form to `/api/contact`, set the env vars, then update the privacy text. |
| 6 | High | `og.png` was 750×390 and the tags claimed 1200×630. | ✅ New 1200×630 image from the official logo; tags correct. |
| 7 | Medium | Unused `@tanstack/react-query` provider shipped ~22 KB (raw) of JS; nothing uses it. | ✅ Provider removed (package left installed). |
| 8 | Medium | Logo PNGs are 213 KB / 128 KB for images shown at ~28–30 px tall, loaded above the fold. | 🟡 Lossless WebP added earlier. ⏳ Ask the designer for small (≈240 px wide) exports. |
| 9 | Medium | ~2.1 MB of unused `ind-*.png` duplicates deployed (JPGs are what the page loads). | ⏳ Safe to delete. |
| 10 | Medium | Founder bio states systems "can cut operating costs by as much as 20%" — an unsupported figure. | ⏳ Owner to soften or substantiate. |
| 11 | Medium | `www.cengenai.in` and the `*.pages.dev` hostname may serve duplicate content. | ⏳ Cloudflare redirect rules (dashboard, not code). Canonical tags already point to the primary host. |
| 12 | Medium | Organization schema has no `sameAs` (no verified social/business profiles are configured). | ⏳ Add when a LinkedIn / Google Business Profile exists (`LINKEDIN_URL` in `config.js`). |
| 13 | Low | Google Fonts stylesheet is render-blocking and third-party. | ⏳ Self-hosting Manrope/Inter would remove it (CSP already allows `'self'`). |
| 14 | Low | Homepage sections fade in on scroll (start at opacity 0). Text is still in the DOM and indexable. | ⏳ Acceptable; revisit with homepage prerender. |
| 15 | Low | hreflang not needed — single English version. | ✅ Intentionally not added. |

## 3. Local SEO opportunities
Location signal is currently one word in the title and the Organization address (city/region/country only — no street address, by design). Opportunities: Google Business Profile (service-area business), two genuinely useful location pages, local directory listings. See `LOCAL_SEO_CHECKLIST.md`.

## 4. Performance observations (see `SEO_TEST_RESULTS.md` for measurements)
Main JS bundle (gzipped) was 135.1 kB before this work, 157.9 kB after (React Router + service content, offset by removing the unused query provider). Largest remaining costs: framer-motion (~122 KB raw), react-dom, brand logo files, Google Fonts.
