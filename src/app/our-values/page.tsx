import type { Metadata } from "next";
import SubPageHeader from "@/components/SubPageHeader";
import { ABOUT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Our Values · Vyom",
  description:
    "Integrity, quality excellence, customer focus, collaboration, innovation, and responsibility are the six values that guide every Vyom decision.",
};

const VALUES = [
  {
    n: "01",
    t: "Integrity",
    c: "We operate with transparency and honesty, ensuring trust in every relationship we hold with our partners, customers, and communities.",
  },
  {
    n: "02",
    t: "Quality Excellence",
    c: "We are committed to distributing only the highest quality pharmaceutical and nutraceutical products that meet rigorous industry standards and regulatory requirements.",
  },
  {
    n: "03",
    t: "Customer Focus",
    c: "Our customers’ needs guide everything we do. We strive to provide exceptional service, timely delivery, and tailored solutions to help them succeed.",
  },
  {
    n: "04",
    t: "Collaboration",
    c: "Strong partnerships are the foundation of our business. We foster open communication and teamwork with manufacturers, healthcare professionals, and distributors alike.",
  },
  {
    n: "05",
    t: "Innovation",
    c: "We embrace the latest technologies and market insights to continuously improve our distribution processes and product offerings.",
  },
  {
    n: "06",
    t: "Responsibility",
    c: "We are committed to advancing health and well-being through ethical practices, responsible operations, and a strong focus on sustainability.",
  },
];

export default function OurValues() {
  return (
    <>
      <SubPageHeader
        group="About"
        page="Our Values"
        parentItems={ABOUT_ITEMS}
        currentHref="/our-values"
        image="/images/gen/our-values.png"
        title={
          <>
            Six values that <span className="hl">guide us.</span>
          </>
        }
        intro="The principles that shape how we hire, source, audit, dispatch, and partner, applied from the warehouse floor to the boardroom."
      />

      <section className="subsec">
        <div className="shell">
          <div className="vgrid">
            {VALUES.map((v) => (
              <article className="vcard" key={v.n}>
                <span className="vcard__n">{v.n}</span>
                <h2 className="vcard__t">{v.t}</h2>
                <p className="vcard__c">{v.c}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
