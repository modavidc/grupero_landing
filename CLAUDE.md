# Amiva landing (antes Grupero)

Astro 6, sitio estático. Se despliega con Docker + Traefik mediante `.github/workflows/deploy.yml`, que dispara y aprueba una persona. Un agente no toca `Dockerfile*` ni `docker-compose*.yml`, no corre el workflow de deploy y no despliega a mano.

## Comandos
- `npm run dev`: servidor local en `localhost:4321`
- `npm run build`: build de producción en `dist/`
- `npm run check`: `astro check` + `scripts/check-claims.mjs`
- `node scripts/check-links.mjs`: enlaces internos de `dist/`
- `npx @lhci/cli@0.17 autorun`: Lighthouse con los umbrales de `lighthouserc.json` (después del build)

## Flujo
- Todo cambio va por rama y PR contra `main`, con la plantilla de `.github/pull_request_template.md`.
- El CI (`.github/workflows/ci.yml`) corre check, build y enlaces en cada push, y Lighthouse en cada PR. No se mergea en rojo.
- Los hooks de `.claude/settings.json` bloquean editar `Dockerfile*` y `docker-compose*` y saltarse los hooks de git.
- MCP del proyecto en `.mcp.json`: `context7` para la documentación actual de Astro y librerías.

## Reglas duras
- Cero datos inventados: nada de métricas, ratings, testimonios ni social proof que no existan.
- Cero promesas de IA mientras la app publicada no la tenga. Se sacó para lanzar rápido y va a volver: cuando salga, se describe por la tarea que hace y por dónde corre (en el teléfono o en la nube), nunca como etiqueta ("inteligencia comunitaria", "con IA").
- Sin precios ni planes. La app es gratis. El CTA es descargarla: botones de App Store y Google Play (`StoreBadges`).
- La privacidad describe lo que hace la app: procesamiento local, sin servidores, sin cuentas, sin rastreo. La web tampoco carga trackers, analytics ni cookies de terceros.
- No inventar capturas de la app: usar las reales o mockups HTML/CSS claramente ilustrativos.
- Sin formularios con backend. Los enlaces de las tiendas y el contacto salen de `src/config.ts` (`APP_STORE_URL`, `PLAY_STORE_URL`, `CONTACT_EMAIL`).
- La web presenta a Amiva como producto disponible (v0.1), no como beta ni con "testers".
- Colores, tipografía, espaciado y radios salen de los tokens en `src/styles/tokens.css`. No repetir hex sueltos en componentes.
- Español neutro latinoamericano, tono cercano. Un solo `h1` por página.
