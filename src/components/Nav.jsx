import { useState, useEffect } from 'react';
import * as Icons from './Icons';
import { T } from '../i18n';

/* ===== NAV ===== */
export const Nav = ({ muted, onToggleMute, onOpenMenu, lang, onToggleLang, audio, inert }) => {
  // Scroll-aware header: transparent over the hero, then condenses into a
  // solid adaptive bar so the logo + controls stay legible over ANY section
  // (the page alternates dark/light backgrounds). Always visible.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    let ticking = false;
    const update = () => { setScrolled(window.scrollY > 48); ticking = false; };
    const onScroll = () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    update();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return (
    <nav className={`nav${scrolled ? ' scrolled' : ''}`} inert={inert}>
      <a className="nav-brand" href="#top" onMouseEnter={audio.hover} onClick={audio.click}>Clothing Engine.</a>
      <div className="nav-actions">
        <button className="pill ghost lang-toggle"
                onMouseEnter={audio.hover} onClick={onToggleLang}
                aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
                title={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
          <span className={lang === 'es' ? 'lang-on' : ''}>ES</span>
          <span className="lang-sep">/</span>
          <span className={lang === 'en' ? 'lang-on' : ''}>EN</span>
        </button>
        <button className="pill ghost icon-only nav-mute"
                onMouseEnter={audio.hover} onClick={() => { audio.click(); onToggleMute(); }}
                aria-label="toggle audio">
          {muted ? <Icons.VolumeX size={16}/> : <Icons.Volume2 size={16}/>}
        </button>
        <a className="pill ghost nav-contact" href="#contact" onMouseEnter={audio.hover} onClick={audio.click}>{T('Contacto')}</a>
        <button className="pill solid" onMouseEnter={audio.hover} onClick={() => { audio.click(); onOpenMenu(); }}>{T('Menú')}</button>
      </div>
    </nav>
  );
};
