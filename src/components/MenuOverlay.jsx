import { useEffect, useEffectEvent, useRef } from 'react';
import * as Icons from './Icons';
import { LangToggle } from './LangToggle';
import { T } from '../i18n';
import { YEAR } from '../config';

export const MenuOverlay = ({ open, onClose, lang, onToggleLang }) => {
  const links = [
    { label: 'Servicios', href: '#services' },
    { label: 'Proceso', href: '#process' },
    { label: 'Nosotros', href: '#about' },
    { label: 'Preguntas', href: '#faq' },
    { label: 'Contacto', href: '#contact' },
  ];
  const closeRef = useRef(null);
  const close = useEffectEvent(onClose);
  // Usual modal behaviour: focus moves in, Esc closes, focus returns to the opener.
  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener?.focus?.({ preventScroll: true });
    };
  }, [open]);
  return (
    <div className={`menu-overlay${open ? ' open' : ''}`} role="dialog" aria-modal="true" aria-label={T('Menú')}>
      <button ref={closeRef} className="pill ghost icon-only menu-close" onClick={onClose} aria-label={T('Cerrar')}>
        <Icons.X size={16}/>
      </button>
      {links.map((l, i) => (
        <a key={l.href} className="menu-link" href={l.href} onClick={onClose} style={{ '--i': i }}>
          {T(l.label)}
        </a>
      ))}
      <div className="menu-meta">
        <span>Clothing Engine © {YEAR}</span>
        {/* the nav hides the toggle on phones, so it lives here too */}
        <LangToggle lang={lang} onToggle={onToggleLang}/>
      </div>
    </div>
  );
};
