'use client';

import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import ArrowUpRight from '@/components/ui/ArrowUpRight';
import BookCall from '@/components/ui/BookCall';
import { BOOK } from '@/components/sections/Contact/links';
import { LANGS, localePath, locales, type Locale } from '@/i18n/config';
import type { Dict } from '@/i18n/dictionaries';

// viewport.themeColor follows the OS setting only, so the manual toggle updates the meta tags itself
function syncThemeColorMeta(theme: 'light' | 'dark') {
  const color = theme === 'dark' ? '#101110' : '#f8f9f6';
  document.querySelectorAll('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', color));
}

// theme switch: a radial mask (solid to BLOOM_CORE, then feathered) grows from
// the toggle over the new theme's view-transition snapshot until it covers every corner
const BLOOM_CORE = 0.7;
const BLOOM_MS = 1000;
function bloom(from: Element | null) {
  const r = from?.getBoundingClientRect();
  const x = r ? r.left + r.width / 2 : innerWidth - 40;
  const y = r ? r.top + r.height / 2 : 40;
  const reach = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const d = (2 * reach) / BLOOM_CORE;
  return {
    maskSize: ['0px 0px', `${d}px ${d}px`],
    maskPosition: [`${x}px ${y}px`, `${x - d / 2}px ${y - d / 2}px`],
  };
}

const SECTIONS = ['projects', 'depth', 'toolkit', 'leverage', 'writing', 'contact'] as const;

type Props = { t: Dict['nav']; bookCall: string; locale: Locale };

export default function Header({ t, bookCall, locale }: Props) {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [open, setOpen] = useState(false);
  const langRef = useRef<HTMLDetailsElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const prevY = useRef(0);
  const lastVisibleY = useRef(0);
  const openRef = useRef(false);
  const switchTimer = useRef(0);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 28 });

  useEffect(() => { openRef.current = open; }, [open]);

  // show the bar only on a deliberate scroll up (wheel, touch drag or keys), hide it on the way down
  useEffect(() => {
    let upAt = -1e9;
    let touchY = 0;
    const UP_MS = 450;
    const onWheel = (e: WheelEvent) => { if (e.deltaY < 0) upAt = performance.now(); };
    const onTouchStart = (e: TouchEvent) => { touchY = e.touches[0]?.clientY ?? 0; };
    const onTouchMove = (e: TouchEvent) => { if ((e.touches[0]?.clientY ?? 0) > touchY + 4) upAt = performance.now(); };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowUp', 'PageUp', 'Home'].includes(e.key) || (e.key === ' ' && e.shiftKey)) upAt = performance.now();
    };
    const onScroll = () => {
      const header = headerRef.current;
      if (!header) return;
      const y = window.scrollY;
      // an attribute, not a class, so React's className updates don't clear it
      header.toggleAttribute('data-scrolled', y > 8);
      if (openRef.current) return;
      const prev = prevY.current;
      prevY.current = y;
      if (y < 80 || (y < prev && performance.now() - upAt < UP_MS)) {
        header.classList.remove('is-hidden');
        lastVisibleY.current = y;
      } else if (y - lastVisibleY.current > 100) {
        header.classList.add('is-hidden');
      }
    };
    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const stored = localStorage.getItem('theme') as 'light' | 'dark' | null;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = (t: 'light' | 'dark') => {
      setTheme(t);
      document.documentElement.setAttribute('data-theme', t);
      syncThemeColorMeta(t);
    };
    apply(stored ?? (media.matches ? 'dark' : 'light'));
    if (stored) return;
    const onChange = (e: MediaQueryListEvent) => apply(e.matches ? 'dark' : 'light');
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  // lock page scroll while the menu sheet is open; close it when the layout widens
  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    html.classList.add('menu-open');
    const wide = matchMedia('(min-width: 960px)');
    const onWide = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener('change', onWide);
    return () => {
      html.classList.remove('menu-open');
      wide.removeEventListener('change', onWide);
    };
  }, [open]);

  // the language list closes on a click elsewhere or Escape
  useEffect(() => {
    const close = (e: Event) => {
      const lang = langRef.current;
      if (!lang?.open) return;
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !lang.contains(e.target as Node)) lang.open = false;
    };
    document.addEventListener('pointerdown', close);
    document.addEventListener('keydown', close);
    return () => {
      document.removeEventListener('pointerdown', close);
      document.removeEventListener('keydown', close);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const toggleTheme = useCallback((e: MouseEvent<HTMLButtonElement>) => {
    const origin = e.currentTarget;
    const html = document.documentElement;
    const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    const apply = () => {
      html.setAttribute('data-theme', next);
      localStorage.setItem('theme', next);
      syncThemeColorMeta(next);
      setTheme(next);
    };
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      // no View Transitions API: cross-fade colours instead
      html.classList.add('theme-switching');
      clearTimeout(switchTimer.current);
      switchTimer.current = window.setTimeout(() => html.classList.remove('theme-switching'), 400);
      apply();
      return;
    }
    const vt = doc.startViewTransition(apply);
    vt.ready.then(() => {
      html.animate(bloom(origin), {
        duration: BLOOM_MS,
        easing: 'cubic-bezier(0.45, 0, 0.15, 1)',
        fill: 'forwards',
        pseudoElement: '::view-transition-new(root)',
      });
    }).catch(() => {});
  }, []);

  return (
    <header ref={headerRef} className={`topbar${open ? ' is-open' : ''}`}>
      <motion.span className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      <div className="container topbar-inner">
        <a className="tb-logo" href="#top" onClick={() => setOpen(false)}>Matt P. S.</a>

        <nav className="nav" id="site-nav" aria-label={t.sections}>
          {SECTIONS.map((id) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{t.links[id]}</a>
          ))}
          <div className="nav-foot" onClick={() => setOpen(false)}>
            <BookCall href={BOOK} size="md" external>{bookCall}</BookCall>
          </div>
        </nav>

        <div className="topbar-right">
          <a className="tb-cta" href={BOOK} target="_blank" rel="noopener noreferrer">{bookCall}<ArrowUpRight /></a>
          <button
            className="tb-menu"
            type="button"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? t.close : t.menu}
          </button>
          <details className="lang" ref={langRef}>
            <summary aria-label={`${t.language}: ${LANGS[locale].name}`}>{locale.toUpperCase()}</summary>
            <ul>
              {locales.map((l) => (
                <li key={l}>
                  <a
                    href={localePath(l)}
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
          <button
            className="theme-toggle"
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'light' ? t.toDark : t.toLight}
            title={theme === 'light' ? t.toDark : t.toLight}
          >
            <svg className="tt-moon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5a8.5 8.5 0 1 0 10.7 10.7z" />
            </svg>
            <svg className="tt-sun" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
