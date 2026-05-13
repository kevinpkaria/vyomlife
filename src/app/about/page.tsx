import type { Metadata } from "next";
import Values from "@/components/Values";
import PartnerCTA from "@/components/PartnerCTA";
import PhotoBand from "@/components/PhotoBand";

export const metadata: Metadata = {
  title: "About Vyom · Purpose, Values, Quality, Supply Chain",
  description:
    "Our purpose, values, regulatory commitment, and supply-chain philosophy. Vyom is India's strategic distribution partner for pharmaceutical and nutraceutical ingredients.",
};

const WHY = [
  {
    cap: "01",
    h: "Trusted Expertise",
    p: "With years of experience in pharmaceutical and nutraceutical distribution, we understand the complexities of the market and deliver solutions that meet the highest standards of quality and compliance.",
  },
  {
    cap: "02",
    h: "Reliable & Timely Delivery",
    p: "Our streamlined supply chain and efficient logistics network ensure your products are delivered safely, reliably, and on time—every time.",
  },
  {
    cap: "03",
    h: "Comprehensive Product Portfolio",
    p: "From pharmaceuticals to nutraceutical innovations, our wide-ranging portfolio is crafted to meet dynamic healthcare demands—bringing together quality, reliability, and complete distribution solutions under one trusted network.",
  },
  {
    cap: "04",
    h: "Customer-Centric Approach",
    p: "Your success is our priority. We offer personalized service, proactive communication, and flexible solutions tailored to your unique business goals.",
  },
  {
    cap: "05",
    h: "Strong Partnerships",
    p: "We build long-term relationships based on trust, transparency, and mutual growth with manufacturers, healthcare providers, and customers.",
  },
  {
    cap: "06",
    h: "Innovation-Driven",
    p: "Leveraging the latest technology and market insights, we continuously enhance our processes to provide you with seamless, efficient service.",
  },
];

const REGS = [
  {
    cap: "Standards",
    h: "Strict Compliance",
    p: "We adhere rigorously to all national and international regulatory requirements, including Good Distribution Practices (GDP), Good Manufacturing Practices (GMP), and applicable health authority guidelines. Our processes are regularly audited and updated to ensure full compliance.",
  },
  {
    cap: "Assurance",
    h: "Quality Assurance",
    p: "Our quality management system guarantees that every product we distribute meets stringent quality criteria. We collaborate closely with manufacturers to verify product authenticity, proper storage, and transportation conditions, preserving product integrity throughout the supply chain.",
  },
  {
    cap: "Defence",
    h: "Risk Management",
    p: "We proactively identify and mitigate potential risks related to product safety, handling, and documentation, ensuring minimal disruption and maximum protection for our clients and end consumers.",
  },
  {
    cap: "Practice",
    h: "Continuous Improvement",
    p: "Committed to excellence, we continuously invest in training, technology, and process optimization to enhance our regulatory and quality standards, aligning with evolving industry best practices.",
  },
];

