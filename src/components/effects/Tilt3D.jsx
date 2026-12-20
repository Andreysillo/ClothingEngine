import { useRef } from 'react';

/* ========================================================================
   4) Tilt3D — perspective tilt on mouse move
   ======================================================================== */
export function Tilt3D({ children, max = 12, scale = 1.02, className = '', style }) {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rx = (0.5 - py) * max;
    const ry = (px - 0.5) * max;
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`;
  };
  const onLeave = () => {
    const el = ref.current; if (!el) return;
    el.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)';
  };
  return (
    <div ref={ref} className={`tilt3d ${className}`} style={style}
         onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}
