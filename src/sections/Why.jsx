import { useState, useEffect, useRef } from 'react';
import * as Icons from '../components/Icons';
import { T } from '../i18n';

/* ===== ORBITAL ===== */
const FEATURES = [
  { key: 'log',  title: 'Logística Inversa',     desc: 'Devoluciones y cambios de talla integrados al inventario. Tu cliente no se pierde, tu stock no se descuadra.', icon: 'Refresh',  related: ['cero','vip'] },
  { key: 'temp', title: 'Temporadas y Rebajas',  desc: 'Colecciones programadas, descuentos por temporada, archivado automático de prendas. Pensado para fashion retail.', icon: 'Calendar', related: ['drop','gal'] },
  { key: 'drop', title: 'Drops Programados',     desc: 'Lanzamientos con cuenta regresiva. Stock liberado a la hora exacta. Cero clientes esperando el F5.', icon: 'Clock',    related: ['temp','vip'] },
  { key: 'cero', title: 'Cero Comisiones',       desc: 'Cobros directos a tu cuenta, sin intermediarios que se queden con un porcentaje por venta.', icon: 'Bank',     related: ['log','panel'] },
  { key: 'gal',  title: 'Efecto Galería',        desc: 'Cada producto fotografiado como editorial. Layouts que respetan la composición de tus fotos, no las recortan.', icon: 'Grid',     related: ['vip','temp'] },
  { key: 'panel',title: 'Panel Limpio',          desc: 'Una interfaz que tu equipo entiende en 5 minutos. Sin menús infinitos. Lo importante, arriba.', icon: 'Phone',    related: ['cero','log'] },
  { key: 'vip',  title: 'Vista VIP',             desc: 'Acceso anticipado para clientes recurrentes. Códigos privados, drops cerrados, contenido reservado.', icon: 'Star',     related: ['drop','gal'] },
];

function Orbital({ audio }) {
  const [active, setActive] = useState(null);
  const angleRef = useRef(0);
  const nodesRef = useRef([]);
  const radius = 210;

  // rAF-driven rotation with direct DOM updates (no React re-render)
  useEffect(() => {
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = now - last; last = now;
      if (active == null) {
        angleRef.current = (angleRef.current + dt * 0.005) % 360;
      }
      const baseAngle = angleRef.current;
      nodesRef.current.forEach((el, i) => {
        if (!el) return;
        const a = (baseAngle + (360 / FEATURES.length) * i) * Math.PI / 180;
        const x = Math.cos(a) * radius;
        const y = Math.sin(a) * radius;
        const depth = (Math.sin(a) + 1) / 2;
        const op = active != null ? 1 : 0.35 + depth * 0.65;
        const scale = active === i ? 1.5 : 1;
        el.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${scale})`;
        el.style.opacity = op;
        el.style.zIndex = 4 + Math.round(depth * 10);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);

  const idx = (k) => FEATURES.findIndex((f) => f.key === k);

  const onNodeClick = (i) => {
    audio.click();
    setActive((cur) => (cur === i ? null : i));
  };

  const close = () => { audio.click(); setActive(null); };

  const activeFeat = active != null ? FEATURES[active] : null;

  return (
    <div className="orbital-wrap">
      <div className="orbital-stage" style={{ filter: 'url(#tiq-goo)' }}>
        <div className="orbital-ring r1"/>
        <div className="orbital-ring r2"/>

        <button type="button" className="orbital-center" onClick={close}
             onMouseEnter={audio.hover} aria-label={T('Cerrar')}>
          <span className="orbital-center-dot"/>
        </button>

        {FEATURES.map((f, i) => {
          const isRelated = activeFeat?.related?.includes(f.key);
          const IconComp = Icons[f.icon];
          let cls = 'orbital-node';
          if (active === i) cls += ' active';
          else if (isRelated) cls += ' related';
          return (
            <button type="button" key={f.key} ref={(el) => { nodesRef.current[i] = el; }} className={cls}
                 onMouseEnter={audio.hover}
                 onClick={(e) => { e.stopPropagation(); onNodeClick(i); }}
                 aria-label={T(f.title)} aria-pressed={active === i} title={T(f.title)}>
              <IconComp size={20}/>
            </button>
          );
        })}
      </div>

      {activeFeat && (
        <div className="orbital-popup open" key={activeFeat.key}>
          <div className="orbital-popup-num">/0{active + 1} — {T('característica')}</div>
          <h3 className="orbital-popup-title">{T(activeFeat.title)}</h3>
          <div className="impl-bar"/>
          <p className="orbital-popup-desc">{T(activeFeat.desc)}</p>
          <div className="related-row">
            <span className="related-label">{T('Relacionado con')}</span>
            {activeFeat.related.map((rk) => {
              const r = FEATURES[idx(rk)];
              if (!r) return null;
              return (
                <button key={rk} className="related-chip"
                        onMouseEnter={audio.hover}
                        onClick={() => onNodeClick(idx(rk))}>
                  {T(r.title)}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

export function Why({ audio }) {
  return (
    <section className="section dark" id="why">
      <div className="container">
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">02</span> {T('POR QUÉ NOSOTROS')}</div>
          <h2 className="section-title smaller">
            {T('¿Por qué Clothing Engine?')}
            <span className="float-pill" style={{ transform: 'rotate(3deg)', right: '12%', top: '-18px' }}>{T('para moda*')}</span>
          </h2>
          <p className="section-subtitle">
            {T('Mientras otros crean sistemas para cualquier negocio, nosotros nos enfocamos en tiendas de ropa de segunda mano. Cada característica nace de un problema real que vimos en tienda.')}
          </p>
        </div>

        <Orbital audio={audio}/>

        <div className="orbital-hint">{T('Haz click en cada nodo para explorar')}</div>
      </div>
    </section>
  );
}
