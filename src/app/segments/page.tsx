import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PartnerCTA from "@/components/PartnerCTA";
import PhotoBand from "@/components/PhotoBand";

export const metadata: Metadata = {
  title: "Market Segments · Vyom Pharmaceutical & Nutraceutical",
  description:
    "Vyom's pharmaceutical and nutraceutical product portfolio. Solid orals, liquid orals, topicals, injectables, medical devices, vitamins, minerals, herbal extracts, and more.",
};

type Item = { cap: string; h: string; p: string };

const PHARMA: Item[] = [
  {
    cap: "Pharma · 01",
    h: "Solid Orals",
    p: "Tablets, capsules, caplets, lozenges, and chewables. Temperature-controlled where required, serialised where mandated.",
  },
  {
    cap: "Pharma · 02",
    h: "Liquid Orals",
    p: "Syrups, suspensions, solutions, and drops. Light, moisture, and thermal conditions managed across transport.",
  },
  {
    cap: "Pharma · 03",
    h: "Topicals",
    p: "Creams, ointments, gels, lotions, and transdermal systems for dermatology, analgesia, and OTC categories.",
  },
  {
    cap: "Pharma · 04",
    h: "Injectables",
    p: "Ampoules, vials, and pre-filled syringes. Handled under validated cold-chain protocols with serialised tracking.",
  },
  {
    cap: "Pharma · 05",
    h: "Medical Devices",
    p: "From diagnostic consumables to device-drug combinations. Documentation, sterility, and traceability assured.",
  },
];

const NUTRA: Item[] = [
  {
    cap: "Nutra · 01",
    h: "Antioxidants & Carotenoids",
    p: "Lutein, zeaxanthin, astaxanthin, and lycopene for eye health, skin support, and anti-ageing formulations.",
  },
  {
    cap: "Nutra · 02",
    h: "Vitamins & Minerals",
    p: "The full A-to-Zinc range for multivitamins, fortification, paediatric and prenatal nutrition.",
  },
  {
    cap: "Nutra · 03",
    h: "Amino Acids & Collagen",
    p: "Sports nutrition, recovery, and skin-health blends. Peptide, hydrolysate, and plant-derived grades.",
  },
  {
    cap: "Nutra · 04",
    h: "Herbal Extracts",
    p: "Ayurvedic classics and modern botanical isolates for immunity, stress-response, and women's wellness.",
  },
  {
    cap: "Nutra · 05",
    h: "Proteins, Fibres & Fatty Acids",
    p: "Plant-protein isolates, prebiotic fibres, and omega-3 concentrates. The building blocks of functional nutrition.",
  },
  {
    cap: "Nutra · 06",
    h: "Pre, Pro & Postbiotics",
    p: "Strain-specific probiotics, prebiotic fibres, and postbiotic metabolites for gut and immunity support.",
  },
  {
    cap: "Nutra · 07",
    h: "Excipients",
    p: "Binders, fillers, coatings, and release modifiers. Specified for your formulation, qualified by spec.",
  },
  {
    cap: "Nutra · 08",
    h: "Saccharides",
    p: "Mono-saccharide and polysaccharide carriers for clean-label formulations and controlled-release systems.",
  },
  {
    cap: "Nutra · 09",
    h: "Emulsifiers",
    p: "Functional beverage and gummy emulsifiers, palatability systems, and texture modifiers.",
  },
  {
    cap: "Nutra · 10",
    h: "Sweeteners & Flavour Enhancers",
    p: "Natural sugar alternatives, polyols, and flavour systems for sugar-reduction and clean-label confectionery.",
  },
];

