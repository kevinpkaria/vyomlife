"use client";

import { useEffect, useState } from "react";
import Arrow from "./Arrow";

export default function ContactForm() {
  const [ref, setRef] = useState("000241");
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setRef(String(Math.floor(100000 + Math.random() * 899999)));
  }, []);

  return (
    <form
      className="form"
      id="sample"
      onSubmit={(e) => {
        e.preventDefault();
        setSubmitted(true);
      }}
    >
      <div className="form__head">
        <h3>Sample Request</h3>
        <span className="ref">Ref · {ref}</span>
      </div>

      <label className="field">
        <span>Your name</span>
        <input type="text" name="name" required placeholder="e.g. Ananya Rao" />
      </label>

      <div className="form__row">
        <label className="field">
          <span>Company</span>
          <input type="text" name="company" required placeholder="e.g. Nordic Bioactives" />
        </label>
        <label className="field">
          <span>Role</span>
          <input type="text" name="role" placeholder="e.g. Head of R&D" />
        </label>
      </div>

      <div className="form__row">
        <label className="field">
          <span>Email</span>
          <input type="email" name="email" required placeholder="you@company.com" />
        </label>
        <label className="field">
          <span>Phone</span>
          <input type="tel" name="phone" placeholder="+91 ..." />
        </label>
      </div>

      <div className="form__row">
        <label className="field">
          <span>I&rsquo;m interested in</span>
          <select name="interest" required defaultValue="">
            <option value="" disabled>Select…</option>
            <option>Pharmaceutical distribution</option>
            <option>Nutraceutical actives</option>
            <option>Excipients &amp; formulation</option>
            <option>Principal partnership</option>
            <option>Something else</option>
          </select>
        </label>
        <label className="field">
          <span>Volume (indicative)</span>
          <select name="volume" defaultValue="">
            <option value="" disabled>Select…</option>
            <option>Sample · under 1 kg</option>
            <option>Pilot · 1 to 50 kg</option>
            <option>Commercial · 50 kg to 1 MT</option>
            <option>Commercial · 1 MT and above</option>
          </select>
        </label>
      </div>

      <label className="field">
        <span>The brief</span>
        <textarea
          name="message"
          placeholder="A few lines on the molecule, dosage form, region, or timing. The more specific, the faster we can help."
        />
      </label>

      <button type="submit" className="form__submit" disabled={submitted}>
        <span>{submitted ? "Received" : "Submit sample request"}</span>
        <Arrow />
      </button>

      {submitted && (
        <div
          style={{
            marginTop: 12,
            padding: "16px 18px",
            background: "var(--accent-3)",
            color: "var(--ink)",
            border: "1px solid var(--accent)",
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--accent)" }}>
            Received · Ref {ref}
          </div>
          <p style={{ margin: "8px 0 0", fontSize: 15, color: "var(--ink-2)" }}>
            Thank you. Our desk will respond within one business day with a
            tailored next step. Typically a CoA packet, a sample dispatch
            window, or a 20-minute call.
          </p>
        </div>
      )}

      <div
        style={{
          marginTop: 8,
          paddingTop: 14,
          borderTop: "1px solid var(--rule)",
          fontSize: 12,
          color: "var(--ink-3)",
        }}
      >
        Your data stays with us. No third-party sharing.
      </div>
    </form>
  );
}
