"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/segments", label: "Market Segments" },
  { href: "/contact", label: "Contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <>
      <nav className={`nav ${scrolled ? "is-scrolled" : ""} ${open ? "is-open" : ""}`}>
        <Brand />
        <ul className="nav__links">
          {LINKS.map((l) => {
            const base = l.href.split("#")[0];
            const current = pathname === base ? "page" : undefined;
            return (
              <li key={l.href}>
                <Link href={l.href} aria-current={current}>
                  {l.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="nav__right">
          <Link href="/contact" className="nav__cta">
            Partner with us
          </Link>
          <button
            type="button"
            className="nav__burger"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={`mnav ${open ? "is-open" : ""}`}
        aria-hidden={!open}
      >
        <div className="mnav__inner">
          <div className="mnav__eyebrow">Menu</div>
          <ul className="mnav__list">
            {LINKS.map((l, i) => {
              const base = l.href.split("#")[0];
              const current = pathname === base;
              return (
                <li
                  key={l.href}
                  className={current ? "is-current" : ""}
                  style={{ transitionDelay: `${80 + i * 50}ms` }}
                >
                  <Link href={l.href} onClick={() => setOpen(false)}>
                    <span className="label">{l.label}</span>
                    <svg
                      className="ar"
                      viewBox="0 0 14 14"
                      width="14"
                      height="14"
                      fill="none"
                      aria-hidden
                    >
                      <path
                        d="M1 13L13 1M4 1h9v9"
                        stroke="currentColor"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                      />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mnav__foot">
            <div className="mnav__ctas">
              <Link
                href="/contact"
                className="btn btn--solid"
                onClick={() => setOpen(false)}
              >
                Partner with us
              </Link>
              <Link
                href="/contact#sample"
                className="btn btn--ghost"
                onClick={() => setOpen(false)}
              >
                Request a sample
              </Link>
            </div>
            <div className="mnav__meta">
              <div>info@vyomlife.com</div>
              <div>+91 22 0000 0000</div>
              <div>GDP · GMP · WHO-GMP · ISO 9001:2015 · FSSAI</div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
