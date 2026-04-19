"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Floater() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 600);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <Link
      href="/contact#sample"
      className={`floater ${visible ? "is-visible" : ""}`}
      aria-label="Request a sample"
    >
      <span className="floater__icon">
        <svg viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M4 1h6v5l3 7H1l3-7V1z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span>
        <strong>Request</strong>a sample
      </span>
    </Link>
  );
}
