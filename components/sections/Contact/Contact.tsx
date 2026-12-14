'use client';
import { useEffect, useRef, useState, type CSSProperties } from 'react';
import BookCall from '@/components/ui/BookCall';
import { BOOK, EMAIL, GITHUB, LINKEDIN } from './links';
import type { Dict } from '@/i18n/dictionaries';

const RESUME = '/assets/files/mateus_resume.pdf';
const TIME_ZONE = 'America/Vancouver';
const NAME = 'Matt P. S.';

export default function Contact({ t }: { t: Dict['contact'] }) {
  const root = useRef<HTMLElement>(null);
  const main = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLParagraphElement>(null);
  const inner = useRef<HTMLSpanElement>(null);
  const [clock, setClock] = useState<{ text: string; iso: string } | null>(null);
  const [copied, setCopied] = useState(false);
  const copyTimer = useRef(0);

  // scale the wordmark to the container width
  useEffect(() => {
    const m = mark.current, s = inner.current;
    if (!m || !s || !root.current) return;
    const fit = () => {
      m.style.fontSize = '100px';
      const w = s.getBoundingClientRect().width;
      m.style.fontSize = (100 * m.clientWidth / w * 0.995).toFixed(2) + 'px';
    };
    const ro = new ResizeObserver(fit);
    ro.observe(root.current);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const fmt = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: TIME_ZONE });
    let t = 0;
    const tick = () => {
      const now = new Date();
      setClock({ text: fmt.format(now), iso: now.toISOString() });
      t = window.setTimeout(tick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 50);
    };
    tick();
    return () => clearTimeout(t);
  }, []);

  useEffect(() => () => clearTimeout(copyTimer.current), []);

  const copy = async () => {
    try { await navigator.clipboard.writeText(EMAIL); }
    catch {
      const t = document.createElement('textarea');
      t.value = EMAIL; t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.append(t); t.select();
      try { document.execCommand('copy'); } catch {}
      t.remove();
    }
    setCopied(true);
    clearTimeout(copyTimer.current);
    copyTimer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title" ref={root}>
      <div className="container">
        <div className="wk-grid c-panel surface">
          <div className="c-main" ref={main}>
            <h2 id="contact-title">
              <span className="line ask">{t.ask}</span>
              <span className="line"><b>{t.talk}</b></span>
            </h2>
            <p className="c-lead">{t.lead}</p>

            <div className="c-actions">
              <div className="c-do">
                <BookCall href={BOOK} size="lg" external>{t.bookIntro}</BookCall>
                <span className="c-email">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3" /><path d="m4 7 8 6 8-6" /></svg>
                  <a className="c-quiet" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                  <button className="c-copy" type="button" onClick={copy} data-done={copied || undefined}>
                    {copied ? t.copied : t.copy}
                  </button>
                </span>
              </div>
              <p className="c-do-note">{t.note}</p>
            </div>
          </div>

          <aside className="c-side card" aria-label={t.fit}>
            <section>
              <h3>{t.bestFit}</h3>
              <ul>
                {t.bestFitItems.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section>
              <h3>{t.openTo}</h3>
              <ul>
                {t.openToItems.map(item => <li key={item}>{item}</li>)}
              </ul>
            </section>
            <section>
              <h3>{t.speaks}</h3>
              <p>{t.speaksValue}</p>
            </section>
          </aside>
        </div>

        <nav className="c-foot wk-grid" aria-label={t.footer}>
          <div className="f-col">
            <h3>{t.basedIn}</h3>
            <p>{t.city}</p>
            <p className="sub"><time dateTime={clock?.iso}>{clock?.text ?? '--:--'}</time> {t.localTime}</p>
          </div>
          <div className="f-col">
            <h3>{t.elsewhere}</h3>
            <ul>
              <li><a className="f-link" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
              <li><a className="f-link" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
              <li><a className="f-link" href={RESUME} target="_blank" rel="noopener noreferrer">{t.resume}</a></li>
            </ul>
          </div>
          <div className="f-col">
            <h3>{t.colophon}</h3>
            <p>{t.setIn}</p>
            <p className="sub">{t.byHand}</p>
          </div>
          <div className="f-col f-end">
            <a className="f-top" href="#top">
              <span>{t.backToTop}</span>
              <svg viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M6 10.5V1.5M2 5.5l4-4 4 4" />
              </svg>
            </a>
            <p className="sub">© {new Date().getFullYear()} {NAME}</p>
          </div>
        </nav>

        <p className="c-wordmark" ref={mark} aria-hidden="true">
          <span ref={inner} style={{ display: 'inline-block' }}>
            {[...NAME].map((c, i) => (
              <span className="ch" key={i} style={{ '--i': i } as CSSProperties}>{c === ' ' ? ' ' : c}</span>
            ))}
          </span>
        </p>
        <p className="sr-only" aria-live="polite">{copied ? t.emailCopied : ''}</p>
      </div>
    </footer>
  );
}
