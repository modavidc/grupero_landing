# Sistema de diseño de la landing

Todo valor sale de `src/styles/tokens.css`, derivado de `grupero_app/lib/core/theme/` y del ícono. No inventes valores nuevos: agrega el token primero.

## Tipografía

- **Display:** Bricolage Grotesque (variable, autoalojada con `@fontsource-variable`). Solo en `h1`-`h3`, veredictos y cifras grandes. Peso 600-700, tracking negativo.
- **Texto:** Atkinson Hyperlegible Next (variable, autoalojada). 400 para texto, 500-600 para énfasis. Nunca 800/900 en texto. No volver a Inter ni a las fuentes más usadas de Google: es la marca de una web hecha por defecto.
- Escala: los tokens `--text-*`. Titulares con `clamp()`, ya incluido en el token.
- Sin fuentes de terceros por CDN: la web no hace pedidos a Google Fonts.

## Color

- Texto principal `--ink`, secundario `--ink-2`, terciario `--ink-3` (≈ 9:1 sobre `--paper`). Nada de gris claro para texto secundario.
- Acento de texto y botones: `--green-700` (5,8:1 sobre blanco). `--green-600` (el primary de la app) solo para rellenos, puntos e íconos: no llega a AA como color de texto.
- `--mint-400` solo sobre fondos oscuros (`--forest-*`).
- Semáforo: `--signal-green|amber|red`. Para texto sobre fondo claro, las variantes `-ink`.
- Fondos planos: `--paper`, `--white`, `--forest-900`. Gradientes solo como brillo radial suave en el hero, deportes y CTA final.

## Espacio y forma

- Espaciado en múltiplos de 4 (`--space-*`). Secciones con `--section-y`.
- Contenedor `.container` (1180px + gutter). Texto largo con `max-width` de 60-70ch.
- Radios con intención: la web es casi recta (`--radius-sm`…`--radius-2xl` van de 4 a 12px). Solo el producto (iPhone y pantallas de la app) y las píldoras son redondos.
- Sombras: `--shadow-sm` para tarjetas, `--shadow-md` para elementos flotantes, `--shadow-lg` solo para el celular y la burbuja de chat.

## Componentes base

- `ui/Button.astro`: `primary`, `ghost`, `light` (sobre oscuro); tamaños `sm`, `md`, `lg`. Mínimo 48px de alto en táctil.
- `ui/Section.astro`: tonos `paper`, `white`, `dark`; h2 + lead. Acepta `eyebrow`, pero la home no lo usa: el título va solo.
- `ui/Icon.astro`: trazos estilo Lucide; agrega íconos ahí, no SVG sueltos.
- `.card`, `.badge` (`--amber`, `--red`, `--outline`), `.dot`.
- Los mockups de la app son réplicas a tamaño real de iPhone (402×874 pt, métricas de iOS) dentro de `device/IPhone.astro` (marco en CSS, prop `width`). Las pantallas viven en `app/` (`GroupScreen`, `PersonScreen`, `screens/*`) con estilos compartidos en `app/app.css` y llevan la nota `.illustration-note`.

## Movimiento

- Curva única `--ease`. Duraciones `--dur-fast`, `--dur`, `--dur-slow`.
- Revelado al entrar en pantalla: `data-reveal` (y `--i` para escalonar). Un solo `IntersectionObserver` en el layout; nunca escuchar `scroll`.
- Animar solo `opacity` y `transform`. Todo queda estático con `prefers-reduced-motion`.

## Accesibilidad

- Un `h1` por página. Foco visible con `:focus-visible`. Link "Saltar al contenido".
- Los mockups llevan `role="img"` con `aria-label` descriptivo, o `aria-hidden` si son decorativos.
- Probar en 375, 768 y 1280px.

## Reglas anti-slop

Revisión hecha con la lista de antiwebslop.com. No volver a meter:

- Etiquetas (eyebrows) sobre los títulos, pills de "Nuevo"/"Disponible" o puntos que laten.
- Emojis en títulos, botones, listas o como íconos.
- Íconos en cuadritos de color repetidos con título y párrafo. Preferir listas con líneas, tablas o pantallas de la app.
- Filas de tarjetas una tras otra. Romper el ritmo con el teléfono, una tabla o una lista.
- La fila de "3 pasos" numerados: el cómo se explica en el FAQ y en `/ayuda/importar-chat`.
- Secciones centradas: todo alineado a la izquierda.
- Rayas largas (—) en el copy y frases tipo aforismo ("no es X, es Y").
