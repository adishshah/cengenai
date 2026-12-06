import { Reveal } from "@/lib/motion";
import { CMark } from "@/components/brand/CMark";
import { CONFIG } from "@/config";

/* Rendered only when CONFIG.FOUNDER_NAME and CONFIG.FOUNDER_BIO are both set.
   No portrait is shown: no verified founder photo exists yet. */
export default function FounderSection() {
  if (!CONFIG.FOUNDER_NAME || !CONFIG.FOUNDER_BIO) return null;

  return (
    <section className="relative py-24 sm:py-28" id="about" data-testid="founder-section">
      <div className="glow-orb right-[12%] bottom-[10%] h-[300px] w-[300px] bg-vio/10" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <div className="card-surface flex aspect-square max-w-sm items-center justify-center">
            <div className="text-center">
              <CMark size={110} id="founder" />
              <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
                Founder-led · hands-on
              </p>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <span className="lbl">08 — About</span>
          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Founder-led, <span className="text-sky">hands-on.</span>
          </h2>
          <p className="mt-6 font-display text-xl font-bold text-white" data-testid="founder-name">
            {CONFIG.FOUNDER_NAME}
          </p>
          <p className="mt-3 max-w-2xl text-[0.98rem] leading-relaxed text-slate-300" data-testid="founder-bio">
            {CONFIG.FOUNDER_BIO}
          </p>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
            {CONFIG.LOCATION}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
