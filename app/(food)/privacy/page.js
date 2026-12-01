import { SITE, Header, Footer, Notice } from "../site";
import "../food.css";

export const metadata = {
  title: "Privacy Policy · Souk n Story",
  description: `How ${SITE.legalName} (Souk n Story) collects and uses your information.`,
};

export default function Privacy() {
  const { legalName, email, city, policyDate } = SITE;
  return (
    <div className="ss ss-legal-page">
      <Notice />
      <Header />
      <main className="ss-legal">
        <p className="ss-kicker">Legal</p>
        <h1>Privacy Policy</h1>
        <p className="ss-legal-date">Effective {policyDate}</p>

        <p>
          Souk n Story is a brand of <b>{legalName}</b>, based in {city} (“we”, “us”). This policy explains what we collect
          through souknstory.com, why, and the choices you have. Souk n Story is a concept still in development, so this
          policy covers our waitlist, Souk Passport sign-ups and feedback today; we will update it before we start taking
          orders.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li><b>Waitlist and Souk Passport sign-up:</b> your first name, mobile number, optional email, whether you agreed to texts, and when you signed up.</li>
          <li><b>Feedback:</b> the message you send and your email, if you choose to give it.</li>
          <li><b>Technical data:</b> our hosting provider keeps standard server logs (such as IP address, browser type and pages requested) to run and secure the site.</li>
        </ul>
        <p>We do not use advertising or tracking cookies on this site, and we do not collect payment details here.</p>

        <h2>How we use it</h2>
        <ul>
          <li>To hold your place on the waitlist and set up your Souk Passport and any early sign-up perks.</li>
          <li>To text or email you about our opening and your passport, only if you agreed.</li>
          <li>To read and act on your feedback as we build the menu and service.</li>
          <li>To keep the site secure and working.</li>
        </ul>

        <h2>Text messages</h2>
        <p>
          If you tick the box, we may text you about your Souk Passport and our opening: up to 4 messages a month. Message
          and data rates may apply. Reply <b>STOP</b> to opt out at any time, or <b>HELP</b> for help. Agreeing to texts is
          not required to join the waitlist. We do not share your mobile number with anyone for their own marketing.
        </p>

        <h2>Who we share it with</h2>
        <p>
          We do not sell or rent your personal information. We share it only with service providers that help us run the
          site, under their own privacy and security terms: Vercel (website hosting), Supabase (database), and, once texts
          begin, a text-messaging provider. We may also disclose information if the law requires it.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep waitlist and passport information while the program runs or until you ask us to delete it. We keep
          feedback as long as it helps us improve.
        </p>

        <h2>Your choices</h2>
        <ul>
          <li>Opt out of texts by replying STOP.</li>
          <li>Ask to see, correct or delete your information by emailing <a href={`mailto:${email}`}>{email}</a>. We will reply within 30 days.</li>
        </ul>

        <h2>Children</h2>
        <p>This site is not meant for children under 13, and we do not knowingly collect their information.</p>

        <h2>Security</h2>
        <p>
          We use reputable providers and limit who can see sign-up data. No method of sending or storing data is completely
          secure, but we work to protect yours.
        </p>

        <h2>Changes</h2>
        <p>We will post any changes on this page and update the date above.</p>

        <h2>Contact</h2>
        <p>
          {legalName} · Souk n Story · {city} · <a href={`mailto:${email}`}>{email}</a>
        </p>
      </main>
      <Footer />
    </div>
  );
}
