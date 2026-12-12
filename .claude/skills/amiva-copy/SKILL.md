---
name: amiva-copy
description: Escribe o revisa copy de la landing de AMIVA (inglés y español) con su voz y sus reglas (veredictos en vez de listas, sin claims inventados, AMIVA AI siempre con su transparencia, sin precios). Usar al escribir una sección, un título, una FAQ o una página de ayuda, y cuando piden "revisa el copy", "mejora este texto" o "¿esto suena a Amiva?".
---

# Copy de Amiva

Antes de escribir, lee `.agents/product-brief.md` (fuente de verdad) y `.agents/product-marketing.md`. Ahí están el público, las objeciones, la voz y la tabla de lo que se puede afirmar.

## Reglas

1. **Veredicto antes que feature.** Muestra lo que el admin va a leer en la app: "Juan no escribe hace 21 días", no "Alertas de inactividad avanzadas".
2. **Solo lo que la app hace hoy.** Si la afirmación no está en la tabla de `product-marketing.md`, no va. Ante la duda, corre `sync-from-app`.
3. **Nada inventado:** ni cifras de uso, ni ratings, ni testimonios, ni "miles de admins". Los números de los ejemplos son ilustrativos y van en un mockup con la nota "Ilustración con datos ficticios".
4. **Privacidad precisa:** analítica local primero, AMIVA AI opcional en la nube (necesita internet, envía la pregunta y el contexto necesario a un proveedor externo). Nunca "tus mensajes nunca salen de tu teléfono", "100% local" ni "sin servidores".
5. **Dos idiomas.** Inglés en `/`, español neutro latinoamericano con tuteo en `/es/`. Lo mismo dicho en los dos, no traducción palabra por palabra. Cercano y directo. Sin signos de exclamación, sin guiones largos, sin emojis en el texto.
6. **Títulos de sección como oraciones con punto.** Botones y etiquetas sin punto. Un CTA principal: descargar la app (botones de App Store y Google Play).
7. **Fuera:** potencia, revoluciona, inteligente, desbloquea, solución, experiencia, todo en uno, sin esfuerzo, "no es X, es Y", tríadas de adjetivos, cierres de una línea efectistas.

## Dónde va el copy

- Home: `src/i18n/home.ts` (en y es). Textos de las pantallas de la app: `src/i18n/screens.ts`. Header y footer: `src/i18n/index.ts`. FAQ: `src/content/faq.ts`. No metas texto largo directo en los componentes.
- Enlaces de tiendas y contacto: siempre desde `src/config.ts`.

## Revisión

Cuando te pidan revisar, devuelve una tabla: texto actual → problema (qué regla rompe) → propuesta. Después corre `npm run check:claims`. Si el usuario tiene disponible el skill `modavizer`, sugiérelo para la pasada final de estilo.
