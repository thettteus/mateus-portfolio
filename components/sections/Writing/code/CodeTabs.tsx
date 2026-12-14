'use client';
import { useEffect, useState, type ReactNode } from 'react';

const KEY = 'code-lang';

// language tabs; the choice is shared by every block on the page and remembered
export default function CodeTabs({ tabs, panels, label }: { tabs: { lang: string; name: string; title: string }[]; panels: ReactNode[]; label: string }) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const sync = () => {
      const i = tabs.findIndex(t => t.lang === localStorage.getItem(KEY));
      if (i >= 0) setActive(i);
    };
    sync();
    window.addEventListener(KEY, sync);
    return () => window.removeEventListener(KEY, sync);
  }, [tabs]);

  const pick = (i: number) => {
    setActive(i);
    localStorage.setItem(KEY, tabs[i].lang);
    window.dispatchEvent(new Event(KEY));
  };

  return (
    <figure className="ide">
      <div className="ide-bar" role="tablist" aria-label={label}>
        {tabs.map((t, i) => (
          <button key={t.lang} type="button" role="tab" aria-selected={i === active} title={t.title}
            onClick={() => pick(i)}>
            <span className={`ide-dot is-${t.lang}`} aria-hidden="true" />
            {t.name}
          </button>
        ))}
      </div>
      {panels.map((p, i) => (
        <div key={tabs[i].lang} role="tabpanel" hidden={i !== active}>{p}</div>
      ))}
    </figure>
  );
}
