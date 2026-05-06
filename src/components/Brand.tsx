import Link from "next/link";

export default function Brand() {
  return (
    <Link href="/" className="nav__brand" aria-label="Vyom home">
      <img className="mark" src="/vyom-logo.png" alt="Vyom" />
    </Link>
  );
}
