import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PartnerCTA from "@/components/PartnerCTA";
import PhotoBand from "@/components/PhotoBand";

export const metadata: Metadata = {
  title: "Market Segments · Vyom Pharmaceutical & Nutraceutical",
  description:
    "Vyom's pharmaceutical and nutraceutical distribution portfolio. APIs, excipients, medical devices, and nutraceutical actives sourced from globally trusted manufacturing partners.",
};

type SubSegment = {
  cap: string;
  title: string;
  tagline: string;
  lead: string;
  capsHeading: string;
  caps: string[];
  closeHeading: string;
  close: string;
};

const PHARMA: SubSegment[] = [
  {
    cap: "Pharma · 01",
    title: "Active Pharmaceutical Ingredients",
    tagline: "Reliable API distribution for pharmaceutical excellence.",
    lead:
      "We specialize in distributing high-quality Active Pharmaceutical Ingredients (APIs) sourced from globally trusted manufacturing partners. Our strong sourcing network and supply chain capabilities enable us to provide pharmaceutical companies with consistent, compliant, and reliable API solutions.",
    capsHeading: "Our capabilities",
    caps: [
      "Wide range of pharmaceutical APIs",
      "Reliable global sourcing network",
      "Regulatory and documentation support",
      "Consistent quality and supply assurance",
      "Efficient logistics and distribution management",
    ],
    closeHeading: "Our commitment",
    close:
      "We focus on building long-term partnerships by ensuring uninterrupted supply, transparency, and technical reliability for pharmaceutical manufacturers worldwide.",
  },
  {
    cap: "Pharma · 02",
    title: "Excipients",
    tagline: "Innovative excipient solutions for better formulations.",
    lead:
      "Excipients are essential to the performance, stability, and effectiveness of pharmaceutical products. We provide a broad portfolio of excipients that support advanced formulation development and manufacturing efficiency across multiple dosage forms.",
    capsHeading: "Our portfolio includes",
    caps: [
      "Functional and specialty excipients",
      "Direct compression excipients",
      "Solubility and bioavailability enhancement solutions",
      "Stabilizers, binders, fillers, and coating systems",
      "Solutions for tablets, capsules, liquids, and nutraceuticals",
    ],
    closeHeading: "Innovation through functionality",
    close:
      "By combining technical knowledge with reliable distribution capabilities, we help customers achieve optimized formulations and improved manufacturing performance.",
  },
  {
    cap: "Pharma · 03",
    title: "Medical Devices",
    tagline: "Supporting healthcare with trusted medical device distribution.",
    lead:
      "We provide dependable distribution solutions for medical devices that support healthcare professionals, institutions, and patients with quality-driven products and services. Our approach focuses on accessibility, compliance, and operational efficiency.",
    capsHeading: "What we offer",
    caps: [
      "Distribution of quality-focused medical devices",
      "Strong sourcing and supply chain capabilities",
      "Regulatory and compliance-oriented operations",
      "Reliable inventory and logistics management",
      "Customer-focused service and support",
    ],
    closeHeading: "Healthcare-focused approach",
    close:
      "We are committed to delivering innovative medical solutions that improve healthcare accessibility, operational reliability, and patient care standards.",
  },
];

const NUTRA: SubSegment[] = [
  {
    cap: "Nutra · 01",
    title: "Excipients",
    tagline: "Functional excipients for advanced nutraceutical formulations.",
    lead:
      "Excipients play a vital role in improving the stability, performance, manufacturability, and consumer experience of nutraceutical products. From tablets and capsules to gummies, powders, and oral strips, our excipient solutions help manufacturers achieve better product consistency and formulation efficiency.",
    capsHeading: "Our excipient solutions include",
    caps: [
      "Functional and specialty excipients",
      "Direct compression solutions",
      "Binders, fillers, disintegrants, and coating systems",
      "Taste masking and stability enhancement solutions",
      "Solubility and bioavailability enhancement technologies",
    ],
    closeHeading: "Supporting better formulations",
    close:
      "With strong technical understanding and reliable distribution capabilities, we help nutraceutical companies improve product performance, processing efficiency, and consumer acceptance.",
  },
  {
    cap: "Nutra · 02",
    title: "Actives",
    tagline: "High-quality active ingredients for wellness innovation.",
    lead:
      "We provide a diverse portfolio of nutraceutical active ingredients sourced from trusted global partners. Our active ingredient solutions support health-focused formulations across wellness, immunity, sports nutrition, beauty nutrition, cognitive health, and preventive healthcare segments.",
    capsHeading: "Our active ingredient portfolio includes",
    caps: [
      "Vitamins and minerals",
      "Herbal extracts and botanical ingredients",
      "Amino acids and proteins",
      "Probiotics and specialty nutraceutical ingredients",
      "Antioxidants and wellness-focused actives",
    ],
    closeHeading: "Innovation through quality",
    close:
      "We work closely with customers to provide innovative active ingredient solutions that support product differentiation, formulation efficiency, and evolving market trends in the nutraceutical industry.",
  },
];

