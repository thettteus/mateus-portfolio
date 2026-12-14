// Canvas version of the go-kafka-sdk diagram look: grey hairlines with open
// chevrons, square nodes with monospace labels, lime check squares.
export type RGB = [number, number, number];
export type Pt = [number, number];
export type KfColors = { ink: RGB; bg: RGB; signal: RGB; black: RGB };

const probe = typeof document === 'undefined' ? null : document.createElement('canvas').getContext('2d');
export const toRGB = (v: string): RGB => {
  if (!probe) return [0, 0, 0];
  probe.fillStyle = '#000';
  probe.fillStyle = v.trim() || '#000';
  const h = String(probe.fillStyle);
  if (h.startsWith('#')) { const n = parseInt(h.slice(1, 7), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
  const m = h.match(/[\d.]+/g) ?? ['0', '0', '0'];
  return [+m[0], +m[1], +m[2]];
};
export const rgba = (c: RGB, a: number) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, a).toFixed(3)})`;
const mix = (a: RGB, b: RGB, t: number) => a.map((v, k) => Math.round(v + (b[k] - v) * t)) as RGB;

export const readKf = (el: Element) => {
  const cs = getComputedStyle(el);
  const C: KfColors = {
    ink: toRGB(cs.getPropertyValue('--ink')),
    bg: toRGB(cs.getPropertyValue('--bg')),
    signal: toRGB(cs.getPropertyValue('--signal')),
    black: toRGB(cs.getPropertyValue('--black')),
  };
  return { C, mono: cs.getPropertyValue('--font-code').trim() || 'monospace' };
};

// half-pixel snap keeps 1px strokes crisp
const px = (v: number) => Math.round(v) + 0.5;

export function kfPen(ctx: CanvasRenderingContext2D, C: KfColors, mono: string, size = 12) {
  const line = (a: number) => rgba(C.ink, 0.45 * a);
  const fill = (a: number) => rgba(mix(C.bg, C.ink, 0.09), a);

  const chevron = ([x, y]: Pt, angle: number, a: number, color = line(a)) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.moveTo(-5, -3.5); ctx.lineTo(0, 0); ctx.lineTo(-5, 3.5); ctx.stroke();
    ctx.restore();
  };

  const path = (pts: Pt[], a: number, opts: { arrow?: boolean; dots?: boolean } = {}) => {
    if (a < 0.01 || pts.length < 2) return;
    ctx.save();
    ctx.strokeStyle = line(a);
    ctx.lineWidth = 1;
    if (opts.dots) { ctx.setLineDash([1, 3]); ctx.lineCap = 'round'; }
    ctx.beginPath();
    pts.forEach(([x, y], k) => (k ? ctx.lineTo(px(x), px(y)) : ctx.moveTo(px(x), px(y))));
    ctx.stroke();
    ctx.restore();
    if (opts.arrow) {
      const [ax, ay] = pts[pts.length - 2], [bx, by] = pts[pts.length - 1];
      chevron([px(bx), px(by)], Math.atan2(by - ay, bx - ax), a);
    }
  };

  const text = (s: string, x: number, y: number, a: number, align: CanvasTextAlign = 'center', dark = false) => {
    ctx.font = `500 ${size}px ${mono}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = dark ? rgba(C.black, a) : rgba(C.ink, a);
    ctx.fillText(s, x, y + 0.5);
  };
  const note = (s: string, x: number, y: number, a: number, align: CanvasTextAlign = 'left') => {
    ctx.font = `400 ${size - 1}px ${mono}`;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.fillStyle = rgba(C.ink, 0.72 * a);
    ctx.fillText(s, x, y + 0.5);
  };
  const width = (s: string) => { ctx.font = `500 ${size}px ${mono}`; return ctx.measureText(s).width; };

  // centred box; 'soft' is outline only, 'key' is the lime node
  const node = (x: number, y: number, w: number, h: number, a: number, kind: 'node' | 'soft' | 'key' = 'node', label?: string) => {
    if (a < 0.01) return;
    const x0 = px(x - w / 2), y0 = px(y - h / 2);
    ctx.lineWidth = 1;
    ctx.fillStyle = kind === 'key' ? rgba(C.signal, a) : kind === 'soft' ? rgba(C.bg, a) : fill(a);
    ctx.strokeStyle = kind === 'key' ? rgba(mix(C.signal, C.black, 0.35), a) : line(a);
    ctx.fillRect(x0, y0, Math.round(w), Math.round(h));
    ctx.strokeRect(x0, y0, Math.round(w), Math.round(h));
    if (label) text(label, x, y, a, 'center', kind === 'key');
  };

  // lime square with a black tick, centred on (x, y); lime=false gives a grey box with an ink tick
  const check = (x: number, y: number, a: number, s = 12, lime = true) => {
    if (a < 0.01) return;
    const x0 = px(x - s / 2), y0 = px(y - s / 2);
    ctx.fillStyle = lime ? rgba(C.signal, a) : fill(1);
    ctx.strokeStyle = lime ? rgba(mix(C.signal, C.black, 0.35), a) : line(1);
    ctx.lineWidth = lime ? 0.8 : 1;
    ctx.fillRect(x0, y0, s, s);
    ctx.strokeRect(x0, y0, s, s);
    ctx.save();
    ctx.strokeStyle = lime ? rgba(C.black, a) : rgba(C.ink, a);
    ctx.lineWidth = s < 10 ? 1.2 : 1.5;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    const k = s / 12;
    ctx.beginPath();
    ctx.moveTo(x0 + 2.8 * k, y0 + 6.1 * k); ctx.lineTo(x0 + 5 * k, y0 + 8.3 * k); ctx.lineTo(x0 + 9.3 * k, y0 + 3.7 * k);
    ctx.stroke();
    ctx.restore();
  };

  return { line, fill, chevron, path, text, note, width, node, check };
}
