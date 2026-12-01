import { SITE, Header, Footer, Notice } from "../site";
import "../food.css";

export const metadata = {
  title: "Terms of Use · Souk n Story",
  description: `Terms for souknstory.com, the waitlist and the Souk Passport program run by ${SITE.legalName}.`,
};

export default function Terms() {
  const { legalName, email, city, policyDate, launchLabel } = SITE;
  return (
    <div className="ss ss-legal-page">
      <Notice />
      <Header />
      <main className="ss-legal">
        <p className="ss-kicker">Legal</p>
        <h1>Terms of Use</h1>
        <p className="ss-legal-date">Effective {policyDate}</p>

        <p>
          These terms apply to souknstory.com, the Souk n Story waitlist and the Souk Passport program, run by{" "}
          <b>{legalName}</b> (“we”, “us”). By using the site or signing up, you agree to them.
        </p>

        <h2>A concept in development</h2>
        <p>
          Souk n Story is not yet open. Everything on this site (the brand, dishes, menu, prices, Souk Passport, perks,
          service area and the planned opening date of {launchLabel}) is a concept still being developed and may change,
          be delayed or be dropped without notice. Nothing on this site is an offer to sell food or a guarantee that we
          will open on a particular date.
        </p>

        <h2>Waitlist and Souk Passport</h2>
        <ul>
          <li>Joining the waitlist is free and does not require a purchase.</li>
          <li>One sign-up per person and per mobile number. You must be at least 13, and give accurate details.</li>
          <li>
            Passport stamps, Founding Flyer perks and free-bowl rewards will be explained in full program rules before we
            start taking orders. Until then, descriptions on this site are previews.
          </li>
          <li>Stamps, perks and rewards have no cash value, cannot be sold or transferred, and may not be combined with other offers unless we say so.</li>
          <li>We may change, pause or end the program, or remove sign-ups we believe are fraudulent or duplicated.</li>
        </ul>

        <h2>Text messages</h2>
        <p>
          If you agree to texts, we may send up to 4 messages a month about your Souk Passport and our opening. Message and
          data rates may apply. Reply STOP to cancel or HELP for help. Consent is not a condition of joining or of any
          purchase. See our <a href="/privacy">Privacy Policy</a> for how we handle your number.
        </p>

        <h2>Your feedback</h2>
        <p>
          We welcome ideas and feedback. If you send any, you agree that we may use it to develop and improve Souk n Story
          without owing you payment or credit, and that we have no duty to keep it confidential. Please don’t send anything
          you consider private or proprietary.
        </p>

        <h2>Our content</h2>
        <p>
          The Souk n Story name, logo, artwork, text and design belong to {legalName}. You may share links to the site, but
          please don’t copy or reuse our branding without permission.
        </p>

        <h2>Using the site</h2>
        <p>Please don’t misuse the site: no automated sign-ups, attempts to break in, or anything unlawful.</p>

        <h2>No warranties; limits on liability</h2>
        <p>
          The site is provided “as is” and “as available”. To the fullest extent the law allows, {legalName} is not liable
          for indirect or consequential losses arising from your use of the site, the waitlist or the Souk Passport preview,
          and our total liability for any claim about them is limited to $50.
        </p>

        <h2>Governing law</h2>
        <p>These terms are governed by the laws of North Carolina, and any dispute will be handled in the courts of Mecklenburg County, North Carolina.</p>

        <h2>Changes and contact</h2>
        <p>
          We may update these terms and will post changes here with a new date. Questions:{" "}
          <a href={`mailto:${email}`}>{email}</a> · {legalName} · {city}.
        </p>
      </main>
      <Footer />
    </div>
  );
}
