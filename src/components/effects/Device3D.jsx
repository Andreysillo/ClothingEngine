import { useEffect, useRef } from 'react';

/* ========================================================================
   5) Device3D — A retro-futuristic "TIQ Panel" device. Rotates with mouse.
   ======================================================================== */
export function Device3D() {
  const ref = useRef(null);
  const rotRef = useRef({ x: -8, y: -18, tx: -8, ty: -18 });

  useEffect(() => {
    const el = ref.current; if (!el) return;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      rotRef.current.ty = -28 + px * 56;
      rotRef.current.tx = -18 + (1 - py) * 36;
    };
    const onLeave = () => {
      rotRef.current.ty = -18;
      rotRef.current.tx = -8;
    };
    el.addEventListener('mousemove', onMove);
    el.addEventListener('mouseleave', onLeave);
    let raf;
    const tick = () => {
      const r = rotRef.current;
      r.x += (r.tx - r.x) * 0.08;
      r.y += (r.ty - r.y) * 0.08;
      const inner = el.querySelector('.device3d-inner');
      if (inner) inner.style.transform = `rotateX(${r.x}deg) rotateY(${r.y}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); el.removeEventListener('mousemove', onMove); el.removeEventListener('mouseleave', onLeave); };
  }, []);

  return (
    <div ref={ref} className="device3d-stage">
      <div className="device3d-inner">
        {/* faces of a card-like device */}
        <div className="device3d-face front">
          <div className="device3d-screen">
            <div className="d3d-bar">
              <span className="d3d-dot"/><span className="d3d-dot"/><span className="d3d-dot"/>
              <span className="d3d-bar-title">TIQ // PANEL.ADMIN</span>
              <span className="d3d-bar-meta">v2.6 — STABLE</span>
            </div>
            <div className="d3d-body">
              <div className="d3d-row">
                <span className="d3d-k">/inventario</span><span className="d3d-v">1,284 SKU</span>
              </div>
              <div className="d3d-row">
                <span className="d3d-k">/drops_pendientes</span><span className="d3d-v">02 — 14H</span>
              </div>
              <div className="d3d-row">
                <span className="d3d-k">/devoluciones</span><span className="d3d-v">+3</span>
              </div>
              <div className="d3d-row">
                <span className="d3d-k">/conversión</span><span className="d3d-v">4.82%</span>
              </div>
              <div className="d3d-graph">
                <svg viewBox="0 0 200 60" preserveAspectRatio="none">
                  <polyline points="0,48 20,40 40,42 60,30 80,32 100,20 120,24 140,12 160,16 180,6 200,10"
                            fill="none" stroke="#fff" strokeWidth="1.6"/>
                  <polyline points="0,52 20,50 40,48 60,46 80,42 100,38 120,36 140,32 160,28 180,24 200,22"
                            fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
                </svg>
              </div>
              <div className="d3d-foot">
                <span className="d3d-pill">EN VIVO</span>
                <span className="d3d-meta">tiq.cloud — 45ms</span>
              </div>
            </div>
          </div>
        </div>
        <div className="device3d-face back"/>
        <div className="device3d-face top"/>
        <div className="device3d-face bottom"/>
        <div className="device3d-face left"/>
        <div className="device3d-face right"/>
      </div>
      <div className="device3d-floor"/>
    </div>
  );
}
