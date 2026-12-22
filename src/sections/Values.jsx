import { T } from '../i18n';

/* White statement the hero window grows into. */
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
    </section>
  );
}
