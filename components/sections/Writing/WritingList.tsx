import Link from 'next/link';
import CoverArt, { LoadingArt } from './CoverArt';
import { LANGS, type Locale } from '@/i18n/config';
import { fill, type Dict } from '@/i18n/dictionaries';

export type Essay = {
  slug: string;
  title: string;
  date: string;
  minutes: number;
  lede: string;
};

type Props = { essays: Essay[]; t: Dict['writing']; locale: Locale };

export default function WritingList({ essays, t, locale }: Props) {
  const fmt = new Intl.DateTimeFormat(LANGS[locale].tag, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const essay = essays[0];

  return (
    <ol className="wr-list">
      {essay ? (
        <li key={essay.slug}>
          <Link className="wr-card" href={`/writing/${essay.slug}`} hrefLang="en" aria-labelledby={essay.slug}>
            <div className="wr-copy">
              <div className="wr-number" aria-hidden="true">
                01
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 12h18m-7-7 7 7-7 7" />
                </svg>
              </div>
              <h3 id={essay.slug} lang="en">{essay.title}</h3>
              <p lang="en">{essay.lede}</p>
              <p className="wr-date">
                <time dateTime={essay.date}>{fmt.format(new Date(essay.date))}</time> · {fill(t.minutes, { n: essay.minutes })}
              </p>
            </div>
            <CoverArt profile={false} />
          </Link>
        </li>
      ) : null}
      {[2, 3].map(number => (
        <li key={number}>
          <div className="wr-card wr-loading-card" aria-label={`Essay ${String(number).padStart(2, '0')} loading`}>
            <div className="wr-copy">
              <div className="wr-number" aria-hidden="true">
                {String(number).padStart(2, '0')}
              </div>
              <h3>Loading</h3>
              <p>Writing in progress.</p>
            </div>
            <LoadingArt />
          </div>
        </li>
      ))}
    </ol>
  );
}
