import Link from "next/link";

export default function SubPageHeader({
  group,
  page,
  parentItems,
  currentHref,
  title,
  intro,
}: {
  group: string;
  page: string;
  parentItems: { label: string; href: string }[];
  currentHref: string;
  title: React.ReactNode;
  intro: React.ReactNode;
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

        <nav className="subpage__siblings" aria-label={`${group} sections`}>
          {parentItems.map((it) => (
            <Link
              key={it.href}
              href={it.href}
              className="subpage__sibling"
              aria-current={it.href === currentHref ? "page" : undefined}
            >
              {it.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
