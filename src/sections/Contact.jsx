import * as Icons from '../components/Icons';
import { CONTACT, whatsappLink } from '../config';
import { T } from '../i18n';

export function Contact({ audio }) {
  const meetingLink = whatsappLink(T('Hola, quiero agendar una reunión gratis para mi tienda.'));
  const channels = [
    { Icon: Icons.WhatsApp, label: 'WhatsApp', sub: CONTACT.whatsappLabel, href: meetingLink },
    { Icon: Icons.Instagram, label: 'Instagram', sub: '@' + CONTACT.instagram, href: `https://instagram.com/${CONTACT.instagram}` },
    { Icon: Icons.Mail, label: 'Email', sub: CONTACT.email, href: `mailto:${CONTACT.email}` },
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
          <span className="section-tag-num" style={{ borderColor: 'var(--n-700)' }}>06</span>
          {T('CONTACTO — HABLEMOS')}
        </div>
        <h2 className="section-title">{T('Hagámoslo')}<br/>{T('real.')}</h2>
        <p className="section-subtitle" style={{ textAlign: 'center', marginInline: 'auto' }}>
          {T('Agenda una reunión gratis: conversamos sobre tu tienda y te decimos qué haríamos y cuánto costaría.')}
        </p>

        <a className="pill solid contact-cta" href={meetingLink} target="_blank" rel="noopener noreferrer"
           onMouseEnter={audio.hover} onClick={audio.click}>
          {T('AGENDAR REUNIÓN GRATIS')} <Icons.ArrowDR size={14}/>
        </a>

        <div className="contact-pills">
          {channels.map(({ Icon, label, sub, href }) => (
            <a key={label} className="contact-pill" href={href}
               target={href.startsWith('http') ? '_blank' : undefined}
               rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
               onMouseEnter={audio.hover} onClick={audio.click}>
              <Icon size={16}/>
              <span>{label}</span>
              <span className="dot"/>
              <span className="contact-pill-sub">{sub}</span>
            </a>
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
