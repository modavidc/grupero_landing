---
name: verify-landing
description: Demuestra que un cambio visible de la landing funciona levantando el sitio, revisando cada página tocada en 375px y 1280px, los enlaces internos y Lighthouse. Usar después de cambiar algo que un visitante ve, antes de un commit de diseño, y cuando piden "verifica", "revisa en el navegador" o "pásale Lighthouse".
---

# Verificar la landing

Un build que pasa no prueba que la página se vea bien. Este skill sí.

## 1. Checks automáticos

```sh
npm run check        # astro check + check-claims
npm run build
node scripts/check-links.mjs   # todos los enlaces internos de dist/ responden
```

Si algo falla, arréglalo antes de seguir.

## 2. Navegador

1. `npm run preview` (sirve `dist/`, más fiel que `dev`) en segundo plano.
2. Con Claude in Chrome, abre una pestaña nueva. Si la ventana no se puede achicar, carga la página dentro de un `<iframe>` de 375px y otro de 1280px desde el mismo origen.
3. Por cada página que tocó el cambio, revisa en 375px y 1280px:
   - Desbordes horizontales: `document.documentElement.scrollWidth > innerWidth`.
   - Textos cortados, elementos que se tapan, mockups que se salen.
   - Un solo `h1`, foco visible al tabular, menú móvil que abre y cierra.
   - Consola sin errores.
4. Toma screenshots del antes y el después de lo que cambió y muéstralos.

## 3. Lighthouse (mobile)

```sh
npx lighthouse http://localhost:4321/ --form-factor=mobile --screenEmulation.mobile \
  --only-categories=performance,accessibility,best-practices,seo \
  --output=json --output-path=/tmp/lh.json --chrome-flags="--headless=new" --quiet
```

Objetivo: 90 o más en las cuatro categorías. Reporta los puntajes y los tres hallazgos más pesados si alguno baja de 90.

## 4. Reporta

Qué revisaste, en qué anchos, qué encontraste y qué corregiste. Lo que no pudiste verificar, dilo explícitamente.
