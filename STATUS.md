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

## Lo que la app tiene que cumplir antes de desplegar esta web

Decisión del 2026-12-12: sin MVP, la v1 sale con el mapa completo. La web ya lo describe, así que **no se despliega hasta que todo esto exista en la app** (repo `../grupero_app`). ✅ existe hoy · 🟡 a medias · ❌ falta.

**Marca e idioma**
- 🟡 Nombre e ícono AMIVA (rama `feat/rediseno-inicio-amiva`).
- ❌ Proyecto iOS y Share Extension ("compartir con AMIVA" en iPhone).
- ❌ Interfaz en inglés (la web en inglés avisa por ahora que la app está en español).

**Participación**
- ✅ Ranking, quién inicia, menciones, tiempo de respuesta, detalle por persona.
- ❌ Tendencia de cada persona en el tiempo.

**Compromiso**
- ✅ Semáforo con umbrales 14 / 30 días, alertas de silencio, comparación entre análisis.
- ❌ Comparar dos períodos cualesquiera.

**Actividades**
- 🟡 Eventos con confirmaciones; preguntas que se repiten ✅.
- ❌ Estado del evento: propuesto, confirmado o pasado.
- ❌ Línea de tiempo, anuncios, compromisos y temas.

**Salud**
- ✅ Puntaje 0–100, mapa de calor, tono, cambio desde el último análisis.
- ❌ Explicación del puntaje en la app (activos, callados, participación).

**Varias comunidades**
- ✅ Persona en varios grupos y quién se mudó de grupo.

**AMIVA AI** (diseño en `../grupero_app/docs/internals/ia.md`)
- ❌ Gemini vía Firebase AI Logic con App Check; sacar OpenAI y la clave del APK.
- ❌ Permiso la primera vez, revocable en Ajustes; alias en vez de nombres; sin texto de mensajes.
- ❌ Herramientas: resumen, por qué bajó la participación, comparar grupos, recomendaciones, informe.
- ❌ Respuestas con medido / interpretación / sugerencia y "Generado con IA".

**Transversal**
- ❌ Cada hallazgo lleva al mensaje del que salió (eventos, alertas, preguntas).
- 🟡 Período cubierto por el análisis visible en el grupo.
- ✅ Analítica en modo avión, sin cuenta.
