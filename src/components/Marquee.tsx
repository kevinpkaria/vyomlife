const ITEMS = [
  "GDP",
  "GMP",
  "WHO-GMP Aligned",
  "ISO 9001:2015",
  "USP / EP Standards",
  "FSSAI Nutraceutical",
  "CDSCO Compliant",
  "Schedule M Ready",
];

export default function Marquee() {
  return (
    <section className="logos" aria-label="Compliance & Certifications">
      <div className="shell">
        <div className="logos__inner">
          <span className="logos__label">Compliance</span>
          {ITEMS.map((t) => (
            <span key={t} className="logos__item">{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
