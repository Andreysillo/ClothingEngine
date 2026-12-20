import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../../lib/scroll';

/* ========================================================================
   5) Curtain — animates border-radius as section enters
   (no Y translation, so no black gap above the section)
   ======================================================================== */
export function Curtain({ children, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const inner = el.querySelector('.curtain-inner');
    if (!inner) return;
    const unsub = subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // progress 0 when top is at bottom edge, 1 when top is at top
      const p = Math.min(1, Math.max(0, 1 - rect.top / vh));
      const radius = (1 - p) * 36;
      inner.style.borderRadius = `${radius}px ${radius}px 0 0`;
    });
    return unsub;
  }, []);
  return (
    <div ref={ref} className={`curtain ${className}`}>
      <div className="curtain-inner">{children}</div>
    </div>
  );
}
