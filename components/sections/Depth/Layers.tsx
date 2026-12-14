'use client';
import { useEffect, useRef, useState } from 'react';
import { animateCanvas } from '@/components/ui/animateCanvas';
import { kfPen, readKf, rgba, type KfColors, type Pt } from '@/components/ui/kfPen';
import type { Dict } from '@/i18n/dictionaries';

type Labels = Dict['depth']['canvas'];

const TAU = Math.PI * 2;
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const smooth = (a: number, b: number, x: number) => { const t = clamp01((x - a) / (b - a)); return t * t * (3 - 2 * t); };
const easeOut = (t: number) => 1 - (1 - t) ** 3;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

// seeded PRNG: same drawing on every visit
let seed = 11;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
// row 1: per-idea jitter
const IDEAS = Array.from({ length: 140 }, () => ({
  jx: rnd() * 2 - 1, jy: rnd() * 2 - 1, ph: rnd() * TAU, sp: 0.6 + rnd() * 0.8, r: 1 + rnd() * 0.9, a: 0.45 + rnd() * 0.5,
}));
// row 3: per-piece size and rotation
const PIECES = Array.from({ length: 80 }, () => ({
  jx: rnd() * 2 - 1, jy: rnd() * 2 - 1, size: 5 + rnd() * 6, rot: (rnd() * 2 - 1) * 0.5, ph: rnd() * TAU,
}));

