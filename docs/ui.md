# Diseño de la interfaz: mobile first

La app se usa sobre todo desde el teléfono durante la reunión, pero también desde el
navegador de escritorio (p. ej. quien comparte pantalla). Se diseña **mobile first** y la versión
web debe verse proporcionada, no como un móvil estirado ni como una columna perdida en la pantalla.

## Mobile first

- Los estilos base son los del móvil (ancho de referencia: 360 px). Las pantallas más grandes se
  agregan con `@media (min-width: ...)`, nunca al revés (`max-width`).
- Un solo eje de lectura vertical en móvil; nada de scroll horizontal.
- Objetivos táctiles de al menos 44 × 44 px; las acciones principales al alcance del pulgar
  (parte inferior de la pantalla).
- Tipografía y espaciados en `rem`; `clamp()` para tamaños que deban escalar con el viewport.
- Respetar las áreas seguras (`env(safe-area-inset-*)`) y usar `dvh` en lugar de `vh` para
  alturas de pantalla completa.

## Proporciones en la versión web

- Puntos de quiebre orientativos: `600px` (tablet) y `1024px` (escritorio).
- Limitar el ancho del contenido (`max-width` centrado) para que líneas de texto, formularios y
  listas no se estiren de lado a lado. Usar el espacio extra para mostrar más a la vez
  (p. ej. cartas y resultados lado a lado), no para agrandar elementos.
- Las cartas conservan su proporción (`aspect-ratio`) y crecen con moderación: en escritorio la
  grilla gana columnas, no cartas gigantes.
- Interacciones de puntero además de táctiles: estados `:hover` y `:focus-visible`, navegación
  con teclado.

## Verificación

Revisar cada pantalla al menos en: 360 × 640, 390 × 844 (móvil), 768 × 1024 (tablet),
1280 × 800 y 1920 × 1080 (escritorio).
