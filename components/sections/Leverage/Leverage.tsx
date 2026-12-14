'use client';

import { useEffect, useRef } from 'react';
import { kfPen, readKf, rgba, type KfColors } from '@/components/ui/kfPen';
import type { Dict } from '@/i18n/dictionaries';

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
type Part = { phi: number; d: number; sp: number; sp2: number; p1: number; p2: number; p3: number; p4: number; r: number; a: number };

// seeded particles fanned out behind the crystal
let seed = 5;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const PARTS: Part[] = Array.from({ length: 220 }, () => ({
  phi: (rnd() * 2 - 1) * 0.9,
  d: 0.32 + 0.68 * Math.sqrt(rnd()),
  sp: 0.6 + rnd() * 0.9,
  sp2: 0.7 + rnd() * 0.8,
  p1: rnd() * 6.28, p2: rnd() * 6.28, p3: rnd() * 6.28, p4: rnd(),
  r: 0.8 + rnd() * 1.5,
  a: 0.35 + rnd() * 0.6,
}));

// octahedron vertices and edges
const V = (s: number) => [[-0.62 * s, 0, 0], [0.62 * s, 0, 0], [0, -s, 0], [0, s, 0], [0, 0, -s], [0, 0, s]];
const EDGES = [[0, 2], [0, 3], [0, 4], [0, 5], [1, 2], [1, 3], [1, 4], [1, 5], [2, 4], [4, 3], [3, 5], [5, 2]];

