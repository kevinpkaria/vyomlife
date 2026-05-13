import Link from "next/link";

const INGREDIENTS = [
  {
    n: "01",
    t: "Active Pharmaceutical Ingredients",
    c: "A globally sourced API portfolio for innovator and generic formulators. Reliable supply, regulatory documentation, and consistent quality at the heart of every dosage form.",
    img: "/images/ind-innovator-pharma.jpg",
    href: "/segments#pharma",
  },
  {
    n: "02",
    t: "Pharmaceutical Excipients",
    c: "Functional and specialty excipients for tablets, capsules, liquids, and topicals. Binders, fillers, coatings, and bioavailability enhancement systems.",
    img: "/images/ind-generics-otc.jpg",
    href: "/segments#pharma",
  },
  {
    n: "03",
    t: "Medical Devices",
    c: "Quality-driven medical devices for healthcare providers and institutions. Sterility, traceability, and documentation built into every shipment.",
    img: "/images/ind-medical-devices.jpg",
    href: "/segments#pharma",
  },
  {
    n: "04",
    t: "Nutraceutical Excipients",
    c: "Direct-compression systems, binders, taste-masking, and stability solutions for tablets, capsules, gummies, powders, and oral strips.",
    img: "/images/ind-nutraceuticals.jpg",
    href: "/segments#nutra",
  },
  {
    n: "05",
    t: "Nutraceutical Actives",
    c: "Vitamins, minerals, botanicals, amino acids, probiotics, and antioxidants for wellness, immunity, sports nutrition, and preventive healthcare.",
    img: "/images/ind-biopharma.jpg",
    href: "/segments#nutra",
  },
];

export default function Industries() {
  return (
    <section className="section" id="ingredients" aria-label="Expert ingredients">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="eyebrow">Expert Ingredients</span>
            <h2 className="section__title">
              A portfolio engineered for the <span className="hl">science of formulation.</span>
            </h2>
          </div>
          <p className="section__intro">
            From APIs and pharmaceutical excipients to nutraceutical actives,
            Vyom delivers high-quality ingredients sourced from globally
            trusted manufacturing partners&mdash;backed by documentation,
            compliance, and a supply chain built for reliability.
          </p>
        </div>

        <div className="industries">
          {INGREDIENTS.map((i) => (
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
