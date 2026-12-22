import { useEffect, useRef } from 'react';
import { prefersReducedMotion, subscribeScroll } from '../../lib/scroll';
import { PAGE_INDEX } from '../../config';
import { T } from '../../i18n';

// Generated with Hunyuan3D and optimized with gltf-transform (see README).
// Served from public/ and fetched at runtime, so the page builds without them.
const MODEL = '/jacket/jacket.glb';
const POSTER = '/jacket/front.webp';   // the model rendered facing front

/* Part → section (names come from PAGE_INDEX, shared with the menu). x/y: the part in the front view; ly: its label's height.
   All in % of the square stage, so the same numbers fit the poster, the 3D view and every screen.
   Labels on the same side stay 30% apart, 33% around the 3-line CTA (44px targets on a 148px stage at 320px) and keep the parts' top-to-bottom order, so lines never cross.
   ponytail: measured by hand on the front render; re-measure if the model changes. */
const PARTS = [
  { part: 'Cuello',     href: '#top',      x: 40, y: 20, ly: 13, side: 'left' },
  { part: 'Bolsillos',  href: '#faq',      x: 32, y: 62, ly: 43, side: 'left' },
  { part: 'Mangas',     href: '#services', x: 13, y: 72, ly: 73, side: 'left' },
  { part: 'Bolsillo',   href: '#about',    x: 57, y: 37, ly: 13, side: 'right' },
  { part: 'Parche',     href: '#contact',  x: 63, y: 45, ly: 46, side: 'right', patch: true },
  { part: 'Cremallera', href: '#process',  x: 50, y: 66, ly: 79, side: 'right' },
];
const PATCH = PARTS.find((p) => p.patch);
const sectionName = (href) => PAGE_INDEX.find((l) => l.href === href).label;

const smooth = (a, b, v) => {
  const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const SNAP_MS = 500;   // back to the front after a drag

/* The jacket is the page's index: it turns to face you as the section comes in,
   then each part shows the section it leads to. It can be dragged around and
   springs back to the front, where the labels fit. Without 3D (reduced motion,
   Save-Data, no WebGL, model still loading) the poster shows the same labels. */
export function JacketIndex() {
  const ref = useRef(null);
  useEffect(() => {
    const root = ref.current;
    const stage = root.querySelector('.jacket-stage');
    const canvas = root.querySelector('canvas');

    // The floating menu repeats this index, so it steps aside while the jacket is on screen.
    const dockIo = new IntersectionObserver(([e]) => {
      document.body.classList.toggle('jacket-in-view', e.isIntersecting);
    }, { threshold: 0.35 });
    dockIo.observe(stage);
    const done = () => { dockIo.disconnect(); document.body.classList.remove('jacket-in-view'); };
    if (prefersReducedMotion() || navigator.connection?.saveData) return done;

    let scene = null, unsub = null, visible = false, loading = false, alive = true;
    let spin = true, last = NaN;
    let drag = 0, from = null, back = null, dragged = false;   // drag angle, pointer start, snap-back start

    const update = () => {
      const r = stage.getBoundingClientRect();
      const c = (r.top + r.height / 2) / innerHeight;   // 1.5 below the fold … 0.5 centred
      if (c > 1.4) spin = true;                          // fully below again: it may turn next time
      const t = spin && !root.matches(':focus-within') ? smooth(1.35, 0.6, c) : 1;
      root.classList.toggle('is-front', t > 0.98);
      if (back) {
        const k = Math.min(1, (performance.now() - back.t) / SNAP_MS);
        drag = back.a * (1 - k) ** 3;                    // ease-out back to the front
        if (k === 1) { back = null; root.classList.remove('is-dragging'); }
      }
      const rot = (1 - t) * -2.35 + drag;                // about −135° (back and side) → facing front
      if (rot !== last) { last = rot; scene.setRotation(rot); }
    };
    const start = () => { if (scene && visible && !unsub) unsub = subscribeScroll(update); };
    const stop = () => { unsub?.(); unsub = null; };

    // Horizontal drag turns it (vertical swipes still scroll: touch-action pan-y).
    const onDown = (e) => {
      if (!scene || e.button > 0) return;
      from = { x: e.clientX, a: drag, moved: false };
      back = null;
    };
    const onMove = (e) => {
      if (!from) return;
      const dx = e.clientX - from.x;
      if (!from.moved) {
        if (Math.abs(dx) < 6) return;                    // a tap on the patch stays a click
        from.moved = true;
        stage.setPointerCapture(e.pointerId);
        root.classList.add('is-dragging');
      }
      drag = from.a + (dx / stage.clientWidth) * Math.PI * 1.5;
    };
    const onUp = () => {
      if (!from) return;
      dragged = from.moved;
      if (dragged) back = { t: performance.now(), a: Math.atan2(Math.sin(drag), Math.cos(drag)) };   // shortest way home
      from = null;
    };
    const onClick = (e) => { if (dragged) { e.preventDefault(); dragged = false; } };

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
        stage.addEventListener('pointerdown', onDown);
        stage.addEventListener('pointermove', onMove);
        stage.addEventListener('pointerup', onUp);
        stage.addEventListener('pointercancel', onUp);
        stage.addEventListener('click', onClick, true);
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

    return () => {
      alive = false; done(); io.disconnect(); ro.disconnect(); stop();
      stage.removeEventListener('pointerdown', onDown);
      stage.removeEventListener('pointermove', onMove);
      stage.removeEventListener('pointerup', onUp);
      stage.removeEventListener('pointercancel', onUp);
      stage.removeEventListener('click', onClick, true);
      scene?.dispose();
    };
  }, []);

  return (
    <div className="jacket is-front" ref={ref}>
      <div className="jacket-stage">
        <img className="jacket-poster" src={POSTER} width="1000" height="1000" loading="lazy" decoding="async"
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
              <span className="jacket-label"><small>{T(p.part)}</small>{T(sectionName(p.href))}</span>
            </a>
          ))}
        </nav>
      </div>
      <p className="jacket-hint">
        {T('Cada parte de la chaqueta lleva a una sección.')}
        <span className="jacket-hint-drag"> {T('Arrástrala para girarla.')}</span>
      </p>
    </div>
  );
}
