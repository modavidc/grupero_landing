<!--
Título en Conventional Commits, en español: tipo(alcance): descripción
Ej.: feat(home): pantalla de eventos en Qué te dice
-->

## Tipo

- [ ] Arreglo (`fix`)
- [ ] Novedad visible (`feat`)
- [ ] Contenido o copy (`feat(contenido)` / `fix(contenido)`)
- [ ] Refactor sin cambio visible (`refactor`)
- [ ] Docs o herramientas (`docs` / `chore`)

## Por qué

<!-- 1 a 3 puntos. El diff ya muestra el qué: explica el porqué. -->

-

## Cambios de comportamiento

<!--
Lo que un visitante o quien mantiene el sitio notaría y NO es obvio en el diff:
una sección que desaparece, un link que cambia de destino, una promesa nueva o quitada.
Si no hay, escribe "Ninguno". Los cambios silenciosos son los que duelen en seis meses.
-->

Ninguno

## Promesas de la web

- [ ] Este PR no cambia lo que la web promete sobre privacidad, IA, precio o plataformas.
- [ ] Si lo cambia: corrí `sync-from-app` y la app ya hace lo que ahora dice la web.

## Cómo lo probé

- [ ] CI en verde (check, build, enlaces y Lighthouse)
- [ ] Revisado en el navegador en 375px y 1280px (`verify-landing`)
- [ ] Anoté lo que quedó sin probar (Safari, Firefox, celulares reales)

<!-- Mergear a main no publica: el deploy se aprueba aparte. -->
