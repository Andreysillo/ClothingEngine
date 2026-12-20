import { useState, useEffect } from 'react';
import { SETTINGS } from './config';
import { setI18nLang } from './i18n';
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

export default function App() {
  const t = SETTINGS;
  const audio = useAudioSystem(true);
  const [menuOpen, setMenuOpen] = useState(false);

  // Language (ES source / EN). Applied synchronously during render so every
  // T() call in the children below reads the current language this pass.
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem('tiq-lang') === 'en' ? 'en' : 'es'; }
    catch (e) { return 'es'; }
  });
  setI18nLang(lang);
  const toggleLang = () => {
    audio.click();
    setLang((l) => (l === 'es' ? 'en' : 'es'));
  };
  useEffect(() => {
    document.documentElement.lang = lang;
    try { localStorage.setItem('tiq-lang', lang); } catch (e) {}
  }, [lang]);

  // Apply settings
  useEffect(() => {
    document.documentElement.style.setProperty('--display-weight', t.displayWeight);
  }, [t.displayWeight]);

  useEffect(() => {
    document.body.classList.toggle('no-fp', !t.showFloatingPaths);
    document.body.classList.toggle('no-cursor', !t.customCursor);
    // Only hide native cursor when user has a fine pointer
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    document.body.classList.toggle('cursor-on', t.customCursor && fine);
  }, [t.showFloatingPaths, t.customCursor]);

  // hero treatment swap
  useEffect(() => {
    const bg = document.querySelector('.hero-bg');
    if (!bg) return;
    bg.dataset.treatment = t.heroTreatment;
  }, [t.heroTreatment]);

  return (
    <>
      <SvgDefs/>
      {t.customCursor && <CustomCursor/>}

      <Nav muted={audio.muted}
           onToggleMute={() => audio.setMuted((m) => !m)}
           onOpenMenu={() => setMenuOpen(true)}
           lang={lang}
           onToggleLang={toggleLang}
           audio={audio}/>
      <MenuOverlay open={menuOpen} onClose={() => setMenuOpen(false)} audio={audio}/>

      <Hero audio={audio}/>

      <Marquee variant="light" speed={18}
               items={['No plugins','No plantillas','Solo código puro','Nativo','Seguro','Para moda']}/>

      <Manifesto audio={audio}/>

      <Curtain>
        <Services audio={audio}/>
      </Curtain>

      <Why audio={audio}/>

      <ElPanel audio={audio}/>

      <Process audio={audio}/>

      <Marquee variant="gray" reverse speed={t.marqueeSpeed}
               items={['Todo en uno','Sistema nativo','Alta seguridad','Para tiendas de ropa','Tu problema nuestro problema','Clothing Engine.']}/>

      <Curtain>
        <About audio={audio}/>
      </Curtain>

      <Contact audio={audio}/>
    </>
  );
}
