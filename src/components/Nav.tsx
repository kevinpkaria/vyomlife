"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";

const LINKS = [
  { href: "/", idx: "01", label: "Index" },
  { href: "/about", idx: "02", label: "About" },
  { href: "/segments", idx: "03", label: "Segments" },
  { href: "/segments#actives", idx: "04", label: "Compendium" },
  { href: "/contact", idx: "05", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`nav ${scrolled ? "is-scrolled" : ""}`}>
      <Brand />
      <ul className="nav__links">
        {LINKS.map((l) => {
          const base = l.href.split("#")[0];
          const current = pathname === base ? "page" : undefined;
          return (
            <li key={l.href}>
              <Link href={l.href} aria-current={current}>
                <span className="idx">{l.idx}</span>
                {l.label}
              </Link>
            </li>
          );
        })}
      </ul>
      <Link href="/contact" className="nav__cta">
        <span className="dot" /> Partner with us
      </Link>
    </nav>
  );
}
