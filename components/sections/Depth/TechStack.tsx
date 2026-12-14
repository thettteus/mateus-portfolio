import type { Dict } from '@/i18n/dictionaries';

export default function TechStack({ t }: { t: Dict['stack'] }) {
  return (
    <section className="stk" id="toolkit" aria-labelledby="stack-title">
      <div className="container">
        <header className="stk-head">
          <h2 id="stack-title"><b>{t.title}</b></h2>
        </header>
        <ul className="stk-grid">
          {t.areas.map(area => (
            <li key={area.name} className="stk-row">
              <h3>{area.name}</h3>
              <ul>
                {area.tools.map(tool => (
                  <li key={tool} className="chip">{tool}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
