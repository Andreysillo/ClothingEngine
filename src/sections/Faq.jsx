import { T } from '../i18n';

const QUESTIONS = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Depende de lo que necesites: una landing, un panel admin o ambos, y qué tan grande es tu catálogo. Lo vemos en una reunión gratis y después te enviamos una cotización.',
  },
  {
    q: '¿Puedo pedir solo una de las dos cosas?',
    a: 'Sí. Puedes empezar con la landing y sumar el panel después, o al revés. Tú decides el alcance.',
  },
  {
    q: '¿Qué necesito tener listo?',
    a: 'Tu logo, fotos de algunas prendas y una idea de cómo vendes hoy: Instagram, WhatsApp o tienda física. Si te falta algo, lo resolvemos juntos.',
  },
  {
    q: '¿Qué pasa después de la entrega?',
    a: 'Te capacitamos, monitoreamos las primeras semanas y respondemos por WhatsApp.',
  },
];

export function Faq({ audio }) {
  return (
    <section className="section dark faq" id="faq">
      <div className="container faq-grid">
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">05</span> {T('PREGUNTAS FRECUENTES')}</div>
          <h2 className="section-title smaller">{T('Antes de escribirnos.')}</h2>
        </div>

        <div className="faq-list">
          {QUESTIONS.map(({ q, a }) => (
            <details key={q} className="faq-item" name="faq">
              <summary onMouseEnter={audio.hover} onClick={audio.click}>
                <span>{T(q)}</span>
                <span className="faq-icon" aria-hidden="true"/>
              </summary>
              <p>{T(a)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
