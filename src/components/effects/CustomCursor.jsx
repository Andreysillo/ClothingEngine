import { useEffect, useRef } from 'react';

/* ========================================================================
   2) CustomCursor — Gooey dot + lagging ring with SVG goo filter
   ======================================================================== */
export function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const stateRef = useRef({
    x: window.innerWidth / 2, y: window.innerHeight / 2,
    tx: 0, ty: 0, rx: 0, ry: 0,
    hovering: false, ringScale: 1, dotScale: 1, hoverRing: 2.4, hoverDot: 1.7,
  });

  useEffect(() => {
    const s = stateRef.current;
    s.tx = s.x; s.ty = s.y; s.rx = s.x; s.ry = s.y;

    const onMove = (e) => { s.tx = e.clientX; s.ty = e.clientY; };
    const onEnter = (e) => {
      const tgt = e.target.closest('button, a, [data-hover]');
      if (tgt) {
        s.hovering = true;
        // Shrink the cursor over any interactive element across the page
        s.hoverRing = 0.45; s.hoverDot = 0.55;
        s.ringScale = s.hoverRing; s.dotScale = s.hoverDot;
      }
    };
    const onLeave = (e) => {
      const tgt = e.target.closest('button, a, [data-hover]');
      if (tgt) { s.hovering = false; s.ringScale = 1; s.dotScale = 1; }
    };
    const onDown = () => { s.ringScale = 0.7; };
    const onUp = () => { s.ringScale = s.hovering ? s.hoverRing : 1; };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onEnter);
    document.addEventListener('mouseout', onLeave);
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);

    let raf;
    let dotScale = 1, ringScale = 1;
    const tick = () => {
      // dot follows tightly
      s.x += (s.tx - s.x) * 0.55;
      s.y += (s.ty - s.y) * 0.55;
      // ring lags
      s.rx += (s.tx - s.rx) * 0.15;
      s.ry += (s.ty - s.ry) * 0.15;
      // ease scales
      dotScale += (s.dotScale - dotScale) * 0.2;
      ringScale += (s.ringScale - ringScale) * 0.2;
      if (dotRef.current)  dotRef.current.style.transform  = `translate3d(${s.x - 5}px, ${s.y - 5}px, 0) scale(${dotScale})`;
      if (ringRef.current) ringRef.current.style.transform = `translate3d(${s.rx - 18}px, ${s.ry - 18}px, 0) scale(${ringScale})`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onEnter);
      document.removeEventListener('mouseout', onLeave);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
    };
  }, []);

  return (
    <div className="tiq-cursor" aria-hidden="true">
      <div className="tiq-cursor-goo">
        <div ref={ringRef} className="tiq-cursor-ring"/>
        <div ref={dotRef}  className="tiq-cursor-dot"/>
      </div>
    </div>
  );
}
