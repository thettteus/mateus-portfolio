import Image from 'next/image';
import { LANGS, type Locale } from '@/i18n/config';
import type { Dict } from '@/i18n/dictionaries';

// one photo per paragraph, in the same order
const PHOTOS = [
  { id: 'fitzRoy', src: '/assets/me/fitz_roy.avif', date: '2026-03' },
  { id: 'horse', src: '/assets/me/el_calafate.avif', date: '2026-03' },
  { id: 'theatre', src: '/assets/me/orpheum.avif', date: '2026-12' },
] as const;

export default function Personal({ t, locale }: { t: Dict['personal']; locale: Locale }) {
  const fmt = new Intl.DateTimeFormat(LANGS[locale].tag, { month: 'short', year: 'numeric', timeZone: 'UTC' });

  return (
    <section className="per" id="personal" aria-labelledby="personal-title">
      <div className="container">
        <header className="wk-top">
          <h2 id="personal-title">{t.title} <b>{t.titleEm}</b></h2>
        </header>

        <div className="per-sheet">
          {PHOTOS.map(({ id, src, date }, i) => (
            <div key={id} className="per-part">
              <p>{t.text[i]}</p>
              <figure>
                <div className="per-photo">
                  <Image src={src} alt={t.photos[id].alt} fill unoptimized />
                </div>
                <figcaption>
                  <span>{t.photos[id].place}</span>
                  <time dateTime={date}>{fmt.format(new Date(date))}</time>
                </figcaption>
              </figure>
            </div>
          ))}

          <ol className="per-route" aria-label={t.routeLabel}>
            {t.route.map((stop, i) => (
              <li key={stop}>
                <span>{stop}</span>
                {i === t.route.length - 1 && (
                  <svg className="per-here" viewBox="0 0 13 13" aria-hidden="true"><path d="M3.3 6.7 5.6 9l4.3-4.8" /></svg>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
