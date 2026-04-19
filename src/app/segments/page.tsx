import type { Metadata } from "next";
import Link from "next/link";
import Arrow from "@/components/Arrow";
import PartnerCTA from "@/components/PartnerCTA";

export const metadata: Metadata = {
  title: "Market Segments — Vyomlife Pharmaceutical & Nutraceutical",
  description:
    "Pharmaceutical dosage forms and nutraceutical active ingredient families distributed by Vyomlife across India.",
};

type Item = { cap: string; h: string; p: string; svg: React.ReactNode };

const PHARMA: Item[] = [
  {
    cap: "Dosage · 01",
    h: "Solid Orals.",
    p: "Tablets, capsules, caplets, lozenges, chewables — temperature-controlled where required.",
    svg: (
      <>
        <rect x="10" y="8" width="20" height="24" rx="10" />
        <circle cx="20" cy="20" r="2" fill="#C8692A" />
      </>
    ),
  },
  {
    cap: "Dosage · 02",
    h: "Liquid Orals.",
    p: "Syrups, suspensions, solutions, and drops — light, moisture, and thermal conditions managed across transport.",
    svg: (
      <>
        <path d="M14 8h12l-2 8-2 18H18l-2-18-2-8z" />
        <line x1="14" y1="8" x2="26" y2="8" />
      </>
    ),
  },
  {
    cap: "Dosage · 03",
    h: "Topicals.",
    p: "Creams, ointments, gels, lotions, and transdermal systems — dermatology, analgesia, and OTC categories.",
    svg: (
      <>
        <rect x="8" y="14" width="24" height="18" rx="3" />
        <path d="M12 14V10h16v4" />
      </>
    ),
  },
  {
    cap: "Dosage · 04",
    h: "Injectables.",
    p: "Ampoules, vials, pre-filled syringes — handled under validated cold-chain protocols and serialization.",
    svg: (
      <>
        <path d="M4 24l10-10 12 12 10-10" />
        <circle cx="14" cy="14" r="2" fill="#C8692A" />
      </>
    ),
  },
  {
    cap: "Dosage · 05",
    h: "Medical Devices.",
    p: "From diagnostic consumables to device-drug combinations — documentation, sterility, and traceability assured.",
    svg: (
      <>
        <rect x="6" y="10" width="28" height="20" rx="2" />
        <circle cx="20" cy="20" r="4" />
        <circle cx="20" cy="20" r="1" fill="#C8692A" />
      </>
    ),
  },
  {
    cap: "Dosage · 06",
    h: "Specialty & Orphan.",
    p: "Niche therapies, cold-chain biologics, and specialty imports — bespoke handling, bespoke paperwork, zero drama.",
    svg: (
      <>
        <path d="M20 6v28M6 20h28" />
        <circle cx="20" cy="20" r="8" fill="none" />
      </>
    ),
  },
];

const NUTRA: Item[] = [
  {
    cap: "Active · 01",
    h: "Antioxidants & Carotenoids.",
    p: "Lutein, zeaxanthin, astaxanthin, lycopene — for eye health, skin support, and anti-ageing formulations.",
    svg: (
      <>
        <circle cx="20" cy="20" r="10" />
        <path d="M20 10v20M10 20h20" />
      </>
    ),
  },
  {
    cap: "Active · 02",
    h: "Vitamins & Minerals.",
    p: "The full A-to-Zn — multivitamins, fortification, paediatric and prenatal nutrition.",
    svg: (
      <>
        <rect x="8" y="8" width="24" height="24" rx="4" />
        <path d="M14 20l4 4 8-10" />
      </>
    ),
  },
  {
    cap: "Active · 03",
    h: "Amino Acids & Collagen.",
    p: "Sports nutrition, beauty-from-within, recovery blends — peptide, hydrolysate and plant-derived grades.",
    svg: (
      <>
        <path d="M6 20h28M20 6v28" />
        <circle cx="20" cy="20" r="6" />
      </>
    ),
  },
  {
    cap: "Active · 04",
    h: "Herbal Extracts.",
    p: "Ayurvedic classics and modern botanical isolates — immunity, stress-response, women’s wellness.",
    svg: <path d="M20 34c-8-2-12-10-8-18 4 4 8 6 12 4-2 6 0 12-4 14z" />,
  },
  {
    cap: "Active · 05",
    h: "Proteins, Fibres & Fatty Acids.",
    p: "Plant-protein isolates, prebiotic fibres, omega-3 concentrates — the building blocks of functional nutrition.",
    svg: (
      <>
        <path d="M6 26c6-6 12-6 18 0s12 0 10-6" />
        <circle cx="24" cy="14" r="2" fill="#C8692A" />
      </>
    ),
  },
  {
    cap: "Active · 06",
    h: "Pre, Pro & Postbiotics.",
    p: "Strain-specific probiotics, prebiotic fibres, and postbiotic metabolites for gut & immunity support.",
    svg: (
      <>
        <circle cx="14" cy="20" r="4" />
        <circle cx="26" cy="20" r="4" />
        <path d="M20 10v4M20 26v4" />
      </>
    ),
  },
  {
    cap: "Excipient · 07",
    h: "Saccharides & Sweeteners.",
    p: "Natural sugar alternatives, polyols, mono-saccharide carriers for sugar-reduction & clean-label formulations.",
    svg: (
      <>
        <path d="M10 10h20v20H10z" />
        <path d="M10 20h20M20 10v20" />
      </>
    ),
  },
  {
    cap: "Excipient · 08",
    h: "Emulsifiers & Flavour.",
    p: "Functional beverage and gummy excipients, natural flavour enhancers, and palatability systems.",
    svg: <path d="M6 24c4-8 10-8 14 0s10 0 14-8" />,
  },
  {
    cap: "Excipient · 09",
    h: "Custom Excipients.",
    p: "Binders, fillers, coatings and release modifiers — specified for your formulation, not off-the-shelf generics.",
    svg: (
      <>
        <circle cx="20" cy="20" r="14" />
        <circle cx="20" cy="20" r="6" />
      </>
    ),
  },
];

