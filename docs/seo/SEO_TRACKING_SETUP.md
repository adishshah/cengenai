# Tracking & search-monitoring setup

No accounts were connected or verified by this project (no credentials were available). These are the steps for the site owner.

## 1. Google Search Console
The sitemap is already submitted (earlier work). After deploying the new pages:
1. Open Search Console → property `cengenai.in` (domain property verified via DNS is best).
2. **Sitemaps** → resubmit `https://cengenai.in/sitemap.xml`; it now lists 8 URLs.
3. **URL Inspection** → inspect each new URL → *Test live URL* → check the screenshot and rendered HTML → *Request indexing*. Start with `/ai-automation/`, `/ai-agents/`, `/erpnext-implementation/`.
4. **Pages** report → watch for "Crawled – currently not indexed" (usually a content-quality/uniqueness signal) and "Duplicate" statuses.
5. **Performance** report → track queries, pages, country, device. Filter country = India, then Gujarat-related queries.
6. **Core Web Vitals** and **Page experience** → needs enough real-user data; may be empty for weeks.
7. Optional: **Settings → Change of address/URL prefix** not required.

## 2. Google Analytics 4 (not installed)
Adding GA4 is a **privacy and CSP decision**, so it was deliberately not added:
- The CSP (`script-src 'self'`, `connect-src 'self'`) blocks Google's scripts. Enabling GA4 requires relaxing it for `googletagmanager.com` / `google-analytics.com` — a security trade-off to make consciously.
- Indian DPDP Act and, for international visitors, GDPR/ePrivacy may require consent and a privacy-policy update. The current policy states the site has no analytics.
- Lower-impact alternative: a cookieless, privacy-friendly analytics tool, or rely on Search Console + Cloudflare Web Analytics (can be enabled in the Cloudflare dashboard without cookies).
If you proceed with GA4: create a property, install via Google Tag, update CSP + privacy policy, then register these **conversion events**: `enquiry_form_submit` (the form's submit button), `click_email`, `click_whatsapp`, and `cta_click_discuss_project`.

## 3. Google Business Profile
See `LOCAL_SEO_CHECKLIST.md`. Link the GBP to Search Console under *Settings → Associations*.

## 4. PageSpeed Insights / Core Web Vitals
Run https://pagespeed.web.dev/ (mobile tab) on `/`, `/ai-agents/` and `/erpnext-implementation/` **after deploying**. Record LCP, INP, CLS and the field-data (CrUX) panel if present. Lab numbers in `SEO_TEST_RESULTS.md` came from a sandbox without internet access (Google Fonts unreachable) and should not be treated as final.

## 5. Monthly reporting metrics
Impressions, clicks, average position and CTR (Search Console, by page and by query) · indexed page count · enquiries received (form opens, emails, WhatsApp) and their source page · branded vs non-branded query share · Core Web Vitals field data · new/lost referring domains.
