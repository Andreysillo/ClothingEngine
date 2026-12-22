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
    jacket/                Chaqueta 3D que sirve de índice (three.js, se carga aparte con import())
    effects/               CustomCursor, Magnetic, Tilt3D, SvgDefs
    scroll/                Parallax, HorizontalScroll, Scrollytell, Curtain…
  sections/                Una sección de la página por archivo (Hero, Values, Services, ElPanel, Faq…)
  styles/                  CSS global partido por zona; index.css define el orden
public/jacket/             Modelo de la chaqueta (jacket.glb) y su imagen de frente (front.webp)
```

## Modelo 3D de la chaqueta

Generado con [Hunyuan3D](https://hy3d.tencent.ai/) de Tencent y optimizado para la web (de 26 MB a 0,7 MB):

```bash
npx @gltf-transform/cli optimize modelo.glb public/jacket/jacket.glb \
  --compress meshopt --texture-compress webp --texture-size 2048 --simplify-ratio 0.5
```

`front.webp` es el mismo modelo renderizado de frente en el navegador. Se muestra mientras carga el 3D y cuando el usuario prefiere movimiento reducido. Si se cambia el modelo, hay que volver a medir las partes (`PARTS` en `JacketIndex.jsx`) y volver a renderizar esta imagen.

## Convenciones

- Un componente exportado por archivo, export con nombre (`export function Hero`).
- Textos en español como fuente; envolver con `T('...')` y agregar la traducción en `src/i18n.js`.
- El orden de `@import` en `src/styles/index.css` es la cascada: no reordenar a la ligera.
