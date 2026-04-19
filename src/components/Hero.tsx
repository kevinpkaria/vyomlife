import Reveal from "./Reveal";
import Rotator from "./Rotator";
import Molecule from "./Molecule";

const STATS = [
  { n: "02", l: "Market Segments" },
  { n: "15+", l: "Ingredient Families" },
  { n: "24/7", l: "Cold-Chain Watch" },
  { n: "GDP", l: "Compliant, End-to-End" },
];

export default function Hero() {
  return (
    <header className="hero">
      <div className="shell">
        <Reveal className="hero__meta">
          <div className="line" />
          <div className="tag">№ 01 · Index · Vyomlife Dispensary Vol. I</div>
          <div className="line" />
        </Reveal>

        <Reveal as="h1" className="hero__headline">
          Let&rsquo;s build
          <br />
          the future of <em>health</em>
          <br />
          <Rotator
            words={["together.", "with science.", "by partnership.", "for millions."]}
          />
        </Reveal>

        <div className="hero__foot">
          <Reveal as="p" className="hero__kicker">
            Vyomlife is a pharmaceutical &amp; nutraceutical distribution partner —
            pairing global manufacturers with India&rsquo;s health economy through{" "}
            <em>science, scale</em>, and strategic partnerships.
          </Reveal>

          <Reveal className="hero__stats">
            {STATS.map((s) => (
              <div className="stat" key={s.l}>
                <div className="stat__n">{s.n}</div>
                <div className="stat__l">{s.l}</div>
              </div>
            ))}
          </Reveal>

          <Reveal as="a" className="hero__scroll">
            Scroll — begin
            <svg width="12" height="22" viewBox="0 0 12 22" fill="none" aria-hidden="true">
              <path
                d="M6 1v20M1 15l5 5 5-5"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Reveal>
        </div>

        <Molecule />
      </div>
    </header>
  );
}
