import { FloatingPaths } from '../components/FloatingPaths';
import { T } from '../i18n';

export function About({ audio }) {
  return (
    <section className="section light" id="about">
      <div className="float-paths"><FloatingPaths position={1}/><FloatingPaths position={-1}/></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">04</span> {T('NOSOTROS')}</div>
          <div className="section-title smaller">
            {T('No somos corporativos.')}
            <span className="float-pill" style={{ transform: 'rotate(2deg)', right: '6%', top: '-18px' }}>{T('dos personas*')}</span>
          </div>
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <p>
              Dos personas con tareas muy claras, uno de ellos siendo <strong>Andrey Jimenez</strong> proveniente del Tecnológico de Costa Rica (ITCR), estudiante avanzado de ingeniería en computación, por otro lado contamos con <strong>Marcelo Calderon</strong>, estudiante de ingeniería en sistemas y dueño de la tienda <strong>Abstract Vintage</strong>, vendiendo prendas y conociendo la industria
            </p>
            <p>
              No tenemos cuenta nueva, administración compleja ni nada de ese estilo, somos un <strong>equipo humano</strong> que comprende las necesidades de los clientes, si te interesa tener la <strong>mejor comunicación</strong> a la hora de impulsar tu tienda al siguiente nivel, estás en el lugar correcto.
            </p>
          </div>

          <div className="about-cards">
            <div className="about-card">
              <div className="about-card-id">001 / DEV</div>
              <div className="about-card-symbol">{'{ }'}</div>
              <div className="about-card-meta">
                <span className="about-card-name">{T('Ingeniería')}</span>
                <span className="about-card-role">TEC University</span>
              </div>
            </div>
            <div className="about-card offset">
              <div className="about-card-id">002 / RETAIL</div>
              <div className="about-card-symbol">◈</div>
              <div className="about-card-meta">
                <span className="about-card-name">Abstract</span>
                <span className="about-card-role">Fashion Retail</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
