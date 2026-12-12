import { Link } from "react-router-dom";
import { ChevronDown, Menu } from "lucide-react";
import { Wordmark } from "@/components/brand/CMark";
import { PAGES } from "@/seo/pages";
import { CONTACT_AVAILABLE } from "@/config";

/* Header for inner (non-homepage) routes. Works without JavaScript state so
   it renders identically in the prerendered HTML: the desktop Services menu
   opens on hover/focus via CSS, and the mobile menu uses <details>. */

const linkCls = "font-body text-[0.86rem] font-medium text-soft transition hover:text-white";
const home = (hash) => ({ pathname: "/", hash });

export default function SiteHeader() {
  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b border-sky-500/10 bg-ink/80 backdrop-blur-xl"
      data-testid="inner-navbar"
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link to="/" className="shrink-0" aria-label="Cengen AI — home">
          <Wordmark markSize={28} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
          <div className="group relative">
            <Link to={home("#solutions")} className={`${linkCls} inline-flex items-center gap-1`}>
              Services <ChevronDown size={14} aria-hidden="true" />
            </Link>
            <div className="invisible absolute left-1/2 top-full -translate-x-1/2 pt-3 opacity-0 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="w-72 rounded-xl border border-sky-500/20 bg-navy p-2 shadow-2xl">
                {PAGES.map((p) => (
                  <li key={p.slug}>
                    <Link
                      to={p.path}
                      className="block rounded-md px-3 py-2 font-body text-[0.88rem] text-soft transition hover:bg-white/5 hover:text-white"
                    >
                      {p.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <Link to={home("#industries")} className={linkCls}>Industries</Link>
          <Link to={home("#approach")} className={linkCls}>Approach</Link>
          <Link to={home("#faq")} className={linkCls}>FAQ</Link>
        </nav>

        <div className="flex items-center gap-3">
          {CONTACT_AVAILABLE && (
            <Link
              to={home("#contact")}
              className="btn-primary hidden !px-5 !py-2.5 !text-sm lg:inline-flex"
              data-testid="inner-nav-cta"
            >
              Discuss a project
            </Link>
          )}
          <details className="relative lg:hidden">
            <summary
              className="flex cursor-pointer list-none items-center rounded-md border border-white/25 p-2 text-white [&::-webkit-details-marker]:hidden"
              aria-label="Open menu"
            >
              <Menu size={20} aria-hidden="true" />
            </summary>
            <div className="absolute right-0 top-full mt-3 max-h-[75vh] w-72 overflow-y-auto rounded-xl border border-sky-500/20 bg-navy p-3 shadow-2xl">
              <p className="px-3 pb-1 pt-1 font-display text-xs font-bold uppercase tracking-wider text-dim">Services</p>
              <ul>
                {PAGES.map((p) => (
                  <li key={p.slug}>
                    <Link to={p.path} className="block rounded-md px-3 py-2.5 font-body text-[0.95rem] text-soft hover:bg-white/5 hover:text-white">
                      {p.navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="mt-2 border-t border-white/10 pt-2">
                <Link to={home("#industries")} className="block rounded-md px-3 py-2.5 font-body text-[0.95rem] text-soft hover:bg-white/5 hover:text-white">Industries</Link>
                <Link to={home("#faq")} className="block rounded-md px-3 py-2.5 font-body text-[0.95rem] text-soft hover:bg-white/5 hover:text-white">FAQ</Link>
                {CONTACT_AVAILABLE && (
                  <Link to={home("#contact")} className="mt-2 block rounded-md bg-sky px-3 py-2.5 text-center font-display text-[0.95rem] font-bold text-navy">Discuss a project</Link>
                )}
              </div>
            </div>
          </details>
        </div>
      </div>
    </header>
  );
}
