import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import SubPageHeader from "@/components/SubPageHeader";
import { SEGMENT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Nutraceutical · Vyom",
  description:
    "Empowering wellness through quality and innovation. Vyom distributes nutraceutical excipients and active ingredients that help brands create effective, market-ready formulations.",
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

export default function Nutraceutical() {
  return (
    <>
      <SubPageHeader
        group="Market Segments"
        page="Nutraceutical"
        parentItems={SEGMENT_ITEMS}
        currentHref="/nutraceutical"
        image="/images/gen/nutraceutical.png"
        title={
          <>
            Nutraceutical <span className="hl">distribution.</span>
          </>
        }
        intro="Empowering wellness through quality and innovation. Trusted sourcing, consistent quality, regulatory support, and efficient supply chain solutions for market-ready formulations."
      />

      <section className="subsec">
        <div className="shell">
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
    </>
  );
}
