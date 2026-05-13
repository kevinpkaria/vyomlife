import Reveal from "./Reveal";

const ICONS: Record<string, React.ReactNode> = {
  integrity: (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <path d="M18 4l12 4v10c0 8-5 13-12 14-7-1-12-6-12-14V8l12-4z" />
      <path d="M12 18l4 4 8-8" />
    </svg>
  ),
  quality: (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="13" />
      <path d="M18 8v10l7 4" />
    </svg>
  ),
  customer: (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="13" r="6" />
      <path d="M5 31c1-7 6-11 13-11s12 4 13 11" />
    </svg>
  ),
  innovation: (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <path d="M18 4l3 9h9l-7 6 3 9-8-6-8 6 3-9-7-6h9l3-9z" />
    </svg>
  ),
  collaboration: (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="11" cy="14" r="5" />
      <circle cx="25" cy="14" r="5" />
      <path d="M3 30c1-5 4-8 8-8s7 3 8 8" />
      <path d="M17 30c1-5 4-8 8-8s7 3 8 8" />
    </svg>
  ),
  responsibility: (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="13" />
      <path d="M5 18a13 13 0 0 1 26 0M18 5v26" />
    </svg>
  ),
};

const VALUES = [
  {
    icon: "integrity",
    t: "Integrity",
    c: "We operate with transparency and honesty, ensuring trust in every relationship, whether with our partners, customers, or communities.",
  },
  {
    icon: "quality",
    t: "Quality Excellence",
    c: "We are committed to distributing only the highest quality pharmaceutical and nutraceutical products that meet rigorous industry standards and regulatory requirements.",
  },
  {
    icon: "customer",
    t: "Customer Focus",
    c: "Our customers’ needs guide everything we do. We strive to provide exceptional service, timely delivery, and tailored solutions to help them succeed.",
  },
  {
    icon: "collaboration",
    t: "Collaboration",
    c: "Strong partnerships are the foundation of our business. We foster open communication and teamwork with manufacturers, healthcare professionals, and distributors alike.",
  },
  {
    icon: "innovation",
    t: "Innovation",
    c: "We embrace the latest technologies and market insights to continuously improve our distribution processes and product offerings.",
  },
  {
    icon: "responsibility",
    t: "Responsibility",
    c: "We are committed to advancing health and well-being through ethical practices, responsible operations, and a strong focus on sustainability.",
  },
];

export default function Values({
  eyebrow = "Our Values",
  title,
  intro,
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: React.ReactNode;
}) {
  return (
    <section className="section section--soft">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="eyebrow">{eyebrow}</span>
            <h2 className="section__title">
              {title ?? (
                <>Six principles that <span className="hl">guide every decision.</span></>
              )}
            </h2>
          </div>
          <p className="section__intro">
            {intro ??
              "The six commitments that shape how we hire, source, audit, dispatch, and partner."}
          </p>
        </div>

        <div className="values">
          {VALUES.map((v, i) => (
            <Reveal as="article" className="value" key={v.t} delay={i * 50}>
              <div className="value__icon">{ICONS[v.icon]}</div>
              <h3 className="value__t">{v.t}</h3>
              <p className="value__c">{v.c}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
