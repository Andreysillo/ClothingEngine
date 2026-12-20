import * as Icons from '../components/Icons';
import { FloatingPaths } from '../components/FloatingPaths';
import { Tilt3D } from '../components/effects/Tilt3D';
import { T } from '../i18n';

/* ===== SERVICES ===== */
export function Services({ audio }) {
  const cards = [
    {
      num: '01',
      title: 'Web Informativa High-End',
      desc: 'Una vitrina digital tan cuidada como la prenda. Tipografía, transiciones y storytelling diseñados para que la marca respire — sin temas reciclados.',
      tags: ['UI/UX', 'Alta disponibilidad', 'SEO'],
    },
    {
      num: '02',
      title: 'Inventario + Panel Admin',
      desc: 'Un panel que tu equipo realmente usa. Stock por talla y color, fotos como en lookbook, métricas que dicen algo. Nativo, sin plugins.',
      tags: ['Gestión visual', 'Estadísticas', 'Fotos de producto'],
    },
  ];
  return (
    <section className="section light" id="services">
      <div className="float-paths"><FloatingPaths position={1}/><FloatingPaths position={-1}/></div>

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <div className="section-tag"><span className="section-tag-num">01</span> {T('SERVICIOS — LO QUE HACEMOS')}</div>
          <div className="section-title smaller">
            {T('Lo que construimos')}
            <span className="float-pill" style={{ transform: 'rotate(3deg)', right: '8%', top: '-22px' }}>{T('nativo*')}</span>
          </div>
          <p className="section-subtitle" style={{ color: 'var(--n-500)' }}>
            {T('Dos productos. Sin plantillas, sin plugins inflados. Código propio para que tu tienda no dependa de nadie.')}
          </p>
        </div>

        <div className="services-grid">
          {cards.map((c) => (
            <Tilt3D key={c.num} max={6} scale={1.01}>
              <article className="service-card"
                       onMouseEnter={audio.hover}
                       onClick={audio.click}>
                <div className="flex between center">
                  <div className="service-num">{c.num}</div>
                  <div className="mono" style={{ fontSize: 10, color: 'var(--n-600)' }}>/SERVICIO</div>
                </div>
                <h3 className="service-title">{T(c.title)}</h3>
                <p className="service-desc">{T(c.desc)}</p>
                <div className="service-tags">
                  {c.tags.map((t) => <span key={t} className="tag">{T(t)}</span>)}
                </div>
                <div className="service-card-foot">
                  <span>{T(c.foot)}</span>
                  <Icons.ArrowDR size={14}/>
                </div>
              </article>
            </Tilt3D>
          ))}
        </div>
      </div>
    </section>
  );
}
