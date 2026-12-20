import { useState, useEffect, useRef } from 'react';
import { subscribeScroll } from '../../lib/scroll';

/* ========================================================================
   4) Scrollytell — sticky pane + step-driven active index
   ======================================================================== */
export function Scrollytell({ steps, render, side = 'right', stepHeight = 80, className = '' }) {
  // steps: array of any (description / data per step)
  // render: ({ active, progress, step }) => ReactNode — sticky pane content
  const wrapRef = useRef(null);
  const [active, setActive] = useState(0);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = wrapRef.current; if (!el) return;
    const unsub = subscribeScroll(() => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const total = el.offsetHeight - vh;
      if (rect.top > vh || rect.bottom < 0) return;
      const passed = Math.min(Math.max(-rect.top, 0), total);
      const p = total > 0 ? passed / total : 0;
      setProgress(p);
      const i = Math.min(steps.length - 1, Math.floor(p * steps.length));
      setActive(i);
    });
    return unsub;
  }, [steps.length]);
  return (
    <section ref={wrapRef} className={`scrolly ${className} side-${side}`}
             style={{ minHeight: `${stepHeight * steps.length}vh` }}>
      <div className="scrolly-grid">
        <div className="scrolly-sticky">
          {render({ active, progress, step: steps[active] })}
        </div>
        <div className="scrolly-steps">
          {steps.map((s, i) => (
            <div key={i} className={`scrolly-step${active === i ? ' active' : ''}`}>
              {typeof s === 'function' ? s({ active: active === i, idx: i }) : s}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
