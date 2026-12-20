import { useMemo } from 'react';

/* ===== Floating Paths bg — optimized (no SMIL, CSS animated group) ===== */
export const FloatingPaths = ({ position = 1 }) => {
  const paths = useMemo(() => {
    const arr = [];
    for (let i = 0; i < 14; i++) {
      const dx = 380 - i * 12 * position;
      const dy = 189 + i * 14;
      const d = `M-${dx} -${dy}C-${dx} -${dy} -${312 - i * 12 * position} ${216 - i * 14} ${152 - i * 12 * position} ${343 - i * 14}C${616 - i * 12 * position} ${470 - i * 14} ${684 - i * 12 * position} ${875 - i * 14} ${684 - i * 12 * position} ${875 - i * 14}`;
      arr.push({ d, op: 0.05 + i * 0.012, w: 0.7 + i * 0.06 });
    }
    return arr;
  }, [position]);
  return (
    <svg aria-hidden="true" className={`fp fp-${position > 0 ? 'a' : 'b'}`} viewBox="0 0 696 316" fill="none" preserveAspectRatio="none">
      <g>
        {paths.map((p, idx) => (
          <path key={idx} d={p.d} strokeOpacity={p.op} strokeWidth={p.w}/>
        ))}
      </g>
    </svg>
  );
};
