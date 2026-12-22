import { useEffect, useRef } from 'react';
import { prefersReducedMotion, subscribeScroll } from '../../lib/scroll';
import { T } from '../../i18n';

// Generated with Hunyuan3D and optimized with gltf-transform (see README).
// Served from public/ and fetched at runtime, so the page builds without them.
const MODEL = '/jacket/jacket.glb';
const POSTER = '/jacket/front.webp';   // the model rendered facing front

/* Part → section. x/y: the part in the front view; ly: its label's height.
   All in % of the 3:4 stage, so the same numbers fit the poster, the 3D view and every screen.
   Labels on the same side stay 23%+ apart (44px targets at 320px) and keep the parts' top-to-bottom order, so lines never cross.
   ponytail: measured by hand on the front render; re-measure if the model changes. */
const PARTS = [
  { part: 'Cuello',     to: 'Inicio',                 href: '#top',      x: 40, y: 25, ly: 14, side: 'left' },
  { part: 'Etiqueta',   to: 'Preguntas',              href: '#faq',      x: 51, y: 25, ly: 37, side: 'left' },
  { part: 'Mangas',     to: 'Servicios',              href: '#services', x: 14, y: 56, ly: 60, side: 'left' },
  { part: 'Forro',      to: 'Nosotros',               href: '#about',    x: 54, y: 29, ly: 15, side: 'right' },
  // the CTA label wraps to 3 lines on phones, so its neighbours keep 28%
  { part: 'Parche',     to: 'Agendar reunión gratis', href: '#contact',  x: 63, y: 45.5, ly: 43, side: 'right', patch: true },
  { part: 'Cremallera', to: 'Proceso',                href: '#process',  x: 50, y: 63, ly: 71, side: 'right' },
];
const PATCH = PARTS.find((p) => p.patch);

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* The jacket is the page's index: it turns to face you as the section comes in,
   then each part shows the section it leads to. Without 3D (reduced motion,
   Save-Data, no WebGL, model still loading) the poster shows the same labels. */
export function JacketIndex() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    const stage = root.querySelector('.jacket-stage');
    const canvas = root.querySelector('canvas');
    if (prefersReducedMotion() || navigator.connection?.saveData) return;

    let scene = null, unsub = null, visible = false, loading = false, alive = true;
    let spin = true, last = NaN;

    const update = () => {
      const r = stage.getBoundingClientRect();
      const c = (r.top + r.height / 2) / innerHeight;   // 1.5 below the fold … 0.5 centred
      if (c > 1.4) spin = true;                          // fully below again: it may turn next time
      const t = spin && !root.matches(':focus-within') ? smooth(1.35, 0.6, c) : 1;
      root.classList.toggle('is-front', t > 0.98);
      const rot = (1 - t) * -2.35;                       // about −135° (back and side) → facing front
      if (rot !== last) { last = rot; scene.setRotation(rot); }
    };
    const start = () => { if (scene && visible && !unsub) unsub = subscribeScroll(update); };
    const stop = () => { unsub?.(); unsub = null; };

    const ro = new ResizeObserver(([e]) => {
      scene?.resize(e.contentRect.width, e.contentRect.height);
      last = NaN;
    });
    const load = async () => {
      try {
        const [{ createJacketScene }] = await Promise.all([
          import('./jacketScene.js'),
          document.fonts.load('900 100px Inter'),   // the CE patch is drawn with it
        ]);
        const s = await createJacketScene(canvas, MODEL, PATCH);
        if (!alive) { s.dispose(); return; }
        scene = s;
        // Already on screen when it finished loading: show it facing front, no jump.
        spin = stage.getBoundingClientRect().top > innerHeight;
        ro.observe(stage);
        root.classList.add('is-3d');
        start();
      } catch {
        // No WebGL, or the model isn't there: the poster stays.
      }
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !loading) { loading = true; load(); }
      if (visible) start(); else stop();
    }, { rootMargin: '100% 0px' });   // start loading one screen before it shows
    io.observe(stage);

    return () => { alive = false; io.disconnect(); ro.disconnect(); stop(); scene?.dispose(); };
  }, []);

  return (
    <div className="jacket is-front" ref={ref}>
      <div className="jacket-stage">
        <img className="jacket-poster" src={POSTER} width="900" height="1200" loading="lazy" decoding="async"
             alt={T('Chaqueta de trabajo negra de los 90, con cuello de pana y un parche CE')}/>
        <canvas className="jacket-canvas" aria-hidden="true"/>
        <svg className="jacket-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {PARTS.map((p, i) => (
            <line key={p.href} x1={p.x} y1={p.y} x2={p.side === 'left' ? -3 : 103} y2={p.ly} style={{ '--i': i }}/>
          ))}
        </svg>
        <nav className="jacket-parts" aria-label={T('Índice de la página')}>
          {PARTS.map((p, i) => (
            <a key={p.href} href={p.href} className={`jacket-part ${p.side}${p.patch ? ' patch' : ''}`}
               style={{ '--x': p.x, '--y': p.y, '--ly': p.ly, '--i': i }}>
              <span className="jacket-dot" aria-hidden="true"/>
              <span className="jacket-label"><small>{T(p.part)}</small>{T(p.to)}</span>
            </a>
          ))}
        </nav>
      </div>
      <p className="jacket-hint">{T('Cada parte de la chaqueta lleva a una sección.')}</p>
    </div>
  );
}
