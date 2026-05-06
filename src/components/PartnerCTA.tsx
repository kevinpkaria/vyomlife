import Link from "next/link";
import Arrow from "./Arrow";

export default function PartnerCTA({
  title,
  copy,
  primaryHref = "/contact",
  primaryLabel = "Start a conversation",
  secondaryHref = "/contact#sample",
  secondaryLabel = "Request a sample",
}: {
  title?: React.ReactNode;
  copy?: React.ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}) {
  return (
    <section className="partner">
      <div className="shell">
        <div className="partner__inner">
          <div>
            <span className="eyebrow">Partner with Vyom</span>
            <h2 className="partner__title">
              {title ?? (
                <>
                  Let&rsquo;s build the future of <span className="hl">health</span> together.
                </>
              )}
            </h2>
          </div>
          <div className="partner__right">
            <p className="partner__copy">
              {copy ??
                "If you are a global manufacturer looking for an India distribution partner, or a domestic formulator looking for quality ingredients, we would like to hear from you."}
            </p>
            <div className="partner__actions">
              <Link href={primaryHref} className="btn btn--solid">
                {primaryLabel} <Arrow />
              </Link>
              <Link href={secondaryHref} className="btn btn--ghost">
                {secondaryLabel} <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
