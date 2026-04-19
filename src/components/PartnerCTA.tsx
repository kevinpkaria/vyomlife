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
          <h2 className="partner__title">
            {title ?? (
              <>
                Partner in thought.
                <br />
                <em>Expert</em> in execution.
              </>
            )}
          </h2>
          <div className="partner__right">
            <p className="partner__copy">
              {copy ??
                "Whether you’re a global manufacturer looking for the right India partner, or a domestic brand searching for tomorrow’s actives — we’d like to meet you on a call, not a form."}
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
