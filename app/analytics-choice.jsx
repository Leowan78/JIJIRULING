"use client";

import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/next";
import { analyticsEnabled } from "./analytics-consent.mjs";

const key = "jiji-analytics-choice";

export default function AnalyticsChoice() {
  const [choice, setChoice] = useState(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { const saved = localStorage.getItem(key); setChoice(saved || "unset"); setOpen(!saved); }, []);
  function choose(value) {
    localStorage.setItem(key, value);
    window.location.reload();
  }
  function beforeSend(event) {
    if (!analyticsEnabled(localStorage.getItem(key))) return null;
    const url = new URL(event.url, window.location.origin);
    url.search = ""; url.hash = "";
    return { ...event, url: url.toString() };
  }
  return <>
    {analyticsEnabled(choice) && <Analytics beforeSend={beforeSend} />}
    <button type="button" className="analytics-settings" onClick={() => setOpen(true)}>Cookie Settings</button>
    {open && <div className="analytics-banner" role="region" aria-label="Analytics preferences">
      <p>May we use privacy-friendly analytics to understand visits? Your birth details and readings are not included. <a href="/privacy">Privacy Policy</a></p>
      <button type="button" onClick={() => choose("accepted")}>Accept analytics</button>
      <button type="button" onClick={() => choose("rejected")}>Reject analytics</button>
    </div>}
  </>;
}
