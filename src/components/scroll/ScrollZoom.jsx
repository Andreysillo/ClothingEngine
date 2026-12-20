import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../../lib/scroll';

/* ========================================================================
   2) ScrollZoom — scale element based on scroll progress through element
   ======================================================================== */
export function ScrollZoom({ from = 2.4, to = 1, children, className = '', style }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const unsub = subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress: 0 when element top hits bottom of viewport, 1 when element bottom hits top
      const total = rect.height + vh;
      const passed = vh - rect.top;
      const progress = Math.min(1, Math.max(0, passed / total));
      const scale = from + (to - from) * progress;
      el.style.transform = `scale(${scale})`;
      el.style.opacity = Math.min(1, progress * 1.4);
    });
    return unsub;
  }, [from, to]);
  return <div ref={ref} className={`scroll-zoom ${className}`} style={{ willChange: 'transform', ...style }}>{children}</div>;
}