export default function SegmentsPage() {
  return (
    <>
      <header className="seg-page">
        <div className="shell">
          <div className="seg-hero">
            <div>
              <span className="eyebrow">Market Segments</span>
              <h1>
                Two segments. <span className="hl">Many lives.</span>
              </h1>
            </div>
            <div>
              <p className="lead">
                A healthy India needs both disease-care and wellness-care
                in the same supply conversation. We distribute across both
                pharmaceutical and nutraceutical portfolios.
              </p>
              <div style={{ marginTop: 24, display: "flex", gap: 16, flexWrap: "wrap" }}>
                <Link href="#pharma" className="btn btn--ghost">
                  Pharmaceutical →
                </Link>
                <Link href="#nutra" className="btn btn--ghost">
                  Nutraceutical →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section className="cat-block" id="pharma">
        <div className="shell">
          <div className="cat-head">
            <div>
              <span className="eyebrow">Segment 01</span>
              <h2>
                Pharmaceutical <span className="hl">distribution.</span>
              </h2>
            </div>
            <p>
              At Vyom, we specialize in the distribution of high-quality
              pharmaceutical products that meet stringent safety and
              efficacy standards. Our commitment is to connect healthcare
              providers with trusted medicines that improve patient
              outcomes and support healthier communities.
            </p>
          </div>

          <div className="doseforms">
            {PHARMA.map((d) => (
              <article className="df" key={d.h}>
                <div className="cap">{d.cap}</div>
                <h3>{d.h}</h3>
                <p>{d.p}</p>
              </article>
            ))}

            <article className="df" style={{ background: "var(--ink)", color: "white" }}>
              <div className="cap" style={{ color: "var(--accent-2)" }}>
                Compliance
              </div>
              <h3 style={{ color: "white" }}>GDP end to end.</h3>
              <p style={{ color: "rgba(255,255,255,0.75)" }}>
                Every shipment handled under Good Distribution Practice.
                Documented, audited, defended.
              </p>
              <div style={{ marginTop: "auto", paddingTop: 20 }}>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    color: "var(--accent-2)",
                  }}
                >
                  ◉ WHO-GMP Aligned
                </span>
              </div>
            </article>

            <article className="df" style={{ justifyContent: "center" }}>
              <div className="cap">Act</div>
              <h3 style={{ marginTop: 12 }}>Need a specific SKU?</h3>
              <p style={{ marginBottom: 18 }}>
                We maintain an active principal roster. Tell us what you
                need.
              </p>
              <Link href="/contact#sample" className="btn" style={{ alignSelf: "flex-start" }}>
                Request a sample <Arrow />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <PhotoBand
        src="/images/band-research-lab.jpg"
        alt="Modern pharmaceutical research laboratory"
        eyebrow="Connected to Pharma & Nutra Innovation"
        title={<>Direct access to R&amp;D decision-makers and formulation scientists.</>}
        copy="Long-standing relationships with Heads of R&D, CSOs, and procurement leaders at top Indian pharma and emerging nutra players. We accelerate product development and market entry."
      />

      <section className="cat-block" id="nutra" style={{ background: "var(--bg-soft)" }}>
        <div className="shell">
          <div className="cat-head">
            <div>
              <span className="eyebrow">Segment 02</span>
              <h2>
                Nutraceutical <span className="hl">actives</span> &amp; excipients.
              </h2>
            </div>
            <p>
              At Vyom, we are dedicated to delivering high-quality
              nutraceutical products that promote wellness, vitality, and
              preventive healthcare. Our mission is to bridge the gap
              between innovative nutraceutical manufacturers and
              consumers seeking natural, science-backed health solutions.
            </p>
          </div>

          <div className="actives" id="actives">
            {NUTRA.map((a) => (
              <article className="ac" key={a.h}>
                <div className="cap">{a.cap}</div>
                <h3>{a.h}</h3>
                <p>{a.p}</p>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: 32,
              paddingTop: 24,
              borderTop: "1px solid var(--rule)",
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p
              style={{
                fontSize: 13,
                color: "var(--ink-3)",
                margin: 0,
                fontWeight: 500,
                letterSpacing: "0.04em",
              }}
            >
              Documentation, CoA, and samples available on request.
            </p>
            <Link href="/contact#sample" className="btn btn--solid">
              Request a sample <Arrow />
            </Link>
          </div>
        </div>
      </section>

      <PartnerCTA
        title={
          <>
            Something specific in mind? <span className="hl">Let&rsquo;s talk.</span>
          </>
        }
        copy="Tell us the molecule, the dosage form, or the active you are building around. Our principal desk works by the hour, not by the quarter."
        primaryLabel="Contact the desk"
        secondaryHref="/about#regs"
        secondaryLabel="Regulatory & Quality"
      />
    </>
  );
}
