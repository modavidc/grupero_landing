# Amiva: landing

[![CI](https://github.com/modavidc/amiva_landing/actions/workflows/ci.yml/badge.svg)](https://github.com/modavidc/amiva_landing/actions/workflows/ci.yml)

Sitio web de [Amiva](https://amiva.modavidc.com), una app para entender y cuidar comunidades a través de sus conversaciones. Exportas el chat de un grupo de WhatsApp y en segundos ves quién participa, quién se está apagando y qué se organizó. Todo se calcula en el teléfono.

La app vive en otro repo, [`grupero_app`](https://github.com/modavidc/grupero_app). Este repo es solo la web.

## Stack

- [Astro 6](https://astro.build), sitio estático, sin frameworks de UI.
- Fuentes autoalojadas: Bricolage Grotesque y Atkinson Hyperlegible Next.
- Sin analytics, trackers ni cookies de terceros.
- Docker + Traefik en producción, con deploy desde GitHub Actions.

## Empezar

Requiere Node 22.12 o superior.

```bash
npm install
npm run dev        # http://localhost:4321
```

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor local con recarga |
| `npm run build` | Build de producción en `dist/` |
| `npm run preview` | Sirve el build para revisarlo antes de publicar |
| `npm run check` | `astro check` y revisión de afirmaciones prohibidas (IA, precios, beta, métricas inventadas) |
| `node scripts/check-links.mjs` | Revisa los enlaces internos de `dist/` (después del build) |
| `npx @lhci/cli@0.17 autorun` | Lighthouse con los umbrales de `lighthouserc.json` (después del build) |

## Estructura

```text
src/
├── components/
│   ├── home/        Secciones de la home
│   ├── app/         Réplicas de las pantallas de la app
│   ├── device/      Marco de iPhone en CSS
│   └── ui/          Botones, íconos, badges de tiendas
├── content/         Copy de la home y el FAQ (.ts) y centro de ayuda (.md)
├── config.ts        Dominio, links de las tiendas y correo de contacto
├── styles/          tokens.css, global.css, motion.css
├── layouts/
└── pages/
scripts/             check-claims, check-links y hooks de Claude Code
docs/                Despliegue, aprendizajes y el ícono en alta
```

Lo que cambia seguido está en un solo lugar: el dominio y los links en `src/config.ts`, el copy en `src/content/`, los colores y tamaños en `src/styles/tokens.css`.

## Cómo se trabaja

1. Rama nueva desde `main` y commits en [Conventional Commits](https://www.conventionalcommits.org/es/), en español.
2. PR contra `main` con la plantilla. El CI corre check, build y enlaces en cada push, y Lighthouse en cada PR.
3. Con el CI en verde, merge a `main`.
4. Deploy desde Actions → **Deploy** → Run workflow. Detalle en [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Reglas del contenido

La web solo afirma lo que la app hace hoy: nada de métricas, testimonios o IA inventados, sin precios, y la privacidad describe lo que la app hace de verdad. Las reglas completas están en [CLAUDE.md](./CLAUDE.md) y la voz en [.agents/product-marketing.md](./.agents/product-marketing.md).

## Documentación

- [STATUS.md](./STATUS.md): estado actual y lo que falta para publicar.
- [DESIGN.md](./DESIGN.md): sistema de diseño y reglas anti-slop.
- [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md): despliegue y DNS.
- [docs/learnings/](./docs/learnings/): aprendizajes por etapa.

Hecho por [modavidc](https://modavidc.com).
