import Link from 'next/link';
import CoverArt from './CoverArt';
import PaperBall, { EssayPending } from './PaperBall';
import { essayPath, shortTitle, type Essay } from './essays';
import { LANGS, localePath, type Locale } from '@/i18n/config';
import { fill, type Dict } from '@/i18n/dictionaries';

type Props = { essays: Essay[]; t: Dict['writing']; locale: Locale };

// three slots: published essays first, the rest shown as drafts
const SLOTS = 3;

export default function WritingList({ essays, t, locale }: Props) {
  const fmt = new Intl.DateTimeFormat(LANGS[locale].tag, { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const file = (n: number) => `essays/${String(n).padStart(2, '0')}.md`;

  return (
    <ol className="wr-list">
      {essays.map((essay, i) => {
        const { meta } = essay.text[locale];
        const n = essays.length - i;
        return (
          <li key={essay.slug}>
            <Link className="wr-card" href={localePath(locale, essayPath(essay.slug))} aria-labelledby={essay.slug}>
              <div className="wr-bar">
                <span>{file(n)}</span>
                <time dateTime={essay.date}>{fmt.format(new Date(essay.date))}</time>
              </div>
              <div className="wr-copy">
                <h3 id={essay.slug}>{shortTitle(meta)}</h3>
                <p>{meta.lede}</p>
                <p className="wr-meta">
                  <svg className="wr-ok" viewBox="0 0 12 12" aria-hidden="true">
                    <rect x="0.5" y="0.5" width="11" height="11" rx="1" />
                    <path d="M2.8 6.1 5 8.3l4.3-4.6" />
                  </svg>
                  {fill(t.minutes, { n: essay.minutes })}
                  <svg className="wr-arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 12h18m-7-7 7 7-7 7" />
                  </svg>
                </p>
              </div>
              <CoverArt profile={false} />
              <EssayPending />
            </Link>
          </li>
        );
      })}
      {Array.from({ length: Math.max(0, SLOTS - essays.length) }, (_, k) => {
        const n = essays.length + k + 1;
        return (
          <li key={n}>
            <div className="wr-card wr-draft" aria-label={`${file(n)}: ${t.draft}`}>
              <div className="wr-bar">
                <span>{file(n)}</span>
                <span>{t.draft}</span>
              </div>
              <div className="wr-copy">
                <PaperBall draft={n} />
                <p>{t.draftNote}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
