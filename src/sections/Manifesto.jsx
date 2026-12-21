import { useEffect, useRef } from 'react';
import { subscribeScroll } from '../lib/scroll';
import { HorizontalScroll } from '../components/scroll/HorizontalScroll';
import { T } from '../i18n';

/* ===== MANIFESTO — horizontal pinned scroll showcase ===== */
export function Manifesto() {
  const slides = [
    {
      title: 'Hecho para segunda mano',
      desc: 'Piezas únicas, estado de cada prenda, drops y fotos como editorial. Construido desde adentro de una tienda real, no genérico.',
      alt: false
    },
    {
      title: 'Listo para drops',
      desc: 'Cuenta regresiva, stock liberado a la hora exacta, paneles que aguantan tráfico real sin caerse.',
      alt: true
    },
    {
      title: 'Sin intermediarios',
      desc: 'Pasarela directa a tu cuenta. Cero comisiones por venta. El dinero llega completo.',
      alt: false
    },
    {
      title: 'Humanos al teléfono',
      desc: 'Sin tickets, sin chatbot. Respondemos en menos de 24 horas y hablas directo con quien escribió el código.',
      alt: true
    },
  ];

  const progressRef = useRef(null);
  const barBoxRef = useRef(null);
  const wrapRef = useRef(null);
  useEffect(() => {
    const wrap = wrapRef.current;
    const bar = progressRef.current;
    const box = barBoxRef.current;
    if (!wrap || !bar) return;
    const unsub = subscribeScroll(() => {
      const rect = wrap.getBoundingClientRect();
      const total = wrap.offsetHeight - window.innerHeight;
      const passed = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? passed / total : 0;
      bar.style.transform = `scaleX(${p.toFixed(4)})`;
      // Only reveal the progress bar while the section is actually pinned
      // (filling the viewport) — not before you reach it.
      if (box) {
        const pinned = rect.top <= 1 && rect.bottom >= window.innerHeight - 1;
        box.style.opacity = pinned ? '1' : '0';
      }
    });
    return unsub;
  }, []);

  return (
    <div ref={wrapRef} id="principles">
      <HorizontalScroll extraVh={0}>
        <div className="hscroll-slide manifesto-intro">
          <div>
            <h2 className="hscroll-slide-title" style={{ fontSize: 'clamp(48px, 5vw, 88px)' }}>
              {T('Cómo')}
              <br/>{T('pensamos')}
            </h2>
            <p className="hscroll-slide-desc" style={{ marginTop: 32 }}>
              {T('Cuatro principios que aplican a cada proyecto, sin excepciones.')}
            </p>
          </div>
        </div>

        {slides.map((s) => (
          <div key={s.title} className={`hscroll-slide manifesto-slide${s.alt ? ' alt' : ''}`}>
            <h3 className="hscroll-slide-title">{T(s.title)}</h3>
            <p className="hscroll-slide-desc">{T(s.desc)}</p>
          </div>
        ))}
      </HorizontalScroll>

      <div style={{ position: 'sticky', bottom: 24, height: 0, zIndex: 4 }}>
        <div ref={barBoxRef} className="hscroll-progress" style={{ bottom: 24, opacity: 0, transition: 'opacity .35s ease' }}>
          <div ref={progressRef} className="hscroll-progress-fill"/>
        </div>
      </div>
    </div>
  );
}
