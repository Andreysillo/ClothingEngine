import { useState, useEffect, useRef } from 'react';
import * as Icons from '../components/Icons';
import { Magnetic } from '../components/effects/Magnetic';
import { T } from '../i18n';

/* ===== PROCESS ===== */
const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Reunión Inicial',
    desc: 'Te escuchamos durante una hora. Sin formularios. Sin pitch. Aprendemos cómo opera tu marca antes de proponer cualquier cosa.',
    tags: ['Análisis de negocio', 'Definición de alcance', 'Sin costo'],
    side: 'L',
  },
  {
    num: '02',
    title: 'Prototipo & Diseño',
    desc: 'Prototipos preliminares en tu mano antes del siguiente paso, iteramos contigo hasta que sientas que el producto es tuyo.',
    tags: ['Mockups interactivos', 'Iteración continua', 'Feedback directo'],
    side: 'R',
  },
  {
    num: '03',
    title: 'Entrega & Acompañamiento',
    desc: 'No desaparecemos al lanzar. Te capacitamos, monitoreamos las primeras semanas y respondemos por WhatsApp.',
    tags: ['Soporte WhatsApp', 'Encuesta de satisfacción', 'Capacitación incluida'],
    side: 'L',
  },
];

function ProcessRow({ step, idx }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setTimeout(() => setShown(true), idx * 80); obs.disconnect(); }
    }, { threshold: 0.2 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [idx]);

  return (
    <div ref={ref} className={`process-row${step.side === 'R' ? ' flip' : ''}${shown ? ' in' : ''}`}>
      <div className="process-content">
        <div className="process-num">{step.num}</div>
        <div className="process-body">
          <h4 className="process-title">{T(step.title)}</h4>
          <p className="process-desc">{T(step.desc)}</p>
        </div>
      </div>
      <div className="process-tags">
        {step.tags.map((t) => (
          <span key={t} className="process-tag">
            <Icons.Check size={10}/> {T(t)}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Process({ audio }) {
  return (
    <section className="section dark" id="process">
      <div className="container">
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">03</span> {T('PROCESO — CÓMO TRABAJAMOS')}</div>
          <div className="section-title smaller">
            {T('Cómo trabajamos.')}
            <span className="float-pill" style={{ transform: 'rotate(-2deg)', right: '6%', top: '-18px' }}>{T('metodología orgánica*')}</span>
          </div>
          <p className="section-subtitle">
            {T('Sin sprints rígidos ni rituales. Cuatro momentos, ritmo orgánico, decisiones tomadas en llamada — no en tickets.')}
          </p>
        </div>

        <div>
          {PROCESS_STEPS.map((s, i) => <ProcessRow key={s.num} step={s} idx={i}/>)}
        </div>

        <div className="process-cta">
          <div className="process-cta-text">{T('¿Listo para empezar? Una llamada de 60 minutos es suficiente.')}</div>
          <Magnetic strength={0.06}>
            <div className="cta-cluster">
              <a href="#contact" className="icon-btn"
                 onMouseEnter={audio.hover} onClick={audio.click} aria-label="iniciar proyecto"
                 style={{ borderColor: '#fff', color: '#fff' }}>
                <Icons.ArrowR size={18}/>
              </a>
              <a href="#contact" className="pill solid"
                 onMouseEnter={audio.hover} onClick={audio.click}>
                {T('INICIAR PROYECTO')} <Icons.ArrowDR size={12}/>
              </a>
            </div>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
