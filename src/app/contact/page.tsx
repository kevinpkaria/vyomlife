import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact · Request a Sample — Vyomlife",
  description:
    "Start a conversation with Vyomlife. Request a sample, arrange a principal introduction, or discuss your distribution requirements for India.",
};

export default function ContactPage() {
  return (
    <section className="contact shell" id="partner">
      <div className="contact__left">
        <div className="mono" style={{ color: "var(--saffron)" }}>
          — § 05 · Contact
        </div>
        <h1>
          Partner
          <br />
          <em>in thought.</em>
          <br />
          Expert in
          <br />
          <em>execution.</em>
        </h1>
        <p>
          Tell us about your principal, your molecule, your market. The
          Vyomlife desk responds within one business day — with a person, not
          an autoresponder.
        </p>

        <div className="contact__details">
          <div className="contact__detail">
            <label>Head Office</label>
            <span>Mumbai · Maharashtra · India</span>
          </div>
          <div className="contact__detail">
            <label>Email</label>
            <span>
              <a
                href="mailto:hello@vyomlife.com"
                style={{ borderBottom: "1px solid var(--ink)" }}
              >
                hello@vyomlife.com
              </a>
            </span>
          </div>
          <div className="contact__detail">
            <label>Phone</label>
            <span>+91 · 22 · 0000 · 0000</span>
          </div>
          <div className="contact__detail">
            <label>Hours</label>
            <span>Mon–Sat · 10:00–19:00 IST</span>
          </div>
          <div className="contact__detail">
            <label>Certifications</label>
            <span className="mono-sm" style={{ color: "var(--ink-soft)" }}>
              GDP · GMP · WHO-GMP · ISO 9001:2015 · FSSAI
            </span>
          </div>
        </div>

        <div
          style={{
            marginTop: 40,
            padding: 24,
            background: "var(--forest)",
            color: "var(--paper-soft)",
            borderRadius: 2,
            position: "relative",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(400px 200px at 100% 0%, rgba(217,161,75,.25), transparent 60%)",
              pointerEvents: "none",
            }}
          />
          <div className="mono" style={{ color: "var(--amber)", position: "relative" }}>
            — For Principals
          </div>
          <p
            style={{
              margin: "14px 0 0",
              fontSize: 16,
              lineHeight: 1.55,
              position: "relative",
              color: "rgba(242,236,220,.9)",
            }}
          >
            Are you a manufacturer looking to enter or scale in the India
            market? We act as a local operating partner — with the
            documentation, warehousing, and relationships to move fast without
            breaking compliance.
          </p>
          <a
            href="mailto:principals@vyomlife.com"
            style={{
              marginTop: 18,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontFamily: "var(--ff-mono)",
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--amber)",
              borderBottom: "1px solid var(--amber)",
              paddingBottom: 3,
              position: "relative",
            }}
          >
            principals@vyomlife.com →
          </a>
        </div>
      </div>

      <ContactForm />
    </section>
  );
}
