import Link from "next/link";

const INDUSTRIES = [
  {
    n: "01",
    t: "Innovator Pharma",
    c: "APIs, advanced excipients, and specialty intermediates for new-molecule and branded portfolios.",
    img: "/images/ind-innovator-pharma.jpg",
    href: "/segments#pharma",
  },
  {
    n: "02",
    t: "Generics & OTC",
    c: "Reliable, quality-tested ingredients distributed at scale for established formulators.",
    img: "/images/ind-generics-otc.jpg",
    href: "/segments#pharma",
  },
  {
    n: "03",
    t: "BioPharma",
    c: "Cold-chain handling for biologics, peptides, and temperature-sensitive APIs and probiotics.",
    img: "/images/ind-biopharma.jpg",
    href: "/segments#pharma",
  },
  {
    n: "04",
    t: "Medical Devices",
    c: "Diagnostic consumables and device-drug combinations with full sterility and traceability.",
    img: "/images/ind-medical-devices.jpg",
    href: "/segments#pharma",
  },
  {
    n: "05",
    t: "Nutraceuticals",
    c: "Vitamins, herbals, peptides, probiotics, and sweeteners. The building blocks of preventive health.",
    img: "/images/ind-nutraceuticals.jpg",
    href: "/segments#nutra",
  },
];

export default function Industries() {
  return (
    <section className="section" aria-label="Industries we serve">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="eyebrow">Industries we serve</span>
            <h2 className="section__title">
              Connected to the core of <span className="hl">pharma &amp; nutra innovation.</span>
            </h2>
          </div>
          <p className="section__intro">
            Long-standing relationships with Heads of R&amp;D, formulation
            scientists, and procurement leaders across India&rsquo;s leading
            pharma and emerging nutra players. A technically focused sales
            team that speaks the language of the lab.
          </p>
        </div>

        <div className="industries">
          {INDUSTRIES.map((i) => (
            <Link key={i.n} href={i.href} className="industry">
              <img src={i.img} alt={i.t} />
              <div className="industry__body">
                <div className="industry__num">№ {i.n}</div>
                <h3 className="industry__t">{i.t}</h3>
                <p className="industry__c">{i.c}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
