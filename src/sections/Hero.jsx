import { useEffect, useRef } from 'react';
import { prefersReducedMotion, subscribeScroll } from '../lib/scroll';
import { T } from '../i18n';
// Photo: Jonathan Cosens Photography on Unsplash (Unsplash License), unsplash.com/photos/dFzte2y-VQQ
import photoLg from '../assets/hero-rack-1600.webp';
import photoSm from '../assets/hero-rack-800.webp';

const clamp01 = (v) => Math.min(1, Math.max(0, v));
// Maps p in [a, b] to [0, 1].
const span = (p, a, b) => clamp01((p - a) / (b - a));

/* Expanding reveal: the white "." of the wordmark grows into a circle that
   fills the screen and hands off to the white section below; the CE mark
   appears inside it. Only transform and opacity change per frame. */
function useExpandingReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const hero = ref.current;
    if (!hero || prefersReducedMotion()) return;
    const pin = hero.querySelector('.hero-pin');
    const dot = hero.querySelector('.hero-dot');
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
      // A circle covers the screen once its radius reaches the farthest corner.
      maxScale = 1.05 * (2 * Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy))) / w;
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
export function Hero() {
  const ref = useExpandingReveal();
  return (
    <section className="hero" id="top" ref={ref}>
      <div className="hero-pin">
        <h1 className="sr-only">
          Clothing Engine — {T('Páginas web y sistemas de inventario para tiendas de ropa de segunda mano.')}
        </h1>

        <picture>
          <source media="(max-width: 700px)" srcSet={photoSm}/>
          <img className="hero-photo" src={photoLg} alt="" fetchPriority="high"/>
        </picture>

        <div className="hero-center">
          <p>{T('páginas web y sistemas de inventario para tiendas de ropa de segunda mano.')}</p>
          <p>{T('tú eliges qué necesitas.')}</p>
        </div>

        <p className="hero-mark" aria-hidden="true">
          <span className="hero-mark-in">
            <span>clothing</span> <span>engine<span className="hero-dot"/></span>
          </span>
        </p>

        {/* ponytail: "CE" stands in for the real logo; swap the text for an <svg> once it exists. */}
        <div className="hero-window" aria-hidden="true"/>
        <div className="hero-logo" aria-hidden="true">CE</div>
      </div>
    </section>
  );
}
