'use client';

import { useEffect } from 'react';

// outlined elements whose border draws itself in on first view
const HOSTS = '.ep-sheet, .ep-pager a, .dl-layers, .c-panel';
const NS = 'http://www.w3.org/2000/svg';

export default function DrawLines() {
  useEffect(() => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    // skip elements without a solid border or that clip their own border
    const hosts = [...document.querySelectorAll<HTMLElement>(HOSTS)].filter(el => {
      const cs = getComputedStyle(el);
      return cs.borderTopStyle === 'solid' && parseFloat(cs.borderTopWidth) > 0 && cs.overflow === 'visible';
    });

    const fit = (el: HTMLElement, rect: SVGRectElement) => {
      const r = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      rect.setAttribute('width', String(Math.max(0, el.offsetWidth - 1)));
      rect.setAttribute('height', String(Math.max(0, el.offsetHeight - 1)));
      rect.setAttribute('rx', String(Math.max(0, r - 0.5)));
    };
    const sizes = new ResizeObserver(entries => {
      for (const { target } of entries) {
        const rect = target.querySelector<SVGRectElement>(':scope > .draw-line rect');
        if (rect) fit(target as HTMLElement, rect);
      }
    });
    const seen = new IntersectionObserver(
      entries => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.classList.add('is-drawn');
          seen.unobserve(e.target);
        }
      },
      // a margin, not a threshold ratio: an essay sheet can be taller than the viewport
      { rootMargin: '0px 0px -12% 0px' },
    );

    for (const el of hosts) {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('class', 'draw-line');
      svg.setAttribute('aria-hidden', 'true');
      const rect = document.createElementNS(NS, 'rect');
      rect.setAttribute('x', '0.5');
      rect.setAttribute('y', '0.5');
      rect.setAttribute('pathLength', '1');
      svg.append(rect);
      el.append(svg);
      fit(el, rect);
      if (getComputedStyle(el).position === 'static') el.style.position = 'relative';
      // stagger siblings
      const peers = el.parentElement ? [...el.parentElement.children].filter(c => hosts.includes(c as HTMLElement)) : [];
      el.style.setProperty('--draw-i', String(Math.max(0, peers.indexOf(el))));
      el.classList.add('is-drawable');
      sizes.observe(el);
      if (still) el.classList.add('is-drawn');
      else seen.observe(el);
    }

    return () => {
      sizes.disconnect();
      seen.disconnect();
      for (const el of hosts) {
        el.querySelector(':scope > .draw-line')?.remove();
        el.classList.remove('is-drawable', 'is-drawn');
      }
    };
  }, []);

  return null;
}
