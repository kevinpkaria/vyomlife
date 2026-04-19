import Link from "next/link";
import Arrow from "./Arrow";

export default function SegmentsCards() {
  return (
    <section className="section" id="segments">
      <div className="shell">
        <div className="section__head">
          <div className="section__idx">§ 02 — Portfolio</div>
          <h2 className="section__title">
            Two segments.
            <br />
            <em>One promise.</em>
          </h2>
          <p className="section__intro">
            From essential medicines to science-backed actives, Vyom bridges
            manufacturers and the India market with precision, compliance, and
            an operator&rsquo;s discipline.{" "}
            <Link href="/segments">See the full compendium →</Link>
          </p>
        </div>

        <div className="segments">
          <Link href="/segments#pharma" className="segment" aria-label="Pharmaceutical distribution">
            <div className="segment__top">
              <div className="segment__num">№ 01 / Pharmaceutical</div>
              <svg className="segment__icon" viewBox="0 0 40 40">
                <rect x="6" y="10" width="28" height="20" rx="10" />
                <line x1="20" y1="10" x2="20" y2="30" />
                <circle cx="14" cy="20" r="2" fill="currentColor" />
                <circle cx="26" cy="20" r="1.5" fill="currentColor" />
              </svg>
            </div>
            <h3 className="segment__title">
              Pharmaceutical
              <br />
              distribution.
            </h3>
            <p className="segment__copy">
              Prescription, OTC, and specialty pharmaceuticals — sourced from
              leading global manufacturers, handled under strict Good
              Distribution Practices, delivered without interruption.
            </p>
            <ul className="segment__list">
              <li>Solid Orals <span>01</span></li>
              <li>Liquid Orals <span>02</span></li>
              <li>Topicals <span>03</span></li>
              <li>Injectables <span>04</span></li>
              <li>Medical Devices <span>05</span></li>
              <li>Specialty <span>+</span></li>
            </ul>
            <span className="segment__cta">Explore segment <Arrow /></span>
          </Link>

          <Link href="/segments#nutra" className="segment" aria-label="Nutraceutical distribution">
            <div className="segment__top">
              <div className="segment__num">№ 02 / Nutraceutical</div>
              <svg className="segment__icon" viewBox="0 0 40 40">
                <path d="M20 6c8 0 14 6 14 14 0 9-7 14-14 14S6 29 6 20c0-5 3-8 8-9 2 4 5 6 9 6-1-4-3-7-3-11z" />
                <path d="M14 22c3-2 6-2 9 0" />
              </svg>
            </div>
            <h3 className="segment__title">
              Nutraceutical
              <br />
              actives &amp; excipients.
            </h3>
            <p className="segment__copy">
              Vitamins, herbals, peptides, probiotics, sweeteners — a living
              ingredient compendium for functional foods, supplements, and the
              next generation of preventive healthcare.
            </p>
            <ul className="segment__list">
              <li>Vitamins &amp; Minerals <span>01</span></li>
              <li>Herbal Extracts <span>02</span></li>
              <li>Amino Acids &amp; Collagen <span>03</span></li>
              <li>Pre, Pro &amp; Postbiotics <span>04</span></li>
              <li>Sweeteners &amp; Flavour <span>05</span></li>
              <li>Excipients <span>+</span></li>
            </ul>
            <span className="segment__cta">Explore segment <Arrow /></span>
          </Link>
        </div>
      </div>
    </section>
  );
}
