import Link from "next/link";

export default function SubPageHeader({
  group,
  page,
  title,
  intro,
  image,
}: {
  group: string;
  page: string;
  parentItems: { label: string; href: string }[];
  currentHref: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  image?: string;
}) {
  return (
    <header className="subpage">
      <div className="shell">
        <nav className="subpage__crumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <span aria-hidden="true">/</span>
          <span>{group}</span>
          <span aria-hidden="true">/</span>
          <span className="subpage__crumb-current">{page}</span>
        </nav>

        <div className="subpage__head">
          <h1 className="subpage__title">{title}</h1>
          <div className="subpage__aside">
            <span className="subpage__kicker">{group}</span>
            <p className="subpage__intro">{intro}</p>
          </div>
        </div>

        {image && (
          <div className="subpage__figure">
            <img src={image} alt={`${page} — Vyom`} loading="eager" />
          </div>
        )}
      </div>
    </header>
  );
}
