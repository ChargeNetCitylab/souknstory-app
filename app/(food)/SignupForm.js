"use client";
import { useState } from "react";

export default function SignupForm({ closesIso, stampHtml, dishes }) {
  const founding = Date.now() < new Date(closesIso).getTime();
  const [picked, setPicked] = useState([]);
  const [state, setState] = useState({ status: "idle", message: "" });

  const toggle = (id) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : p.length >= 3 ? p : [...p, id]));

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      firstName: String(f.get("firstName") || "").trim(),
      phone: String(f.get("phone") || "").trim(),
      email: String(f.get("email") || "").trim(),
      zip: String(f.get("zip") || "").trim(),
      craveDishes: picked,
      craveOther: String(f.get("craveOther") || "").trim(),
      smsConsent: f.get("smsConsent") === "on",
      website: String(f.get("website") || ""), // honeypot
    };
    if (!body.firstName || body.phone.replace(/\D/g, "").length < 10) {
      setState({ status: "error", message: "Add your first name and a 10-digit mobile number." });
      return;
    }
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch("/api/founding-flyers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        const names = dishes.filter((d) => picked.includes(d.id)).map((d) => d.label);
        if (body.craveOther) names.push(body.craveOther);
        setState({ status: "done", already: data.already, name: body.firstName, names });
      } else if (res.status === 503) {
        setState({ status: "error", message: "Sign-ups open in a few days. Email hello@souknstory.com and we’ll add you by hand." });
      } else {
        setState({ status: "error", message: data.error || "Something went wrong. Please try again." });
      }
    } catch {
      setState({ status: "error", message: "No connection. Please try again." });
    }
  }

  if (state.status === "done") {
    return (
      <div className="ss-join ss-join-done" role="status">
        {founding && <div className="ss-join-stamp" aria-hidden="true" dangerouslySetInnerHTML={{ __html: stampHtml }} />}
        <h2>Shukran, {state.name}!</h2>
        <p>
          {state.already ? "You were already on the list, and we’ve noted your answer. " : "You’re on the list. "}
          {state.names.length > 0 && <>We’ve logged your vote for <b>{state.names.join(", ")}</b>. </>}
          {founding ? "As an early sign-up, you’ll get a perk on opening day. " : ""}
          We’ll text you when we open.
        </p>
      </div>
    );
  }

  return (
    <form className="ss-join" onSubmit={onSubmit} noValidate>
      <p className="ss-kicker">Join the waitlist</p>
      <h2>What Moroccan dish do you crave?</h2>
      <p className="ss-join-sub">Pick up to three. The most-wanted dishes make the menu.</p>
      <div className="ss-chips" role="group" aria-label="Dishes you crave">
        {dishes.map((d) => (
          <button
            type="button"
            key={d.id}
            className="ss-chip"
            aria-pressed={picked.includes(d.id)}
            onClick={() => toggle(d.id)}
            disabled={!picked.includes(d.id) && picked.length >= 3}
          >
            {d.label}
          </button>
        ))}
      </div>
      <label htmlFor="ss-other">Something else? Tell us the dish (and where you had it)</label>
      <input id="ss-other" name="craveOther" maxLength={200} placeholder="My grandmother’s seffa from Fes…" />

      <div className="ss-grid2">
        <div>
          <label htmlFor="ss-fn">First name</label>
          <input id="ss-fn" name="firstName" autoComplete="given-name" required />
        </div>
        <div>
          <label htmlFor="ss-zip">
            ZIP <span className="ss-opt">optional</span>
          </label>
          <input id="ss-zip" name="zip" inputMode="numeric" autoComplete="postal-code" maxLength={5} placeholder="28203" />
        </div>
      </div>
      <label htmlFor="ss-ph">Mobile number</label>
      <input id="ss-ph" name="phone" inputMode="tel" autoComplete="tel" required placeholder="(704) 555-0123" />
      <label htmlFor="ss-em">
        Email <span className="ss-opt">optional</span>
      </label>
      <input id="ss-em" name="email" type="email" autoComplete="email" />
      <div className="ss-hp" aria-hidden="true">
        <label htmlFor="ss-web">Website</label>
        <input id="ss-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <label className="ss-check">
        <input type="checkbox" name="smsConsent" defaultChecked />
        <span>Text me when you open{founding ? ", plus my early sign-up perk" : ""}. A few texts a month at most. Reply STOP to opt out.</span>
      </label>
      <button className="ss-btn ss-btn-full" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Saving your spot…" : "Save my spot"}
      </button>
      <p className="ss-err" role="alert">{state.status === "error" ? state.message : ""}</p>
    </form>
  );
}
