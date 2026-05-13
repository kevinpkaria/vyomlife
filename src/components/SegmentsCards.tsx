import Link from "next/link";
import Arrow from "./Arrow";

export default function SegmentsCards() {
  return (
    <section className="section" id="segments">
      <div className="shell">
        <div className="section__head">
          <div>
            <span className="eyebrow">Market Segments</span>
            <h2 className="section__title">
              Two segments. <span className="hl">One promise.</span>
            </h2>
          </div>
          <p className="section__intro">
            Vyom connects global manufacturers with India&rsquo;s
            pharmaceutical and nutraceutical industry through a knowledge-driven
            distribution network.
            {" "}
            <Link href="/segments">See market segments &rarr;</Link>
          </p>
        </div>

        <div className="segments">
          <Link href="/segments#pharma" className="segment" aria-label="Pharmaceutical distribution">
            <div className="segment__media">
              <span className="tag">Segment 01</span>
              <img
                src="/images/seg-pharma.jpg"
                alt="Pharmaceutical capsules and tablets"
              />
            </div>
            <div className="segment__body">
              <h3 className="segment__title">Pharmaceutical</h3>
              <p className="segment__copy">
                Delivering solutions with reliability and innovation. Connecting
                healthcare innovation with market accessibility through a
                dependable supply network built for quality, compliance, and
                customer-focused service.
              </p>
              <ul className="segment__list">
                <li>APIs <span>01</span></li>
                <li>Excipients <span>02</span></li>
                <li>Medical Devices <span>03</span></li>
              </ul>
            </div>
            <div className="segment__foot">
              <span className="segment__cta">Explore segment <span className="ar"><Arrow /></span></span>
            </div>
          </Link>

          <Link href="/segments#nutra" className="segment" aria-label="Nutraceutical distribution">
            <div className="segment__media">
              <span className="tag">Segment 02</span>
              <img
                src="/images/seg-nutra.jpg"
                alt="Nutraceutical supplement capsules"
              />
            </div>
            <div className="segment__body">
              <h3 className="segment__title">Nutraceutical</h3>
              <p className="segment__copy">
                Empowering wellness through quality and innovation. Trusted
                sourcing, consistent quality, regulatory support, and efficient
                supply chain solutions that help brands create effective,
                market-ready nutraceutical formulations.
              </p>
              <ul className="segment__list">
                <li>Excipients <span>01</span></li>
                <li>Actives <span>02</span></li>
              </ul>
            </div>
            <div className="segment__foot">
              <span className="segment__cta">Explore segment <span className="ar"><Arrow /></span></span>
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
