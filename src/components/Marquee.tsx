const ITEMS = [
  "GDP Certified",
  "GMP Compliant",
  "ISO 9001:2015",
  "WHO-GMP Aligned",
  "Cold-Chain Monitored",
  "Schedule M Ready",
  "FSSAI Nutraceutical",
  "Pharmacovigilance",
  "Serialization Ready",
  "CDSCO Compliant",
];

export default function Marquee() {
  const doubled = [...ITEMS, ...ITEMS];
  return (
    <section className="marquee" aria-label="Credentials">
      <div className="marquee__track">
        {doubled.map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </section>
  );
}
