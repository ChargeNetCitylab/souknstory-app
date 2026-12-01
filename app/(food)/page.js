import { ART } from "@/lib/foodArt";
import Countdown from "./Countdown";
import SignupForm from "./SignupForm";
import { DISHES } from "./dishes";
import "./food.css";

export const metadata = {
  title: "Souk n Story · Moroccan kitchen coming to Charlotte",
};

// Launch details live here so the page updates from one place.
const LAUNCH_ISO = "2027-02-12T11:00:00-05:00";
const FOUNDING_CLOSES_ISO = "2027-02-15T00:00:00-05:00";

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
            msemen to your door. Help us build the menu: tell us the dish you’ve been missing.
          </p>
          <Countdown launchIso={LAUNCH_ISO} />
          <p className="ss-small">Opening February 2027. Waitlist members hear first.</p>
          <div className="ss-cities" aria-label="Inspired by Marrakech, Tangier, Essaouira and Chefchaouen">
            {["RAK", "TNG", "ESU", "CHF"].map((c) => (
              <Svg key={c} className="ss-city" html={ART.icons[c]} />
            ))}
          </div>
        </div>
        <SignupForm closesIso={FOUNDING_CLOSES_ISO} stampHtml={ART.stamps.RAK} dishes={DISHES} />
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
