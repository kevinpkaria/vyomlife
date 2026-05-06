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
            We connect global manufacturers with India&rsquo;s pharmaceutical
            and nutraceutical formulators across two business segments.
            {" "}
            <Link href="/segments">See market segments →</Link>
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
                Prescription medicines, over the counter (OTC) drugs, and
                specialty pharmaceuticals sourced from leading manufacturers
                worldwide. Distributed under strict Good Distribution
                Practices.
              </p>
              <ul className="segment__list">
                <li>Solid Orals <span>01</span></li>
                <li>Liquid Orals <span>02</span></li>
                <li>Topicals <span>03</span></li>
                <li>Injectables <span>04</span></li>
                <li>Medical Devices <span>05</span></li>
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
                Vitamins, minerals, dietary supplements, herbal extracts,
                functional foods, and other wellness products sourced from
                reputable global brands. Quality-tested before they reach
                your formulation team.
              </p>
              <ul className="segment__list">
                <li>Vitamins &amp; Minerals <span>01</span></li>
                <li>Herbal Extracts <span>02</span></li>
                <li>Pre, Pro &amp; Postbiotics <span>03</span></li>
                <li>Excipients <span>04</span></li>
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