function SubSegmentBlock({ s }: { s: SubSegment }) {
  return (
    <article className="subseg">
      <div className="subseg__intro">
        <div className="cap">{s.cap}</div>
        <h3 className="subseg__h">{s.title}</h3>
        <p className="subseg__tag">{s.tagline}</p>
        <p className="subseg__lead">{s.lead}</p>
      </div>
      <div className="subseg__body">
        <div className="kicker">{s.capsHeading}</div>
        <ul className="subseg__caps">
          {s.caps.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <div className="subseg__close">
          <span className="eyebrow">{s.closeHeading}</span>
          <p>{s.close}</p>
        </div>
      </div>
    </article>
  );
}

export default function SegmentsPage() {
  return (
    <>
      <header className="seg-page">
        <div className="shell">
          <div className="seg-hero">
            <div>
              <span className="eyebrow">Market Segments</span>
              <h1>
                Two segments. <span className="hl">One promise.</span>
              </h1>
            </div>
            <div>
              <p className="lead">
                A healthy India needs both disease-care and wellness-care in
                the same supply conversation. We distribute across both
                pharmaceutical and nutraceutical portfolios&mdash;driven by
                quality, compliance, and customer-focused service.
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link href="#pharma" className="btn btn--ghost">
                  Pharmaceutical &rarr;
                </Link>
                <Link href="#nutra" className="btn btn--ghost">
                  Nutraceutical &rarr;
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="cat-block" id="pharma">
        <div className="shell">
          <div className="cat-head">
            <div>
              <span className="eyebrow">Segment 01</span>
              <h2>
                Pharmaceutical <span className="hl">distribution.</span>
              </h2>
              <p className="cat-head__tag">Delivering solutions with reliability and innovation.</p>
            </div>
            <p>
              We are a trusted pharmaceutical distribution company committed
              to connecting healthcare innovation with market accessibility.
              With expertise across APIs, excipients, and medical devices, we
              help pharmaceutical and healthcare companies access high-quality
              products through an efficient and dependable supply network.
            </p>
          </div>

          <div className="subseg-list">
            {PHARMA.map((s) => (
              <SubSegmentBlock s={s} key={s.title} />
            ))}
          </div>

          <div className="subseg__footer">
            <p>
              Documentation, CoA, and samples available on request. We support
              the pharmaceutical industry&rsquo;s evolving needs with solutions
              that enhance efficiency, consistency, and healthcare outcomes.
            </p>
            <Link href="/contact#sample" className="btn btn--solid">
              Request a sample <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <PhotoBand
        src="/images/band-research-lab.jpg"
        alt="Modern pharmaceutical research laboratory"
        eyebrow="Connected to Pharma & Nutra Innovation"
        title={<>Direct access to R&amp;D decision-makers and formulation scientists.</>}
        copy="Long-standing relationships with Heads of R&D, CSOs, and procurement leaders at top Indian pharma and emerging nutra players. We accelerate product development and market entry."
      />

      <section className="cat-block" id="nutra" style={{ background: "var(--bg-soft)" }}>
        <div className="shell">
          <div className="cat-head">
            <div>
              <span className="eyebrow">Segment 02</span>
              <h2>
                Nutraceutical <span className="hl">distribution.</span>
              </h2>
              <p className="cat-head__tag">Empowering wellness through quality and innovation.</p>
            </div>
            <p>
              We are committed to delivering innovative nutraceutical
              solutions through a strong and reliable distribution network.
              With expertise in nutraceutical excipients and active
              ingredients, we support manufacturers in developing high-quality
              wellness products that meet evolving consumer and industry
              demands.
            </p>
          </div>

          <div className="subseg-list">
            {NUTRA.map((s) => (
              <SubSegmentBlock s={s} key={s.title} />
            ))}
          </div>

          <div className="subseg__footer">
            <p>
              Trusted sourcing, consistent quality, regulatory support, and
              efficient supply chain solutions that help brands create
              effective, market-ready nutraceutical formulations.
            </p>
            <Link href="/contact#sample" className="btn btn--solid">
              Request a sample <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <PartnerCTA
        title={
          <>
            Something specific in mind? <span className="hl">Let&rsquo;s talk.</span>
          </>
        }
        copy="Tell us the molecule, the dosage form, or the active you are building around. Our principal desk works by the hour, not by the quarter."
        primaryLabel="Contact the desk"
        secondaryHref="/about#regs"
        secondaryLabel="Regulatory & Quality"
      />
    </>
  );
}
