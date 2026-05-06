import Link from "next/link";

const ROWS: [string, string, string, string][] = [
  ["01", "Antioxidants & Carotenoids", "Actives", "Eye health, skin, anti-ageing formulations"],
  ["02", "Vitamins & Minerals", "Actives", "Multivitamins, fortification, paediatric nutrition"],
  ["03", "Amino Acids & Collagen", "Actives", "Sports nutrition, skin health, recovery blends"],
  ["04", "Herbal Extracts", "Actives", "Ayurveda, immunity, stress-response blends"],
  ["05", "Proteins, Fibres, Fatty Acids", "Actives", "Plant-protein, gut health, omega-3 formulations"],
  ["06", "Pre, Pro & Postbiotics", "Actives", "Digestive health, infant & women’s wellness"],
  ["07", "Saccharides & Sweeteners", "Excipients", "Sugar-reduction, clean-label confectionery"],
  ["08", "Emulsifiers & Flavour Systems", "Excipients", "Functional beverages, gummies, chewables"],
];

export default function Compendium() {
  return (
    <section className="compendium" id="compendium">
      <div className="shell">
        <div className="compendium__head">
          <div>
            <span className="eyebrow">Ingredient Compendium</span>
            <h2 className="compendium__title">
              A living portfolio of <span className="hl">specialty ingredients.</span>
            </h2>
          </div>
          <div className="compendium__meta">
            Continuously curated &middot; CoA on request<br />
            Updated quarterly
          </div>
        </div>

        <div className="compendium__table">
          <div className="row head">
            <div>№</div>
            <div>Ingredient family</div>
            <div>Category</div>
            <div>Typical application</div>
            <div></div>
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
            marginTop: 36,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <p style={{ color: "var(--ink-3)", fontSize: 14, margin: 0 }}>
            All ingredients distributed under GDP. Full documentation available on request.
          </p>
          <Link href="/segments#actives" className="btn btn--ghost">
            See full portfolio →
          </Link>
        </div>
      </div>
    </section>
  );
}
