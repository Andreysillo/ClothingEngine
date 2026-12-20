import { useEffect, useRef } from 'react';

/* ========================================================================
   3) Magnetic — wrap a child to make it attract toward the cursor
   ======================================================================== */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current; if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = (e.clientX - cx) * strength;
      const dy = (e.clientY - cy) * strength;
      el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    };
    const onLeave = () => { el.style.transform = 'translate3d(0,0,0)'; };
    const parent = el.parentElement;
    parent.addEventListener('mousemove', onMove);
    parent.addEventListener('mouseleave', onLeave);
    return () => { parent.removeEventListener('mousemove', onMove); parent.removeEventListener('mouseleave', onLeave); };
  }, [strength]);
  return <span ref={ref} className={`magnetic ${className}`} style={{ display: 'inline-block', willChange: 'transform' }}>{children}</span>;
}
