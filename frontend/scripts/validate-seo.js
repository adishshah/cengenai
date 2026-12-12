#!/usr/bin/env node
/* SEO sanity checks on the BUILT site. Run after `yarn build`:  yarn seo:check
   Reads build/ only (no network, no browser). Exits 1 if any check fails. */
const fs = require("fs");
const path = require("path");
const { root } = require("./lib/register");
const { PAGES } = require("@/seo/pages");
const { ORIGIN } = require("@/seo/meta");

const BUILD = path.join(root, "build");
const errors = [];
const warns = [];
const fail = (m) => errors.push(m);
const warn = (m) => warns.push(m);
const read = (p) => fs.readFileSync(path.join(BUILD, p), "utf8");
const exists = (p) => fs.existsSync(path.join(BUILD, p));
const decode = (s) => s.replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'");
const all = (re, s) => [...s.matchAll(re)];

const routes = [{ path: "/", file: "index.html", home: true }, ...PAGES.map((p) => ({ path: p.path, file: `${p.path.slice(1)}index.html` }))];
const titles = new Map();
const descs = new Map();
const internalLinks = new Set();

for (const r of routes) {
  const tag = r.path;
  if (!exists(r.file)) { fail(`${tag}: ${r.file} missing from build`); continue; }
  const html = read(r.file);

  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "");
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "");
  if (!title) fail(`${tag}: no <title>`);
  else {
    if (title.length > 62) warn(`${tag}: title is ${title.length} chars (may be truncated in results)`);
    if (titles.has(title)) fail(`${tag}: duplicate title (also ${titles.get(title)})`);
    titles.set(title, tag);
  }
  if (!desc) fail(`${tag}: no meta description`);
  else {
    if (desc.length < 70 || desc.length > 165) warn(`${tag}: description is ${desc.length} chars`);
    if (descs.has(desc)) fail(`${tag}: duplicate description (also ${descs.get(desc)})`);
    descs.set(desc, tag);
  }

  const canon = all(/<link rel="canonical" href="([^"]*)"/g, html).map((m) => m[1]);
  if (canon.length !== 1) fail(`${tag}: ${canon.length} canonical tags`);
  else if (canon[0] !== `${ORIGIN}${r.path}`) fail(`${tag}: canonical is ${canon[0]}`);
  const ogUrl = (html.match(/property="og:url" content="([^"]*)"/) || [])[1];
  if (ogUrl !== `${ORIGIN}${r.path}`) fail(`${tag}: og:url is ${ogUrl}`);
  if (all(/<meta name="description"/g, html).length !== 1) fail(`${tag}: duplicate/missing meta description tags`);
  if (all(/<title>/g, html).length !== 1) fail(`${tag}: duplicate/missing <title> tags`);
  const robots = (html.match(/<meta name="robots" content="([^"]*)"/) || [])[1] || "";
  if (/noindex/i.test(robots)) fail(`${tag}: robots meta contains noindex`);

  // social image
  const og = (html.match(/property="og:image" content="([^"]*)"/) || [])[1];
  if (!og || !og.startsWith(ORIGIN + "/") || !exists(og.slice(ORIGIN.length + 1))) fail(`${tag}: og:image missing or not found (${og})`);

  // structured data
  const lds = all(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g, html);
  if (lds.length !== 1) fail(`${tag}: ${lds.length} JSON-LD blocks (expected 1)`);
  else {
    try {
      const g = JSON.parse(lds[0][1]);
      // Definitions = any object with an @id plus other properties (anywhere in the tree);
      // references = objects that are only {"@id": ...}. Every reference must resolve.
      const defs = new Set();
      const refs = [];
      (function walk(n) {
        if (Array.isArray(n)) return n.forEach(walk);
        if (n && typeof n === "object") {
          const keys = Object.keys(n);
          if (n["@id"]) (keys.length === 1 ? refs : { push: () => defs.add(n["@id"]) }).push(n["@id"]);
          keys.forEach((k) => walk(n[k]));
        }
      })(g);
      for (const id of new Set(refs)) if (!defs.has(id)) fail(`${tag}: JSON-LD references unknown @id ${id}`);
      const types = (g["@graph"] || []).map((n) => n["@type"]);
      if (!r.home && !(types.includes("Service") && types.includes("BreadcrumbList") && types.includes("Organization"))) fail(`${tag}: JSON-LD missing Service/BreadcrumbList/Organization`);
    } catch (e) { fail(`${tag}: JSON-LD is not valid JSON (${e.message})`); }
  }

  // body content + headings (inner pages are prerendered; home is client-rendered)
  const body = html.slice(html.indexOf('<div id="root">'));
  const h1s = all(/<h1[\s>]/g, body);
  if (r.home) {
    if (!/<noscript>[\s\S]*<h1/.test(html)) warn(`${tag}: homepage has no static <h1> (client-rendered; only in <noscript>)`);
  } else {
    if (h1s.length !== 1) fail(`${tag}: ${h1s.length} <h1> elements`);
    const levels = all(/<h([1-6])[\s>]/g, body).map((m) => +m[1]);
    for (let i = 1; i < levels.length; i++) if (levels[i] - levels[i - 1] > 1) { fail(`${tag}: heading level jumps h${levels[i - 1]} -> h${levels[i]}`); break; }
    const text = body.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
    const words = text.split(" ").length;
    if (words < 700) warn(`${tag}: only ${words} words of prerendered text`);
    if (!/id="root"><header/.test(html) && !/id="root"><div/.test(html) && !/id="root"><\w/.test(html)) fail(`${tag}: #root is empty in the static HTML`);
    for (const m of all(/<img\b[^>]*>/g, body)) if (!/\balt=/.test(m[0])) fail(`${tag}: <img> without alt: ${m[0].slice(0, 80)}`);
    for (const m of all(/<a\b[^>]*>([\s\S]*?)<\/a>/g, body)) {
      const label = m[1].replace(/<[^>]+>/g, "").trim();
      if (!label && !/aria-label=/.test(m[0])) fail(`${tag}: link with no accessible text: ${m[0].slice(0, 90)}`);
    }
    for (const m of all(/<a\b[^>]*href="(\/[^"#]*)(#[^"]*)?"/g, body)) internalLinks.add(`${tag} -> ${m[1]}`);
  }
}

// internal links resolve to real files
for (const l of internalLinks) {
  const [from, to] = l.split(" -> ");
  const clean = to.split("?")[0];
  const file = clean.endsWith("/") ? clean.slice(1) + "index.html" : clean.slice(1);
  if (!exists(file)) fail(`${from}: broken internal link ${to}`);
  else if (!clean.endsWith("/") && !path.extname(clean)) fail(`${from}: link ${to} lacks trailing slash`);
}
// every page is linked from at least one other page (no orphans)
for (const p of PAGES) if (![...internalLinks].some((l) => l.endsWith(` -> ${p.path}`) && !l.startsWith(`${p.path} `))) fail(`${p.path}: orphan page (no internal links to it)`);

// sitemap + robots
const sm = read("sitemap.xml");
const locs = all(/<loc>([^<]+)<\/loc>/g, sm).map((m) => m[1]);
const expected = routes.map((r) => ORIGIN + r.path);
for (const e of expected) if (!locs.includes(e)) fail(`sitemap.xml is missing ${e}`);
for (const l of locs) if (!expected.includes(l)) fail(`sitemap.xml lists unexpected URL ${l}`);
if (new Set(locs).size !== locs.length) fail("sitemap.xml has duplicate URLs");
if (/<lastmod>/.test(sm)) warn("sitemap.xml contains lastmod values — make sure they are accurate");
const robots = read("robots.txt");
if (!/^Sitemap:\s*https:\/\/cengenai\.in\/sitemap\.xml/m.test(robots)) fail("robots.txt: Sitemap line missing/incorrect");
if (/^Disallow:\s*\/\s*$/m.test(robots)) fail("robots.txt: blanket Disallow: /");
if (/^Disallow:.*(static|\.js|\.css)/m.test(robots)) fail("robots.txt blocks CSS/JS assets");

// favicons referenced from the homepage template
const home = read("index.html");
for (const m of all(/<link rel="(?:icon|apple-touch-icon)"[^>]*href="([^"]+)"/g, home)) {
  const f = m[1].replace(/^\//, "");
  if (!exists(f) || fs.statSync(path.join(BUILD, f)).size === 0) fail(`favicon asset missing or empty: ${m[1]}`);
}
if (!exists("404.html")) fail("404.html missing");

console.log(`Checked ${routes.length} routes, ${internalLinks.size} internal links.`);
warns.forEach((w) => console.log("  warn  " + w));
errors.forEach((e) => console.log("  FAIL  " + e));
console.log(errors.length ? `\n${errors.length} check(s) FAILED` : "\nAll SEO checks passed");
process.exit(errors.length ? 1 : 0);
