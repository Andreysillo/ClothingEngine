export const LangToggle = ({ lang, onToggle }) => (
  <button className="pill ghost lang-toggle" onClick={onToggle}
          aria-label={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}
          title={lang === 'es' ? 'Switch to English' : 'Cambiar a español'}>
    <span className={lang === 'es' ? 'lang-on' : ''}>ES</span>
    <span className="lang-sep">/</span>
    <span className={lang === 'en' ? 'lang-on' : ''}>EN</span>
  </button>
);
