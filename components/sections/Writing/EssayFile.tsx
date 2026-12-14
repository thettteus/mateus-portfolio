import Link from 'next/link';
import type { ReactNode } from 'react';
import { essays } from './essays';

const fmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

type Props = {
  slug: string;
  title: string;
  subtitle?: string;
  dek: string;
  children: ReactNode;
};

export default function EssayFile({ slug, title, subtitle, dek, children }: Props) {
  const index = essays.findIndex(essay => essay.slug === slug);
  const essay = essays[index];
  const number = String(essays.length - index).padStart(2, '0');
  // essays are sorted newest first
  const older = essays[index + 1];
  const newer = essays[index - 1];

  return (
    <main className="article-page">
      <header className="ep-head">
        <nav className="ep-crumbs" aria-label="Breadcrumb">
          <Link href="/">Matt P. S.</Link>
          <span aria-hidden="true">/</span>
          <Link href="/#writing">Essays</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Essay {number}</span>
        </nav>
        <h1>
          {title}
          {subtitle && <>{' '}<span>{subtitle}</span></>}
        </h1>
        <div className="ep-note">
          <p>{dek}</p>
          <time dateTime={essay.date}>{fmt.format(new Date(essay.date))}</time>
        </div>
      </header>

      <article className="ep-sheet surface">
        <aside className="ep-margin">
          <span className="ep-stamp">Essay №{number}</span>
          <p>{essay.minutes} min read</p>
          <p>By Matt P. S.</p>
        </aside>
        <div className="article-body">{children}</div>
      </article>

      <nav className="ep-pager" aria-label="More essays">
        <Link href={older ? `/writing/${older.slug}` : '/#writing'}>
          <span><span aria-hidden="true">← </span>{older ? 'Previous essay' : 'Back to'}</span>
          {older ? older.title : 'All essays'}
        </Link>
        <Link className="is-next" href={newer ? `/writing/${newer.slug}` : '/#writing'}>
          <span>{newer ? 'Next essay' : 'Back to'}<span aria-hidden="true"> →</span></span>
          {newer ? newer.title : 'All essays'}
        </Link>
      </nav>
    </main>
  );
}
