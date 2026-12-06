# Cengen AI — Website

Premium single-page experience for Cengen AI (Surat, Gujarat, India): practical
AI agents, workflow automation, ERPNext/Frappe engineering and custom business
software.

Built as a React app (CRA + Tailwind + framer-motion + lenis) because of the
cinematic intro and heavy interactivity. **The production build is still a set
of static files**, so it deploys to Cloudflare Pages exactly like the previous
single-file site — see "Deploy" below.

## What's inside

- Signature cinematic opening (canvas engine): deep navy → the C network symbol
  emerges → nodes illuminate, pulses travel → the C transforms into a neural
  brain lattice → brand reveal → homepage. First visit only (sessionStorage),
  skippable (button + Esc), reduced-motion users get a quiet static reveal.
- Hero with kinetic headline and the Customer → AI → Systems → People →
  Outcomes pipeline.
- Before/after problems matrix, 4 service deep-dives with custom SVG
  visualisations, interactive 5-stage workflow, 6 industry scenarios,
  two live demos (deterministic AI enquiry assistant, ERPNext-style operations
  simulator), principles, process, founder, FAQ, contact and privacy policy.
- Production files in `frontend/public/`: `_headers` (security headers incl.
  CSP), `robots.txt`, `sitemap.xml`, `favicon.svg`.

## Central configuration

`frontend/src/config.js` — SITE_URL, BUSINESS_EMAIL, WHATSAPP_NUMBER,
BOOKING_URL, LINKEDIN_URL, FOUNDER_NAME, FOUNDER_BIO, LOCATION.

> The current email (`connect@cengenai.in`) and WhatsApp number
> (`919879000000`) are **placeholders** — replace both before launch.
> An empty string hides the matching button/section entirely.

## Brand assets (pending)

The official Cengen logo files were not delivered during this build.
`frontend/src/components/brand/CMark.jsx` is a clearly-marked faithful stand-in
(blue C-shaped network symbol). When the official files arrive: convert them to
WebP/SVG faithfully, drop them under `frontend/public/assets/brand/`, and
replace the usages in that one file. Do not redraw the identity.

## Run locally

Backend and frontend are managed by the platform supervisor in this
environment. For a plain checkout:

```
cd frontend && yarn install && yarn start
```

## Deploy on Cloudflare Pages

1. `cd frontend && yarn build` — output lands in `frontend/build/`.
2. Workers & Pages > Create > Pages > Direct Upload (or connect a Git repo):
   Framework preset **None**, build command `yarn build`, output directory
   `build`.
3. You get a `*.pages.dev` URL. Leave `SITE_URL` empty until the real domain
   works.
4. The `_headers` file in `public/` ships with the build and applies security
   headers (including CSP) automatically.

## Connect cengenai.in

1. Register the domain with a registrar.
2. Pages project > Custom domains > add `cengenai.in` (and `www`), follow
   Cloudflare's DNS steps, wait for the certificate.
3. Only then run `python3 scripts/go-live.py https://cengenai.in` — it sets
   SITE_URL/canonical/OG URLs in `frontend/public/index.html`, fills
   `sitemap.xml` and `robots.txt`. Rebuild and redeploy.
4. Add `og.png` (1200×630, provided) at `frontend/public/` root before the
   final deploy.

## Security

See `SECURITY.md` for what is implemented, what was tested, and known
limitations.
