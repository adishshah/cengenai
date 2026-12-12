import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowDown, ArrowUpRight, Check } from "lucide-react";
import SiteHeader from "@/seo/SiteHeader";
import Footer from "@/components/Footer";
import usePageMeta from "@/seo/usePageMeta";
import { pageMeta } from "@/seo/meta";
import { PAGE_BY_SLUG } from "@/seo/pages";
import { CONFIG, LINKS } from "@/config";

/* Template for the dedicated service landing pages. Content comes from
   src/seo/pages.js. Everything here is plain markup: no scroll-reveal or
   opacity-0 animation, so all content is visible in the prerendered HTML,
   without JavaScript, and to crawlers. */

const homeLink = (hash) => ({ pathname: "/", hash });

function Section({ light, children, className = "" }) {
  return (
    <section className={`relative ${light ? "lt noise" : ""} py-20 sm:py-24 ${className}`}>
      <div className="mx-auto max-w-7xl px-5 sm:px-8">{children}</div>
    </section>
  );
}

function Heading({ label, title, intro, light }) {
  return (
    <div>
      <span className="lbl">{label}</span>
      <h2 className={`mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? "" : "text-white"}`}>
        {title}
      </h2>
      {intro && (
        <p className={`mt-5 max-w-2xl text-base leading-relaxed ${light ? "text-body" : "text-soft"}`}>{intro}</p>
      )}
    </div>
  );
}

function CardsBlock({ b, light }) {
  return (
    <>
      <Heading {...b} light={light} />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {b.items.map(([t, d], i) => (
          <article key={t} className="card-surface p-6">
            <p className={`font-body text-[13px] font-medium ${light ? "text-cblue" : "text-sky"}`}>{String(i + 1).padStart(2, "0")}</p>
            <h3 className={`mt-3 font-display text-lg font-bold ${light ? "" : "text-white"}`}>{t}</h3>
            <p className={`mt-2 text-[0.93rem] leading-relaxed ${light ? "text-body" : "text-soft"}`}>{d}</p>
          </article>
        ))}
      </div>
    </>
  );
}

