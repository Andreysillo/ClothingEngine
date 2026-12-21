import { useState, useEffect } from 'react';
import * as Icons from './Icons';
import { LangToggle } from './LangToggle';
import { T } from '../i18n';

// Section ids → the small "you are here" label under the brand. Sections without an id keep the previous label.
const SECTIONS = {
  top: 'Inicio', example: 'Ejemplo', principles: 'Principios', services: 'Servicios', panel: 'Panel',
  process: 'Proceso', about: 'Nosotros', faq: 'Preguntas', contact: 'Contacto',
};

/* ===== NAV ===== */
export const Nav = ({ lang, onToggleLang, inert }) => {
  // Floats over the hero, then condenses into a solid bar so the controls stay
  // legible over the alternating dark/light sections. The wordmark is the logo
  // in the hero, so the small brand only shows once the hero is gone.
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [here, setHere] = useState('top');
  useEffect(() => {
    let ticking = false;
    const update = () => {
      setScrolled(window.scrollY > 48);
      setPastHero(window.scrollY > window.innerHeight);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    // A section counts once it crosses the middle line of the screen.
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) setHere(e.target.id);
    }, { rootMargin: '-50% 0px -50% 0px' });
    for (const id of Object.keys(SECTIONS)) {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    }
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}${pastHero ? ' past-hero' : ''}`} inert={inert}>
      <a className="nav-brand" href="#top">
        Clothing Engine.
        {/* keyed so each change replays the fade-in */}
        <small key={here} className="nav-here" aria-hidden="true">{T(SECTIONS[here])}</small>
      </a>
      <div className="nav-actions">
        <LangToggle lang={lang} onToggle={onToggleLang}/>
        <a className="nav-cta" href="#contact">
          <span className="nav-cta-mark" aria-hidden="true">CE</span>
          <span className="nav-cta-text">
            <strong>{T('Agendar reunión gratis')}</strong>
            <small>{T('Respondemos en menos de 24 h')}</small>
          </span>
          <Icons.ArrowDR size={14}/>
        </a>
      </div>
    </nav>
  );
};
