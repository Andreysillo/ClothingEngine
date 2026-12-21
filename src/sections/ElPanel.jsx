import { useLayoutEffect, useRef, useState } from 'react';
import { Scrollytell } from '../components/scroll/Scrollytell';
import { prefersReducedMotion } from '../lib/scroll';
import { T, Tdata } from '../i18n';

/* ===== EL PANEL — scrollytell: a sample admin panel that changes view per step ===== */
// Sample data only: the mock is labeled "DEMO · DATOS DE EJEMPLO".
const STATES = [
  {
    key: 'inventory', nav: 'Inventario',
    title: 'Inventario que respira',
    desc: 'Cada prenda es única: talla, estado y precio en una sola fila. Cuando se vende, se marca y desaparece de la tienda. Nadie vende lo que ya no existe.',
    metrics: [['Prendas', '1.284'], ['Vendidas hoy', '9'], ['Reservadas', '3']],
    head: ['Prenda', 'Talla · estado', 'Precio'],
    rows: [
      ['Chaqueta denim vintage', 'M · 9/10', '₡18.000', 'Disponible'],
      ['Vestido floral 90s', 'S · 8/10', '₡12.500', 'Vendida'],
      ['Sudadera universitaria', 'L · 9/10', '₡15.000', 'Disponible'],
      ['Camisa de lino', 'M · 7/10', '₡8.000', 'Reservada'],
    ],
  },
  {
    key: 'drops', nav: 'Drops',
    title: 'Drops con cuenta regresiva',
    desc: 'Programas el lanzamiento y las piezas se publican a la hora exacta. Tus clientes llegan avisados, sin refrescar la página.',
    metrics: [['Próximo drop', '14h 23m'], ['Piezas', '24'], ['Avisos', '+412']],
    head: ['Drop', 'Fecha', 'Piezas'],
    rows: [
      ['Drop invierno', 'Sáb · 10:00', '24', 'Programado'],
      ['Drop Y2K', 'Sáb · 17:00', '18', 'Programado'],
      ['Drop denim', 'Por definir', '30', 'Borrador'],
    ],
  },
  {
    key: 'analytics', nav: 'Ventas',
    title: 'Ventas que dicen algo',
    desc: 'Pocas métricas, las que mueven decisiones: qué se vende, qué no, en qué talla y a qué precio.',
    metrics: [['Ventas del mes', '₡1,2 M'], ['Ticket promedio', '₡14.200'], ['Talla top', 'M']],
    chart: [32, 41, 28, 55, 47, 62, 58, 71, 49, 66, 80, 74],
  },
  {
    key: 'reverse', nav: 'Cambios',
    title: 'Cambios y devoluciones',
    desc: 'El cambio de talla queda registrado y el inventario se ajusta solo. Sin correos sueltos ni hojas de cálculo en paralelo.',
    metrics: [['Solicitudes', '34'], ['Resueltas', '31'], ['Tiempo medio', '< 48 h']],
    head: ['Pedido', 'Cambio', 'Prenda'],
    rows: [
      ['#1042', 'S → M', 'Vestido floral 90s', 'Aprobado'],
      ['#1039', 'Devolución', 'Camisa de lino', 'Pendiente'],
      ['#1031', 'L → XL', 'Sudadera universitaria', 'Aprobado'],
    ],
  },
  {
    key: 'vip', nav: 'Clientes VIP',
    title: 'Clientes VIP',
    desc: 'Códigos privados y acceso anticipado a los drops para tus clientes de siempre, dentro del mismo sistema.',
    metrics: [['Clientes VIP', '186'], ['Acceso', '1 h antes'], ['Compras VIP', '38%']],
    head: ['Cliente', 'Código', 'Compras'],
    rows: [
      ['María R.', 'MARIA10', '6', 'Activo'],
      ['Daniel C.', 'DANI-VIP', '4', 'Activo'],
      ['Sofía M.', 'SOFI15', '2', 'Invitada'],
    ],
  },
];

// Muted statuses: sold / pending / draft read as "done or not live".
const DIM = new Set(['Vendida', 'Borrador', 'Pendiente', 'Invitada']);

// Scroll the page to the middle of step i, so the sidebar acts as real navigation.
function goToStep(i) {
  const el = document.querySelector('.panel-scrolly');
  if (!el) return;
  const total = el.offsetHeight - window.innerHeight;
  const top = el.getBoundingClientRect().top + window.scrollY + total * ((i + 0.5) / STATES.length);
  window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
}

/* One white pill slides to the active view (pattern from transitions.dev "Tabs
   sliding", rebuilt with transform only: translate to the button, scaleX to its
   width). First placement and resizes jump; only view changes animate. */
