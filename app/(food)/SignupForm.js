"use client";
import { useState } from "react";

const CITIES = [
  { code: "RAK", rot: -8 },
  { code: "TNG", rot: 5 },
  { code: "ESU", rot: -3 },
  { code: "CHF", rot: 7 },
];

function Stamps({ stamps, emptyStamps, founding }) {
  return (
    <div className="ss-form-stamps" aria-label={founding ? "Souk Passport: Marrakech stamped, three cities to go" : "Souk Passport: four cities to visit"}>
      {CITIES.map(({ code, rot }) => {
        const filled = founding && code === "RAK";
        return (
          <div
            key={code}
            className="ss-form-stamp"
            style={filled ? { transform: `rotate(${rot}deg)` } : undefined}
            aria-hidden="true"
            dangerouslySetInnerHTML={{ __html: filled ? stamps[code] : emptyStamps[code] }}
          />
        );
      })}
    </div>
  );
}

export default function SignupForm({ closesIso, stamps, emptyStamps }) {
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
        setState({ status: "done", already: data.already, name: body.firstName });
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
        <Stamps stamps={stamps} emptyStamps={emptyStamps} founding={founding} />
        <h2>Welcome aboard, {state.name}.</h2>
        <p>
          {state.already ? "You were already on the list. " : ""}
          {founding
            ? "You’re a Founding Flyer: Marrakech is already stamped in your passport. We’ll text you when we open."
            : "Your Souk Passport is ready. We’ll text you when we open."}
        </p>
      </div>
    );
  }

  return (
    <form className="ss-join" onSubmit={onSubmit} noValidate>
      <p className="ss-kicker">{founding ? "Founding Flyer · until we open Jan 17" : "Join the waitlist"}</p>
      <h2>Get your Souk Passport</h2>
      <p className="ss-join-sub">
        {founding
          ? "Sign up before we open and Marrakech is stamped for you. Visit all four cities for a free bowl."
          : "Every order stamps a city. Visit all four for a free bowl."}
      </p>
      <Stamps stamps={stamps} emptyStamps={emptyStamps} founding={founding} />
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
        <span>
          Text me about my Souk Passport and opening day. Up to 4 texts a month; message and data rates may apply. Reply
          STOP to opt out, HELP for help. Not required to sign up.
        </span>
      </label>
      <button className="ss-btn ss-btn-full" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Issuing your passport…" : "Issue my passport"}
      </button>
      <p className="ss-err" role="alert">{state.status === "error" ? state.message : ""}</p>
      <p className="ss-fine">
        By signing up you agree to our <a href="/terms">Terms</a> and <a href="/privacy">Privacy Policy</a>. Perks are part of a
        concept still in development and may change.
      </p>
    </form>
  );
}
