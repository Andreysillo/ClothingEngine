import { FloatingPaths } from '../components/FloatingPaths';
import { T } from '../i18n';

const FOUNDERS = [
  { initials: 'AJ', name: 'Andrey Jiménez', lines: ['Ingeniería en Computación', 'Tecnológico de Costa Rica'] },
  { initials: 'MC', name: 'Marcelo Calderón', lines: ['Ingeniería en Sistemas', 'Dueño de Abstract Vintage'] },
];

export function About() {
  return (
    <section className="section light" id="about">
      <div className="float-paths"><FloatingPaths position={1}/><FloatingPaths position={-1}/></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">04</span> {T('NOSOTROS')}</div>
          <h2 className="section-title smaller">
            {T('No somos corporativos.')}
          </h2>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              {T('Somos dos estudiantes de ingeniería.')}{' '}
              <strong>Andrey Jiménez</strong> {T('estudia Ingeniería en Computación en el Tecnológico de Costa Rica (TEC).')}{' '}
              <strong>Marcelo Calderón</strong> {T('estudia Ingeniería en Sistemas y es dueño de')} <strong>Abstract Vintage</strong>{T(', una tienda de ropa de segunda mano: conoce el negocio desde adentro.')}
            </p>
            <p>
              {T('Sin cuentas nuevas ni procesos corporativos: hablas directo con quienes construyen tu sistema.')}
            </p>
          </div>

          <ul className="about-cards">
            {FOUNDERS.map((f, i) => (
              <li key={f.name} className={`about-card${i ? ' offset' : ''}`}>
                <span className="about-card-symbol" aria-hidden="true">{f.initials}</span>
                <span className="about-card-meta">
                  <span className="about-card-name">{f.name}</span>
                  {f.lines.map((l) => <span key={l} className="about-card-role">{T(l)}</span>)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
