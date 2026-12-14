'use client';

import { useEffect, useRef } from 'react';
import { useLinkStatus } from 'next/link';

type Point = [number, number, number];
type Face = [number, number, number];

// Split an octahedron along irregular folds. Adjacent facets share every crease.
function crumple() {
  const points: Point[] = [[1,0,0], [-1,0,0], [0,1,0], [0,-1,0], [0,0,1], [0,0,-1]];
  let faces: Face[] = [[0,2,4], [2,1,4], [1,3,4], [3,0,4], [2,0,5], [1,2,5], [3,1,5], [0,3,5]];
  let seed = 71;
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let level = 0; level < 3; level++) {
    const edges = new Map<number, number>();
    const fold = (a: number, b: number) => {
      const key = Math.min(a,b) * 1024 + Math.max(a,b);
      const shared = edges.get(key);
      if (shared !== undefined) return shared;
      const t = 0.24 + random() * 0.52;
      const p = points[a].map((v, i) => v + (points[b][i] - v) * t) as Point;
      const scale = (1.08 - 0.27 * random() ** 2) / Math.hypot(...p);
      const index = points.push(p.map(v => v * scale) as Point) - 1;
      edges.set(key, index);
      return index;
    };
    faces = faces.flatMap(([a,b,c]): Face[] => {
      const ab = fold(a,b), bc = fold(b,c), ca = fold(c,a);
      return [[a,ab,ca], [ab,b,bc], [bc,c,ca], [ab,bc,ca]];
    });
  }
  return { points, faces };
}

const paper = crumple();

function render(ctx: CanvasRenderingContext2D, angle: number, pitch: number, ink: string) {
  const sin = Math.sin(angle), cos = Math.cos(angle);
  const ps = Math.sin(pitch), pc = Math.cos(pitch);
  const vertices = paper.points.map(([x,y0,z0]): Point => {
    const y = y0*pc - z0*ps, z = y0*ps + z0*pc;
    const u = x*cos + z*sin;
    return [u*0.96 + y*0.28, (y*0.96 - u*0.28)*0.93, z*cos - x*sin];
  });
  const depth = ([a,b,c]: Face) => vertices[a][2] + vertices[b][2] + vertices[c][2];
  ctx.setTransform(138, 0, 0, 138, 160, 160);
  ctx.clearRect(-2, -2, 4, 4);
  ctx.fillStyle = ink;
  // light ink on a dark card: dots stand for light instead of shadow
  const [r = 0, g = 0, bl = 0] = ink.match(/[\d.]+/g)?.map(Number) ?? [];
  const lightInk = r*0.3 + g*0.59 + bl*0.11 > 128;
  // halftone on a fixed screen grid, like the dotted cover art: darker facets get bigger dots
  const step = 0.036;
  for (const face of [...paper.faces].sort((a,b) => depth(a) - depth(b))) {
    const [a,b,c] = face.map(i => vertices[i]);
    const [x,y,z] = b.map((n,i) => n-a[i]);
    const [u,v,w] = c.map((n,i) => n-a[i]);
    const nx = y*w-z*v, ny = z*u-x*w, nz = x*v-y*u;
    if (nz <= 0) continue;
    const light = (0.45*nz - 0.4*nx - 0.8*ny) / Math.hypot(nx,ny,nz);
    const shade = 195 + light*44 + depth(face)*6 - a[1]*20;
    const dark = Math.min(1, Math.max(0, (246 - shade) / 70));
    const size = step * (0.22 + 0.5 * (lightInk ? 1 - dark : dark));
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(a[0],a[1]);
    ctx.lineTo(b[0],b[1]);
    ctx.lineTo(c[0],c[1]);
    ctx.closePath();
    ctx.clip();
    const x0 = Math.floor(Math.min(a[0],b[0],c[0]) / step) * step, x1 = Math.max(a[0],b[0],c[0]);
    const y0 = Math.floor(Math.min(a[1],b[1],c[1]) / step) * step, y1 = Math.max(a[1],b[1],c[1]);
    for (let py = y0; py <= y1 + step; py += step)
      for (let px = x0; px <= x1 + step; px += step) ctx.fillRect(px - size/2, py - size/2, size, size);
    ctx.restore();
  }
}

export default function PaperBall({ draft = 0 }: { draft?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)');
    // rad/ms; drag adds momentum, then the spin eases back to this, never to zero
    const spin = draft ? 0.00055 : 0.0035;
    let frame = 0, last = 0, visible = false;
    let yaw = draft * 2.3, pitch = 0, vYaw = spin, vPitch = 0;
    let drag: { x: number; y: number; t: number } | null = null;
    const draw = () => render(ctx, yaw, pitch, getComputedStyle(canvas).color);
    const tick = (time: number) => {
      const dt = Math.min(50, time - last);
      last = time;
      if (!drag) {
        const ease = Math.min(1, dt * 0.0025);
        vYaw += (spin - vYaw) * ease;
        vPitch -= vPitch * ease;
        yaw += vYaw * dt;
        pitch += vPitch * dt;
      }
      draw();
      frame = requestAnimationFrame(tick);
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!visible || still.matches || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const down = (e: PointerEvent) => {
      if (still.matches) return;
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      const k = 3 / canvas.clientWidth, dt = Math.max(8, e.timeStamp - drag.t);
      const dYaw = (e.clientX - drag.x) * k, dPitch = (drag.y - e.clientY) * k;
      yaw += dYaw;
      pitch += dPitch;
      vYaw = dYaw / dt;
      vPitch = dPitch / dt;
      drag = { x: e.clientX, y: e.clientY, t: e.timeStamp };
    };
    const up = () => { drag = null; };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    draw();
    observer.observe(canvas);
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    still.addEventListener('change', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      still.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [draft]);

  return <canvas ref={ref} width="320" height="320" className="paper-ball" aria-hidden="true" />;
}

export function EssayPending() {
  const { pending } = useLinkStatus();
  return pending ? <span className="wr-pending" role="progressbar" aria-labelledby="writing-title"><PaperBall /></span> : null;
}
