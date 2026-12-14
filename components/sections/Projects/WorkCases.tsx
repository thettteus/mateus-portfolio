'use client';

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode, type Touch } from 'react';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import type { Dict } from '@/i18n/dictionaries';

export type WorkCase = {
  id: string;
  name: string;
  shortName?: string;
  mobileName?: string;
  role: string;
  status: string;
  lead: string;
  contribution: string;
  stack: string[];
  links: [ProjectLink, ...ProjectLink[]];
  media: ReactNode;
};

type ProjectLink = { label: string; href: string };

export default function WorkCases({ cases, t }: { cases: WorkCase[]; t: Dict['work'] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(false);
  const [visible, setVisible] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const picker = useRef<HTMLDivElement>(null);
  const touch = useRef<Touch | null>(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const followPreference = () => setAuto(!motion.matches);
    followPreference();
    motion.addEventListener('change', followPreference);

    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.4;
      update();
    }, { threshold: 0.4 });
    if (stage.current) observer.observe(stage.current);
    document.addEventListener('visibilitychange', update);
    return () => {
      motion.removeEventListener('change', followPreference);
      document.removeEventListener('visibilitychange', update);
      observer.disconnect();
    };
  }, []);

  const wrap = (index: number) => (index + cases.length) % cases.length;
  const select = (index: number) => setActive(wrap(index));
  // on phones the arrows sit under the folder, so a step scrolls the new title back into view
  const step = (by: number) => {
    select(active + by);
    const top = stage.current?.closest('.wk-carousel');
    if (top && top.getBoundingClientRect().top < 0) {
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      top.scrollIntoView({ behavior: still ? 'auto' : 'smooth', block: 'start' });
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    setAuto(false);
    const next = wrap(active + (event.key === 'ArrowRight' ? 1 : -1));
    select(next);
    if (picker.current?.contains(event.target as Node)) {
      picker.current.querySelectorAll('button')[next].focus();
    }
  };

  return (
    <div
      className="wk-carousel"
      role="group"
      aria-roledescription="carousel"
      aria-labelledby="work-title"
      data-running={auto && visible}
    >
      <div className="wk-top">
        <h2 id="work-title"><b>{t.title}</b></h2>
        <div className="wk-controls" onKeyDown={onKeyDown}>
          <button type="button" aria-label={t.previous} onClick={() => step(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M10 6l-6 6 6 6" /></svg>
          </button>
          <button type="button" aria-label={auto ? t.pause : t.play}
            title={auto ? t.pause : t.play}
            onClick={() => setAuto(!auto)}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {auto ? <path d="M9 6v12M15 6v12" strokeWidth="3" /> : <path d="M7 5v14l11-7Z" fill="currentColor" />}
            </svg>
          </button>
          <button type="button" aria-label={t.next} onClick={() => step(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>
      <div className="wk-folder">
        <div className="wk-titlebar" aria-hidden="true">
          <span className="wk-lights"><i /><i /><i /></span>
          <span>selected-work</span>
        </div>
        <div className="wk-picker" ref={picker} role="group" aria-label={t.choose}
          onKeyDown={onKeyDown} onFocus={event => {
            if (event.target.matches(':focus-visible')) setAuto(false);
          }}>
          {cases.map((project, i) => (
            <button key={project.id} type="button"
              aria-current={active === i ? 'true' : undefined} onClick={() => select(i)}>
              <svg className="wk-file" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 1.5h6l3 3v10h-9zM9.5 1.5v3h3" /></svg>
              <span>{project.shortName ?? project.name}</span>
              <span className="wk-mobile-name">{project.mobileName ?? project.shortName ?? project.name}</span>
              {active === i && (
                <i aria-hidden="true" onAnimationEnd={() => setActive(wrap(active + 1))} />
              )}
              <span className="wk-close" aria-hidden="true">×</span>
            </button>
          ))}
        </div>
        <div className="wk-crumbs" aria-hidden="true">
          selected-work <span>›</span> <b>{cases[active].name}</b>
        </div>

        <div className="wk-stage" ref={stage} aria-live={auto ? 'off' : 'polite'}
          onFocus={() => setAuto(false)}
          onTouchStart={event => { touch.current = event.touches.length === 1 ? event.touches[0] : null; }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={event => {
            if (!touch.current) return;
            const dx = event.changedTouches[0].clientX - touch.current.clientX;
            const dy = event.changedTouches[0].clientY - touch.current.clientY;
            touch.current = null;
            if (Math.abs(dx) > 48 && Math.abs(dx) > 1.5 * Math.abs(dy)) select(active + (dx < 0 ? 1 : -1));
          }}>
          {cases.map((project, i) => (
            <article key={project.id} className="wk-project" data-project={project.id}
              aria-labelledby={`case-${project.id}`} inert={active !== i} aria-hidden={active !== i}>
              <div className="wk-sheet">
                <h3 id={`case-${project.id}`}>{project.name}</h3>
                <figure className="wk-media">{project.media}</figure>
                <p className="wk-lead">{project.lead}</p>
              </div>
              <div className="wk-facts">
                <dl className="wk-role">
                  <div>
                    <dt>{t.role}</dt>
                    <dd>{project.role}</dd>
                  </div>
                </dl>
                <dl className="wk-spec">
                  <div>
                    <dt>{t.status}</dt>
                    <dd>{project.status}</dd>
                  </div>
                  <div>
                    <dt>{t.built}</dt>
                    <dd>{project.contribution}</dd>
                  </div>
                  <div>
                    <dt>{t.stack}</dt>
                    <dd>
                      <ul className="wk-chips">
                        {project.stack.map(tool => <li key={tool} className="chip">{tool}</li>)}
                      </ul>
                    </dd>
                  </div>
                </dl>
                <div className="wk-links">
                  {project.links.map(link => (
                    <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer">
                      {link.label}
                      <ArrowUpRight />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="wk-statusbar" aria-hidden="true">
          <span><i />{cases[active].role}</span>
          <span>{active + 1} / {cases.length}</span>
        </div>
      </div>
    </div>
  );
}