function StepsBlock({ b, light }) {
  return (
    <>
      <Heading {...b} light={light} />
      <ol className="mt-12 max-w-3xl">
        {b.items.map(([t, d], i) => (
          <li key={t} className="relative flex gap-5 pb-9 last:pb-0">
            {i < b.items.length - 1 && (
              <span className={`absolute left-[21px] top-12 bottom-0 w-px ${light ? "bg-cblue/25" : "bg-sky/25"}`} aria-hidden="true" />
            )}
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border font-display text-sm font-bold ${
                light ? "border-cblue/40 text-cblue" : "border-sky/40 text-sky"
              }`}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div className="pt-1.5">
              <h3 className={`font-display text-lg font-bold ${light ? "" : "text-white"}`}>{t}</h3>
              <p className={`mt-1.5 text-[0.95rem] leading-relaxed ${light ? "text-body" : "text-soft"}`}>{d}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}

function SplitBlock({ b, light }) {
  return (
    <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr]">
      <div>
        <Heading label={b.label} title={b.title} light={light} />
        <div className="mt-6 space-y-4">
          {b.paras.map((p) => (
            <p key={p} className={`max-w-xl text-base leading-relaxed ${light ? "text-body" : "text-soft"}`}>{p}</p>
          ))}
        </div>
      </div>
      <div className="card-surface p-7 sm:p-8">
        <h3 className={`font-display text-lg font-bold ${light ? "" : "text-white"}`}>{b.listTitle}</h3>
        <ul className="mt-5 space-y-3.5">
          {b.list.map((li) => (
            <li key={li} className={`flex gap-3 text-[0.95rem] leading-snug ${light ? "text-body" : "text-soft"}`}>
              <Check size={18} strokeWidth={2.6} className={`mt-0.5 shrink-0 ${light ? "text-cblue" : "text-sky"}`} aria-hidden="true" />
              {li}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function CalloutBlock({ b }) {
  return (
    <div className="grid gap-10 rounded-2xl border border-sky-500/25 bg-gradient-to-br from-elev to-navy p-8 sm:p-12 lg:grid-cols-[1.2fr_1fr]">
      <div>
        <span className="lbl">{b.label}</span>
        <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-[2rem]">{b.title}</h2>
        <p className="mt-5 text-base leading-relaxed text-soft">{b.text}</p>
      </div>
      <ul className="space-y-3.5 self-center">
        {b.points.map((p) => (
          <li key={p} className="flex gap-3 text-[0.95rem] leading-snug text-soft">
            <Check size={18} strokeWidth={2.6} className="mt-0.5 shrink-0 text-sky" aria-hidden="true" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

const BLOCKS = { cards: CardsBlock, steps: StepsBlock, split: SplitBlock, callout: CalloutBlock };

function Faq({ page, light }) {
  return (
    <>
      <span className="lbl">Questions</span>
      <h2 className={`mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? "" : "text-white"}`}>
        Frequently asked questions
      </h2>
      <div className="mt-10 max-w-3xl" data-testid="page-faq">
        {page.faqs.map(([q, a]) => (
          <details key={q} className={`group border-b ${light ? "border-navy/10" : "border-white/10"}`}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
              <h3 className={`font-display text-[1.02rem] font-bold ${light ? "" : "text-head"}`}>{q}</h3>
              <ArrowDown
                size={18}
                strokeWidth={2.4}
                className={`shrink-0 transition-transform duration-300 group-open:rotate-180 ${light ? "text-cblue" : "text-sky"}`}
                aria-hidden="true"
              />
            </summary>
            <p className={`pb-5 text-[0.93rem] leading-relaxed ${light ? "text-body" : "text-soft"}`}>{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}

function Related({ page, light }) {
  return (
    <>
      <span className="lbl">Related</span>
      <h2 className={`mt-5 max-w-3xl font-display text-3xl font-bold tracking-tight sm:text-4xl ${light ? "" : "text-white"}`}>
        Related services
      </h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {page.related.map((slug) => {
          const r = PAGE_BY_SLUG[slug];
          return (
            <Link key={slug} to={r.path} className="card-surface block p-6">
              <h3 className={`font-display text-lg font-bold ${light ? "" : "text-white"}`}>{r.navLabel}</h3>
              <p className={`mt-2 text-[0.93rem] leading-relaxed ${light ? "text-body" : "text-soft"}`}>{r.blurb}</p>
              <span className={`mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold ${light ? "text-cblue" : "text-sky"}`}>
                Learn more <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
              </span>
            </Link>
          );
        })}
        <Link to={homeLink("#industries")} className="card-surface block p-6">
          <h3 className={`font-display text-lg font-bold ${light ? "" : "text-white"}`}>Industries we work with</h3>
          <p className={`mt-2 text-[0.93rem] leading-relaxed ${light ? "text-body" : "text-soft"}`}>
            Manufacturing, textiles, chemicals, wholesale, real estate and education.
          </p>
          <span className={`mt-4 inline-flex items-center gap-1.5 font-display text-sm font-bold ${light ? "text-cblue" : "text-sky"}`}>
            See industries <ArrowUpRight size={15} strokeWidth={2.4} aria-hidden="true" />
          </span>
        </Link>
      </div>
    </>
  );
}

export function CtaBand({ note }) {
  return (
    <section className="relative overflow-x-clip border-t border-sky-500/10 py-24 sm:py-28" data-testid="page-cta">
      <div className="glow-orb left-[25%] top-[10%] h-[340px] w-[340px] bg-cblue/20" aria-hidden="true" />
      <div className="relative mx-auto max-w-3xl px-5 text-center sm:px-8">
        <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Discuss a business problem with <span className="whitespace-nowrap text-sky">Cengen AI</span>
        </h2>
        <p className="mt-5 text-base leading-relaxed text-soft">
          Tell us about the process that is slowing your business down. We will ask a few questions, tell you honestly
          whether AI, automation or a simpler fix is the right answer, and propose clear next steps.
        </p>
        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <Link to={homeLink("#contact")} className="btn-primary">
            Send an enquiry <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
          </Link>
          {LINKS.email && (
            <a href={LINKS.email} className="btn-ghost">Email {CONFIG.BUSINESS_EMAIL}</a>
          )}
          {LINKS.whatsapp && (
            <a href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="btn-ghost">WhatsApp</a>
          )}
        </div>
        <p className="mt-8 text-sm text-dim">
          Based in {CONFIG.LOCATION}. We work with businesses across India and with international teams remotely.
        </p>
        {note && <p className="mt-3 text-xs text-dim">{note}</p>}
      </div>
    </section>
  );
}

export default function ServicePage({ page }) {
  usePageMeta(pageMeta(page));

  useEffect(() => {
    // A visitor who landed on an inner page should not get the cinematic
    // intro if they later click through to the homepage in the same session.
    try {
      sessionStorage.setItem("cengen_intro_seen", "1"); // same key as App.js
    } catch {
      /* private mode */
    }
  }, []);

  // Alternate dark / light sections; callouts are always dark panels.
  let prevLight = false; // the hero is dark
  const sections = page.blocks.map((b) => {
    const light = b.type === "callout" ? false : !prevLight;
    const tight = !light && !prevLight; // two dark sections in a row: avoid a double gap
    prevLight = light;
    return { b, light, tight };
  });
  const faqLight = !prevLight;
  const relatedLight = !faqLight;

  return (
    <>
      <SiteHeader />
      <main id="top" data-testid={`page-${page.slug}`}>
        <section className="relative overflow-x-clip pb-20 pt-32 sm:pb-24 sm:pt-40">
          <div className="glow-orb right-[8%] top-[10%] h-[380px] w-[380px] bg-cblue/20" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-dim">
                <li><Link to="/" className="transition hover:text-white">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-soft">{page.navLabel}</li>
              </ol>
            </nav>
            <span className="lbl mt-8">{page.eyebrow}</span>
            <h1 className="mt-6 max-w-4xl font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">
              {page.h1}
            </h1>
            <p className="mt-7 max-w-3xl text-lg leading-relaxed text-soft">{page.lead}</p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link to={homeLink("#contact")} className="btn-primary" data-testid="page-hero-cta">
                Discuss your project <ArrowUpRight size={16} strokeWidth={2.4} aria-hidden="true" />
              </Link>
              {LINKS.email && <a href={LINKS.email} className="btn-ghost">Email us</a>}
            </div>
          </div>
        </section>

        {sections.map(({ b, light, tight }) => {
          const Block = BLOCKS[b.type];
          return (
            <Section key={b.title} light={light} className={tight ? "!pt-0" : ""}>
              <Block b={b} light={light} />
            </Section>
          );
        })}

        <Section light={faqLight}>
          <Faq page={page} light={faqLight} />
        </Section>
        <Section light={relatedLight}>
          <Related page={page} light={relatedLight} />
        </Section>
        <CtaBand note={page.note} />
      </main>
      <Footer />
    </>
  );
}
