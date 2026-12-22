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
  config.js                Ajustes (cursor) y datos de contacto
  i18n.js                  Traducciones ES/EN: T(), setI18nLang()
  lib/scroll.js            Loop de scroll único (rAF) con suscriptores
  assets/                  Foto del hero (Unsplash, licencia Unsplash)
  components/              Piezas reutilizables: Icons, Nav, MenuDock, MenuOverlay, LangToggle
    effects/               CustomCursor, Magnetic, Tilt3D, SvgDefs
    scroll/                Parallax, Scrollytell, Curtain…
  sections/                Una sección de la página por archivo (Hero, Values, Services, ElPanel, Faq…)
  styles/                  CSS global partido por zona; index.css define el orden
public/work/               Capturas de los proyectos del portafolio (PROJECTS en config.js)
```

## Portafolio

Los trabajos de "Lo que construimos" salen de `PROJECTS` en `src/config.js`. Mientras un proyecto no tenga `url`, se muestra como "En construcción" y sin enlace. Cuando esté en línea, poner la `url` y una captura 16:10 (1600×1000, WebP) en `public/work/`.

## Convenciones

- Un componente exportado por archivo, export con nombre (`export function Hero`).
- Textos en español como fuente; envolver con `T('...')` y agregar la traducción en `src/i18n.js`.
- El orden de `@import` en `src/styles/index.css` es la cascada: no reordenar a la ligera.
