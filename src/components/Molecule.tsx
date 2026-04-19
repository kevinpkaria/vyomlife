"use client";

import { useEffect, useRef } from "react";

export default function Molecule() {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 900) el.style.transform = `translateY(${y * 0.15}px) rotate(${y * 0.02}deg)`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div ref={ref} className="hero__molecule" aria-hidden="true">
      <svg viewBox="0 0 400 420">
        <g stroke="#153626" strokeWidth="1" fill="none">
          <line x1="200" y1="70" x2="90" y2="180" />
          <line x1="200" y1="70" x2="310" y2="180" />
          <line x1="90" y1="180" x2="90" y2="300" />
          <line x1="310" y1="180" x2="310" y2="300" />
          <line x1="90" y1="300" x2="200" y2="370" />
          <line x1="310" y1="300" x2="200" y2="370" />
          <line x1="200" y1="70" x2="200" y2="200" />
          <line x1="200" y1="200" x2="90" y2="300" />
          <line x1="200" y1="200" x2="310" y2="300" />
        </g>
        <g fill="#F2ECDC" stroke="#153626" strokeWidth="1.2">
          <circle cx="200" cy="70" r="10" />
          <circle cx="90" cy="180" r="8" />
          <circle cx="310" cy="180" r="8" />
          <circle cx="200" cy="200" r="14" fill="#C8692A" stroke="#C8692A" />
          <circle cx="90" cy="300" r="8" />
          <circle cx="310" cy="300" r="8" />
          <circle cx="200" cy="370" r="10" />
        </g>
        <g fontFamily="var(--ff-mono)" fontSize="9" fill="#153626" opacity="0.7">
          <text x="218" y="74">C₂₁H₃₀O₂</text>
          <text x="218" y="204" fill="#C8692A">Vyom·active</text>
          <text x="218" y="374">₂₀₂₅</text>
        </g>
      </svg>
    </div>
  );
}