export default function SegmentsPage() {
  return (
    <>
      <header className="seg-page">
        <div className="shell">
          <div className="hero__meta" style={{ marginBottom: 40 }}>
            <div className="line" />
            <div className="tag">№ 03 · Market Segments · Vol. I</div>
            <div className="line" />
          </div>

          <div className="seg-hero">
            <h1>
              Two segments.
              <br />
              <em>Many</em> lives.
            </h1>
            <div>
              <p className="lead">
                From prescription medicine to plant-derived actives, our
                portfolio is deliberately two-handed — because a healthy India
                needs both disease-care and wellness-care in the same supply
                conversation.
              </p>
              <div
                style={{
                  marginTop: 24,
                  display: "flex",
                  gap: 16,
                  flexWrap: "wrap",
                }}
              >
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
            <div className="cat-head__num">№ 01 / Pharmaceutical</div>
            <h2>
              Pharmaceutical
              <br />
              <em>distribution.</em>
            </h2>
            <p>
              A comprehensive portfolio of prescription medicines,
              over-the-counter (OTC) drugs, and specialty pharmaceuticals —
              sourced from leading manufacturers worldwide, dispatched under
              strict Good Distribution Practice. Our process preserves
              integrity end-to-end and our logistics keep healthcare providers
              stocked, so patient care never pauses.
            </p>
          </div>

          <div className="doseforms">
            {PHARMA.map((d) => (
              <article className="df" key={d.h}>
                <div className="cap">{d.cap}</div>
                <svg
                  className="deco"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="#153626"
                  strokeWidth="1.2"
                >
                  {d.svg}
                </svg>
                <h3>{d.h}</h3>
                <p>{d.p}</p>
              </article>
            ))}

            <article
              className="df"
              style={{ background: "var(--forest)", color: "var(--paper-soft)" }}
            >
              <div className="cap" style={{ color: "var(--amber)" }}>
                Compliance
              </div>
              <h3 style={{ color: "var(--paper-soft)" }}>GDP end-to-end.</h3>
              <p style={{ color: "rgba(242,236,220,.7)" }}>
                From principal dock to dispensary shelf — documented, audited,
                defended.
              </p>
              <div style={{ marginTop: "auto", paddingTop: 20 }}>
                <span className="mono" style={{ color: "var(--amber)" }}>
                  ◉ WHO-GMP Aligned
                </span>
              </div>
            </article>

            <article className="df" style={{ justifyContent: "center" }}>
              <div className="cap">Act</div>
              <h3 style={{ marginTop: 12 }}>Need a specific SKU?</h3>
              <p style={{ marginBottom: 18 }}>
                We maintain an active principal roster. Tell us what you need.
              </p>
              <Link
                href="/contact#sample"
                className="btn"
                style={{ alignSelf: "flex-start" }}
              >
                Request a sample <Arrow />
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section
        className="cat-block"
        id="nutra"
        style={{ background: "var(--paper-soft)" }}
      >
        <div className="shell">
          <div className="cat-head">
            <div className="cat-head__num">
              № 02 / Nutraceutical · Actives
            </div>
            <h2>
              Nutraceutical
              <br />
              <em>actives</em> &amp; excipients.
            </h2>
            <p>
              An extensive, continuously curated range — vitamins, minerals,
              dietary supplements, herbal extracts, functional ingredients,
              and formulation excipients — sourced from reputable global
              brands and quality-tested before they reach your formulation
              team.
            </p>
          </div>

          <div className="actives" id="actives">
            {NUTRA.map((a) => (
              <article className="ac" key={a.h}>
                <div className="cap">{a.cap}</div>
                <svg
                  className="deco"
                  viewBox="0 0 40 40"
                  fill="none"
                  stroke="#C8692A"
                  strokeWidth="1.2"
                >
                  {a.svg}
                </svg>
                <h3>{a.h}</h3>
                <p>{a.p}</p>
              </article>
            ))}
          </div>

          <div
            style={{
              marginTop: 36,
              paddingTop: 20,
              borderTop: "1px solid var(--rule)",
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <p className="mono" style={{ color: "var(--ink-soft)" }}>
              Documentation, CoA, and samples available on request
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
            Something
            <br />
            specific in mind?
            <br />
            <em>Let&rsquo;s talk.</em>
          </>
        }
        copy="Tell us the molecule, the dosage form, or the active you’re building around — our principal desk works by the hour, not by the quarter."
        primaryLabel="Contact the desk"
        secondaryHref="/about#regs"
        secondaryLabel="Regulatory & Quality"
      />
    </>
  );
}
