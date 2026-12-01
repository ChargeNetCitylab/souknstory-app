import { ART } from "@/lib/foodArt";
import Countdown from "./Countdown";
import SignupForm from "./SignupForm";
import "./food.css";

export const metadata = {
  title: "Souk n Story · Moroccan kitchen in Charlotte · Opening Feb 12",
};

// Launch details live here so the whole page updates from one place.
const LAUNCH_ISO = "2027-02-12T11:00:00-05:00";
const FOUNDING_CLOSES_ISO = "2027-02-15T00:00:00-05:00";

const CITIES = [
  { code: "RAK", city: "Marrakech", protein: "Lamb Tagine", note: "Slow-braised with prunes, honey and ginger.", price: "$16", tag: "Signature" },
  { code: "TNG", city: "Tangier", protein: "Beef Kefta", note: "Cumin and paprika, grilled to order.", price: "$14" },
  { code: "ESU", city: "Essaouira", protein: "Chermoula Chicken", note: "Herb, garlic and lemon marinade, griddled.", price: "$13.50" },
  { code: "CHF", city: "Chefchaouen", protein: "Harissa Chickpeas", note: "Roasted crisp in harissa.", price: "$12", tag: "Vegan" },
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
    <div className="ss">
      <header className="ss-top">
        <a className="ss-brand" href="/" aria-label="Souk n Story home">
          <Svg className="ss-logo" html={ART.logo} />
          <Wordmark />
        </a>
        <nav className="ss-nav" aria-label="Sections">
          <a href="#menu">Menu</a>
          <a href="#passport">Souk Passport</a>
          <a href="#catering">Catering</a>
          <a className="ss-pill" href="#join">Join the waitlist</a>
        </nav>
      </header>

      <section className="ss-hero" id="join">
        <div className="ss-hero-copy">
          <p className="ss-kicker">Flight SNS 704 · Charlotte → Morocco</p>
          <h1>Morocco, no passport needed.</h1>
          <p className="ss-lede">
            A build-your-own Moroccan kitchen. Pick a city, build your bowl, and it’s at your door. Made fresh every
            morning, delivered across Charlotte.
          </p>
          <Countdown launchIso={LAUNCH_ISO} />
          <p className="ss-small">First orders take off Friday, February 12, 2027 at 11 am.</p>
        </div>
        <SignupForm closesIso={FOUNDING_CLOSES_ISO} stampHtml={ART.stamps.RAK} />
      </section>

      <PatternBand />

      <section className="ss-sec" id="menu">
        <div className="ss-sec-head">
          <h2>Four cities. Four bowls.</h2>
          <p>Choose a bowl or a msemen wrap, then your destination. Your protein sets the fare. Halal chicken, beef and lamb, plus a vegan option.</p>
        </div>
        <div className="ss-dests">
          {CITIES.map((c) => (
            <article className={`ss-dest ss-${c.code}`} key={c.code}>
              <div className="ss-dest-img">
                <Svg className="ss-dish" html={ART.dishes[c.code]} />
                {c.tag && <span className="ss-tag">{c.tag}</span>}
                <Svg className="ss-dest-icon" html={ART.icons[c.code]} />
              </div>
              <div className="ss-dest-body">
                <h3>{c.city}</h3>
                <p className="ss-prot">{c.protein}</p>
                <p className="ss-note">{c.note}</p>
                <p className="ss-price">{c.price}</p>
              </div>
            </article>
          ))}
        </div>
        <ol className="ss-steps">
          <li><b>Choose your ride</b>Souk Bowl over couscous, saffron rice or greens, or a Msemen Wrap with fries tucked inside.</li>
          <li><b>Pick a destination</b>Lamb, kefta, chermoula chicken or harissa chickpeas.</li>
          <li><b>Pack your bowl</b>Six toppings made this morning and three sauces: chermoula, harissa, yogurt-mint.</li>
        </ol>
      </section>

      <section className="ss-pass" id="passport">
        <div className="ss-pass-page">
          <div className="ss-pass-head">
            <span>Souk Passport</span>
            <span className="ss-mono">Founding Flyer</span>
          </div>
          <div className="ss-stamps">
            <Svg className="ss-stamp r1" html={ART.stamps.RAK} />
            <Svg className="ss-stamp" html={ART.emptyStamps.TNG} />
            <Svg className="ss-stamp" html={ART.emptyStamps.ESU} />
            <Svg className="ss-stamp" html={ART.emptyStamps.CHF} />
          </div>
        </div>
        <div className="ss-pass-copy">
          <p className="ss-kicker">The Souk Passport</p>
          <h2>Visit all four cities. Your next bowl is on us.</h2>
          <p>
            Every order stamps the city you chose. Collect all four and a free bowl lands in your passport, then a new
            trip begins. Ordered through a delivery app? Scan the code on your bag’s boarding-pass seal.
          </p>
          <ul className="ss-perks">
            <li><b>Founding Flyers</b> (signed up by Feb 14): Marrakech stamped before you’ve ordered.</li>
            <li><b>Opening week</b> (Feb 12–18): every Founding Flyer order earns a bonus stamp.</li>
            <li><b>For good:</b> the Founding Flyer badge on your passport. Founding perks end March 31, 2027.</li>
          </ul>
          <a className="ss-btn" href="#join">Become a Founding Flyer</a>
        </div>
      </section>

      <section className="ss-sec ss-duo">
        <div className="ss-card ss-card-terra">
          <p className="ss-kicker">Opening weekend · Feb 12–14</p>
          <h2>Date night or game night?</h2>
          <p>Valentine’s Day and the big game land on the same Sunday. We’ve got both.</p>
          <ul className="ss-offers">
            <li><span>Honeymoon in Marrakech · for 2</span><b>$39</b></li>
            <li><span>Big Game Souk Pack · for 4</span><b>$72</b></li>
            <li><span>Iftar Box · every night of Ramadan</span><b>$20</b></li>
          </ul>
        </div>
        <div className="ss-card" id="catering">
          <p className="ss-kicker">Group travel</p>
          <h2>Catering for the office</h2>
          <p>The Souk Pack serves 4 for $64. Our catering bar for 10 or more is $15 a person, with all four destinations and every topping.</p>
          <p className="ss-contact">
            Email <a href="mailto:hello@souknstory.com">hello@souknstory.com</a>
          </p>
        </div>
      </section>

      <PatternBand />

      <footer className="ss-foot">
        <div className="ss-brand">
          <Svg className="ss-logo" html={ART.logo} />
          <Wordmark arabic />
        </div>
        <div className="ss-foot-meta">
          <p>Delivery across Charlotte · opening February 12, 2027</p>
          <p>
            <a href="https://instagram.com/souknstory">@souknstory</a> · <a href="mailto:hello@souknstory.com">hello@souknstory.com</a>
          </p>
        </div>
      </footer>
    </div>
  );
}
