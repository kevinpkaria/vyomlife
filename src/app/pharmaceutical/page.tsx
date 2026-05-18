import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import SubPageHeader from "@/components/SubPageHeader";
import { SEGMENT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Pharmaceutical · Vyom",
  description:
    "Delivering solutions with reliability and innovation. Vyom distributes high-quality APIs, excipients, and medical devices through an efficient and dependable supply network.",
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

function SubSegmentBlock({ s }: { s: SubSegment }) {
  return (
    <article className="subseg">
      <div className="subseg__intro">
        <h2 className="subseg__h">{s.title}</h2>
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

export default function Pharmaceutical() {
  return (
    <>
      <SubPageHeader
        group="Market Segments"
        page="Pharmaceutical"
        parentItems={SEGMENT_ITEMS}
        currentHref="/pharmaceutical"
        image="/images/gen/pharmaceutical.png"
        title={
          <>
            Pharmaceutical <span className="hl">distribution.</span>
          </>
        }
        intro="Delivering solutions with reliability and innovation across APIs, excipients, and medical devices through an efficient and dependable supply network."
      />

      <section className="subsec">
        <div className="shell">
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
    </>
  );
}
