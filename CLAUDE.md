# Grupero landing

Astro 6, sitio estático. Se despliega con Docker + Traefik (no tocar `Dockerfile*`, `docker-compose*.yml` ni desplegar).

## Comandos
- `npm run dev`: servidor local en `localhost:4321`
- `npm run build`: build de producción en `dist/`
- `npm run check`: `astro check` + `scripts/check-claims.mjs`

## Reglas duras
- Cero datos inventados: nada de métricas, ratings, testimonios ni social proof que no existan.
- Cero promesas de IA. La beta sale sin IA.
- Sin precios ni planes. La app no cobra: el CTA es la beta gratuita.
- La privacidad describe lo que hace la app: procesamiento local, sin servidores, sin cuentas, sin rastreo. La web tampoco carga trackers, analytics ni cookies de terceros.
- No inventar capturas de la app: usar las reales o mockups HTML/CSS claramente ilustrativos.
- Sin formularios con backend. Los enlaces de beta y contacto salen de `src/config.ts` (`BETA_SIGNUP_URL`, `CONTACT_EMAIL`).
- Colores, tipografía, espaciado y radios salen de los tokens en `src/styles/tokens.css`. No repetir hex sueltos en componentes.
- Español neutro latinoamericano, tono cercano. Un solo `h1` por página.
