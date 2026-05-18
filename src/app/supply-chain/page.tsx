import type { Metadata } from "next";
import SubPageHeader from "@/components/SubPageHeader";
import { ABOUT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Supply Chain · Vyom",
  description:
    "Integrated logistics, cold-chain expertise, real-time tracking, scalable operations, and a sustainability focus define Vyom's end-to-end supply chain.",
};

const STAGES = [
  {
    n: "01",
    t: "Integrated Logistics",
    c: "We leverage a well-coordinated network of warehousing, transportation, and inventory management to maintain product availability and freshness while minimizing lead times.",
  },
  {
    n: "02",
    t: "Cold Chain Expertise",
    c: "For temperature-sensitive products, our specialized cold chain solutions guarantee optimal storage and transport conditions, preserving product efficacy and safety.",
  },
  {
    n: "03",
    t: "Real-Time Tracking & Transparency",
    c: "Using advanced technology, we provide real-time visibility into the movement of goods, allowing our clients to track shipments and plan operations with confidence.",
  },
  {
    n: "04",
    t: "Scalable & Flexible Operations",
    c: "Our supply chain is built to scale with your business needs, adapting quickly to market demands and regulatory changes without compromising on quality or speed.",
  },
  {
    n: "05",
    t: "Sustainability Focus",
    c: "We are committed to reducing our environmental footprint by adopting eco-friendly practices across transportation, packaging, and warehouse management.",
  },
];

export default function SupplyChain() {
  return (
    <>
      <SubPageHeader
        group="About"
        page="Supply Chain"
        parentItems={ABOUT_ITEMS}
        currentHref="/supply-chain"
        image="/images/gen/supply-chain.png"
        title={
          <>
            Robust. Efficient. <span className="hl">End to end.</span>
          </>
        }
        intro="A robust and efficient supply chain is vital to delivering health solutions people can trust. Ours is designed for seamless, secure, and timely delivery across diverse markets."
      />

      <section className="subsec">
        <div className="shell">
          <div className="stages">
            {STAGES.map((s) => (
              <article className="stage" key={s.n}>
                <span className="stage__n">{s.n}</span>
                <h2 className="stage__t">{s.t}</h2>
                <p className="stage__c">{s.c}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
