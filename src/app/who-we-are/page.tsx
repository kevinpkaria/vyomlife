import type { Metadata } from "next";
import SubPageHeader from "@/components/SubPageHeader";
import { ABOUT_ITEMS } from "@/lib/nav";

export const metadata: Metadata = {
  title: "Who We Are · Vyom",
  description:
    "Driven by science, defined by partnership. Vyom empowers health and wellness by delivering high-quality pharmaceutical and nutraceutical products with integrity, reliability, and innovation.",
};

export default function WhoWeAre() {
  return (
    <>
      <SubPageHeader
        group="About"
        page="Who We Are"
        parentItems={ABOUT_ITEMS}
        currentHref="/who-we-are"
        image="/images/gen/who-we-are.png"
        title={
          <>
            Driven by science.
            <br />
            <span className="hl">Defined by partnership.</span>
          </>
        }
        intro="Empowering health and wellness by delivering high-quality pharmaceutical and nutraceutical products with integrity, reliability, and innovation."
      />

      <section className="subsec">
        <div className="shell">
          <div className="subsec__grid">
            <div>
              <span className="subsec__label">Our Purpose</span>
              <p className="subsec__lead">
                Access to quality ingredients is a fundamental right.
              </p>
            </div>
            <div className="subsec__body">
              <p>
                At Vyom, our purpose is to empower health and wellness by
                delivering high-quality pharmaceutical and nutraceutical
                products with integrity, reliability, and innovation. We are
                committed to bridging the gap between manufacturers and
                healthcare providers, ensuring that safe, effective, and
                cutting-edge solutions reach every corner of the market.
              </p>
              <p>
                Driven by a passion for delivering high-quality specialty
                ingredients, we uphold the highest standards of compliance,
                transparency, and customer service. Our expert team works
                tirelessly to build lasting partnerships with principals and
                clients, fostering trust and mutual growth.
              </p>
              <p>
                We believe that access to quality ingredients is a fundamental
                right. Through our efficient distribution network and
                knowledge-driven approach, we aim to contribute to a healthier
                society, one product at a time.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
