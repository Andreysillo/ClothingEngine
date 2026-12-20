import * as Icons from '../components/Icons';
import { LiquidBlobs } from '../components/effects/LiquidBlobs';
import { Magnetic } from '../components/effects/Magnetic';
import { Parallax } from '../components/scroll/Parallax';
import { T } from '../i18n';

/* ===== HERO ===== */
export function Hero({ audio }) {
  return (
    <section className="hero" id="top">
      <Parallax speed={-0.15}>
        <div className="hero-bg"/>
      </Parallax>
      <Parallax speed={-0.08}>
        <LiquidBlobs count={7} intensity={1.1}/>
      </Parallax>
      <div className="hero-noise"/>
      <div className="hero-vignette"/>

      <div className="hero-top">
        <div className="hero-meta">
          <span className="blip">{T('Hecho en Costa Rica')}</span>
        </div>
      </div>

      {/* Staggered hero words — parallax at different speeds */}
      <h1 className="sr-only">
        Clothing Engine — {T('Páginas web y sistemas de inventario para tiendas de ropa de segunda mano.')}
      </h1>
      <div className="hero-stage">
        <Parallax speed={0.35} className="hero-word-wrap"
                  style={{ position: 'absolute', left: '4%', top: '4%' }}>
          <div className="hero-word w1" aria-hidden="true">{T('somos')}</div>
        </Parallax>
        <Parallax speed={0.3} className="hero-word-wrap"
                  style={{ position: 'absolute', left: '4%', top: '36%' }}>
          <div className="hero-word w2" aria-hidden="true">clothing</div>
        </Parallax>
        <Parallax speed={0.25} className="hero-word-wrap"
                  style={{ position: 'absolute', right: '4%', top: '62%' }}>
          <div className="hero-word w3" aria-hidden="true">engine<span className="hero-word-dot">.</span></div>
        </Parallax>

        <Parallax speed={0.6} style={{ position: 'absolute', top: '22%', left: '32%', zIndex: 5 }}>
          <div className="hero-pill-float">{T('dev nativo*')}</div>
        </Parallax>

        {/* description — tucked under the navbar, top right */}
        <Parallax speed={0.15} className="hero-desc-wrap">
          <p className="hero-desc">
            {T('páginas web y sistemas de inventario para tiendas de ropa de segunda mano.')}<br/>
            <strong>{T('tú eliges qué necesitas.')}</strong>
          </p>
        </Parallax>
      </div>

      {/* bottom row */}
      <div className="hero-bottom">
        <div className="hero-cta">
          <Magnetic strength={0.06}>
            <div className="cta-cluster">
              <a href="#contact" className="icon-btn"
                 onMouseEnter={audio.hover} onClick={audio.click} tabIndex={-1} aria-hidden="true"
                 style={{ borderColor: '#fff', color: '#fff' }}>
                <Icons.ArrowR size={18}/>
              </a>
              <a href="#contact" className="pill solid"
                 onMouseEnter={audio.hover} onClick={audio.click}>
                {T('AGENDAR REUNIÓN GRATIS')} <Icons.ArrowDR size={12}/>
              </a>
            </div>
          </Magnetic>
          <a href="#services" className="pill ghost hero-secondary"
             onMouseEnter={audio.hover} onClick={audio.click}>
            {T('Ver servicios')}
          </a>
        </div>
      </div>

      <div className="hero-fade"/>
    </section>
  );
}
