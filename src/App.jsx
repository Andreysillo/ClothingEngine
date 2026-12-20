import { useState, useEffect } from 'react';
import { SETTINGS } from './config';
import { setI18nLang, T } from './i18n';
import { useAudioSystem } from './hooks/useAudioSystem';
import { Nav } from './components/Nav';
import { MenuOverlay } from './components/MenuOverlay';
import { Marquee } from './components/Marquee';
import { SvgDefs } from './components/effects/SvgDefs';
import { CustomCursor } from './components/effects/CustomCursor';
import { Curtain } from './components/scroll/Curtain';
import { Hero } from './sections/Hero';
import { Manifesto } from './sections/Manifesto';
import { Services } from './sections/Services';
import { Why } from './sections/Why';
import { ElPanel } from './sections/ElPanel';
import { Process } from './sections/Process';
import { About } from './sections/About';
import { Contact } from './sections/Contact';
import { Values } from './sections/Values';
import { Faq } from './sections/Faq';
import { prefersReducedMotion } from './lib/scroll';

export default function App() {
  const t = SETTINGS;
  const audio = useAudioSystem(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Language (ES source / EN). Applied synchronously during render so every
  // T() call in the children below reads the current language this pass.
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('tiq-lang') === 'en' ? 'en' : 'es'; }
    catch { return 'es'; }
  });
  setI18nLang(lang);
  const toggleLang = () => {
    audio.click();
    setLang((l) => (l === 'es' ? 'en' : 'es'));
  };
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('tiq-lang', lang); } catch {}
  }, [lang]);

  // Apply settings
  useEffect(() => {
    document.body.classList.toggle('no-fp', !t.showFloatingPaths);
    document.body.classList.toggle('no-cursor', !t.customCursor);
    // Only hide native cursor when user has a fine pointer
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.body.classList.toggle('cursor-on', t.customCursor && fine && !prefersReducedMotion());
  }, [t.showFloatingPaths, t.customCursor]);

  // hero treatment swap
  useEffect(() => {
    const bg = document.querySelector('.hero-bg');
    if (!bg) return;
    bg.dataset.treatment = t.heroTreatment;
  }, [t.heroTreatment]);

  return (
    <>
      <a className="skip-link" href="#main">{T('Saltar al contenido')}</a>
      <SvgDefs/>
      {t.customCursor && !prefersReducedMotion() && <CustomCursor/>}

      <Nav muted={audio.muted}
           onToggleMute={() => audio.setMuted((m) => !m)}
           onOpenMenu={() => setMenuOpen(true)}
           lang={lang}
           onToggleLang={toggleLang}
           audio={audio}/>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} audio={audio}/>

      <main id="main">
      <Hero audio={audio}/>

      <Marquee variant="light" speed={18}
               items={['No plugins','No plantillas','Solo código puro','Nativo','Seguro','Para segunda mano']}/>

      <Values/>

      <Manifesto audio={audio}/>

      <Curtain>
        <Services audio={audio}/>
      </Curtain>

      <Why audio={audio}/>

      <ElPanel/>

      <Process audio={audio}/>

      <Marquee variant="gray" reverse speed={t.marqueeSpeed}
               items={['Todo en uno','Sistema nativo','Alta seguridad','Para tiendas de segunda mano','Tu problema nuestro problema','Clothing Engine.']}/>

      <Curtain>
        <About/>
      </Curtain>

      <Faq audio={audio}/>

      <Contact audio={audio}/>
      </main>
    </>
  );
}
