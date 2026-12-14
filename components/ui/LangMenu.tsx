'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { LANGS, localePath, locales, type Locale } from '@/i18n/config';

type Props = { locale: Locale; path?: string; label: string; summary: ReactNode; className?: string };

// language list as plain links; picking one also remembers it for the next visit
export default function LangMenu({ locale, path = '/', label, summary, className = '' }: Props) {
  const ref = useRef<HTMLDetailsElement>(null);

  // closes on a click elsewhere or Escape
  useEffect(() => {
    const close = (e: Event) => {
      const menu = ref.current;
      if (!menu?.open) return;
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !menu.contains(e.target as Node)) menu.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  return (
    <details className={`lang ${className}`.trim()} ref={ref}>
      <summary aria-label={`${label}: ${LANGS[locale].name}`}>{summary}</summary>
      <ul>
        {locales.map((l) => (
          <li key={l}>
            <a
              href={localePath(l, path)}
              hrefLang={LANGS[l].tag}
              lang={LANGS[l].tag}
              aria-current={l === locale ? 'true' : undefined}
              onClick={() => { document.cookie = `NEXT_LOCALE=${l}; path=/; max-age=31536000; samesite=lax`; }}
            >
              {LANGS[l].name}
            </a>
          </li>
        ))}
      </ul>
    </details>
  );
}
