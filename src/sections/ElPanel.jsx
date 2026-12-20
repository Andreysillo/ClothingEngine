import { Tilt3D } from '../components/effects/Tilt3D';
import { Scrollytell } from '../components/scroll/Scrollytell';
import { T } from '../i18n';

/* ===== EL PANEL — Scrollytell with PanelDevice + state changes ===== */
const PANEL_STATES = [
  { key: 'inventory', title: 'Inventario que respira', desc: 'Stock por talla y color. Códigos visuales. Bajo stock con alerta inmediata. Tu equipo nunca vende lo que ya no existe.', metrics: [['/sku', '1,284'], ['/bajo_stock', '12'], ['/agotado', '003']] },
  { key: 'drops', title: 'Drops con cuenta regresiva', desc: 'Lanzamientos programados al segundo. Stock liberado a la hora exacta. Cero F5, cero clientes furiosos en Instagram.', metrics: [['/proximos', '02'], ['/eta', '14h:23m'], ['/notify', '+412']] },
  { key: 'analytics', title: 'Analytics que dicen algo', desc: 'No 50 gráficas. Solo las cuatro métricas que mueven decisiones: qué se vende, qué no, en qué talla, en qué color.', metrics: [['/conversion', '4.82%'], ['/aov', '$248k'], ['/return_rate', '7.1%']] },
  { key: 'reverse', title: 'Devoluciones integradas', desc: 'El cliente pide el cambio desde el panel. Tu inventario se actualiza solo. Cero correos, cero spreadsheets en paralelo.', metrics: [['/cambios', '+34'], ['/procesados', '31'], ['/sla', '< 48h']] },
  { key: 'vip', title: 'Vista VIP', desc: 'Códigos privados, drops cerrados, acceso anticipado para clientes recurrentes. Una capa premium dentro del mismo sistema.', metrics: [['/vip_clientes', '186'], ['/acceso', 'ANTICIPADO'], ['/conv', '11.4%']] },
];

function PanelDevice({ active }) {
  const state = PANEL_STATES[active] || PANEL_STATES[0];
  return (
    <div className="panel-device-wrap">
      <Tilt3D max={6} scale={1.0}>
        <div className="panel-device">
          <div className="d3d-bar">
            <span className="d3d-dot"/><span className="d3d-dot"/><span className="d3d-dot"/>
            <span className="d3d-bar-title">CE // {state.key.toUpperCase()}</span>
            <span className="d3d-bar-meta">{T('DEMO · DATOS DE EJEMPLO')}</span>
          </div>
          <div className="d3d-body" style={{ padding: 24, gap: 12, fontSize: 12 }}>
            <div className="panel-state-key">{state.key}</div>
            <div className="panel-state-title">{T(state.title)}</div>

            {state.metrics.map(([k, v]) => (
              <div key={k} className="d3d-row" style={{ fontSize: 12 }}>
                <span className="d3d-k">{k}</span>
                <span className="d3d-v" style={{ fontWeight: 700 }}>{v}</span>
              </div>
            ))}

            <div className="panel-state-graph">
              <svg viewBox="0 0 300 80" preserveAspectRatio="none">
                {[...Array(20)].map((_, i) => {
                  const x = i * 15;
                  const seed = (i * 7 + active * 13) % 60;
                  const h = 20 + seed;
                  return (
                    <rect key={i} x={x + 2} y={80 - h} width="11" height={h}
                          fill={i % 3 === active % 3 ? '#fff' : 'rgba(255,255,255,0.25)'}/>
                  );
                })}
              </svg>
            </div>

            <div className="d3d-foot">
              <span className="d3d-pill">{T('EN VIVO')}</span>
              <span className="d3d-meta">ce.cloud — {30 + active * 4}ms</span>
            </div>
          </div>
        </div>
      </Tilt3D>

      <div className="panel-state-tabs">
        {PANEL_STATES.map((s, i) => (
          <span key={s.key} className={`panel-state-tab${active === i ? ' active' : ''}`}>
            {String(i+1).padStart(2,'0')}
          </span>
        ))}
      </div>
    </div>
  );
}

export function ElPanel() {
  return (
    <section className="section dark" style={{ padding: '40px 32px 0', overflow: 'visible' }}>
      <div className="container">
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">/X</span> {T('EL PANEL — DESLIZA PARA EXPLORAR')}</div>
          <h2 className="section-title smaller">{T('El panel admin.')}<span className="float-pill" style={{ transform: 'rotate(2deg)', right: '6%', top: '-18px' }}>scrollytelling*</span></h2>
          <p className="section-subtitle">{T('Cinco estados, una sola interfaz. Desliza para ver cómo se siente operar tu tienda desde adentro.')}</p>
        </div>
      </div>

      <Scrollytell
        side="left"
        stepHeight={70}
        steps={PANEL_STATES.map((s, i) => (
          <div key={s.key}>
            <div className="step-num">/0{i+1} — {s.key}</div>
            <h3>{T(s.title)}</h3>
            <p>{T(s.desc)}</p>
          </div>
        ))}
        render={({ active }) => <PanelDevice active={active}/>}
      />
    </section>
  );
}
