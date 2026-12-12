import { Link } from "react-router-dom";
import SiteHeader from "@/seo/SiteHeader";
import Footer from "@/components/Footer";
import usePageMeta from "@/seo/usePageMeta";
import { NOT_FOUND_META } from "@/seo/meta";

/* Shown for unknown paths during client-side navigation. A direct request to
   an unknown URL is answered by public/404.html with a real HTTP 404. */
export default function NotFoundPage() {
  usePageMeta(NOT_FOUND_META);
  return (
    <>
      <SiteHeader />
      <main id="top" className="flex min-h-[70vh] items-center justify-center px-5 pt-24 text-center">
        <div>
          <h1 className="font-display text-4xl font-extrabold text-white">Page not found</h1>
          <p className="mx-auto mt-4 max-w-md text-soft">The page you were looking for doesn’t exist or has moved.</p>
          <Link to="/" className="btn-primary mt-8">Go to the homepage</Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
