#!/usr/bin/env bash
# Corre astro check después de editar archivos de src/. Si falla, devuelve el error a Claude (exit 2).
input=$(cat)
file=$(printf '%s' "$input" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
case "$file" in
  */src/*) ;;
  *) exit 0 ;;
esac
cd "$CLAUDE_PROJECT_DIR" || exit 0
command -v npx >/dev/null || exit 0
out=$(npx --no-install astro check 2>&1)
if [ $? -ne 0 ]; then
  printf '%s\n' "$out" | tail -40 >&2
  exit 2
fi
exit 0
