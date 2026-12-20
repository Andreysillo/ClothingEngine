import { useEffect, useRef } from 'react';
import { prefersReducedMotion, subscribeScroll } from '../../lib/scroll';

/* ========================================================================
   1) Parallax — translates element on Y or X at a fractional speed
   speed > 0 means moves faster than scroll (foreground); negative is opposite
   axis: 'y' | 'x'
   ======================================================================== */
export function Parallax({ speed = 0.2, axis = 'y', children, className = '', style, as: Tag = 'div' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el || prefersReducedMotion()) return;
    let center = 0;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      center = rect.top + window.scrollY + rect.height / 2;
    };
    measure();
    const ro = new ResizeObserver(measure); ro.observe(el);
    window.addEventListener('resize', measure);
    const unsub = subscribeScroll((y) => {
      const viewportCenter = y + window.innerHeight / 2;
      const delta = (viewportCenter - center) * speed;
      el.style.transform = axis === 'y'
        ? `translate3d(0, ${delta.toFixed(2)}px, 0)`
        : `translate3d(${delta.toFixed(2)}px, 0, 0)`;
    });
    return () => { unsub(); ro.disconnect(); window.removeEventListener('resize', measure); };
  }, [speed, axis]);
  return <Tag ref={ref} className={`parallax ${className}`} style={{ willChange: 'transform', ...style }}>{children}</Tag>;
}
