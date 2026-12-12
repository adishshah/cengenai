import { Link, useNavigate } from "react-router-dom";
import { Wordmark } from "@/components/brand/CMark";
import { PAGES } from "@/seo/pages";
import { scrollToId } from "@/lib/motion";
import { CONFIG, LINKS, CONTACT_AVAILABLE } from "@/config";

const NAV = [
  ["Solutions", "solutions"],
  ["Workflow", "workflow"],
  ["Industries", "industries"],
  ["Live demos", "demos"],
  ["Approach", "approach"],
  ["FAQ", "faq"],
];

export default function Footer({ onReplayIntro }) {
  const year = new Date().getFullYear();
  const navigate = useNavigate();
  // On the homepage scroll to the section; on inner pages go to it on the homepage.
  const goSection = (e, id) => {
    e.preventDefault();
    if (document.getElementById(id)) scrollToId(id);
    else navigate({ pathname: "/", hash: `#${id}` });
  };
  return (
    <footer className="relative border-t border-sky-500/10 bg-ink" data-testid="site-footer">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Wordmark markSize={30} />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-soft">
              Practical AI systems, business automation and connected software —
              engineered in {CONFIG.LOCATION}.
            </p>
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                data-testid="replay-cinematic-intro-button"
                className="mt-6 rounded-md border border-sky-500/30 px-4 py-2 font-body font-medium text-xs text-sky transition hover:border-sky hover:text-white"
              >
                Replay intro
              </button>
            )}
          </div>

          <nav aria-label="Footer">
            <h2 className="font-display text-sm font-bold text-head">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {NAV.map(([label, id]) => (
                <li key={id}>
                  <a
                    href={`/#${id}`}
                    data-testid={`footer-link-${id}`}
                    onClick={(e) => goSection(e, id)}
                    className="text-sm text-soft transition hover:text-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="font-display text-sm font-bold text-head">Services</h2>
            <ul className="mt-4 space-y-2.5">
              {PAGES.map((p) => (
                <li key={p.slug}>
                  <Link to={p.path} className="text-sm text-soft transition hover:text-white">
                    {p.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-display text-sm font-bold text-head">Reach us</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {CONTACT_AVAILABLE && (
                <li className="text-soft">{CONFIG.LOCATION}</li>
              )}
              {LINKS.email && (
                <li><a data-testid="footer-link-email" href={LINKS.email} className="text-soft transition hover:text-white">{CONFIG.BUSINESS_EMAIL}</a></li>
              )}
              {LINKS.whatsapp && (
                <li><a data-testid="footer-link-whatsapp" href={LINKS.whatsapp} target="_blank" rel="noopener noreferrer" className="text-soft transition hover:text-white">WhatsApp</a></li>
              )}
              {LINKS.booking && (
                <li><a data-testid="footer-link-booking" href={LINKS.booking} target="_blank" rel="noopener noreferrer" className="text-soft transition hover:text-white">Book a call</a></li>
              )}
              {LINKS.linkedin && (
                <li><a data-testid="footer-link-linkedin" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="text-soft transition hover:text-white">LinkedIn</a></li>
              )}
            </ul>
          </div>
        </div>

        <div className="mt-14 max-w-3xl border-t border-white/8 pt-10" id="privacy" data-testid="privacy-policy">
          <h2 className="font-display text-sm font-bold text-head">Privacy policy</h2>
          <div className="mt-4 space-y-3 text-[0.84rem] leading-relaxed text-dim">
            <p>
              <b className="text-head">What we ask for:</b> name, business
              email, company and a project description, plus your consent. We ask
              only so we can reply to your enquiry.
            </p>
            <p>
              <b className="text-head">How it works:</b> the form opens a
              pre-filled email in your own email application. You decide whether
              to send it. This website does not store or transmit form contents
              and has no database.
            </p>
            <p>
              <b className="text-head">Once you send an email:</b> it reaches
              our mailbox and is handled through your and our email providers. We
              use it only to respond to you and do not sell it. To ask what we
              hold about you, or to have it deleted, email us at the address shown
              above.
            </p>
            <p>
              <b className="text-head">Third parties:</b> this site loads
              fonts from Google Fonts. It uses no analytics or advertising
              cookies. We make no compliance or certification claims.
            </p>
          </div>
        </div>

        <p className="mt-10 text-[11px] text-dim">
          © {year} Cengen AI. Demonstrations and scenarios are illustrative.
        </p>
      </div>
    </footer>
  );
}
