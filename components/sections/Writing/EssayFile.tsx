import Link from 'next/link';
import type { ReactNode } from 'react';
import LangMenu from '@/components/ui/LangMenu';
import { LANGS, localePath, type Locale } from '@/i18n/config';
import { fill, type Dict } from '@/i18n/dictionaries';
import { essayPath, essays, shortTitle, type Essay } from './essays';

type Props = { essay: Essay; locale: Locale; t: Dict['essay']; minutes: string; children: ReactNode };

export default function EssayFile({ essay, locale, t, minutes, children }: Props) {
  const fmt = new Intl.DateTimeFormat(LANGS[locale].tag, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const { meta } = essay.text[locale];
  const index = essays.indexOf(essay);
  const number = String(essays.length - index).padStart(2, '0');
  // essays are sorted newest first
  const older = essays[index + 1];
  const newer = essays[index - 1];
  const home = localePath(locale);
  const href = (e?: Essay) => (e ? localePath(locale, essayPath(e.slug)) : `${home}#writing`);

  return (
    <main className="article-page" lang={LANGS[locale].tag}>
      <header className="ep-head">
        <nav className="ep-crumbs" aria-label="Breadcrumb">
          <Link href={home}>Matt P. S.</Link>
          <span aria-hidden="true">/</span>
          <Link href={`${home}#writing`}>{t.essays}</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">{t.essay} {number}</span>
        </nav>
        <h1>
          {meta.title}
          {meta.subtitle && <>{' '}<span>{meta.subtitle}</span></>}
        </h1>
        <div className="ep-note">
          <p>{meta.dek}</p>
          <div className="ep-meta">
            <LangMenu className="ep-lang" locale={locale} path={essayPath(essay.slug)} label={t.readIn}
              summary={<><span className="ep-lang-label">{t.readIn}</span> {LANGS[locale].name}</>} />
          </div>
        </div>
      </header>

      <article className="ep-sheet surface">
        <div className="wr-bar ep-bar">
          <span>essays/{number}.md</span>
          <time dateTime={essay.date}>{fmt.format(new Date(essay.date))}</time>
        </div>
        <aside className="ep-margin">
          <p>{fill(minutes, { n: essay.minutes })}</p>
          <p>{t.by}</p>
        </aside>
        <div className="article-body">{children}</div>
      </article>

      <nav className="ep-pager" aria-label={t.all}>
        {older || newer ? (
          <>
            <Link href={href(older)}>
              <span><span aria-hidden="true">← </span>{older ? t.previous : t.backTo}</span>
              {older ? shortTitle(older.text[locale].meta) : t.all}
            </Link>
            <Link className="is-next" href={href(newer)}>
              <span>{newer ? t.next : t.backTo}<span aria-hidden="true"> →</span></span>
              {newer ? shortTitle(newer.text[locale].meta) : t.all}
            </Link>
          </>
        ) : (
          <Link href={href()}>
            <span><span aria-hidden="true">← </span>{t.backTo}</span>
            {t.all}
          </Link>
        )}
      </nav>
    </main>
  );
}
