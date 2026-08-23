# Arquitectura del proyecto

## Estructura

- `app/page.tsx`: controla la navegación secuencial entre los cinco capítulos.
- `app/globals.css`: define la paleta, texturas, utilidades y animaciones globales.
- `components/cap-*.tsx`: contiene cada capítulo interactivo de la carta.
- `components/particulas.tsx`: genera fondos flotantes y lluvia celebratoria.
- `components/tocadiscos.tsx`: reproduce la canción fija durante toda la experiencia.
- `lib/carta-data.ts`: centraliza fotos, mensajes, frases y contenido de la carta.
- `public/assets/`: almacena imágenes, audio y referencias visuales.

## Convenciones

- Mantener los componentes interactivos como Client Components.
- Usar las variables de color definidas en `app/globals.css` antes de añadir colores nuevos.
- Conservar la navegación mediante la pila de capítulos de `app/page.tsx`.
- Priorizar animaciones con `transform` y `opacity` para evitar saltos de diseño.
- Mantener textos y mensajes personalizables en `lib/carta-data.ts` cuando sea posible.

## Decisiones importantes

La experiencia está pensada primero para móviles. El último corazón avanza con un segundo toque para funcionar sin depender de eventos `doubleClick`. El botón “No” evade el cursor cuatro veces en escritorio y requiere cuatro intentos táctiles en móvil. La canción se sirve como AAC porque ese fue el archivo original entregado.
