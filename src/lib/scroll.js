/* ========================================================================
   GLOBAL SCROLL LOOP (single rAF, multiple subscribers)
   ======================================================================== */
const __scrollSubs = new Set();
let __scrollY = 0;
let __scrollRunning = false;

function __scrollLoop() {
  __scrollY = window.scrollY || window.pageYOffset || 0;
  for (const fn of __scrollSubs) {
    try { fn(__scrollY); } catch { /* swallow */ }
  }
  requestAnimationFrame(__scrollLoop);
}

export function subscribeScroll(fn) {
  __scrollSubs.add(fn);
  if (!__scrollRunning) {
    __scrollRunning = true;
    requestAnimationFrame(__scrollLoop);
  }
  fn(window.scrollY); // run once immediately
  return () => __scrollSubs.delete(fn);
}

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
