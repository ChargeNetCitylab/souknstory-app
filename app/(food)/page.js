import { ART } from "@/lib/foodArt";
import Countdown from "./Countdown";
import SignupForm from "./SignupForm";
import FeedbackForm from "./FeedbackForm";
import { SITE, Svg, Notice, Header, PatternBand, Footer } from "./site";
import { TOPO } from "@/lib/topo";
import { SCENE } from "@/lib/scene";
import "./food.css";

export const metadata = {
  title: "Souk n Story · Moroccan kitchen coming to Charlotte · Opening Jan 17",
};

const TEASER = [
  { code: "RAK", city: "Marrakech", ar: "مراكش", hint: "Slow-braised", rot: -6 },
  { code: "TNG", city: "Tangier", ar: "طنجة", hint: "Off the grill", rot: 4 },
  { code: "ESU", city: "Essaouira", ar: "الصويرة", hint: "From the coast", rot: -3 },
  { code: "CHF", city: "Chefchaouen", ar: "شفشاون", hint: "Blue-city bold", rot: 5 },
];

export default function ComingSoon() {
  return (
    <div className="ss ss-soon">
      <Notice />
      <Header />

      <section className="ss-hero" id="join">
        <div className="ss-fx" aria-hidden="true">
          <div className="ss-fx-glow" />
          <Svg className="ss-fx-topo" html={TOPO} />
          <div className="ss-fx-grain" />
        </div>
        <div className="ss-hero-copy">
          <p className="ss-kicker">Coming soon · Charlotte, NC</p>
          <h1>Morocco, no passport needed.</h1>
          <p className="ss-lede">
            A Moroccan kitchen is coming to Charlotte, delivering slow-braised tagines, fresh-made salads and warm
            msemen to your door. Every order stamps your Souk Passport; visit all four cities and your next bowl is on us.
          </p>
          <Countdown launchIso={SITE.launchIso} />
          <p className="ss-small">Opening {SITE.launchLabel}. Waitlist members hear first.</p>
        </div>
        <SignupForm closesIso={SITE.foundingClosesIso} stamps={ART.stamps} emptyStamps={ART.emptyStamps} />
        <div className="ss-teaser">
          <p className="ss-teaser-head">
            Four cities, four passport stamps. A dish from each is revealed on{" "}
            <a href={SITE.instagram}>@souknstory</a> before we open.
          </p>
          <ul className="ss-cities">
            {TEASER.map((c) => (
              <li className="ss-city" key={c.code}>
                <div className="ss-city-stamp" style={{ transform: `rotate(${c.rot}deg)` }}>
                  <Svg className="ss-city-stamp-art" html={ART.teaserStamps[c.code]} />
                </div>
                <span className="ss-city-name">{c.city}</span>
                <span className="ss-city-ar" lang="ar">{c.ar}</span>
                <span className="ss-city-soon">{c.hint}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ss-scene" aria-label="Illustration: a tagine and mint tea at sunset in front of a Moroccan kasbah">
        <Svg className="ss-scene-art" html={SCENE} />
        <div className="ss-scene-copy">
          <p className="ss-kicker">From the kasbah to your couch</p>
          <h2>Slow-braised at sunset. Delivered in Charlotte.</h2>
        </div>
        <span className="ss-scene-tag">Illustration · food photos coming soon</span>
      </section>

      <section className="ss-fb" id="feedback">
        <div className="ss-fb-copy">
          <p className="ss-kicker">Work in progress</p>
          <h2>Help us build Souk n Story.</h2>
          <p>
            Everything here is a concept we’re still shaping: the dishes, the Souk Passport, the look, even the opening
            date. If something excites you, confuses you or is missing, we want to hear it.
          </p>
        </div>
        <FeedbackForm />
      </section>

      <PatternBand />
      <Footer />
    </div>
  );
}
