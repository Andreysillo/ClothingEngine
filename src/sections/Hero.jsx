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
      <div className="hero-stage">
        <Parallax speed={0.35} className="hero-word-wrap"
                  style={{ position: 'absolute', left: '4%', top: '4%' }}>
          <h1 className="hero-word w1">{T('somos')}</h1>
        </Parallax>
        <Parallax speed={0.3} className="hero-word-wrap"
                  style={{ position: 'absolute', left: '4%', top: '36%' }}>
          <h1 className="hero-word w2">clothing</h1>
        </Parallax>
        <Parallax speed={0.25} className="hero-word-wrap"
                  style={{ position: 'absolute', right: '4%', top: '62%' }}>
          <h1 className="hero-word w3">engine<span className="hero-word-dot">.</span></h1>
        </Parallax>

        <Parallax speed={0.6} style={{ position: 'absolute', top: '22%', left: '32%', zIndex: 5 }}>
          <div className="hero-pill-float">{T('dev nativo*')}</div>
        </Parallax>

        {/* description — tucked under the navbar, top right */}
        <Parallax speed={0.15} style={{ position: 'absolute', right: '4%', top: '11%', zIndex: 5, maxWidth: 300 }}>
          <p className="hero-desc" style={{ textAlign: 'right' }}>
            {T('llevamos tu tienda de ropa al siguiente nivel.')}<br/>
            <strong>{T('tu problema, nuestro problema.')}</strong>
          </p>
        </Parallax>
      </div>

      {/* bottom row */}
      <div className="hero-bottom">
        <div className="hero-cta">
          <Magnetic strength={0.06}>
            <div className="cta-cluster">
              <a href="#services" className="icon-btn"
                 onMouseEnter={audio.hover} onClick={audio.click} aria-label="ver servicios"
                 style={{ borderColor: '#fff', color: '#fff' }}>
                <Icons.ArrowR size={18}/>
              </a>
              <a href="#services" className="pill solid"
                 onMouseEnter={audio.hover} onClick={audio.click}>
                {T('VER SERVICIOS')} <Icons.ArrowDR size={12}/>
              </a>
            </div>
          </Magnetic>
        </div>
      </div>

      <div className="hero-fade"/>
    </section>
  );
}
