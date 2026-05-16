"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Brand from "./Brand";
import { ABOUT_ITEMS, SEGMENT_ITEMS } from "@/lib/nav";

type SubItem = { label: string; href: string };
type NavItem = {
  label: string;
  href?: string;
  children?: SubItem[];
};

const NAV: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", children: ABOUT_ITEMS },
  { label: "Market Segments", children: SEGMENT_ITEMS },
  { label: "Contact", href: "/contact" },
];

export default function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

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
          {NAV.map((item) => {
            if (item.children) {
              return (
                <li key={item.label} className="nav__has-menu">
                  <button
                    type="button"
                    className="nav__trigger"
                    aria-haspopup="true"
                    aria-expanded={false}
                  >
                    {item.label}
                    <svg
                      className="nav__caret"
                      viewBox="0 0 10 6"
                      width="10"
                      height="6"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                    </svg>
                  </button>
                  <div className="nav__menu" role="menu">
                    <div className="nav__menu-inner">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="nav__menu-item"
                          role="menuitem"
                          aria-current={pathname === c.href ? "page" : undefined}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
              );
            }
            const base = item.href!.split("#")[0];
            const current = pathname === base ? "page" : undefined;
            return (
              <li key={item.label}>
                <Link href={item.href!} aria-current={current}>
                  {item.label}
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
            {NAV.map((item, i) => {
              if (item.children) {
                const isExp = expanded === item.label;
                return (
                  <li
                    key={item.label}
                    className={`mnav__group ${isExp ? "is-expanded" : ""}`}
                    style={{ transitionDelay: `${80 + i * 50}ms` }}
                  >
                    <button
                      type="button"
                      className="mnav__group-trigger"
                      aria-expanded={isExp}
                      onClick={() =>
                        setExpanded((cur) => (cur === item.label ? null : item.label))
                      }
                    >
                      <span className="label">{item.label}</span>
                      <span className="mnav__plus" aria-hidden="true" />
                    </button>
                    <div className="mnav__sub">
                      {item.children.map((c) => (
                        <Link
                          key={c.href}
                          href={c.href}
                          className="mnav__sub-item"
                          onClick={() => setOpen(false)}
                        >
                          {c.label}
                        </Link>
                      ))}
                    </div>
                  </li>
                );
              }
              const base = item.href!.split("#")[0];
              const current = pathname === base;
              return (
                <li
                  key={item.label}
                  className={current ? "is-current" : ""}
                  style={{ transitionDelay: `${80 + i * 50}ms` }}
                >
                  <Link href={item.href!} onClick={() => setOpen(false)}>
                    <span className="label">{item.label}</span>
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
