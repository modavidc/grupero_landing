# Amiva: landing

Landing de Amiva (antes Grupero), una herramienta para entender y cuidar comunidades a través de sus conversaciones. Astro 6, sitio estático, desplegado con Docker y Traefik.

- Estado actual y lo que falta para publicar: [STATUS.md](./STATUS.md)
- Reglas del proyecto: [CLAUDE.md](./CLAUDE.md)
- Sistema de diseño: [DESIGN.md](./DESIGN.md)
- Voz y qué se puede afirmar: [.agents/product-marketing.md](./.agents/product-marketing.md)

## 🚀 Estructura del Proyecto

```text
/
├── public/
│   ├── images/          # Imágenes estáticas (ícono, OG)
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── home/        # Secciones de la home
│   │   ├── app/         # Réplicas de las pantallas de la app
│   │   ├── device/      # Marco de iPhone en CSS
│   │   └── ui/          # Botones, íconos, badges de tiendas
│   ├── content/         # Copy (home.ts, faq.ts) y ayuda en Markdown
│   ├── config.ts        # Links de tiendas, correo y URL del sitio
│   ├── styles/          # tokens.css, global.css, motion.css
│   ├── layouts/
│   └── pages/
├── scripts/             # check-claims.mjs, check-links.mjs
├── docker-compose.dev.yml    # Desarrollo local
├── docker-compose.prod.yml   # Producción con Traefik
├── Dockerfile                 # Build de producción
├── Dockerfile.dev             # Desarrollo con hot reload
├── .env.example               # Variables de entorno ejemplo
├── QUICK_START.md             # Guía rápida de despliegue
├── STATUS.md                  # Estado y pendientes para publicar
└── docs/                      # DEPLOY.md, learnings/
```

## 🧞 Commands

All commands are run from the root of the project, from a terminal:

| Command                   | Action                                           |
| :------------------------ | :----------------------------------------------- |
| `npm install`             | Installs dependencies                            |
| `npm run dev`             | Starts local dev server at `localhost:4321`      |
| `npm run build`           | Build your production site to `./dist/`          |
| `npm run preview`         | Preview your build locally, before deploying     |
| `npm run check`           | `astro check` + revisión de claims prohibidos    |
| `node scripts/check-links.mjs` | Revisa los enlaces internos de `dist/`      |
| `npm run astro ...`       | Run CLI commands like `astro add`, `astro check` |
| `npm run astro -- --help` | Get help using the Astro CLI                     |

## 🐳 Docker

### Desarrollo Local

Para desarrollo local con hot reload:

```bash
docker-compose -f docker-compose.dev.yml up
```

O en background:
```bash
docker-compose -f docker-compose.dev.yml up -d
```

Esto:
- Usa `Dockerfile.dev` para desarrollo
- Monta el código fuente como volumen para hot reload
- Expone el puerto 4321 en `localhost:4321`
- Crea una red local `web` automáticamente

La aplicación estará disponible en: `http://localhost:4321`

### Producción

Para producción con Traefik:

1. **Asegúrate de tener la red externa `web` creada** (si no existe):
   ```bash
   docker network create web
   ```

2. **Configura las variables de entorno**. Tienes dos opciones:

   **Opción A: Crear archivo `.env` (recomendado)**
   ```bash
   cp .env.example .env
   # Edita .env con tus valores (especialmente el DOMAIN)
   ```

   **Opción B: Exportar variables directamente**
   ```bash
   export DOMAIN=<dominio-de-amiva>
   export PORT=3000
   export SERVICE_PORT=3000
   ```

3. **Construye y ejecuta en producción**:
   ```bash
   # Docker Compose carga automáticamente el archivo .env si existe
   docker-compose -f docker-compose.prod.yml up -d --build

   # O especifica el archivo explícitamente
   docker-compose --env-file .env -f docker-compose.prod.yml up -d --build
   ```

4. **Verificar que esté corriendo**:
   ```bash
   docker-compose -f docker-compose.prod.yml ps
   docker-compose -f docker-compose.prod.yml logs -f
   ```

5. **Para detener**:
   ```bash
   docker-compose -f docker-compose.prod.yml down
   ```

**Notas importantes:**
- Usa `docker-compose.dev.yml` para desarrollo y `docker-compose.prod.yml` para producción
- Traefik detectará automáticamente el contenedor gracias a los labels
- El certificado SSL se generará automáticamente con Let's Encrypt
- Asegúrate de que el dominio apunte al servidor donde corre Traefik

## 📸 Dónde guardar imágenes

- **`public/images/`**: Imágenes estáticas (logos, hero, etc.)
  - Acceso directo: `/images/logo.png`
  - Se copian tal cual al build

- **`src/assets/`**: Imágenes que se optimizan automáticamente
  - Se importan en componentes
  - Astro las comprime y optimiza

**Recomendación**: Usa `public/images/` para la mayoría de imágenes.

## 🚀 Despliegue

**Para empezar rápido:** Ver [QUICK_START.md](./QUICK_START.md) - Método más sencillo

**Documentación completa:** Ver [docs/DEPLOY.md](./docs/DEPLOY.md) - Todas las opciones

**Resumen rápido:**
```bash
# En el servidor
git clone <repo> grupero-landing
cd grupero-landing
cp .env.example .env  # Edita DOMAIN
docker network create web  # Si no existe
docker-compose -f docker-compose.prod.yml up -d --build
```

## 📚 Documentación Adicional

- [QUICK_START.md](./QUICK_START.md) - Inicio rápido para despliegue
- [docs/DEPLOY.md](./docs/DEPLOY.md) - Guía completa de despliegue
- [STATUS.md](./STATUS.md) - Estado y pendientes para publicar
- [docs/learnings/](./docs/learnings/) - Aprendizajes por etapa
- [Astro Documentation](https://docs.astro.build) - Documentación oficial de Astro
