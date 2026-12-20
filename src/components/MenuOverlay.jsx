import * as Icons from './Icons';
import { T } from '../i18n';

export const MenuOverlay = ({ open, onClose, audio }) => {
  const links = [
    { label: 'Servicios', href: '#services' },
    { label: '¿Por qué Clothing Engine?', href: '#why' },
    { label: 'Proceso', href: '#process' },
    { label: 'Nosotros', href: '#about' },
    { label: 'Preguntas', href: '#faq' },
    { label: 'Contacto', href: '#contact' },
  ];
  return (
    <div className={`menu-overlay${open ? ' open' : ''}`}>
      <button className="pill ghost icon-only menu-close" onClick={() => { audio.click(); onClose(); }} aria-label="cerrar">
        <Icons.X size={16}/>
      </button>
      {links.map((l, i) => (
        <a key={l.href} className="menu-link" href={l.href}
           onMouseEnter={audio.hover}
           onClick={() => { audio.click(); onClose(); }}
           style={{ transitionDelay: open ? `${i * 60}ms` : '0ms' }}>
          {String(i+1).padStart(2,'0')} — {T(l.label)}
        </a>
      ))}
      <div className="menu-meta">
        <span>Clothing Engine © 2026</span>
        <span>{T('Desarrollo Nativo · Para Moda')}</span>
      </div>
    </div>
  );
};
