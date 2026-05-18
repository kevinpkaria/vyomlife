import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact · Request a Sample · Vyom",
  description:
    "Start a conversation with Vyom. Request a sample, arrange a principal introduction, or discuss your distribution requirements for India.",
};

export default function ContactPage() {
  return (
    <>
    <div className="contact-banner">
      <div className="shell">
        <div className="contact-banner__figure">
          <img src="/images/gen/contact.png" alt="Talk to the Vyom desk" loading="eager" />
        </div>
      </div>
    </div>
    <section className="contact shell" id="partner">
      <div className="contact__left">
        <span className="eyebrow">Contact</span>
        <h1>
          Partner in thought. <span className="hl">Expert in execution.</span>
        </h1>
        <p>
          Tell us about your principal, your molecule, your market. The Vyom
          desk responds within one business day with a person, not an
          autoresponder.
        </p>

        <div className="contact__details">
          <div className="contact__detail">
            <label>Head Office</label>
            <span>Mumbai · Maharashtra · India</span>
          </div>
          <div className="contact__detail">
            <label>Email</label>
            <span>
              <a href="mailto:info@vyomlife.com">info@vyomlife.com</a>
            </span>
          </div>
          <div className="contact__detail">
            <label>Phone</label>
            <span>+91 22 0000 0000</span>
          </div>
          <div className="contact__detail">
            <label>Hours</label>
            <span>Mon to Sat · 10:00 to 19:00 IST</span>
          </div>
          <div className="contact__detail">
            <label>Certifications</label>
            <span style={{ fontSize: 13, color: "var(--ink-3)", letterSpacing: "0.04em" }}>
              GDP · GMP · WHO-GMP · ISO 9001:2015 · FSSAI
            </span>
          </div>
        </div>

        <div className="principals-card">
          <div className="cap">For Principals</div>
          <h4>Looking to enter or scale in India?</h4>
          <p>
            We act as a local operating partner with the documentation,
            warehousing, and relationships to move fast without breaking
            compliance. Regulatory navigation, strategic market access,
            and sustainable order pipelines.
          </p>
          <a href="mailto:principals@vyomlife.com">principals@vyomlife.com →</a>
        </div>
      </div>

      <ContactForm />
    </section>
    </>
  );
}
