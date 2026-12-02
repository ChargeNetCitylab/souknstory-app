// Shared settings and page chrome for the Souk n Story site.
import { ART } from "@/lib/foodArt";

export const SITE = {
  legalName: "ChargeNetCity LLC", // legal entity behind the Souk n Story brand
  brand: "Souk n Story",
  email: "hello@souknstory.com",
  instagram: "https://instagram.com/souknstory",
  city: "Charlotte, North Carolina",
  launchIso: "2027-01-17T11:00:00-05:00", // opening: Sunday, January 17, 2027
  launchLabel: "Sunday, January 17, 2027",
  foundingClosesIso: "2027-01-17T11:00:00-05:00", // Founding Flyers = signed up before opening
  policyDate: "December 1, 2026",
  hours: "Tue–Thu, Sat & Sun 11 AM – 9 PM · Fri 2 – 9 PM (no lunch, closed for Jumu'ah) · Closed Mondays",
};

export const Svg = ({ html, className }) => <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;

export function Wordmark({ arabic = false }) {
  return (
    <span className="ss-wm">
      <span className="ss-wm-name">
        Souk <i>n</i> Story
      </span>
      {arabic && (
        <span className="ss-wm-ar" lang="ar">
          سوق وحكاية
        </span>
      )}
    </span>
  );
}

export function Notice() {
  return (
    <div className="ss-notice" role="note">
      <span>
        <b>Preview.</b> Souk n Story is still in development: the menu, prices, perks and dates may change.
      </span>{" "}
      <a href="/#feedback">Tell us what you think</a>
    </div>
  );
}

export function Header({ cta = true }) {
  return (
    <header className="ss-top">
      <a className="ss-brand" href="/" aria-label="Souk n Story home">
        <Svg className="ss-logo" html={ART.logo} />
        <Wordmark />
      </a>
      {cta && (
        <a className="ss-pill" href="/#join">
          Join the waitlist
        </a>
      )}
    </header>
  );
}

export function PatternBand() {
  const order = ["ESU", "RAK", "TNG", "CHF"];
  return (
    <div className="ss-band" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <Svg key={i} className="ss-band-tile" html={ART.tiles[order[i % 4]]} />
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="ss-foot">
      <div className="ss-brand">
        <Svg className="ss-logo" html={ART.logo} />
        <Wordmark arabic />
      </div>
      <div className="ss-foot-meta">
        <p>Delivery across Charlotte · opening {SITE.launchLabel}</p>
        <p>{SITE.hours}</p>
        <p>
          <a href={SITE.instagram}>@souknstory</a> · <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </p>
        <p className="ss-foot-legal">
          © 2026 {SITE.legalName}. Souk n Story is a brand of {SITE.legalName}. ·{" "}
          <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
        </p>
      </div>
    </footer>
  );
}
