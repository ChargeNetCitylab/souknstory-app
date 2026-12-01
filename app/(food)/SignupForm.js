"use client";
import { useState } from "react";

export default function SignupForm({ closesIso, stampHtml }) {
  const founding = Date.now() < new Date(closesIso).getTime();
  const [state, setState] = useState({ status: "idle", message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      firstName: String(f.get("firstName") || "").trim(),
      phone: String(f.get("phone") || "").trim(),
      email: String(f.get("email") || "").trim(),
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
        setState({ status: "done", message: data.already ? "You’re already on the list." : "", name: body.firstName });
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
        <div className="ss-join-stamp" aria-hidden="true" dangerouslySetInnerHTML={{ __html: stampHtml }} />
        <h2>Welcome aboard, {state.name}.</h2>
        <p>
          {state.message ? `${state.message} ` : ""}
          {founding
            ? "You’re a Founding Flyer: Marrakech is already stamped in your passport. We’ll text you when boarding opens on Feb 12."
            : "Your Souk Passport is ready. We’ll text you when boarding opens on Feb 12."}
        </p>
      </div>
    );
  }

  return (
    <form className="ss-join" onSubmit={onSubmit} noValidate>
      <p className="ss-kicker">{founding ? "Founding Flyer · until Feb 14" : "Souk Passport"}</p>
      <h2>{founding ? "Get your passport before we open" : "Get your Souk Passport"}</h2>
      <ul className="ss-join-perks">
        <li>Marrakech stamped before your first order</li>
        <li>Bonus stamps opening week</li>
        <li>A free bowl every time you visit all four cities</li>
      </ul>
      <label htmlFor="ss-fn">First name</label>
      <input id="ss-fn" name="firstName" autoComplete="given-name" required />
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
        <span>Text me about my passport and opening day. A few texts a month at most. Reply STOP to opt out.</span>
      </label>
      <button className="ss-btn ss-btn-full" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Issuing your passport…" : "Issue my passport"}
      </button>
      <p className="ss-err" role="alert">{state.status === "error" ? state.message : ""}</p>
    </form>
  );
}
