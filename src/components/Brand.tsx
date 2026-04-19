import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="nav__brand" aria-label="Vyomlife home">
      <svg className="mark" viewBox="0 0 32 32" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="none" stroke="#153626" strokeWidth="1.5" />
        <circle cx="16" cy="16" r="5" fill="#C8692A" />
        <line x1="16" y1="1" x2="16" y2="6" stroke="#153626" strokeWidth="1" />
        <line x1="16" y1="26" x2="16" y2="31" stroke="#153626" strokeWidth="1" />
        <line x1="1" y1="16" x2="6" y2="16" stroke="#153626" strokeWidth="1" />
        <line x1="26" y1="16" x2="31" y2="16" stroke="#153626" strokeWidth="1" />
      </svg>
      Vyom<small>life</small>
    </Link>
  );
}
