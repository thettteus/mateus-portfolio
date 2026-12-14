type CanvasPlayback = {
  elapsed: { current: number };
  paused: boolean;
  draw: (time: number, reducedMotion: boolean) => void;
  resize: () => void;
  readColors: () => void;
};

// Track visible time so a paused or offscreen diagram resumes on the same frame.
export function animateCanvas(canvas: HTMLCanvasElement, playback: CanvasPlayback) {
  const { elapsed, paused, draw, resize, readColors } = playback;
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const render = () => draw(elapsed.current, motion.matches);
  let visible = false;
  let disposed = false;
  let frame = 0;
  let lastTime = 0;
  const canPlay = () => visible && !disposed && !document.hidden && !motion.matches && !paused;
  const tick = (now: number) => {
    if (!canPlay()) return;
    if (now - lastTime >= 15) {
      elapsed.current += Math.min(64, now - lastTime);
      lastTime = now;
      render();
    }
    frame = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (disposed || !visible || document.hidden) return;
    render();
    if (canPlay()) {
      lastTime = performance.now();
      frame = requestAnimationFrame(tick);
    }
  };

  readColors();
  resize();
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  observer.observe(canvas);
  const size = new ResizeObserver(() => { resize(); render(); });
  size.observe(canvas);
  const theme = new MutationObserver(() => { readColors(); render(); });
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  motion.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  return () => {
    disposed = true;
    cancelAnimationFrame(frame);
    observer.disconnect();
    size.disconnect();
    theme.disconnect();
    motion.removeEventListener('change', update);
    document.removeEventListener('visibilitychange', update);
  };
}
