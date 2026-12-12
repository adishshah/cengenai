#!/usr/bin/env node
/* Build-time prerender — runs automatically after `yarn build` ("postbuild").

   For every indexable route it writes build/<route>/index.html containing:
     - the route's own <title>, description, canonical, Open Graph / Twitter
       tags, robots directive and JSON-LD, and
     - the fully rendered page markup inside <div id="root">.
   The browser then hydrates it, so crawlers and no-JS visitors get real
   content while visitors still get the normal React app.

   It also rewrites the homepage <head> from the same source of truth and
   writes build/sitemap.xml from the route list.

   Usage:  node scripts/prerender.js                 (after a build)
           node scripts/prerender.js --sitemap-only  (rewrites public/sitemap.xml) */
const fs = require("fs");
const path = require("path");
const { root } = require("./lib/register");

const React = require("react");
const { renderToString } = require("react-dom/server");
const { StaticRouter } = require("react-router");

const { PAGES } = require("@/seo/pages");
const { ORIGIN, HOME_META, pageMeta, homeGraph, serviceGraph } = require("@/seo/meta");
const ServicePage = require("@/seo/ServicePage").default;

const BUILD = path.join(root, "build");
const PUBLIC = path.join(root, "public");

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const abs = (p) => `${ORIGIN}${p}`;

function sitemapXml() {
  const urls = [HOME_META.path, ...PAGES.map((p) => p.path)];
  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url>\n    <loc>${abs(u)}</loc>\n  </url>`).join("\n") +
    `\n</urlset>\n`
  );
}

function setHead(html, meta, graph) {
  const rep = (re, fn, name) => {
    if (!re.test(html)) throw new Error(`index.html template is missing: ${name}`);
    html = html.replace(re, fn);
  };
  rep(/<title>[\s\S]*?<\/title>/, () => `<title>${esc(meta.title)}</title>`, "<title>");
  rep(/(<meta name="description" content=")[^"]*(")/, (m, a, b) => a + esc(meta.description) + b, "meta description");
  rep(/(<meta name="robots" content=")[^"]*(")/, (m, a, b) => a + esc(meta.robots) + b, "meta robots");
  rep(/(<link rel="canonical" href=")[^"]*(")/, (m, a, b) => a + abs(meta.path) + b, "canonical");
  rep(/(<meta property="og:url" content=")[^"]*(")/, (m, a, b) => a + abs(meta.path) + b, "og:url");
  rep(/(<meta property="og:title" content=")[^"]*(")/, (m, a, b) => a + esc(meta.ogTitle) + b, "og:title");
  rep(/(<meta property="og:description" content=")[^"]*(")/, (m, a, b) => a + esc(meta.ogDescription) + b, "og:description");
  rep(/(<meta name="twitter:title" content=")[^"]*(")/, (m, a, b) => a + esc(meta.ogTitle) + b, "twitter:title");
  rep(/(<meta name="twitter:description" content=")[^"]*(")/, (m, a, b) => a + esc(meta.ogDescription) + b, "twitter:description");
  const json = JSON.stringify(graph).replace(/</g, "\\u003c");
  rep(/(<script type="application\/ld\+json" id="ld-json">)[\s\S]*?(<\/script>)/, (m, a, b) => a + json + b, "JSON-LD #ld-json");
  return html;
}

function main() {
  if (process.argv.includes("--sitemap-only")) {
    fs.writeFileSync(path.join(PUBLIC, "sitemap.xml"), sitemapXml());
    console.log(`[prerender] wrote public/sitemap.xml (${PAGES.length + 1} URLs)`);
    return;
  }

  const templatePath = path.join(BUILD, "index.html");
  if (!fs.existsSync(templatePath)) throw new Error("build/index.html not found — run the build first");
  const template = fs.readFileSync(templatePath, "utf8");
  if (!template.includes('<div id="root"></div>')) throw new Error('Expected an empty <div id="root"></div> in build/index.html');

  // Homepage: same file, head regenerated from the single source of truth.
  fs.writeFileSync(templatePath, setHead(template, HOME_META, homeGraph()));

  for (const page of PAGES) {
    const body = renderToString(
      React.createElement(StaticRouter, { location: page.path }, React.createElement(ServicePage, { page })),
    );
    let html = setHead(template, pageMeta(page), serviceGraph(page));
    html = html.replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/, ""); // homepage-only fallback copy
    const dir = path.join(BUILD, page.path);
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, "index.html"), html);
    console.log(`[prerender] ${page.path}  (${(html.length / 1024).toFixed(1)} KB)`);
  }

  const sitemap = sitemapXml();
  const published = path.join(PUBLIC, "sitemap.xml");
  if (!fs.existsSync(published) || fs.readFileSync(published, "utf8") !== sitemap) {
    console.warn("[prerender] WARNING: public/sitemap.xml differs from the route list — run `yarn seo:sitemap` and commit it.");
  }
  fs.writeFileSync(path.join(BUILD, "sitemap.xml"), sitemap);
  console.log(`[prerender] done: ${PAGES.length} pages + homepage head + sitemap.xml`);
}

main();
