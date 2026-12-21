import { useRef } from 'react';
import { T, Tdata } from '../i18n';

/* ===== BEFORE / AFTER — same garments, as DMs today and as a store listing.
   Rows line up, so at any split the question (left) meets its answer (right).
   Sample data, labeled below the box. */
const ITEMS = [
  { ask: 'eso esoo, a cuanto la detroit?',          name: 'Chaqueta Detroit',       size: 'M · 9/10', price: '₡18.000', status: 'Disponible' },
  { ask: 'todavia tienes aquel vestido verde?',     name: 'Vestido verde',          size: 'S · 8/10', price: '₡12.500', status: 'Vendida' },
  { ask: 'de por casualidad la sudadera es L?',     name: 'Sudadera universitaria', size: 'L · 9/10', price: '₡15.000', status: 'Disponible' },
  { ask: 'me puede apartar esa chema de los 90s?',  name: 'Camisa 90s',             size: 'M · 7/10', price: '₡8.000',  status: 'Reservada' },
];
const DIM = new Set(['Vendida', 'Reservada']);

export function BeforeAfter() {
  const ref = useRef(null);
  // Written straight to a CSS variable: dragging never re-renders React.
  const move = (e) => ref.current.style.setProperty('--p', e.target.value);
  return (
    <section className="section light ba-section" id="example" aria-labelledby="ba-title">
      <div className="container">
        <div className="section-header">
          <h2 id="ba-title" className="section-title smaller">{T('Del DM a tu tienda')}</h2>
          <p className="section-subtitle">
            {T('Arrastra la línea para comparar. Lo que hoy te preguntan uno por uno, en tu tienda ya está a la vista: precio, talla y si sigue disponible.')}
          </p>
        </div>

        <p className="ba-legend" aria-hidden="true">
          <span>← {T('Hoy · por mensaje')}</span><span>{T('Con tu tienda en línea')} →</span>
        </p>
        <div className="ba" ref={ref}>
          <div className="ba-layer ba-before">
            <div className="ba-head"><span className="sr-only">{T('Hoy · por mensaje')}</span><span>{T('23 sin leer')}</span></div>
            <ul className="ba-rows">
              {ITEMS.map((it) => <li key={it.name}><span className="ba-bubble">{T(it.ask)}</span></li>)}
            </ul>
          </div>

          <div className="ba-layer ba-after">
            <div className="ba-head"><span className="sr-only">{T('Con tu tienda en línea')}</span><span>{T('tutienda.com')}</span></div>
            <ul className="ba-rows">
              {ITEMS.map((it) => (
                <li key={it.name}>
                  <span className="ba-name">{Tdata(it.name)} <small>{Tdata(it.size)}</small></span>
                  <span className="ba-price">{it.price}</span>
                  <span className={`pd-status${DIM.has(it.status) ? ' dim' : ''}`}>{T(it.status)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="ba-handle" aria-hidden="true"/>
          <input type="range" className="ba-range" min="0" max="100" defaultValue="50"
                 onInput={move} aria-label={T('Comparar antes y después')}/>
        </div>
        <p className="ba-note">{T('Ejemplo con datos inventados.')}</p>
      </div>
    </section>
  );
}
