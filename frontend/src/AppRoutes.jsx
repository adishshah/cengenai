import { useEffect, useRef } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import App from "@/App";
import ServicePage from "@/seo/ServicePage";
import NotFoundPage from "@/seo/NotFoundPage";
import usePageMeta from "@/seo/usePageMeta";
import { HOME_META } from "@/seo/meta";
import { PAGES } from "@/seo/pages";
import { scrollToId } from "@/lib/motion";

/* URL routing. The homepage (App) is unchanged; each service page is its own
   route and is also prerendered to a static HTML file at build time
   (scripts/prerender.js), so direct visits, refreshes and crawlers all get
   real content. Unknown client-side paths fall through to NotFoundPage. */

function Home() {
  usePageMeta(HOME_META); // restores homepage head after visiting an inner page
  return <App />;
}

// Scroll to #hash targets after navigation, otherwise to the top of the page.
function RouteEffects() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    const isFirst = first.current;
    first.current = false;
    if (hash) {
      const id = hash.slice(1);
      const t = setTimeout(() => scrollToId(id), 450);
      return () => clearTimeout(t);
    }
    if (!isFirst) window.scrollTo(0, 0);
    return undefined;
  }, [pathname, hash]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<Home />} />
        {PAGES.map((p) => (
          <Route key={p.slug} path={p.path} element={<ServicePage key={p.slug} page={p} />} />
        ))}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}
