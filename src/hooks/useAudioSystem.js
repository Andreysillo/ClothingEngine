import { useState, useRef, useCallback } from 'react';

/* ===== Audio system ===== */
export function useAudioSystem(initialMuted = true) {
  const [muted, setMuted] = useState(initialMuted);
  const ctxRef = useRef(null);
  const ensure = useCallback(() => {
    if (!ctxRef.current && typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext)) {
      ctxRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    return ctxRef.current;
  }, []);
  const beep = useCallback((freq, vol, dur, type='sine') => {
    if (muted) return;
    const ctx = ensure(); if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(0, ctx.currentTime);
    g.gain.linearRampToValueAtTime(vol, ctx.currentTime + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + dur/1000);
    o.connect(g).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + dur/1000 + 0.02);
  }, [muted, ensure]);
  const hover = useCallback(() => beep(280, 0.02, 30, 'sine'), [beep]);
  const click = useCallback(() => beep(520, 0.04, 50, 'triangle'), [beep]);
  return { muted, setMuted, hover, click };
}