export default function Leverage({ t }: { t: Dict['leverage'] }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cvs = canvasRef.current;
    const ctx = cvs?.getContext('2d');
    if (!cvs || !ctx) return;

    let C: KfColors = { ink: [0, 0, 0], bg: [255, 255, 255], signal: [0, 0, 0], black: [0, 0, 0] };
    let mono = 'monospace';
    const readColors = () => ({ C, mono } = readKf(cvs));

    let W = 1, H = 1, dpr = 1;
    let L = { K: [0, 0], T: [0, 0], s: 1, entry: [0, 0], exit: [0, 0], reach: 1, scale: 1 };
    const resize = () => {
      const r = cvs.getBoundingClientRect();
      W = Math.max(1, r.width);
      H = Math.max(1, r.height);
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cvs.width = Math.round(W * dpr);
      cvs.height = Math.round(H * dpr);
      const s = Math.min(H * 0.24, W * 0.078);
      const K = [W * 0.49, H / 2];
      const T = [W * 0.86, H / 2];
      const entry = [K[0] - s * 0.62, K[1]];
      const exit = [K[0] + s * 0.62, K[1]];
      const reach = entry[0] - W * 0.045;
      L = { K, T, s, entry, exit, reach, scale: Math.min(1, H * 0.49 / reach) };
    };
    const home = (q: Part) => {
      const along = q.d * Math.cos(q.phi) * L.reach;
      const side = q.d * Math.sin(q.phi) * L.reach * L.scale;
      return [L.entry[0] - along, L.entry[1] + side];
    };
    const particleAt = (q: Part, h: number[], t: number, wf: number) => {
      const amp = Math.min(10, W * 0.014) * (1 + q.d);
      const dx = Math.sin(t * 0.00061 * q.sp + q.p1) * amp + Math.sin(t * 0.00023 + q.p3) * amp * 0.6;
      const dy = Math.cos(t * 0.00049 * q.sp + q.p2) * amp;
      const f = (t * 0.00021 * q.sp2 + q.p4) % 1;
      const e = f * f;
      const fx = lerp(h[0], L.entry[0], e), fy = lerp(h[1], L.entry[1], e);
      const fade = smooth(0, 0.08, f) * (1 - smooth(0.86, 1, f));
      return [lerp(h[0] + dx, fx, wf), lerp(h[1] + dy, fy, wf), lerp(1, fade, wf)];
    };
    // judgment: rotating octahedron in the diagram hairline; back edges fainter
    const drawJudgment = (P: ReturnType<typeof kfPen>, t: number, k: number) => {
      if (k <= 0) return;
      const s = L.s * (0.75 + 0.25 * easeOut(k));
      const th = t * 0.00035;
      const pts = V(s).map(([x, y, z]) => {
        const y2 = y * Math.cos(th) - z * Math.sin(th);
        const z2 = y * Math.sin(th) + z * Math.cos(th);
        return [L.K[0] + x, L.K[1] + y2, z2 / s];
      });
      ctx.lineWidth = 1;
      EDGES.forEach(([i, j]) => {
        const depth = (pts[i][2] + pts[j][2]) / 2;
        ctx.strokeStyle = P.line(k * (0.6 + 1.6 * (depth + 1) / 2));
        ctx.beginPath(); ctx.moveTo(pts[i][0], pts[i][1]); ctx.lineTo(pts[j][0], pts[j][1]); ctx.stroke();
      });
    };
    // centred square outline
    const square = (P: ReturnType<typeof kfPen>, r: number, a: number, dots: boolean) => {
      const [x, y] = L.T;
      P.path([[x - r, y - r], [x + r, y - r], [x + r, y + r], [x - r, y + r], [x - r, y - r]], a, { dots });
    };

    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const draw = () => {
      // progress is derived from scroll position, so scrolling back replays the same frames
      const center = cvs.getBoundingClientRect().top + H / 2;
      const viewport = window.innerHeight;
      const p = motion.matches ? 1 : clamp01((0.82 * viewport - center) / (0.58 * viewport));
      const t = p * 4200;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const P = kfPen(ctx, C, mono);

      const wf = smooth(0, 0.34, p);
      const k = smooth(0.08, 0.34, p);
      const b = smooth(0.33, 0.68, p);
      const o = smooth(0.66, 0.97, p);

      if (wf > 0.01) {
        ctx.lineWidth = 1;
        ctx.strokeStyle = rgba(C.ink, 0.07 * wf);
        ctx.beginPath();
        PARTS.forEach((q) => { const h = home(q); ctx.moveTo(h[0], h[1]); ctx.lineTo(L.entry[0], L.entry[1]); });
        ctx.stroke();
      }

      // ideas: small open squares
      ctx.lineWidth = 1;
      PARTS.forEach((q) => {
        const h = home(q);
        const [x, y, f] = particleAt(q, h, t, wf);
        const alpha = q.a * f;
        if (alpha < 0.02) return;
        const sz = (2 + q.r * 1.3) * Math.max(0.65, Math.min(1, W / 900));
        ctx.strokeStyle = rgba(C.ink, 0.8 * alpha);
        ctx.strokeRect(Math.round(x - sz / 2) + 0.5, Math.round(y - sz / 2) + 0.5, Math.round(sz), Math.round(sz));
      });

      drawJudgment(P, t, k);

      // outcome: nested squares that close in on a lime check
      const rings = [1, 0.68, 0.36].map((r) => r * L.s * 0.9);
      if (o > 0.001) {
        rings.forEach((r, j) => {
          const tj = smooth(j * 0.15, 0.5 + j * 0.15, o);
          if (tj <= 0) return;
          const rr = r * (0.7 + 0.3 * easeOut(tj));
          if (j === 2) P.node(L.T[0], L.T[1], rr * 2, rr * 2, tj);
          else square(P, rr, tj * (j ? 1.4 : 1), j === 0);
        });
        const tc = smooth(0.45, 1, o);
        P.check(L.T[0], L.T[1], tc, Math.round(Math.max(12, L.s * 0.3)));
      }

      // the line stops short of the target until it opens, then connects with a chevron
      if (b > 0.001) {
        const stopAt = L.T[0] - rings[2] - 2;
        const full = stopAt - L.exit[0];
        const held = Math.max(0, (full - (rings[0] - rings[2])) / full);
        const f = held * b + (1 - held) * o;
        const hx = lerp(L.exit[0], stopAt, f);
        P.path([[L.exit[0], L.exit[1]], [hx, L.exit[1]]], 1.5, { arrow: true });
      }

      // fade both horizontal edges
      const mask = ctx.createLinearGradient(0, 0, W, 0);
      mask.addColorStop(0, 'rgba(0,0,0,0)');
      mask.addColorStop(0.08, 'rgba(0,0,0,1)');
      mask.addColorStop(0.96, 'rgba(0,0,0,1)');
      mask.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.globalCompositeOperation = 'destination-in';
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
    };

    let frame = 0;
    const schedule = () => {
      if (frame || motion.matches) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const top = cvs.getBoundingClientRect().top;
        if (top < window.innerHeight && top + H > 0) draw();
      });
    };
    const size = new ResizeObserver(() => { resize(); draw(); });
    const theme = new MutationObserver(() => { readColors(); draw(); });
    readColors();
    size.observe(cvs);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', draw);
    motion.addEventListener('change', draw);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      theme.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', draw);
      motion.removeEventListener('change', draw);
    };
  }, []);

  return (
    <section className="lev" id="leverage" aria-labelledby="lev-title">
      <div className="container">
        <div className="lev-head">
          <h2 id="lev-title">{t.title} <b>{t.titleEm}</b></h2>
        </div>
        <canvas ref={canvasRef} aria-hidden="true" />
        <ol className="lev-captions">
          {t.captions.map(({ title, say }) => (
            <li key={title}>
              <h3>{title}</h3>
              <p className="lev-say">{say}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
