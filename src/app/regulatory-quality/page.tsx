import type { Metadata } from "next";
import SubPageHeader from "@/components/SubPageHeader";
import { ABOUT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Regulatory & Quality · Vyom",
  description:
    "Strict compliance, quality assurance, risk management, and continuous improvement form the regulatory and quality commitment at the core of Vyom's operations.",
};

const REGS = [
  {
    n: "01",
    t: "Strict Compliance",
    c: "We adhere rigorously to all national and international regulatory requirements, including Good Distribution Practices (GDP), Good Manufacturing Practices (GMP), and applicable health authority guidelines. Our processes are regularly audited and updated to ensure full compliance.",
  },
  {
    n: "02",
    t: "Quality Assurance",
    c: "Our quality management system guarantees that every product we distribute meets stringent quality criteria. We collaborate closely with manufacturers to verify product authenticity, proper storage, and transportation conditions, preserving product integrity throughout the supply chain.",
  },
  {
    n: "03",
    t: "Risk Management",
    c: "We proactively identify and mitigate potential risks related to product safety, handling, and documentation, ensuring minimal disruption and maximum protection for our clients and end consumers.",
  },
  {
    n: "04",
    t: "Continuous Improvement",
    c: "Committed to excellence, we continuously invest in training, technology, and process optimization to enhance our regulatory and quality standards, aligning with evolving industry best practices.",
  },
];

export default function RegulatoryQuality() {
  return (
    <>
      <SubPageHeader
        group="About"
        page="Regulatory & Quality"
        parentItems={ABOUT_ITEMS}
        currentHref="/regulatory-quality"
        image="/images/gen/regulatory-quality.png"
        title={
          <>
            Compliance is the <span className="hl">core of our work.</span>
          </>
        }
        intro="Safety and efficacy are paramount in the pharmaceutical and nutraceutical industries. We uphold these principles at every step, auditing regularly, documenting thoroughly, and improving continuously."
      />

      <section className="subsec">
        <div className="shell">
          <div className="subsec__grid" style={{ marginBottom: "clamp(40px, 6vw, 72px)" }}>
            <div>
              <span className="subsec__label">Regulatory &amp; Quality</span>
              <p className="subsec__lead">Four pillars that hold the line.</p>
            </div>
            <div className="subsec__body">
              <p>
                At Vyom, maintaining the highest standards of regulatory
                compliance and quality assurance is at the core of our
                operations. We understand that safety and efficacy are
                paramount, and we are dedicated to upholding these principles
                at every step.
              </p>
            </div>
          </div>

          <div className="vgrid vgrid--4">
            {REGS.map((r) => (
              <article className="vcard" key={r.n}>
                <span className="vcard__n">{r.n}</span>
                <h2 className="vcard__t">{r.t}</h2>
                <p className="vcard__c">{r.c}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
