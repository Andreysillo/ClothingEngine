import * as Icons from './Icons';
import { T } from '../i18n';

/* Menu button fixed at the bottom (thumb reach on phones). The current section is shown under the nav brand. */
export function MenuDock({ onOpen, inert }) {
  return (
    <button className="menu-dock" onClick={onOpen} inert={inert} aria-haspopup="dialog">
      <span>{T('Menú')}</span>
      <Icons.Menu size={18}/>
    </button>
  );
}
