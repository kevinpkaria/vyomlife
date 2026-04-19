import Reveal from "./Reveal";

const VALUES = [
  {
    n: "№ 01 — Integrity",
    t: "Transparency over convenience.",
    c: "Honest paperwork. Honest pricing. Honest timelines. When something slips we say so before the customer asks.",
  },
  {
    n: "№ 02 — Quality",
    t: "Nothing ships unless it should.",
    c: "Every lot passes GDP, GMP, and Schedule M thresholds. If it fails a spec, it fails the shipment — no exceptions.",
  },
  {
    n: "№ 03 — Customer focus",
    t: "Your timeline is the only timeline.",
    c: "Tailored SKUs, agile dispatch, proactive communication. We flex around your P&L, not the other way around.",
  },
  {
    n: "№ 04 — Collaboration",
    t: "Partner in thought, expert in execution.",
    c: "We co-plan with manufacturers and clinicians alike — because no single node owns the outcome.",
  },
  {
    n: "№ 05 — Innovation",
    t: "Technology serves truth.",
    c: "Real-time tracking, serialization, cold-chain telemetry — tools that make compliance visible, not optional.",
  },
  {
    n: "№ 06 — Responsibility",
    t: "Health is a shared stewardship.",
    c: "Ethical sourcing, sustainable packaging, and a refusal to treat compliance as a checkbox. The patient is upstream of everything.",
  },
];

export default function Values({
  idx = "§ 03 — Principles",
  title,
  intro,
}: {
  idx?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <section className="section" style={{ paddingTop: 0 }}>
      <div className="shell">
        <div className="section__head">
          <div className="section__idx">{idx}</div>
          <h2 className="section__title">
            {title ?? (
              <>
                Six principles
                <br />
                <em>of the dispensary.</em>
              </>
            )}
          </h2>
          <p className="section__intro">
            {intro ??
              "What you can expect in every shipment, every relationship, every email — codified into operating principles we refuse to negotiate against."}
          </p>
        </div>

        <div className="values">
          {VALUES.map((v, i) => (
            <Reveal as="article" className="value" key={v.n} delay={i * 60}>
              <div className="value__n">{v.n}</div>
              <h3 className="value__t">{v.t}</h3>
              <p className="value__c">{v.c}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
