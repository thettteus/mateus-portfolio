import WritingList from './WritingList';
import { essays } from './essays';
import type { Locale } from '@/i18n/config';
import type { Dict } from '@/i18n/dictionaries';

export default function Writing({ t, locale }: { t: Dict['writing']; locale: Locale }) {
  return (
    <section className="writing" id="writing" aria-labelledby="writing-title">
      <div className="container">
        <header className="wk-top">
          <h2 id="writing-title"><b>{t.title}</b></h2>
          <p>{t.intro}</p>
        </header>

        <WritingList essays={essays} t={t} locale={locale} />
      </div>
    </section>
  );
}
