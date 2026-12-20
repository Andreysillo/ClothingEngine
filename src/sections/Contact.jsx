import * as Icons from '../components/Icons';
import { T } from '../i18n';

export function Contact({ audio }) {
  const channels = [
    { Icon: Icons.WhatsApp, label: 'WhatsApp', sub: '+57 300 000 0000' },
    { Icon: Icons.Instagram, label: 'Instagram', sub: '@clothingengine' },
    { Icon: Icons.Mail, label: 'Gmail', sub: 'hola@clothingengine.com' },
  ];
  return (
    <section className="contact-section" id="contact">
      <div className="contact-bg"/>
      <div className="contact-orbits">
        <div className="contact-orbit a"/>
        <div className="contact-orbit b"/>
        <div className="contact-orbit c"/>
      </div>

      <div className="contact-content">
        <div className="section-tag" style={{ color: 'var(--n-500)' }}>
          <span className="section-tag-num" style={{ borderColor: 'var(--n-700)' }}>05</span>
          {T('CONTACTO — HABLEMOS')}
        </div>
        <h2 className="section-title">{T('Hagámoslo')}<br/>{T('real.')}</h2>
        <p className="section-subtitle" style={{ textAlign: 'center', marginInline: 'auto' }}>
          {T('Una respuesta en menos de 24 horas. Sin formularios. Sin promesas. Solo un mensaje y una llamada.')}
        </p>
        <div className="contact-pills">
          {channels.map(({ Icon, label, sub }) => (
            <button key={label} className="contact-pill"
                    onMouseEnter={audio.hover} onClick={audio.click}>
              <Icon size={16}/>
              <span>{label}</span>
              <span className="dot"/>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, letterSpacing: '0.15em', opacity: 0.7 }}>{sub}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="footer" style={{ marginTop: 140 }}>
        <span>Clothing Engine © 2026</span>
        <span>{T('Desarrollo Nativo · Para Moda')}</span>
      </div>
    </section>
  );
}
