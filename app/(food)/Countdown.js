"use client";
import { useEffect, useState } from "react";

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60) };
}

export default function Countdown({ launchIso }) {
  const target = new Date(launchIso).getTime();
  const [left, setLeft] = useState(null);

  useEffect(() => {
    const tick = () => setLeft(target - Date.now());
    tick();
    const id = setInterval(tick, 30000);
    return () => clearInterval(id);
  }, [target]);

  const p = left === null ? null : parts(left);
  const cell = (v, label) => (
    <div className="ss-cd-cell">
      <span className="ss-cd-num">{p ? String(v).padStart(2, "0") : "--"}</span>
      <span className="ss-cd-lab">{label}</span>
    </div>
  );

  if (left !== null && left <= 0) {
    return (
      <div className="ss-cd" role="status">
        <div className="ss-cd-row"><span className="ss-cd-now">Now boarding · order today</span></div>
      </div>
    );
  }

  return (
    <div className="ss-cd" role="timer" aria-label="Time until we open">
      <div className="ss-cd-head">
        <span>Departures · CLT</span>
        <span className="ss-cd-status">On time</span>
      </div>
      <div className="ss-cd-row">
        {cell(p?.d, "days")}
        {cell(p?.h, "hours")}
        {cell(p?.m, "minutes")}
      </div>
    </div>
  );
}
