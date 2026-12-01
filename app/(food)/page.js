import { ART } from "@/lib/foodArt";
import Countdown from "./Countdown";
import SignupForm from "./SignupForm";
import "./food.css";

export const metadata = {
  title: "Souk n Story · Moroccan kitchen coming to Charlotte",
};

// Launch details live here so the page updates from one place.
const LAUNCH_ISO = "2027-02-12T11:00:00-05:00";
const FOUNDING_CLOSES_ISO = "2027-02-15T00:00:00-05:00";

const TEASER = [
  { code: "RAK", city: "Marrakech", ar: "مراكش", hint: "Slow-braised" },
  { code: "TNG", city: "Tangier", ar: "طنجة", hint: "Off the grill" },
  { code: "ESU", city: "Essaouira", ar: "الصويرة", hint: "From the coast" },
  { code: "CHF", city: "Chefchaouen", ar: "شفشاون", hint: "Blue-city bold" },
];

const Svg = ({ html, className }) => <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />;

function Wordmark({ arabic = false }) {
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

function PatternBand() {
  const order = ["ESU", "RAK", "TNG", "CHF"];
  return (
    <div className="ss-band" aria-hidden="true">
      {Array.from({ length: 40 }, (_, i) => (
        <Svg key={i} className="ss-band-tile" html={ART.tiles[order[i % 4]]} />
      ))}
    </div>
  );
}

export default function ComingSoon() {
  return (
    <div className="ss ss-soon">
      <header className="ss-top">
        <span className="ss-brand">
          <Svg className="ss-logo" html={ART.logo} />
          <Wordmark />
        </span>
        <a className="ss-pill" href="#join">Join the waitlist</a>
      </header>

      <section className="ss-hero" id="join">
        <div className="ss-hero-copy">
          <p className="ss-kicker">Coming soon · Charlotte, NC</p>
          <h1>Morocco, no passport needed.</h1>
          <p className="ss-lede">
            A Moroccan kitchen is coming to Charlotte, delivering slow-braised tagines, fresh-made salads and warm
            msemen to your door. Every order stamps your Souk Passport; visit all four cities and your next bowl is on us.
          </p>
          <Countdown launchIso={LAUNCH_ISO} />
          <p className="ss-small">Opening February 2027. Waitlist members hear first.</p>
        </div>
        <SignupForm closesIso={FOUNDING_CLOSES_ISO} stamps={ART.stamps} emptyStamps={ART.emptyStamps} />
        <div className="ss-teaser">
          <p className="ss-teaser-head">Four cities, one kitchen. A dish from each is revealed on <a href="https://instagram.com/souknstory">@souknstory</a> before we open.</p>
          <ul className="ss-cities">
            {TEASER.map((c) => (
              <li className="ss-city" key={c.code}>
                <Svg className="ss-city-icon" html={ART.icons[c.code]} />
                <span className="ss-city-name">{c.city}</span>
                <span className="ss-city-ar" lang="ar">{c.ar}</span>
                <span className="ss-city-soon">{c.hint}</span>
              </li>
            ))}
          </ul>
        </div>

      </section>

      <PatternBand />

      <footer className="ss-foot">
        <div className="ss-brand">
          <Svg className="ss-logo" html={ART.logo} />
          <Wordmark arabic />
        </div>
        <div className="ss-foot-meta">
          <p>Delivery across Charlotte · opening February 2027</p>
          <p>
            <a href="https://instagram.com/souknstory">@souknstory</a> · <a href="mailto:hello@souknstory.com">hello@souknstory.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
