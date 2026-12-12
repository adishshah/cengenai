# SEO implementation report

Scope of this pass: **Phases A–E** of the master plan (audit, technical SEO fixes, routing + prerendering, the seven core service pages) plus the documentation set. **Not yet built:** industry pages, location pages, the blog, and full homepage prerendering (see "Remaining work"). Nothing was committed, pushed or deployed.

## Architecture decision
- **Stay on CRA + React Router** (already installed). No Next.js migration and no new dependency.
- **Build-time prerendering with plain Node** (`frontend/scripts/prerender.js`, run automatically as `postbuild`). It renders the real React page components to HTML using `react-dom/server`, via a tiny require hook built on `@babel/core` + `babel-preset-react-app` (both already installed by Create React App). Chosen over `react-snap`/headless Chrome because those frequently fail on Cloudflare's build image and add dependencies.
- Each route becomes `build/<route>/index.html` with its own head, JSON-LD and full body markup, then **hydrates** in the browser. Cloudflare Pages serves `/route/` from that file, adds the trailing-slash redirect, and — because `404.html` exists — returns a real **404** for unknown URLs.
- Service pages use plain markup (no scroll-reveal/opacity-0 animation) so content is visible with no JavaScript.
- Single source of truth: `src/seo/pages.js` (content) and `src/seo/meta.js` (metadata/JSON-LD) feed the React pages, the prerender, the sitemap and the checks.

## New URLs and metadata
| URL | Title | Description |
|---|---|---|
| `/` (updated) | AI Automation & AI Agents in Surat, Gujarat \| Cengen AI (55) | Cengen AI builds AI agents, business automation workflows, AI voice agents and ERPNext solutions for businesses in Surat, Gujarat and across India. (147) |
| `/ai-automation/` | AI Automation Company in Surat, India \| Cengen AI (49) | Cengen AI is an AI automation company in Surat, Gujarat. We automate enquiries, follow-ups, documents and approvals — with human oversight built in. (148) |
| `/ai-agents/` | AI Agent Development Company in India \| Cengen AI (49) | Cengen AI builds custom AI agents for business: customer support, lead qualification, outreach and internal workflows — with guardrails and human handoff. (154) |
| `/business-process-automation/` | Business Process Automation Services in India \| Cengen AI (57) | Workflow and business process automation from Cengen AI: approvals, document processing, CRM and ERP updates and notifications, built around how you work. (154) |
| `/erpnext-implementation/` | ERPNext Implementation & Frappe Development \| Cengen AI (55) | ERPNext implementation, customisation and Frappe development for businesses in India: discovery, configuration, data migration, training and ongoing support. (157) |
| `/ai-chatbots/` | AI Chatbot Development for Business Websites \| Cengen AI (56) | AI chatbots and customer support agents from Cengen AI: answers from your own content, lead capture, CRM integration and smooth handoff to your team. (149) |
| `/ai-voice-agents/` | AI Voice Agents & AI Calling Agents \| Cengen AI (47) | AI voice agents from Cengen AI for inbound and outbound calls: support, appointment scheduling and lead qualification, with consent and human transfer built in. (160) |
| `/custom-business-software/` | Custom Business Software Development \| Cengen AI (48) | Cengen AI builds custom business software and internal tools in Surat: dashboards, portals, workflow apps and integrations designed around how you operate. (155) |

The homepage title changed from "AI Automation & ERPNext Company in Surat, India | Cengen AI" to put "AI Agents" first, per the brief; check it against Search Console data after a few weeks.

## What changed, by area
- **Favicon/branding:** the 0-byte `favicon.svg` replaced; added `favicon.ico` (16/32/48), 32 px and 48 px PNGs, regenerated `apple-touch-icon.png`, all from the official mark (squared, undistorted). The mark has its own dark background, so the icon is a dark tile — the official artwork was not altered. `favicon.svg` is a thin SVG wrapper around that raster mark (not a traced vector). New 1200×630 `og.png` using the official full logo.
- **Metadata:** homepage title/description tuned; OG image dimensions corrected; `id="ld-json"` on the JSON-LD tag so it can be swapped safely on navigation.
- **Structured data:** Organization (verified facts only; offer catalog now links to the 7 service pages), WebSite, plus per page: WebPage, BreadcrumbList, Service, and FAQPage (matching the visible FAQs; no rich-result promise). No LocalBusiness (no verified street address).
- **Sitemap:** 8 canonical URLs, trailing slashes, no `lastmod`. `robots.txt` was validated and left unchanged.
- **Internal linking:** homepage service cards link to the pages; footer on every page has a Services column; service pages cross-link (3–4 related each), breadcrumb, header Services menu, `<noscript>` links on the homepage. Footer section links work from inner pages.
- **Performance:** removed the unused React Query provider (-6.8 kB gz); no animation blocks content on service pages.
- **Rendering:** all 7 pages prerendered and hydrated; verified with JavaScript disabled.

## Files
**Added:** `frontend/src/seo/{pages.js,meta.js,usePageMeta.js,ServicePage.jsx,SiteHeader.jsx,NotFoundPage.jsx}`, `frontend/src/AppRoutes.jsx`, `frontend/scripts/{prerender.js,validate-seo.js,lib/register.js}`, `frontend/public/{favicon.ico,favicon-32x32.png,favicon-48x48.png}`, `docs/seo/*`.
**Modified:** `frontend/package.json` (scripts only: `postbuild`, `seo:sitemap`, `seo:check`; no dependency changes), `frontend/src/index.js` (router + hydration; query provider removed), `frontend/src/components/{Footer,ServicesSection}.jsx`, `frontend/public/{index.html,favicon.svg,og.png,sitemap.xml,assets/brand/apple-touch-icon.png}`.
**Untouched:** `robots.txt`, `_headers` (CSP), `functions/`, `config.js`, the contact form, the cinematic intro, `App.js`.

## Deployment notes (Cloudflare Pages)
No settings change: root `frontend/`, build command `yarn build`, output `build`. `yarn build` now also runs the prerender (`postbuild`); if it fails, the deploy fails rather than shipping broken pages. Run `yarn seo:check` locally after building. After adding or editing pages run `yarn seo:sitemap` and commit `public/sitemap.xml` (the build warns if it is stale).

## Needs owner confirmation (content I could not verify)
1. Footer/CTA line: "We work with businesses across India and with international teams remotely." (international work is a stated goal, not verified).
2. Voice-agents page: "We do not build voice workflows for unsolicited bulk calling." — a policy statement made on your behalf.
3. Custom-software FAQ: "Our own projects commonly use React … and Python or the Frappe Framework" (inferred from this repository).
4. The "Industries we work with" related-card label (the homepage already lists the industries); change to "Industries" if you prefer.
5. Founder bio's "as much as 20%" claim (pre-existing).
6. Schema `areaServed` is India only.

## Remaining work (next phases)
1. **Industry pages** (manufacturing, textiles, solar, chemicals, wholesale) — prospective applications only; `/industries/…`.
2. **Location pages** (`/locations/ai-automation-surat/`, `…-gujarat/`) — needs real local content.
3. **Blog infrastructure** + first article (see roadmap).
4. **Homepage prerendering** — requires making the intro and scroll-reveal SSR/hydration-safe.
5. **Contact form → `/api/contact`** (and privacy-text update) — the biggest conversion gap.
6. Self-host fonts; small logo exports; delete unused PNGs; Cloudflare www/pages.dev redirects; GBP and tracking (see the other docs).
