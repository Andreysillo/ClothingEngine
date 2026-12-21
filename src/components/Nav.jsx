import { useState, useEffect } from 'react';
import * as Icons from './Icons';
import { LangToggle } from './LangToggle';
import { T } from '../i18n';

/* ===== NAV ===== */
export const Nav = ({ lang, onToggleLang, inert }) => {
  // Floats over the hero, then condenses into a solid bar so the controls stay
  // legible over the alternating dark/light sections. The wordmark is the logo
  // in the hero, so the small brand only shows once the hero is gone.
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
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
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}${pastHero ? ' past-hero' : ''}`} inert={inert}>
      <a className="nav-brand" href="#top">Clothing Engine.</a>
      <div className="nav-actions">
        <LangToggle lang={lang} onToggle={onToggleLang}/>
        <a className="nav-cta" href="#contact">
          <span className="nav-cta-mark" aria-hidden="true">CE</span>
          <span className="nav-cta-text">
            <strong>{T('Agendar reunión')}</strong>
            <small>{T('Gratis · respondemos en menos de 24 h')}</small>
          </span>
          <Icons.ArrowDR size={14}/>
        </a>
      </div>
    </nav>
  );
};
