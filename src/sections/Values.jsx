import { T } from '../i18n';

/* One-color line icons. pathLength=1 lets CSS "draw" every stroke the same way. */
const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round', pathLength: 1 };

const Hanger = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path {...line} d="M20.5 12.5a3.5 3.5 0 1 1 5.2 3.06c-1.07.6-1.7 1.44-1.7 2.44v2"/>
    <path {...line} d="M24 20 6.6 31.6a1.6 1.6 0 0 0 .9 2.9h33a1.6 1.6 0 0 0 .9-2.9L24 20Z"/>
  </svg>
);

const Screens = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <rect {...line} x="5" y="9" width="30" height="22" rx="2"/>
    <path {...line} d="M5 15h30"/>
    <rect {...line} x="25" y="21" width="18" height="18" rx="2"/>
    <path {...line} d="M31 21v18M34 27h6M34 32h6"/>
  </svg>
);

const Chat = () => (
  <svg viewBox="0 0 48 48" aria-hidden="true">
    <path {...line} d="M8 12a3 3 0 0 1 3-3h20a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H18l-7 6v-6a3 3 0 0 1-3-3V12Z"/>
    <path {...line} d="M34 17h3a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3v5l-6-5h-9a3 3 0 0 1-3-3v-1"/>
  </svg>
);

const VALUES = [
  { Icon: Hanger,  lines: ['Para ropa de', 'segunda mano'] },
  { Icon: Screens, lines: ['Landing, panel', 'o ambos'] },
  { Icon: Chat,    lines: ['Hablas con', 'quien programa'] },
];

export function Values() {
  return (
    <section className="values" aria-labelledby="values-title">
      <div className="values-head">
        <h2 id="values-title" className="values-title">
          {['Cada prenda', 'merece una', 'segunda vida'].map((l) => (
            <span key={l} className="values-line"><span>{T(l)}</span></span>
          ))}
          <span className="values-star" aria-hidden="true">*</span>
        </h2>
        {/* asterisk footnote, after clothing-network.de */}
        <p className="values-note">*{T('y cada tienda, una página que la venda.')}</p>
      </div>

      <ul className="values-list">
        {VALUES.map(({ Icon, lines }) => (
          <li key={lines[0]} className="values-item">
            <Icon/>
            <span>{T(lines[0])}<br/>{T(lines[1])}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
