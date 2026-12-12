#!/usr/bin/env bash
# La infraestructura de producción no la edita un agente: Dockerfile*, docker-compose* y la config de Traefik.
# Los cambios ahí los hace una persona, a mano, y se revisan en un PR.
input=$(cat)
path=$(printf '%s' "$input" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
case "$(basename "$path")" in
  Dockerfile|Dockerfile.*|docker-compose*.yml|docker-compose*.yaml|traefik*.yml|traefik*.toml|.dockerignore)
    echo "No se edita la infraestructura de producción desde un agente ($path). Si hace falta un cambio, propónlo en el chat y lo hace una persona." >&2
    exit 2 ;;
esac
exit 0
