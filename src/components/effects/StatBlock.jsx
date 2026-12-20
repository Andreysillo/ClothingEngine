/* ========================================================================
   6) StatBlock — diagonal divider + big number
   ======================================================================== */
export function StatBlock({ num, label, side = 'left', flip = false }) {
  return (
    <div className={`stat-block stat-${side}`}>
      <div className="stat-row">
        {!flip && <span className={`stat-divider stat-divider-${flip ? 'r' : 'l'}`}/>}
        <span className="stat-num">{num}</span>
        {flip && <span className={`stat-divider stat-divider-${flip ? 'r' : 'l'}`}/>}
      </div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
