# ClothingEngine

Landing page de Clothing Engine. Vite + React 19, JavaScript.

## Scripts

```bash
npm install
npm run dev       # servidor de desarrollo (http://localhost:5173)
npm run build     # build de producción en dist/
npm run preview   # sirve dist/ localmente
npm run lint      # oxlint
```

## Estructura

```
index.html                 Entrada HTML (fuentes de Google + #root)
src/
  main.jsx                 Monta <App/> e importa los estilos
  App.jsx                  Compone las secciones de la página
  config.js                Ajustes visuales (peso display, marquee, cursor…)
  i18n.js                  Traducciones ES/EN: T(), setI18nLang()
  hooks/useAudioSystem.js  Sonidos de hover/click (Web Audio)
  lib/scroll.js            Loop de scroll único (rAF) con suscriptores
  components/              Piezas reutilizables: Icons, Nav, MenuOverlay, Marquee, FloatingPaths
    effects/               CustomCursor, LiquidBlobs, Magnetic, Tilt3D, SvgDefs…
    scroll/                Parallax, HorizontalScroll, Scrollytell, Curtain…
  sections/                Una sección de la página por archivo (Hero, Values, Services, ElPanel, Faq…)
  styles/                  CSS global partido por zona; index.css define el orden
```

## Convenciones

- Un componente exportado por archivo, export con nombre (`export function Hero`).
- Textos en español como fuente; envolver con `T('...')` y agregar la traducción en `src/i18n.js`.
- El orden de `@import` en `src/styles/index.css` es la cascada: no reordenar a la ligera.
