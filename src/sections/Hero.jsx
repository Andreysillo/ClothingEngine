import { useEffect, useRef } from 'react';
import * as Icons from '../components/Icons';
import { LiquidBlobs } from '../components/effects/LiquidBlobs';
import { Magnetic } from '../components/effects/Magnetic';
import { prefersReducedMotion, subscribeScroll } from '../lib/scroll';
import { T } from '../i18n';

const clamp01 = (v) => Math.min(1, Math.max(0, v));
// Maps p in [a, b] to [0, 1].
const span = (p, a, b) => clamp01((p - a) / (b - a));

/* Expanding reveal: the white "." after "engine" grows until it fills the
   screen and hands off to the white marquee below; the CE mark appears
   inside it. Only transform and opacity change per frame. */
function useExpandingReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const hero = ref.current;
    if (!hero || prefersReducedMotion()) return;
    const pin = hero.querySelector('.hero-pin');
    const dot = hero.querySelector('.hero-word-dot');
    const win = hero.querySelector('.hero-window');
    let top = 0, dist = 1, maxScale = 1, open = false;

    const measure = () => {
      // offsetLeft/Top ignore transforms, so this works mid-animation.
      let x = 0, y = 0;
      for (let el = dot; el && el !== pin; el = el.offsetParent) { x += el.offsetLeft; y += el.offsetTop; }
      const w = dot.offsetWidth, h = dot.offsetHeight;
      const W = pin.offsetWidth, H = pin.offsetHeight;
      Object.assign(win.style, { left: `${x}px`, top: `${y}px`, width: `${w}px`, height: `${h}px` });
      const cx = x + w / 2, cy = y + h / 2;
      // 1.2 keeps the scaled corner radius off-screen.
      maxScale = 1.2 * Math.max((2 * Math.max(cx, W - cx)) / w, (2 * Math.max(cy, H - cy)) / h);
      top = hero.offsetTop;
      dist = Math.max(1, hero.offsetHeight - H);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(pin);
    document.fonts?.ready.then(measure);

    const unsub = subscribeScroll((scrollY) => {
      const p = clamp01((scrollY - top) / dist);
      const grow = span(p, 0, 0.7);
      const eased = grow * grow * (3 - 2 * grow); // smoothstep
      // Exponential interpolation reads as a steady zoom instead of a late jump.
      win.style.transform = `scale(${Math.pow(maxScale, eased).toFixed(4)})`;
      hero.style.setProperty('--p', p.toFixed(4));
      hero.style.setProperty('--fade', span(p, 0, 0.25).toFixed(4));
      hero.style.setProperty('--logo', span(p, 0.5, 0.8).toFixed(4));
      if (open !== p > 0.25) { open = p > 0.25; hero.classList.toggle('is-open', open); }
    });
    return () => { unsub(); ro.disconnect(); };
  }, []);
  return ref;
}

/* ===== HERO ===== */
export function Hero({ audio }) {
  const ref = useExpandingReveal();
  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-pin">
        <div className="hero-bg"/>
        <LiquidBlobs count={7} intensity={1.1}/>
        <div className="hero-noise"/>
        <div className="hero-vignette"/>

        <h1 className="sr-only">
          Clothing Engine — {T('Páginas web y sistemas de inventario para tiendas de ropa de segunda mano.')}
        </h1>
        <div className="hero-stage">
          <div className="hero-word w1" aria-hidden="true">{T('somos')}</div>
          <div className="hero-word w2" aria-hidden="true">clothing</div>
          <div className="hero-word w3" aria-hidden="true">engine<span className="hero-word-dot">.</span></div>

          <div className="hero-desc-wrap">
            <p className="hero-desc">
              {T('páginas web y sistemas de inventario para tiendas de ropa de segunda mano.')}<br/>
              <strong>{T('tú eliges qué necesitas.')}</strong>
            </p>
          </div>
        </div>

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

        {/* ponytail: "CE" stands in for the real logo; swap the text for an <svg> once it exists. */}
        <div className="hero-window" aria-hidden="true"/>
        <div className="hero-logo" aria-hidden="true">CE</div>
      </div>
    </section>
  );
}
