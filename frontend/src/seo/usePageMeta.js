import { useEffect } from "react";
import { absUrl, graphFor } from "@/seo/meta";

/* Keep <head> correct on client-side navigation.
   Every route's static HTML already ships with the right head (see
   scripts/prerender.js); this only runs when a visitor moves between routes
   without a full page load. It UPDATES the existing tags rather than adding
   new ones, so the document never ends up with duplicate metadata. */

const setAttr = (selector, attr, value, create) => {
  let el = document.head.querySelector(selector);
  if (!el && create) {
    el = document.createElement(create.tag);
    Object.entries(create.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, value);
};

export function applyMeta(meta) {
  document.title = meta.title;
  setAttr('meta[name="description"]', "content", meta.description);
  setAttr('meta[name="robots"]', "content", meta.robots);
  setAttr('link[rel="canonical"]', "href", absUrl(meta.path));
  setAttr('meta[property="og:title"]', "content", meta.ogTitle);
  setAttr('meta[property="og:description"]', "content", meta.ogDescription);
  setAttr('meta[property="og:url"]', "content", absUrl(meta.path));
  setAttr('meta[name="twitter:title"]', "content", meta.ogTitle);
  setAttr('meta[name="twitter:description"]', "content", meta.ogDescription);
  const ld = document.getElementById("ld-json");
  if (ld) ld.textContent = JSON.stringify(graphFor(meta.path));
}

export default function usePageMeta(meta) {
  useEffect(() => {
    applyMeta(meta);
  }, [meta]);
}
