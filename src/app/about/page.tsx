import type { Metadata } from "next";
import Values from "@/components/Values";
import PartnerCTA from "@/components/PartnerCTA";

export const metadata: Metadata = {
  title: "About Vyomlife — Purpose, Principles, Regulatory, Supply",
  description:
    "The purpose, values, regulatory commitment and supply-chain philosophy behind Vyomlife — India's operator-led pharmaceutical and nutraceutical distribution partner.",
};

const WHY = [
  {
    cap: "№ 01",
    h: "Trusted Expertise",
    p: "Years of specialty pharma and nutra experience — deep knowledge of market complexity, regulatory nuance, and principal expectations.",
  },
  {
    cap: "№ 02",
    h: "Reliable & Timely Delivery",
    p: "An efficient supply chain with monitored logistics ensures product reaches the right hand, at the right temperature, at the right hour.",
  },
  {
    cap: "№ 03",
    h: "Comprehensive Portfolio",
    p: "From essential medicines to cutting-edge nutraceuticals, our range is wide enough to consolidate your distribution — and deep enough to matter.",
  },
  {
    cap: "№ 04",
    h: "Customer-Centric Approach",
    p: "Personalized service, proactive communication, flexible dispatch terms. Your success is how our scorecard is kept.",
  },
  {
    cap: "№ 05",
    h: "Strong Partnerships",
    p: "Long-term relationships built on trust and mutual growth — with manufacturers, healthcare providers, and B2B customers alike.",
  },
  {
    cap: "№ 06",
    h: "Innovation-Driven",
    p: "We continuously enhance processes through technology and market insight to deliver seamless, efficient, and measurably better service.",
  },
];

const REGS = [
  {
    cap: "Standard",
    h: "Strict Compliance",
    p: "Rigorous adherence to national and international requirements: GDP, GMP, WHO-GMP, and applicable health-authority guidelines. Audited regularly and updated for full compliance.",
  },
  {
    cap: "Assurance",
    h: "Quality Management",
    p: "Our QMS guarantees every product meets stringent criteria. We verify authenticity with manufacturers and preserve integrity through storage and transport.",
  },
  {
    cap: "Defence",
    h: "Risk Management",
    p: "We proactively identify and mitigate risks tied to product safety, handling, and documentation — minimising disruption, maximising protection for clients and patients.",
  },
  {
    cap: "Practice",
    h: "Continuous Improvement",
    p: "We invest in training, technology, and process optimisation to align with evolving industry best practice — regulation is a moving target and we move with it.",
  },
];

