import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../../lib/scroll';

/* ========================================================================
   3) HorizontalScroll — pinned section that scrolls horizontally
   Vertical height = vhMultiplier × viewport. As you scroll vertical,
   the inner track translates X.
   ======================================================================== */
export function HorizontalScroll({ children, extraVh = 0, className = '' }) {
  const wrapRef = useRef(null);
  const trackRef = useRef(null);
  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track) return;
    let total = 0, maxX = 0;
    const measure = () => {
      maxX = Math.max(0, track.scrollWidth - window.innerWidth);
      // Set wrap height so vertical scroll === horizontal scroll exactly
      wrap.style.height = `${window.innerHeight + maxX + extraVh}px`;
      total = wrap.offsetHeight - window.innerHeight;
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(track);
    window.addEventListener('resize', measure);
    // Re-measure after fonts/images settle
    const t = setTimeout(measure, 300);
    let currentX = 0;
    const unsub = subscribeScroll(() => {
      const rect = wrap.getBoundingClientRect();
      const passed = Math.min(Math.max(-rect.top, 0), total);
      const progress = total > 0 ? passed / total : 0;
      const targetX = -progress * maxX;
      // ease toward target each frame for a smooth scroll-trigger feel
      currentX += (targetX - currentX) * 0.14;
      if (Math.abs(targetX - currentX) < 0.15) currentX = targetX;
      track.style.transform = `translate3d(${currentX.toFixed(2)}px, 0, 0)`;
    });
    return () => { unsub(); ro.disconnect(); window.removeEventListener('resize', measure); clearTimeout(t); };
  }, [extraVh]);
  return (
    <section ref={wrapRef} className={`hscroll-wrap ${className}`}>
      <div className="hscroll-sticky">
        <div ref={trackRef} className="hscroll-track">
          {children}
        </div>
      </div>
    </section>
  );
}