const STAGES = [
  {
    n: "01",
    h: "Integrated Logistics",
    p: "We leverage a well-coordinated network of warehousing, transportation, and inventory management to maintain product availability and freshness while minimizing lead times.",
  },
  {
    n: "02",
    h: "Cold Chain Expertise",
    p: "For temperature-sensitive products, our specialized cold chain solutions guarantee optimal storage and transport conditions, preserving product efficacy and safety.",
  },
  {
    n: "03",
    h: "Real-Time Tracking & Transparency",
    p: "Using advanced technology, we provide real-time visibility into the movement of goods, allowing our clients to track shipments and plan operations with confidence.",
  },
  {
    n: "04",
    h: "Scalable & Flexible Operations",
    p: "Our supply chain is built to scale with your business needs, adapting quickly to market demands and regulatory changes without compromising on quality or speed.",
  },
  {
    n: "05",
    h: "Sustainability Focus",
    p: "We are committed to reducing our environmental footprint by adopting eco-friendly practices across transportation, packaging, and warehouse management.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header>
        <div className="shell about-hero">
          <div>
            <span className="eyebrow">About Vyom</span>
            <h1 className="about-hero__big">
              Driven by science.
              {" "}
              <span className="hl">Defined by partnership.</span>
            </h1>
          </div>
          <div className="about-hero__side">
            <span className="kicker">Who we are</span>
            <p className="about-hero__copy">
              At Vyom, our purpose is to empower health and wellness by
              delivering high-quality pharmaceutical and nutraceutical
              products with integrity, reliability, and innovation.
            </p>
            <p className="about-hero__copy">
              We are committed to bridging the gap between manufacturers
              and healthcare providers, ensuring that safe, effective,
              and cutting-edge solutions reach every corner of the market.
            </p>
          </div>
        </div>
      </header>

      <PhotoBand
        src="/images/band-cold-chain.jpg"
        alt="Pharmaceutical cold-chain warehouse"
        eyebrow="Operational Excellence"
        title={<>End-to-end cold chain. Just-in-time delivery. Documentation done right.</>}
        copy="Specialized infrastructure for temperature-sensitive APIs and probiotics, ensuring 100% material integrity from origin to destination. Optimized inventory systems that reduce lead times and minimise stock-out risk for high-demand manufacturing lines."
      />

      <section className="section" id="purpose">
        <div className="shell">
          <div className="purpose">
            <aside className="purpose__side">
              <span className="eyebrow">Our Purpose</span>
              <h2 className="purpose__title">
                Access to quality health is a <span className="hl">fundamental right.</span>
              </h2>
            </aside>
            <div className="purpose__body">
              <p>
                At Vyom, our purpose is to empower health and wellness by
                delivering high-quality pharmaceutical and nutraceutical
                products with integrity, reliability, and innovation. We
                are committed to bridging the gap between manufacturers
                and healthcare providers, ensuring that safe, effective,
                and cutting-edge solutions reach every corner of the
                market.
              </p>
              <p>
                Driven by a passion for delivering high-quality specialty
                ingredients, we uphold the highest standards of compliance,
                transparency, and customer service. Our expert team works
                tirelessly to build lasting partnerships with principals and
                clients, fostering trust and mutual growth.
              </p>
              <p>
                We believe that access to quality ingredients is a fundamental
                right. Through our efficient distribution network and
                knowledge-driven approach, we aim to contribute to a healthier
                society, one product at a time.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Values
        eyebrow="Our Values"
        title={
          <>
            Six values that <span className="hl">guide us.</span>
          </>
        }
        intro="The principles that shape how we hire, source, audit, dispatch, and partner."
      />

      <section className="section" id="why">
        <div className="shell">
          <div className="section__head">
            <div>
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="section__title">
                Six reasons partners choose <span className="hl">Vyom.</span>
              </h2>
            </div>
            <p className="section__intro">
              Distribution is a margin business. Advantage comes from
              operator discipline, deep market knowledge, and the
              relationships you build over time.
            </p>
          </div>

          <div className="why-grid">
            {WHY.map((w) => (
              <div className="regs__item" key={w.h}>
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
            <div>
              <span className="eyebrow">Regulatory &amp; Quality</span>
              <h2 className="section__title">
                Compliance is the <span className="hl">core of our work.</span>
              </h2>
            </div>
            <p className="section__intro">
              Safety and efficacy are paramount in pharmaceutical and
              nutraceutical distribution. We uphold rigorous standards at
              every step. Audited regularly. Documented thoroughly.
              Improved continuously.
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
              marginTop: 40,
              display: "flex",
              gap: 28,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <div className="kicker" style={{ color: "var(--accent)" }}>
              Certifications
            </div>
            {[
              "GDP",
              "GMP",
              "WHO-GMP",
              "ISO 9001:2015",
              "USP / EP",
              "FSSAI",
              "CDSCO",
            ].map((c) => (
              <div
                key={c}
                style={{
                  fontSize: 13,
                  fontWeight: 500,
                  color: "var(--ink-2)",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    display: "inline-block",
                  }}
                />
                {c}
              </div>
            ))}
          </div>
        </div>
      </section>

      <PhotoBand
        src="/images/band-supply-chain.jpg"
        alt="Pharmaceutical distribution warehouse"
        eyebrow="Our Supply Chain"
        title={<>Robust. Efficient. End to end.</>}
        copy="Designed for seamless, secure, and timely delivery of pharmaceutical and nutraceutical products across diverse markets in India."
      />

      <section className="supply" id="supply">
        <div className="shell">
          <div className="section__head">
            <div>
              <span className="eyebrow">How It Moves</span>
              <h2 className="section__title">
                Five capabilities that <span className="hl">tie it together.</span>
              </h2>
            </div>
            <p className="section__intro">
              Customized logistics strategies based on product sensitivity
              and customer requirements. Available where you need them.
              Scalable when you grow.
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
            Let&rsquo;s build the future of <span className="hl">health</span> together.
          </>
        }
        copy="Empowering health through science, scale, and strategic partnerships. If you are a global manufacturer looking for an India distribution partner, or a domestic brand looking for quality ingredients, we would like to hear from you."
        secondaryHref="/segments"
        secondaryLabel="Market segments"
      />
    </>
  );
}
