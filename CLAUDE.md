# Amiva landing (antes Grupero)

Astro 6, sitio estático. Se despliega con Docker + Traefik (no tocar `Dockerfile*`, `docker-compose*.yml` ni desplegar).

## Comandos
- `npm run dev`: servidor local en `localhost:4321`
- `npm run build`: build de producción en `dist/`
- `npm run check`: `astro check` + `scripts/check-claims.mjs`

## Reglas duras
- Cero datos inventados: nada de métricas, ratings, testimonios ni social proof que no existan.
- Cero promesas de IA. La app publicada no tiene IA.
- Sin precios ni planes. La app es gratis. El CTA es descargarla: botones de App Store y Google Play (`StoreBadges`).
- La privacidad describe lo que hace la app: procesamiento local, sin servidores, sin cuentas, sin rastreo. La web tampoco carga trackers, analytics ni cookies de terceros.
- No inventar capturas de la app: usar las reales o mockups HTML/CSS claramente ilustrativos.
- Sin formularios con backend. Los enlaces de las tiendas y el contacto salen de `src/config.ts` (`APP_STORE_URL`, `PLAY_STORE_URL`, `CONTACT_EMAIL`).
- La web presenta a Amiva como producto disponible (v0.1), no como beta ni con "testers".
- Colores, tipografía, espaciado y radios salen de los tokens en `src/styles/tokens.css`. No repetir hex sueltos en componentes.
- Español neutro latinoamericano, tono cercano. Un solo `h1` por página.
