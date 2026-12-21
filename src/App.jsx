import { useState, useEffect } from 'react';
import { SETTINGS } from './config';
import { setI18nLang, T } from './i18n';
import { Nav } from './components/Nav';
import { MenuOverlay } from './components/MenuOverlay';
import { MenuDock } from './components/MenuDock';
import { SvgDefs } from './components/effects/SvgDefs';
import { CustomCursor } from './components/effects/CustomCursor';
import { Curtain } from './components/scroll/Curtain';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { Services } from './sections/Services';
import { ElPanel } from './sections/ElPanel';
import { Process } from './sections/Process';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Values } from './sections/Values';
import { BeforeAfter } from './sections/BeforeAfter';
import { Faq } from './sections/Faq';
import { prefersReducedMotion } from './lib/scroll';

export default function App() {
  const t = SETTINGS;
  const [menuOpen, setMenuOpen] = useState(false);

  // Language (ES source / EN). Applied synchronously during render so every
  // T() call in the children below reads the current language this pass.
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('tiq-lang') === 'en' ? 'en' : 'es'; }
    catch { return 'es'; }
  });
  setI18nLang(lang);
  const toggleLang = () => setLang((l) => (l === 'es' ? 'en' : 'es'));
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('tiq-lang', lang); } catch {}
  }, [lang]);

  // Apply settings
  useEffect(() => {
    document.body.classList.toggle('no-cursor', !t.customCursor);
    // Only hide native cursor when user has a fine pointer
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.body.classList.toggle('cursor-on', t.customCursor && fine && !prefersReducedMotion());
  }, [t.customCursor]);


  return (
    <>
      <a className="skip-link" href="#main">{T('Saltar al contenido')}</a>
      <SvgDefs/>
      {t.customCursor && !prefersReducedMotion() && <CustomCursor/>}

      <Nav lang={lang} onToggleLang={toggleLang} inert={menuOpen}/>
      <MenuDock onOpen={() => setMenuOpen(true)} inert={menuOpen}/>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} lang={lang} onToggleLang={toggleLang}/>

      <main id="main" inert={menuOpen}>
      <Hero/>

      <Values/>

      <BeforeAfter/>

      <Manifesto/>

      <Curtain>
        <Services/>
      </Curtain>

      <ElPanel/>

      <Process/>


      <Curtain>
        <About/>
      </Curtain>

      <Faq/>

      <Contact/>
      </main>
    </>
  );
}
