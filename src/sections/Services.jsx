import * as Icons from '../components/Icons';
import { Tilt3D } from '../components/effects/Tilt3D';
import { T } from '../i18n';

/* ===== SERVICES ===== */
export function Services({ audio }) {
  const cards = [
    {
      num: '01',
      title: 'Landing page a la medida',
      desc: 'Una vitrina para tu tienda: tus fotos, tu estilo y un botón directo a WhatsApp o Instagram. Diseño propio, sin plantillas recicladas.',
      foot: 'Se puede pedir sola',
    },
    {
      num: '02',
      title: 'Panel admin + inventario',
      desc: 'En segunda mano cada prenda es única. Súbela con fotos, talla, estado y precio, y márcala como vendida en un clic. Hecho para tu equipo, sin plugins.',
      foot: 'Se puede pedir solo',
    },
  ];
  return (
    <section className="section light" id="services">
      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="section-header">
          <h2 className="section-title smaller">
            {T('Lo que construimos')}
          </h2>
          <p className="section-subtitle" style={{ color: 'var(--n-500)' }}>
            {T('Dos productos. Sin plantillas, sin plugins inflados. Código propio para que tu tienda no dependa de nadie.')}
          </p>
        </div>

        <div className="services-grid">
          {cards.map((c) => (
            <Tilt3D key={c.num} max={6} scale={1.01}>
              <article className="service-card" onMouseEnter={audio.hover}>
                <h3 className="service-title">{T(c.title)}</h3>
                <p className="service-desc">{T(c.desc)}</p>
                <div className="service-card-foot">
                  <span>{T(c.foot)}</span>
                </div>
              </article>
            </Tilt3D>
          ))}
        </div>

        <p className="services-both">
          {T('¿Las dos? También. Lo definimos juntos en la reunión.')}{' '}
          <a href="#contact" onMouseEnter={audio.hover} onClick={audio.click}>{T('Agendar reunión gratis')} <Icons.ArrowDR size={12}/></a>
        </p>
      </div>
    </section>
  );
}
