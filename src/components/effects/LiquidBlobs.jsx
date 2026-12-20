import { useEffect, useRef } from 'react';

/* ========================================================================
   1) LiquidBlobs — Canvas 2D "gooey" metaballs background
   Rendered at half-res for perf, then CSS blur+contrast does the gooey
   ======================================================================== */
export function LiquidBlobs({ count = 6, intensity = 1, tone = 'dark', className = '' }) {
  const ref = useRef(null);
  const blobsRef = useRef([]);
  useEffect(() => {
    const c = ref.current; if (!c) return;
    const ctx = c.getContext('2d');
    const dpr = Math.min(1, window.devicePixelRatio * 0.5); // half-res
    let w, h;
    const resize = () => {
      const r = c.getBoundingClientRect();
      w = c.width = Math.max(1, Math.floor(r.width * dpr));
      h = c.height = Math.max(1, Math.floor(r.height * dpr));
    };
    resize();
    const ro = new ResizeObserver(resize); ro.observe(c);

    // init blobs
    blobsRef.current = Array.from({ length: count }).map(() => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.6,
      vy: (Math.random() - 0.5) * 0.6,
      r: (60 + Math.random() * 120) * dpr * intensity,
    }));

    let raf;
    const tick = () => {
      ctx.clearRect(0, 0, w, h);
      for (const b of blobsRef.current) {
        b.x += b.vx; b.y += b.vy;
        if (b.x < -b.r) b.x = w + b.r;
        if (b.x > w + b.r) b.x = -b.r;
        if (b.y < -b.r) b.y = h + b.r;
        if (b.y > h + b.r) b.y = -b.r;
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        if (tone === 'light') {
          g.addColorStop(0, 'rgba(0,0,0,0.55)');
          g.addColorStop(1, 'rgba(0,0,0,0)');
        } else {
          g.addColorStop(0, 'rgba(255,255,255,0.55)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [count, intensity, tone]);
  return <canvas ref={ref} className={`liquid-canvas ${tone === 'light' ? 'liquid-light' : ''} ${className}`}/>;
}
