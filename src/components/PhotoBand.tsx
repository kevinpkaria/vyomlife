import Link from "next/link";
import Arrow from "./Arrow";

export default function PhotoBand({
  src,
  alt,
  eyebrow,
  title,
  copy,
  href,
  label,
}: {
  src: string;
  alt: string;
  eyebrow: string;
  title: React.ReactNode;
  copy?: string;
  href?: string;
  label?: string;
}) {
  return (
    <section className="photoband" aria-label={typeof title === "string" ? title : undefined}>
      <img src={src} alt={alt} />
      <div className="photoband__overlay">
        <div className="photoband__copy">
          <span className="eyebrow">{eyebrow}</span>
          <h3>{title}</h3>
          {copy && <p>{copy}</p>}
          {href && label && (
            <div style={{ marginTop: 4 }}>
              <Link href={href} className="btn btn--accent">
                {label} <Arrow />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
