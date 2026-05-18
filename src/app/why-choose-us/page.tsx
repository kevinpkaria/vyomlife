import type { Metadata } from "next";
import SubPageHeader from "@/components/SubPageHeader";
import { ABOUT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Why Choose Us · Vyom",
  description:
    "Trusted expertise, reliable delivery, a comprehensive portfolio, a customer-centric approach, strong partnerships, and an innovation-driven mindset.",
};

const WHY = [
  {
    n: "01",
    t: "Trusted Expertise",
    c: "With years of experience in pharmaceutical and nutraceutical distribution, we understand the complexities of the market and deliver solutions that meet the highest standards of quality and compliance.",
  },
  {
    n: "02",
    t: "Reliable & Timely Delivery",
    c: "Our streamlined supply chain and efficient logistics network ensure your products are delivered safely and reliably, on time, every time.",
  },
  {
    n: "03",
    t: "Comprehensive Product Portfolio",
    c: "From pharmaceuticals to nutraceutical innovations, our wide-ranging portfolio is crafted to meet dynamic healthcare demands while bringing together quality, reliability, and complete distribution solutions under one trusted network.",
  },
  {
    n: "04",
    t: "Customer-Centric Approach",
    c: "Your success is our priority. We offer personalized service, proactive communication, and flexible solutions tailored to your unique business goals.",
  },
  {
    n: "05",
    t: "Strong Partnerships",
    c: "We build long-term relationships based on trust, transparency, and mutual growth with manufacturers, healthcare providers, and customers.",
  },
  {
    n: "06",
    t: "Innovation-Driven",
    c: "Leveraging the latest technology and market insights, we continuously enhance our processes to provide you with seamless, efficient service.",
  },
];

export default function WhyChooseUs() {
  return (
    <>
      <SubPageHeader
        group="About"
        page="Why Choose Us"
        parentItems={ABOUT_ITEMS}
        currentHref="/why-choose-us"
        image="/images/gen/why-choose-us.png"
        title={
          <>
            Six reasons partners <span className="hl">choose Vyom.</span>
          </>
        }
        intro="Distribution is a margin business. Advantage comes from operator discipline, deep market knowledge, and the relationships you build over time."
      />

      <section className="subsec">
        <div className="shell">
          <div className="vgrid">
            {WHY.map((w) => (
              <article className="vcard" key={w.n}>
                <span className="vcard__n">{w.n}</span>
                <h2 className="vcard__t">{w.t}</h2>
                <p className="vcard__c">{w.c}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