const STAGES = [
  {
    n: "№ 01",
    h: "Integrated Logistics.",
    p: "Warehousing, transportation, and inventory coordinated as one system — maintaining product availability and freshness while minimising lead times.",
  },
  {
    n: "№ 02",
    h: "Cold-Chain Expertise.",
    p: "Temperature-sensitive products travel in monitored, validated cold chains — preserving efficacy from dock to dispensary, documented every step.",
  },
  {
    n: "№ 03",
    h: "Real-Time Tracking & Transparency.",
    p: "Advanced telemetry makes movement visible — clients track shipments, anticipate arrival windows, and plan confidently around them.",
  },
  {
    n: "№ 04",
    h: "Scalable & Flexible Operations.",
    p: "A supply chain that scales with your business — adapting quickly to market shifts and regulatory change without compromising speed or integrity.",
  },
  {
    n: "№ 05",
    h: "Sustainability Focus.",
    p: "We reduce our environmental footprint through eco-conscious transport, packaging, and warehouse practice — because the planet is a stakeholder too.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header>
        <div className="shell about-hero">
          <div>
            <div className="about-hero__meta" style={{ marginBottom: 18 }}>
              № 02 — The Dispensary · est. Mumbai, India
            </div>
            <h1 className="about-hero__big">
              We bridge
              <br />
              <em>manufacturers</em>
              <br />
              &amp; the
              <br />
              Indian health
              <br />
              economy.
            </h1>
          </div>
          <div className="about-hero__side">
            <div className="about-hero__meta">A note from the dispensary</div>
            <p className="about-hero__copy">
              Distribution, done properly, is a quiet craft. It is cold-chain
              telemetry at 3am, a courier re-routed around monsoon flooding, a
              principal sleeping well in Geneva because their India shipment
              cleared customs without surprises.
            </p>
            <p className="about-hero__copy">
              We built Vyomlife to take this craft seriously — because the
              patient at the end of every shipment deserves nothing less.
            </p>
          </div>
        </div>
      </header>

      <section className="section" style={{ paddingTop: 40 }} id="purpose">
        <div className="shell">
          <div className="purpose">
            <aside className="purpose__side">
              <div className="section__idx" style={{ width: "fit-content" }}>
                § 01 — Purpose
              </div>
              <h2 className="purpose__title">
                Access to quality health
                <br />
                is a <em>fundamental right.</em>
              </h2>
            </aside>
            <div className="purpose__body">
              <p>
                At Vyom, our purpose is to empower health and wellness by
                delivering high-quality pharmaceutical and nutraceutical
                products with integrity, reliability, and innovation. We bridge
                manufacturers and healthcare providers — so that safe,
                effective, and cutting-edge solutions reach every corner of
                the market.
              </p>
              <p>
                Driven by a conviction that improving lives is not a slogan,
                we uphold the highest standards of compliance, transparency,
                and customer service. Our team works — visibly and tirelessly
                — to build lasting partnerships with principals and clients,
                fostering trust and mutual growth.
              </p>
              <p>
                We believe access to quality health products is a fundamental
                right. Through an efficient distribution network and a
                knowledge-driven approach, we contribute to a healthier
                society, one product at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Values
        idx="§ 02 — Values"
        title={
          <>
            Six principles
            <br />
            <em>of the dispensary.</em>
          </>
        }
        intro="Non-negotiable operating commitments — encoded into how we hire, pack, invoice, and speak with clients."
      />

      <section
        className="section"
        style={{ background: "var(--paper-soft)", borderTop: "1px solid var(--rule)" }}
        id="why"
      >
        <div className="shell">
          <div className="section__head">
            <div className="section__idx">§ 03 — Why partner with Vyom</div>
            <h2 className="section__title">
              The quiet <em>advantages</em>
              <br />
              behind every shipment.
            </h2>
            <p className="section__intro">
              Distribution is a margin business; advantage comes from operator
              discipline. Here is ours.
            </p>
          </div>

          <div
            className="regs__grid"
            style={{ gridTemplateColumns: "repeat(3, 1fr)" }}
          >
            {WHY.map((w, i) => (
              <div
                className="regs__item"
                key={w.h}
                style={{
                  borderRight:
                    (i + 1) % 3 === 0 ? "none" : undefined,
                  borderTop: i >= 3 ? "1px solid var(--rule)" : undefined,
                }}
              >
                <div className="cap">{w.cap}</div>
                <h4>{w.h}</h4>
                <p>{w.p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="regs" id="regs">
        <div className="shell">
          <div className="section__head">
            <div className="section__idx">§ 04 — Regulatory &amp; Quality</div>
            <h2 className="section__title">
              Compliance is the product,
              <br />
              not a <em>side-effect.</em>
            </h2>
            <p className="section__intro">
              Safety and efficacy are paramount. We uphold rigorous standards
              at every step — audited, documented, continuously improved.
            </p>
          </div>

          <div className="regs__grid">
            {REGS.map((r) => (
              <div className="regs__item" key={r.h}>
                <div className="cap">{r.cap}</div>
                <h4>{r.h}</h4>
                <p>{r.p}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              marginTop: 48,
              display: "flex",
              gap: 36,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <div className="mono" style={{ color: "var(--saffron)" }}>
              Certifications
            </div>
            {[
              "GDP · Good Distribution Practice",
              "GMP · Good Manufacturing Practice",
              "ISO 9001:2015",
              "WHO-GMP Aligned",
              "FSSAI Nutraceutical",
              "CDSCO Compliant",
            ].map((c) => (
              <div
                className="mono-sm"
                style={{ color: "var(--ink)" }}
                key={c}
              >
                ◉ {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="supply" id="supply">
        <div className="shell">
          <div className="section__head">
            <div className="section__idx">§ 05 — Supply Chain</div>
            <h2 className="section__title">
              A supply chain tuned for
              <br />
              <em>trust</em>, not just speed.
            </h2>
            <p className="section__intro">
              Robust, efficient, end-to-end — designed for seamless, secure,
              and timely delivery across diverse India markets.
            </p>
          </div>

          <div>
            {STAGES.map((s) => (
              <article className="supply__stage" key={s.n}>
                <div className="supply__n">{s.n}</div>
                <h3>{s.h}</h3>
                <p>{s.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <PartnerCTA
        title={
          <>
            Let&rsquo;s build the
            <br />
            future of <em>health</em>
            <br />
            together.
          </>
        }
        copy="If you’re a global manufacturer scouting the right India partner, or a domestic brand searching for tomorrow’s actives — Vyomlife is built for the conversation."
        secondaryHref="/segments"
        secondaryLabel="See market segments"
      />
    </>
  );
}
