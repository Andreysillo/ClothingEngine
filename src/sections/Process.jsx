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
  },
  {
    num: '02',
    title: 'Prototipo & Diseño',
    desc: 'Prototipos preliminares en tu mano antes del siguiente paso, iteramos contigo hasta que sientas que el producto es tuyo.',
  },
  {
    num: '03',
    title: 'Entrega & Acompañamiento',
    desc: 'No desaparecemos al lanzar. Te capacitamos, monitoreamos las primeras semanas y respondemos por WhatsApp.',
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
    <div ref={ref} className={`process-row${shown ? ' in' : ''}`}>
      <div className="process-content">
        <div className="process-num">{step.num}</div>
        <div className="process-body">
          <h3 className="process-title">{T(step.title)}</h3>
          <p className="process-desc">{T(step.desc)}</p>
        </div>
      </div>
    </div>
  );
}

export function Process({ audio }) {
  return (
    <section className="section dark" id="process">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title smaller">
            {T('Cómo trabajamos')}
          </h2>
          <p className="section-subtitle">
            {T('Tres pasos. Las decisiones se toman en una llamada, no por tickets.')}
          </p>
        </div>

        <div className="process-steps">
          {PROCESS_STEPS.map((s, i) => <ProcessRow key={s.num} step={s} idx={i}/>)}
        </div>

        <div className="process-cta">
          <div className="process-cta-text">{T('¿Listo para empezar? Una llamada de 60 minutos es suficiente.')}</div>
          <Magnetic strength={0.06}>
            <a href="#contact" className="pill solid"
               onMouseEnter={audio.hover} onClick={audio.click}>
              {T('INICIAR PROYECTO')} <Icons.ArrowDR size={12}/>
            </a>
          </Magnetic>
        </div>
      </div>
    </section>
  );
}
