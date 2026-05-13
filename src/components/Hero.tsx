"use client";

import { useEffect, useState } from "react";

type Slide = {
  eyebrow: string;
  headlineMain: string;
  headlineAccent: string;
  kicker: string;
  image: string;
  alt: string;
  caption: string;
};

const SLIDES: Slide[] = [
  {
    eyebrow: "Science & Innovation",
    headlineMain: "Building value through",
    headlineAccent: "ingredients.",
    kicker:
      "Empowering health through science, scale, and strategic partnerships across pharmaceutical and nutraceutical distribution.",
    image: "/images/band-research-lab.jpg",
    alt: "Pharmaceutical scientists collaborating in a research laboratory",
    caption: "Driven by science. Defined by partnership.",
  },
  {
    eyebrow: "Pharma & Nutra Distribution",
    headlineMain: "Your trusted partner in",
    headlineAccent: "pharma & nutra distribution.",
    kicker:
      "Connecting global manufacturers with India's pharmaceutical and nutraceutical industry through a knowledge-driven distribution network.",
    image: "/images/band-rd-meeting.jpg",
    alt: "Vyom team in a strategy and research discussion",
    caption: "Principal-grade documentation, end to end.",
  },
  {
    eyebrow: "Quality & Reliability",
    headlineMain: "Delivering excellence.",
    headlineAccent: "Every ingredient.",
    kicker:
      "End-to-end cold chain, GDP-compliant logistics, and a quality system that protects product integrity from origin to destination.",
    image: "/images/band-supply-chain.jpg",
    alt: "Pharmaceutical distribution warehouse with controlled storage",
    caption: "GDP-compliant. Audited. Documented.",
  },
];

const STATS = [
  { n: <>Pan&#8209;India</>, l: "Distribution Network" },
  { n: <>GDP <em>·</em> GMP</>, l: "Compliance Standards" },
  { n: <>24/7</>, l: "Cold-Chain Monitoring" },
  { n: <>100%</>, l: "Documentation Support" },
];

const ROTATE_MS = 6500;

export default function Hero() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % SLIDES.length);
    }, ROTATE_MS);
    return () => window.clearInterval(id);
  }, [paused]);

  return (
    <header className="hero hero--cinema" aria-label="Vyom — pharma and nutra distribution">
      <div
        className="hero__stage"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {SLIDES.map((s, i) => (
          <div
            key={i}
            className={`hero__slide ${i === active ? "is-active" : ""}`}
            aria-hidden={i !== active}
          >
            <img className="hero__bg" src={s.image} alt="" aria-hidden="true" />
          </div>
        ))}

        <div className="hero__scrim" aria-hidden="true" />

        <div className="hero__inner shell">
          <div className="hero__copy">
            <div className="hero__textarea" aria-live="polite">
              {SLIDES.map((s, i) => (
                <div
                  key={i}
                  className={`hero__textgroup ${i === active ? "is-active" : ""}`}
                  aria-hidden={i !== active}
                >
                  <span className="hero__eyebrow">
                    <span className="hero__eyebrow-mark" aria-hidden="true" />
                    {s.eyebrow}
                  </span>
                  <h1 className="hero__headline">
                    <span className="hero__headline-main">{s.headlineMain}</span>{" "}
                    <span className="hero__headline-accent">{s.headlineAccent}</span>
                  </h1>
                  <p className="hero__kicker">{s.kicker}</p>
                  <p className="hero__caption">{s.caption}</p>
                </div>
              ))}
            </div>

          </div>

          <div className="hero__dots" role="tablist" aria-label="Hero slides">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === active}
                aria-label={`Show slide ${i + 1}`}
                className={`hero__dot ${i === active ? "is-active" : ""}`}
                onClick={() => setActive(i)}
              >
                <span className="hero__dot-mark" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="shell">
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