// one canvas per row, so text wrapping never moves the drawing
function LayerDrawing({ index, paused, labels }: { index: number; paused: boolean; labels: Labels }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);

  useEffect(() => {
    const cvs = canvasRef.current;
    const ctx = cvs?.getContext('2d');
    if (!cvs || !ctx) return;

    let C: KfColors = { ink: [0, 0, 0], bg: [255, 255, 255], signal: [0, 0, 0], black: [0, 0, 0] };
    let mono = 'monospace';
    const readColors = () => ({ C, mono } = readKf(cvs));

    let W = 1, H = 1, dpr = 1;
    let G = { bh: 1, xc: 0 };
    const resize = () => {
      const r = cvs.getBoundingClientRect();
      if (!r.width || !r.height) return;
      W = r.width;
      H = r.height;
      dpr = Math.min(2, window.devicePixelRatio || 1);
      cvs.width = Math.round(W * dpr);
      cvs.height = Math.round(H * dpr);
      G = { bh: Math.max(1, Math.min(112, H - 6)), xc: W * (W < 450 ? 0.27 : 0.4) };
    };
    const pen = () => kfPen(ctx, C, mono, W < 460 ? 10.5 : 12);

    let sweep = 0;
    const frontOf = () => G.xc + easeOut(sweep) * (W - G.xc + 80);
    const settledAt = (x: number, zone = 6) =>
      smooth(G.xc - zone, G.xc + zone, x) * clamp01((frontOf() - x) / 70);
    const span = () => W * 0.94 - G.xc;
    // x of the k-th item in a looping left-to-right stream
    const flow = (k: number, gap: number, speed: number, t: number) => {
      const loop = (Math.ceil(W / gap) + 2) * gap;
      return ((k * gap + t * speed) % loop) - gap;
    };

    // row 1 (product): loose ideas line up after the divider and end in a check
    const drawShaping = (t: number, e: number) => {
      const P = pen();
      const yc = H / 2, gap = 22, end = W * 0.92;
      const front = frontOf();
      if (front > G.xc + 10) {
        const reached = front > end - 10;
        P.path([[G.xc - 40, yc], [Math.min(front, end - 8), yc]], e * smooth(G.xc, G.xc + 60, front), { arrow: reached });
      }
      P.check(end, yc, e * settledAt(end));
      for (let k = 0; k < Math.ceil(W / gap) + 2; k++) {
        const q = IDEAS[k % IDEAS.length];
        const bx = flow(k, gap, 0.032, t);
        const s = settledAt(bx, 48);
        const loose = 1 - s;
        const x = bx + loose * (q.jx * gap * 0.9 + Math.sin(t * 0.0007 * q.sp + q.ph) * 6);
        const y = yc + loose * (q.jy * G.bh * 0.34 + Math.cos(t * 0.0006 * q.sp + q.ph) * 5);
        const a = e * lerp(q.a, 1, s) * (1 - smooth(end - 34, end - 14, bx) * s);
        if (a < 0.02) continue;
        const sz = lerp(q.r * 2.6, 6, s) * (W < 450 ? 1.2 : 1);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(loose * (q.ph - Math.PI));
        ctx.fillStyle = P.fill(s * a);
        ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
        ctx.strokeStyle = P.line(a * 1.4);
        ctx.lineWidth = 1;
        ctx.strokeRect(-sz / 2, -sz / 2, sz, sz);
        ctx.restore();
      }
    };

    // row 2 (engineering): tangled wires become routes through UI/SDK -> API -> agent, RAG, data
    const along = (path: Pt[], d: number): Pt => {
      for (let k = 1; k < path.length; k++) {
        const [ax, ay] = path[k - 1], [bx, by] = path[k];
        const len = Math.hypot(bx - ax, by - ay);
        if (d <= len) return [ax + ((bx - ax) * d) / len, ay + ((by - ay) * d) / len];
        d -= len;
      }
      return path[path.length - 1];
    };
    const lengthOf = (path: Pt[]) => path.reduce((sum, [x, y], k) => (k ? sum + Math.hypot(x - path[k - 1][0], y - path[k - 1][1]) : 0), 0);
    const drawSystem = (t: number, e: number) => {
      const P = pen();
      const yc = H / 2, bh = G.bh, h = W < 460 ? 18 : 22;
      const S = span();
      const top = yc - bh * 0.27, mid = yc, bot = yc + bh * 0.22;
      const col = [0.1, 0.35, 0.62, 0.87].map((f) => G.xc + S * f);
      const box = (x: number, y: number, name: string, kind: 'node' | 'soft' = 'node') => ({ x, y, name, kind, w: P.width(name) + (W < 460 ? 10 : 16) });
      const N = {
        ui: box(col[0], top, 'UI', 'soft'),
        sdk: box(col[0], bot, 'SDK', 'soft'),
        api: box(col[1], mid, 'API'),
        agent: box(col[2], top, labels.agent),
        data: box(col[2], bot, W < 460 ? labels.data : labels.dataModel),
        rag: box(col[3], top, 'RAG'),
      };
      const L = (p: { x: number; w: number }) => p.x - p.w / 2;
      const R = (p: { x: number; w: number }) => p.x + p.w / 2;
      const front = frontOf();

      // the three wires straighten into lanes that end at UI, API and SDK
      const lanes = [top, mid, bot];
      const ends = [L(N.ui), L(N.api), L(N.sdk)];
      ctx.lineWidth = 1;
      for (let w = 0; w < 3; w++) {
        const trace = (x0: number, x1: number) => {
          ctx.beginPath();
          for (let x = x0; x <= x1 + 2; x += 3) {
            const u = x - t * 0.04;
            const tangled = yc + bh * 0.28 * (0.65 * Math.sin(u * 0.016 + w * 2.1) + 0.35 * Math.sin(u * 0.037 + w * 4.2));
            const y = lerp(tangled, lanes[w], settledAt(x, 40));
            if (x === x0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
        };
        ctx.strokeStyle = P.line(e);
        trace(0, ends[w] - 1);
        // past its endpoint a wire only shows while still tangled
        const g = ctx.createLinearGradient(0, 0, W, 0);
        [ends[w], front - 70, front, W].filter((x) => x >= ends[w] && x <= W).sort((a, b) => a - b)
          .forEach((x) => g.addColorStop(clamp01(x / W), rgba(C.ink, 0.45 * e * (1 - clamp01((front - x) / 70)))));
        ctx.strokeStyle = g;
        trace(ends[w], W);
        P.chevron([Math.round(ends[w]) + 0.5, Math.round(lanes[w]) + 0.5], 0, e * settledAt(ends[w]));
      }

      const in1 = (Math.max(R(N.ui), R(N.sdk)) + L(N.api)) / 2;
      const in2 = (R(N.api) + Math.min(L(N.agent), L(N.data))) / 2;
      const routes: Pt[][] = [
        [[R(N.ui), top], [in1, top], [in1, mid]],
        [[R(N.sdk), bot], [in1, bot], [in1, mid], [L(N.api) - 1, mid]],
        [[R(N.api), mid], [in2, mid], [in2, top], [L(N.agent) - 1, top]],
        [[in2, mid], [in2, bot], [L(N.data) - 1, bot]],
        [[R(N.agent), top], [L(N.rag) - 1, top]],
      ];
      routes.forEach((r, n) => P.path(r, e * settledAt(r[r.length - 1][0]), { arrow: n !== 0 }));

      // dotted boundary around everything behind the API
      const bx0 = L(N.api) - 12, bx1 = R(N.rag) + 14, by0 = yc - bh * 0.46, by1 = yc + bh * 0.49;
      P.path([[bx0, by0], [bx1, by0], [bx1, by1], [bx0, by1], [bx0, by0]], e * settledAt(bx1), { dots: true });

      // requests travel the lanes and routes as small squares
      ctx.fillStyle = rgba(C.ink, 0.6 * e);
      const packet = ([x, y]: Pt) => ctx.fillRect(Math.round(x) - 1.5, Math.round(y) - 1.5, 3, 3);
      lanes.forEach((ly, l) => {
        for (let k = 0; k < Math.ceil(W / 44) + 2; k++) {
          const x = flow(k, 44, 0.06, t + l * 230);
          if (x < G.xc + 30 || x > ends[l] - 10 || settledAt(x, 40) < 0.95) continue;
          packet([x, ly]);
        }
      });
      routes.forEach((r, n) => {
        if (settledAt(r[r.length - 1][0]) < 0.95) return;
        const len = lengthOf(r);
        for (let d = (t * 0.06 + n * 17) % 40; d < len - 8; d += 40) if (d > 4) packet(along(r, d));
      });

      (Object.keys(N) as (keyof typeof N)[]).forEach((key) => {
        const { x, y, w, name, kind } = N[key];
        P.node(x, y, w, h, e * settledAt(x), kind, name);
      });

      // the running system gets the check
      const lx = R(N.data) + (W < 460 ? 12 : 18);
      const liveVis = e * settledAt(lx);
      P.path([[R(N.data) + 1, bot], [lx - 6, bot]], liveVis, { dots: true });
      P.check(lx, bot, liveVis, W < 460 ? 10 : 12);
      P.note(labels.live, lx + 10, bot, liveVis);
    };

    // row 3 (platform): uneven pieces pass automate/validate/ship gates and come out checked
    const drawTooling = (t: number, e: number) => {
      const P = pen();
      const yc = H / 2 - 6, size = W < 460 ? 9 : 10, gh = G.bh * 0.36;
      const gates = [
        { name: labels.automate, x: G.xc + span() * 0.1 },
        { name: labels.validate, x: G.xc + span() * 0.51 },
        { name: labels.ship, x: G.xc + span() * 0.84 },
      ];
      // remap x so pieces are dense before the divider and spread out after it
      const sw = easeOut(sweep);
      const V0 = W * 0.58;
      const toX = (v: number) => lerp(v, v < V0 ? (v * G.xc) / V0 : G.xc + ((v - V0) * (W - G.xc)) / (W - V0), sw);

      P.path([[0, yc], [W, yc]], 0.6 * e);

      gates.forEach(({ name, x }) => {
        const vis = e * settledAt(x);
        const x0 = x - 11, x1 = x + 11, y0 = yc - gh / 2, y1 = yc + gh / 2;
        P.path([[x0, y0], [x1, y0], [x1, y1], [x0, y1], [x0, y0]], vis, { dots: true });
        P.note(name, x, y1 + 10, vis, 'center');
      });

      for (let k = 0; k < Math.ceil(W / 26) + 2; k++) {
        const q = PIECES[k % PIECES.length];
        let x = toX(flow(k, 26, 0.04, t));
        const s = settledAt(x, 10);
        const hand = 1 - smooth(gates[0].x - 10, gates[0].x + 6, x) * s;
        x += hand * Math.sin(t * 0.0021 + q.ph) * 6;
        const y = yc + hand * q.jy * G.bh * 0.06;
        const checked = smooth(gates[1].x - 4, gates[1].x + 8, x) * s;
        const shipped = smooth(gates[2].x - 4, gates[2].x + 8, x) * s;
        if (shipped > 0.5) { P.check(x, y, e, size + 2); continue; }
        if (checked > 0.5) { P.check(x, y, e, size, false); continue; }
        const sz = lerp(size, q.size, hand);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(hand * (q.rot + Math.sin(t * 0.0013 + q.ph) * 0.12));
        ctx.fillStyle = P.fill(e * (1 - hand));
        ctx.fillRect(-sz / 2, -sz / 2, sz, sz);
        ctx.lineWidth = 1;
        ctx.strokeStyle = P.line(e * lerp(1.3, 1, 1 - hand));
        ctx.strokeRect(-sz / 2 + 0.5, -sz / 2 + 0.5, sz - 1, sz - 1);
        ctx.restore();
      }
    };

    // row 4 (operations): a spiky signal flattens between two limits
    const drawSignal = (t: number, e: number) => {
      const P = pen();
      const yc = H / 2, A = G.bh * 0.24;
      const yAt = (x: number) => {
        const u = x - t * 0.06;
        const rough = 0.5 * Math.sin(u * 0.045) + 0.3 * Math.sin(u * 0.11 + 1.3) + 0.2 * Math.sin(u * 0.23 + 2.1) + 1.1 * Math.max(0, Math.sin(u * 0.013)) ** 14;
        const steady = 0.16 * Math.sin(u * 0.02);
        return yc - A * lerp(rough, steady, settledAt(x));
      };
      const reach = Math.min(frontOf() - 40, W);
      if (reach > G.xc + 20) {
        const lim = A * 0.42, vis = e * smooth(G.xc, G.xc + 80, reach);
        P.path([[G.xc + 20, yc - lim], [reach, yc - lim]], vis, { dots: true });
        P.path([[G.xc + 20, yc + lim], [reach, yc + lim]], vis, { dots: true });
      }
      ctx.lineWidth = 1;
      ctx.strokeStyle = P.line(1.5 * e);
      ctx.beginPath();
      for (let x = 0; x <= W; x += 3) { const y = yAt(x); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.stroke();
      const cx = W * 0.9;
      P.check(cx, yAt(cx), e * settledAt(cx));
    };
    const TEXTURES = [drawShaping, drawSystem, drawTooling, drawSignal];

    const draw = (t: number, reducedMotion: boolean) => {
      sweep = reducedMotion ? 1 : clamp01(t / 1100);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      TEXTURES[index](t, 1);
    };

    return animateCanvas(cvs, { elapsed, paused, draw, resize, readColors });
  }, [index, paused, labels]);

  return <canvas ref={canvasRef} aria-hidden="true" />;
}

export default function Layers({ t }: { t: Dict['depth'] }) {
  const [paused, setPaused] = useState(false);

  return (
    <>
      <div className="dl-head">
        <h2 id="depth-title">{t.title} <b>{t.titleEm}</b></h2>
        <button type="button" onClick={() => setPaused(!paused)}
          aria-label={paused ? t.play : t.pause}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            {paused ? <path d="M7 5v14l11-7Z" fill="currentColor" /> : <path d="M9 6v12M15 6v12" strokeWidth="3" />}
          </svg>
        </button>
      </div>
      <ol className="dl-layers">
        {t.layers.map(({ title, description }, i) => (
          <li key={title}>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
            <LayerDrawing index={i} paused={paused} labels={t.canvas} />
          </li>
        ))}
      </ol>
    </>
  );
}
