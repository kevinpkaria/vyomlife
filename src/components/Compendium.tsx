import Link from "next/link";
import Arrow from "./Arrow";

const ROWS = [
  ["01", "Antioxidants & Carotenoids", "Actives", "Eye health, skin, anti-ageing formulations"],
  ["02", "Vitamins & Minerals", "Actives", "Multivitamins, fortification, paediatric nutrition"],
  ["03", "Amino Acids & Collagen", "Actives", "Sports nutrition, beauty-from-within, recovery"],
  ["04", "Herbal Extracts", "Actives", "Ayurveda, immunity, stress-response blends"],
  ["05", "Proteins, Fibres, Fatty Acids", "Actives", "Plant-protein, gut health, omega-3 formulations"],
  ["06", "Pre, Pro & Postbiotics", "Actives", "Digestive health, infant & women’s wellness"],
  ["07", "Saccharides & Sweeteners", "Excipients", "Sugar-reduction, clean-label confectionery"],
  ["08", "Emulsifiers & Flavour Enhancers", "Excipients", "Functional beverages, gummies, chewables"],
];

export default function Compendium() {
  return (
    <section className="compendium" id="compendium">
      <div className="shell">
        <div className="compendium__head">
          <div>
            <div className="eyebrow" style={{ color: "var(--amber)" }}>
              <span
                style={{
                  background: "var(--amber)",
                  width: 22,
                  height: 1,
                  display: "inline-block",
                }}
              />
              § 04 — Compendium · Nutraceutical Actives
            </div>
            <h2 className="compendium__title" style={{ marginTop: 22 }}>
              A living
              <br />
              ingredient <em>compendium.</em>
            </h2>
          </div>
          <div className="compendium__meta">
            Vyomlife Dispensary · Vol. I<br />
            Updated Q2, 2026
          </div>
        </div>

        <div className="compendium__table">
          <div className="row head">
            <div>№</div>
            <div>Ingredient family</div>
            <div>Category</div>
            <div>Typical application</div>
            <div>&nbsp;</div>
          </div>
          {ROWS.map(([n, name, cat, use]) => (
            <div className="row" key={n}>
              <div className="cell-n">{n}</div>
              <div className="cell-name">{name}</div>
              <div className="cell-cat">{cat}</div>
              <div className="cell-use">{use}</div>
              <div className="cell-cta">Request →</div>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 48,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <p
            style={{
              color: "rgba(242,236,220,.65)",
              fontFamily: "var(--ff-mono)",
              fontSize: 12,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              margin: 0,
            }}
          >
            All ingredients handled under GDP — documentation on request.
          </p>
          <Link
            href="/segments#actives"
            className="btn"
            style={{ borderColor: "var(--amber)", color: "var(--amber)" }}
          >
            See full compendium <Arrow />
          </Link>
        </div>
      </div>
    </section>
  );
}
