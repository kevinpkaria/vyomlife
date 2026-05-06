const PILLARS = [
  {
    n: "01",
    t: "Operational Excellence",
    items: ["End-to-end cold chain.", "Just-in-time delivery."],
  },
  {
    n: "02",
    t: "Technical Value-Add",
    items: ["Application-based selling.", "Regulatory rigor."],
  },
  {
    n: "03",
    t: "Market Intelligence",
    items: ["Deep local penetration.", "Transparent tracking."],
  },
];

export default function StatBand() {
  return (
    <section className="statband" aria-label="More than distribution">
      <div className="shell">
        <div className="statband__head">
          <div>
            <span className="eyebrow">More than distribution</span>
            <h2>
              We deliver solutions across the
              {" "}
              <span className="hl">pharma and nutra supply chain.</span>
            </h2>
          </div>
          <p>
            Our distribution model is built on technical expertise and
            operational precision. We move beyond traditional trading to
            become a strategic link in the pharma and nutra supply chain.
          </p>
        </div>
        <div className="statband__grid statband__grid--pillars">
          {PILLARS.map((p) => (
            <div className="statband__item" key={p.n}>
              <div className="statband__pillar-num">{p.n}</div>
              <h3 className="statband__pillar-t">{p.t}</h3>
              <ul className="statband__pillar-list">
                {p.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
