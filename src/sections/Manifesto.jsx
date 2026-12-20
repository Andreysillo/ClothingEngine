import { useEffect, useRef } from 'react';
import * as Icons from '../components/Icons';
import { Magnetic } from '../components/effects/Magnetic';
import { subscribeScroll } from '../lib/scroll';
import { HorizontalScroll } from '../components/scroll/HorizontalScroll';
import { T } from '../i18n';

/* ===== MANIFESTO — horizontal pinned scroll showcase ===== */
export function Manifesto({ audio }) {
  const slides = [
    {
      num: '/M.01',
      side: 'PRINCIPIO 01',
      title: 'Para segunda mano. Punto.',
      desc: 'Piezas únicas, estado de cada prenda, drops y fotos como editorial. Construido desde adentro de una tienda real, no genérico.',
      alt: false,
      meta: 'VERTICAL — SEGUNDA MANO'
    },
    {
      num: '/M.02',
      side: 'PRINCIPIO 02',
      title: 'Drop-ready.',
      desc: 'Cuenta regresiva, stock liberado a la hora exacta, paneles que aguantan tráfico real sin caerse.',
      alt: true,
      meta: 'DROPS — A LA HORA EXACTA'
    },
    {
      num: '/M.03',
      side: 'PRINCIPIO 03',
      title: 'Sin intermediarios.',
      desc: 'Pasarela directa a tu cuenta. Cero comisiones por venta. El dinero llega completo.',
      alt: false,
      meta: 'COMISIÓN — 0.0%'
    },
    {
      num: '/M.04',
      side: 'PRINCIPIO 04',
      title: 'Humanos al teléfono.',
      desc: 'Sin tickets, sin chatbot. Cuando algo falla, hablas directo con quien escribió el código.',
      alt: true,
      meta: 'RESPUESTA — < 24 horas'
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
      bar.style.width = `${p * 100}%`;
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
    <div ref={wrapRef}>
      <HorizontalScroll extraVh={0}>
        <div className="hscroll-slide" style={{ width: '50vw' }}>
          <div className="hscroll-slide-num">{T('SECCIÓN /MANIFESTO')}</div>
          <div>
            <div className="hscroll-slide-num" style={{ marginBottom: 18 }}>{T('CUATRO COSAS QUE NO NEGOCIAMOS')}</div>
            <h2 className="hscroll-slide-title" style={{ fontSize: 'clamp(48px, 7vw, 110px)' }}>
              {T('Cómo')}
              <br/>{T('pensamos.')}
            </h2>
            <p className="hscroll-slide-desc" style={{ marginTop: 32 }}>
              {T('Cuatro principios que aplican a cada proyecto. Sin excepciones, sin negociación. Desliza →')}
            </p>
          </div>
          <div className="hscroll-slide-num">SCROLL ↓ = SLIDE →</div>
        </div>

        {slides.map((s) => (
          <div key={s.num} className={`hscroll-slide${s.alt ? ' alt' : ''}`}>
            <div className="flex between center">
              <div className="hscroll-slide-num">{s.num}</div>
              <div className="hscroll-slide-num">{T(s.meta)}</div>
            </div>
            <h3 className="hscroll-slide-title">{T(s.title)}</h3>
            <div className="hscroll-slide-body">
              <p className="hscroll-slide-desc">{T(s.desc)}</p>
              <Icons.ArrowR size={48}/>
            </div>
            <div className="hscroll-slide-side">{T(s.side)}</div>
          </div>
        ))}

        <div className="hscroll-slide" style={{ width: '60vw', justifyContent: 'center', alignItems: 'flex-start' }}>
          <div className="hscroll-slide-num">{T('FIN /MANIFESTO')}</div>
          <h3 className="hscroll-slide-title">{T('¿Te suena?')}</h3>
          <Magnetic strength={0.06}>
            <div className="cta-cluster" style={{ alignSelf: 'flex-start', marginTop: 32 }}>
              <a href="#contact" className="icon-btn"
                 onMouseEnter={audio.hover} onClick={audio.click} tabIndex={-1} aria-hidden="true"
                 style={{ borderColor: '#fff', color: '#fff' }}>
                <Icons.ArrowR size={18}/>
              </a>
              <a href="#contact" className="pill solid"
                 onMouseEnter={audio.hover} onClick={audio.click}>
                {T('HABLEMOS')} <Icons.ArrowDR size={12}/>
              </a>
            </div>
          </Magnetic>
        </div>
      </HorizontalScroll>

      <div style={{ position: 'sticky', bottom: 24, height: 0, zIndex: 4 }}>
        <div ref={barBoxRef} className="hscroll-progress" style={{ bottom: 24, opacity: 0, transition: 'opacity .35s ease' }}>
          <div ref={progressRef} className="hscroll-progress-fill"/>
        </div>
      </div>
    </div>
  );
}
