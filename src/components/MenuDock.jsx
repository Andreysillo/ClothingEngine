import { useEffect, useState } from 'react';
import * as Icons from './Icons';
import { T } from '../i18n';

// Section ids → label in the white chip. Sections without an id keep the previous label.
const SECTIONS = { top: 'Inicio', services: 'Servicios', process: 'Proceso', about: 'Nosotros', faq: 'Preguntas', contact: 'Contacto' };

/* Menu button fixed at the bottom (thumb reach on phones); the chip says where you are. */
export function MenuDock({ onOpen, inert }) {
  const [here, setHere] = useState('top');
  useEffect(() => {
    // A section counts once it crosses the middle line of the screen.
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setHere(e.target.id);
    }, { rootMargin: '-50% 0px -50% 0px' });
    for (const id of Object.keys(SECTIONS)) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => io.disconnect();
  }, []);
  return (
    <button className="menu-dock" onClick={onOpen} inert={inert} aria-haspopup="dialog">
      <span className="menu-dock-label">{T('Menú')}</span>
      <Icons.Menu size={18}/>
      <span className="menu-dock-here" aria-hidden="true">{T(SECTIONS[here])}</span>
    </button>
  );
}
