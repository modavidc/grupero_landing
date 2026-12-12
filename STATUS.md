# Estado de la landing de Amiva

Última actualización: 2026-12-11. Rama de trabajo: `redesign/beta-landing` (todavía no está en `main`).

## Qué hay

- Marca **Amiva** (antes Grupero), con el ícono nuevo. Posicionamiento: "una herramienta para entender y cuidar comunidades a través de sus conversaciones".
- Se presenta como app disponible (v0.1) para iPhone y Android. El CTA son los botones de App Store y Google Play (`StoreBadges`). No hay beta ni testers.
- Home, en este orden: Hero → Problema → Qué te dice → Para quién → Varios grupos → Deportes → Privacidad → FAQ → Descarga.
- Pantallas de la app como réplicas de iPhone a tamaño real (`src/components/device/`, `src/components/app/`). "Qué te dice" usa un solo teléfono fijo cuya pantalla cambia por pregunta, con avance automático y carrusel en mobile.
- Animaciones en `src/styles/motion.css`, con `prefers-reduced-motion` respetado.
- Revisión anti-slop aplicada (20 puntos de antiwebslop.com). Reglas en `DESIGN.md`.

## Verificación (2026-12-10, sobre el build)

- `npm run check`: 0 errores, `check-claims` OK.
- `node scripts/check-links.mjs`: 793 enlaces internos en 19 páginas, OK.
- Lighthouse mobile en `/`: 100 / 100 / 100 / 100, LCP 1,7 s, CLS 0, TBT 0 ms.
- Revisado en 375px y 1280px en Chrome. Sin probar en Safari, Firefox ni celulares reales.

## Flujo de trabajo (plan en 4 fases)

- [x] **Fase 1:** CI en cada push (check, build, enlaces) y Lighthouse en cada PR; plantilla de PR; `context7` en `.mcp.json`; hook que bloquea editar Docker.
- [ ] **Fase 2:** `deploy.yml` escrito (disparo manual, CI antes, verificación de la web al final). Falta: llave SSH de deploy, secretos `SSH_HOST`, `SSH_USER`, `SSH_KEY`, `SSH_KNOWN_HOSTS`, variables `DEPLOY_PATH` y `SITE_URL`, entorno `production` con aprobación, y protección de `main`.
- [ ] **Fase 3 (app):** MCP de Xcode, skill `release` para las dos tiendas, skills y textos de Grupero a Amiva.
- [ ] **Fase 4:** un archivo único de promesas de privacidad que lean `privacy-check` (app) y `sync-from-app` (landing).

## Bloquea la publicación

1. **Links de las tiendas y correo**: `APP_STORE_URL`, `PLAY_STORE_URL` y `CONTACT_EMAIL` en `src/config.ts` son placeholders (`REEMPLAZAR`).
2. **La app tiene que estar en las tiendas** con el nombre Amiva y el ícono nuevo. La web dice "disponible".
3. **Dominio**: `SITE.url` es `https://amiva.modavidc.com` (en `src/config.ts`). Al desplegar, `DOMAIN=amiva.modavidc.com`. El registro DNS existe; revisar el proxy de Cloudflare (ver `docs/DEPLOYMENT.md`).
4. **Badges oficiales** de Apple y Google en `src/components/ui/StoreBadges.astro` (hoy son dibujados).

## Pendiente, no bloquea

- **AMIVA AI en la nube** (decidido en `.agents/product-brief.md`): la web ya lo describe con su transparencia (internet, proveedor externo, contexto enviado). Falta confirmar en la app el proveedor y qué contexto envía exactamente, para que `/privacy` y `/es/privacidad` lo nombren.
- **La web está en inglés (`/`) y español (`/es/`)**, pero la app solo tiene interfaz en español y el parser está probado sobre todo con exportaciones en español. Hay que traducir la app o avisar en la web en inglés que la interfaz es en español.
- Ayuda, FAQ, funciones, términos, cookies y contacto existen solo en español (`/es/...`). Las URLs viejas sin `/es` redirigen.

- Capturas reales de la app con un grupo de prueba (sin números reales) para reemplazar o acompañar las réplicas.
- Fecha real en `/changelog` cuando salga en las tiendas.
- Revisión legal de términos y privacidad.
- El ícono en alta (`docs/brand/amiva-icon-1024.png`) queda fuera de `public/`: es la fuente para generar otros tamaños, no se publica.
- Medir de nuevo el Slop Score en antiwebslop.com después de publicar.

## Lo que la app tiene que cumplir para que la web sea cierta

Repo `../grupero_app`. Detalle en `.agents/product-marketing.md`.

1. Renombrar a Amiva con el ícono nuevo.
2. Interfaz en inglés (la web principal está en inglés).
3. Crear el proyecto iOS y la Share Extension (para "compartir con Amiva" en iPhone).
4. AMIVA AI: aviso en la app cuando una función usa la nube, sin keys en el build (proxy propio o similar), y empaquetar las fuentes (`google_fonts` las descarga).
5. La analítica tiene que funcionar en modo avión (la web lo afirma).
6. Alinear textos internos: "purga", "Los Fijos / Chancletas" (no se calculan), "miembros" → "participantes".
