"use client";
import { useState } from "react";

export default function FeedbackForm() {
  const [state, setState] = useState({ status: "idle", message: "" });

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const body = {
      message: String(f.get("message") || "").trim(),
      email: String(f.get("email") || "").trim(),
      website: String(f.get("website") || ""), // honeypot
    };
    if (body.message.length < 3) {
      setState({ status: "error", message: "Write a few words first." });
      return;
    }
    setState({ status: "sending", message: "" });
    try {
      const res = await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) setState({ status: "done", message: "" });
      else if (res.status === 503) setState({ status: "error", message: "Feedback isn’t connected yet. Email hello@souknstory.com instead." });
      else setState({ status: "error", message: data.error || "Something went wrong. Please try again." });
    } catch {
      setState({ status: "error", message: "No connection. Please try again." });
    }
  }

  if (state.status === "done") {
    return (
      <div className="ss-fb-form ss-fb-done" role="status">
        <h3>Shukran! Got it.</h3>
        <p>We read every note. Thanks for helping shape the menu.</p>
      </div>
    );
  }

  return (
    <form className="ss-fb-form" onSubmit={onSubmit} noValidate>
      <label htmlFor="ss-fb-msg">Your feedback</label>
      <textarea id="ss-fb-msg" name="message" rows={4} maxLength={2000} placeholder="I’d order every week if you had…" />
      <label htmlFor="ss-fb-em">
        Email <span className="ss-opt">optional, if you’d like a reply</span>
      </label>
      <input id="ss-fb-em" name="email" type="email" autoComplete="email" />
      <div className="ss-hp" aria-hidden="true">
        <label htmlFor="ss-fb-web">Website</label>
        <input id="ss-fb-web" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <button className="ss-btn" type="submit" disabled={state.status === "sending"}>
        {state.status === "sending" ? "Sending…" : "Send feedback"}
      </button>
      <p className="ss-err" role="alert">{state.status === "error" ? state.message : ""}</p>
      <p className="ss-fine">
        By sending feedback you agree we may use your ideas to improve Souk n Story. See our <a href="/terms">Terms</a> and{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
    </form>
  );
}
