import { Fragment } from 'react';
import { T } from '../i18n';

/* ===== Marquee ===== */
export const Marquee = ({ items, variant = 'light', speed = 28, reverse = false }) => {
  const seg = (
    <div className="flex" style={{ gap: 48, alignItems: 'center', padding: '0 24px' }}>
      {items.map((it, i) => (
        <Fragment key={i}>
          <span>{T(it)}</span>
          <span className="marquee-dot">·</span>
        </Fragment>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${variant}`}>
      <div className={`marquee-track${reverse ? ' reverse' : ''}`}
           style={{ animationDuration: speed + 's' }}>
        {seg}{seg}
      </div>
    </div>
  );
};
