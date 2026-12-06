# Cengen AI — Security Notes

Status: implemented and reviewed for a static, database-free marketing site.
Last review: during this build.

## Implemented

**Secrets**
- No API keys, tokens, passwords or provider configuration in frontend code.
  The site makes no network calls other than font/asset loads.
- The demos are deterministic local simulations — deliberately. A future AI
  integration must run through a backend function; keys never enter the bundle.

**XSS / injection**
- React escapes rendered strings by default; no `dangerouslySetInnerHTML`
  anywhere in the codebase.
- No `eval`, no `Function` constructor, no dynamic script insertion.
- Demo inputs are plain strings, length-limited, and only rendered as text.

**Forms**
- Client-side validation (name, email format, company, minimum description
  length, required consent), max-length enforced, double-submit guarded while
  busy.
- The enquiry form composes a `mailto:` — **nothing is transmitted or stored
  by the website**. Personal data never appears in URLs beyond the mailto body
  the user's own email client creates.

**Headers** (`frontend/public/_headers`, applied by Cloudflare Pages)
- `Content-Security-Policy`: `default-src 'self'; script-src 'self';
  style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src
  'self' https://fonts.gstatic.com; img-src 'self' data:; connect-src 'self';
  base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src
  'none'`
- `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`,
  `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`
  (camera/microphone/geolocation/FLoC off), HSTS with `includeSubDomains`.

**Third-party dependencies**
- Only: React ecosystem (react, framer-motion, lenis, lucide-react) and Google
  Fonts. No analytics, no ads, no unknown scripts. All images are self-hosted.

**Animation/WebGL security**
- The intro is a Canvas-2D engine with zero external asset loading and no
  dynamic shader/code evaluation. Nothing is fetched at runtime.

## Known, conscious exceptions

- `style-src 'unsafe-inline'`: framer-motion injects `<style>` tags at runtime;
  nonces are impractical for a static host without edge rewrites. Style
  injection is a low-severity vector; revisit if the threat model grows.
- The contact details are pre-launch placeholders — do not treat the current
  email/WhatsApp as live channels.

## Not implemented / limitations

- No server-side validation or rate limiting — there is no backend form
  submission to protect. If a real endpoint is added later: server-side
  validation, rate limiting and CSRF protection become mandatory first.
- CSP is documented but should be re-verified after the first production
  deploy (headers only apply once the `_headers` file reaches Pages).
- No automated security scanning is configured.

## Verified during this build

- Production bundle contains no secrets (grep audit of the build output).
- CSP blocks nothing the site needs (fonts + self assets only) — check the
  browser console after deploying to Cloudflare Pages, since headers apply
  there, not in this preview environment.
- No `dangerouslySetInnerHTML` / `eval` / `new Function` in `src/` (grep).