function useSlidingPill(active) {
  const ref = useRef(null);
  const placed = useRef(false);
  useLayoutEffect(() => {
    const nav = ref.current;
    const pill = nav.firstElementChild;
    const place = (animate) => {
      const first = nav.children[1], btn = nav.children[active + 1];
      pill.style.width = `${first.offsetWidth}px`;
      pill.style.height = `${btn.offsetHeight}px`;
      pill.style.transition = animate ? '' : 'none';
      pill.style.transform = `translate(${btn.offsetLeft}px, ${btn.offsetTop}px) scaleX(${btn.offsetWidth / first.offsetWidth})`;
      // Phones: the views are a scrolling row, so bring the active one into view.
      if (animate && nav.scrollWidth > nav.clientWidth) {
        nav.scrollTo({ left: btn.offsetLeft - (nav.clientWidth - btn.offsetWidth) / 2, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
      }
    };
    place(placed.current);
    placed.current = true;
    const ro = new ResizeObserver(() => place(false));
    ro.observe(nav);
    return () => ro.disconnect();
  }, [active]);
  return ref;
}

function PanelDevice({ active }) {
  // Direction of the last change (1 = later view, -1 = earlier), so the view slides in from that side.
  const [prev, setPrev] = useState(active);
  const [dir, setDir] = useState(1);
  if (active !== prev) { setDir(active > prev ? 1 : -1); setPrev(active); }
  const navRef = useSlidingPill(active);
  const s = STATES[active] || STATES[0];
  const max = s.chart ? Math.max(...s.chart) : 1;
  return (
    <div className="pd" aria-label={T('Ejemplo del panel admin')} role="group">
      <div className="pd-bar">
        <span className="pd-dots" aria-hidden="true"><i/><i/><i/></span>
        <span className="pd-url">{T('panel.tutienda.com')}</span>
        <span className="pd-demo">{T('DEMO · DATOS DE EJEMPLO')}</span>
      </div>

      <div className="pd-body">
        <nav className="pd-nav" ref={navRef} aria-label={T('Vistas del panel')}>
          <span className="pd-nav-pill" aria-hidden="true"/>
          {STATES.map((st, i) => (
            <button type="button" key={st.key} className="pd-nav-item"
                    aria-current={active === i ? 'true' : undefined}
                    onClick={() => goToStep(i)}>
              {T(st.nav)}
            </button>
          ))}
        </nav>

        <div className="pd-main" key={s.key} style={{ '--dir': dir }}>
          <div className="pd-head">
            <span className="pd-title">{T(s.nav)}</span>
            <span className="pd-live">{T('En vivo')}</span>
          </div>

          <dl className="pd-metrics">
            {s.metrics.map(([k, v]) => (
              <div key={k} className="pd-metric">
                <dt>{T(k)}</dt>
                <dd>{Tdata(v)}</dd>
              </div>
            ))}
          </dl>

          {s.chart ? (
            <div className="pd-chart" aria-hidden="true">
              {s.chart.map((v, i) => (
                <span key={i} style={{ '--h': `${(v / max) * 100}%` }}
                      className={i === s.chart.length - 2 ? 'hi' : undefined}/>
              ))}
            </div>
          ) : (
            <table className="pd-table">
              <thead>
                <tr>{s.head.map((h) => <th key={h}>{T(h)}</th>)}<th><span className="sr-only">{T('Estado')}</span></th></tr>
              </thead>
              <tbody>
                {s.rows.map(([a, b, c, status]) => (
                  <tr key={a + b}>
                    <td>{Tdata(a)}</td>
                    <td>{Tdata(b)}</td>
                    <td>{Tdata(c)}</td>
                    <td><span className={`pd-status${DIM.has(status) ? ' dim' : ''}`}>{T(status)}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export function ElPanel() {
  return (
    <section className="section dark panel-section" id="panel">
      <div className="container">
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">02</span> {T('EL PANEL ADMIN')}</div>
          <h2 className="section-title smaller">{T('Tu tienda, desde adentro.')}</h2>
          <p className="section-subtitle">{T('Así se ve un panel hecho para segunda mano. Baja para recorrer cinco vistas.')}</p>
        </div>
      </div>

      <Scrollytell
        className="panel-scrolly"
        side="left"
        stepHeight={56}
        steps={STATES.map((s, i) => (
          <div key={s.key}>
            <div className="step-num">{String(i + 1).padStart(2, '0')} / {String(STATES.length).padStart(2, '0')}</div>
            <h3>{T(s.title)}</h3>
            <p>{T(s.desc)}</p>
          </div>
        ))}
        render={({ active }) => <PanelDevice active={active}/>}
      />
    </section>
  );
}
