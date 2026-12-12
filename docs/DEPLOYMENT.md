# Guía de despliegue: landing de Amiva

## Stack

- **Framework:** Astro 5.x
- **Node.js:** 22+ (requerido por Astro)
- **Docker:** Multi-stage build
- **Proxy:** Traefik
- **Server:** Saiynas

## Desarrollo Local

```bash
# Con Docker
docker-compose -f docker-compose.dev.yml up -d

# Sin Docker
npm install
npm run dev
```

Acceder en: `http://localhost:4321`

## Producción

> Camino recomendado: GitHub → Actions → **Deploy** → Run workflow, desde `main`. Corre el CI, entra por SSH y hace los pasos de "Actualizar" de abajo, y al final comprueba que la web responde. Los secretos y variables que necesita están al inicio de `.github/workflows/deploy.yml`. Lo de abajo queda como camino manual.

### Primer Deploy

```bash
# En el servidor
cd /home/modavidc
git clone https://github.com/modavidc/amiva_landing.git
cd grupero_landing

# Configurar dominio
cp .env.example .env
# Editar DOMAIN si es necesario

# Crear red (si no existe)
docker network create web 2>/dev/null || true

# Desplegar
docker-compose -f docker-compose.prod.yml up -d --build
```

### Actualizar

```bash
cd /path/to/grupero_landing
git pull
docker-compose -f docker-compose.prod.yml up -d --build
```

### Forzar reconstrucción completa

```bash
docker-compose -f docker-compose.prod.yml down
docker-compose -f docker-compose.prod.yml up -d --build --force-recreate
```

### Reconstruir sin caché (para cambios de Node.js)

```bash
docker-compose -f docker-compose.prod.yml build --no-cache
docker-compose -f docker-compose.prod.yml up -d
```

## Verificar Deployment

```bash
# Estado del contenedor
docker-compose -f docker-compose.prod.yml ps

# Logs
docker-compose -f docker-compose.prod.yml logs -f

# Ver imagen creada
docker images | grep grupero
```

## URLs

- **Producción:** https://amiva.modavidc.com
- **Repositorio:** https://github.com/modavidc/amiva_landing

## Traefik Labels

El `docker-compose.prod.yml` configura:

- Router HTTPS en entrypoint `websecure`
- Certificado SSL con Let's Encrypt (`http-resolv`)
- Router HTTP con middleware de redirección (requiere config global de Traefik)

## Pendientes

- [ ] Configurar redirección HTTP→HTTPS global en Traefik

## DNS (Cloudflare)

`amiva.modavidc.com` apunta al mismo servidor que `grupero.modavidc.com` (registro A, mismo destino).
Traefik saca el certificado con Let's Encrypt validando por el puerto 80 (`certresolver=http-resolv`).
- Con el proxy de Cloudflare apagado (nube gris), funciona igual que grupero.
- Con el proxy prendido (nube naranja), el modo SSL de la zona tiene que ser **Full** o **Full (strict)**. Con **Flexible** la web entra en un bucle de redirecciones.
