import Reveal from "./Reveal";
import Link from "next/link";
import Arrow from "./Arrow";

const STATS = [
  { n: <>Pan&#8209;India</>, l: "Distribution Network" },
  { n: <>GDP <em>·</em> GMP</>, l: "Compliance Standards" },
  { n: <>24/7</>, l: "Cold-Chain Monitoring" },
  { n: <>100%</>, l: "Documentation Support" },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="shell">
        <div className="hero__grid">
          <Reveal className="hero__copy">
            <span className="eyebrow">Pharma &amp; Nutra Distribution</span>
            <h1 className="hero__headline">
              Your Trusted Partner in
              {" "}
              <span className="hl">Pharma &amp; Nutra Distribution.</span>
            </h1>
            <p className="hero__kicker">
              Empowering health through science, scale, and strategic
              partnerships.
            </p>
            <div className="hero__actions">
              <Link href="/contact" className="btn btn--solid">
                Partner with us <Arrow />
              </Link>
              <Link href="/segments" className="btn btn--ghost">
                Market segments <Arrow />
              </Link>
            </div>
          </Reveal>

          <Reveal className="hero__photo">
            <img
              src="/images/hero.jpg"
              alt="Pharmaceutical scientist working in a research laboratory"
            />
            <div className="hero__caption">Driven by science. Defined by partnership.</div>
          </Reveal>
        </div>

        <div className="hero__stats">
          {STATS.map((s, i) => (
            <div className="stat" key={i}>
              <div className="stat__n">{s.n}</div>
              <div className="stat__l">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
