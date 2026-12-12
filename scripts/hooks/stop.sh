#!/usr/bin/env bash
# Al terminar el turno: si hay cambios, corre el check de claims y el build. Si falla, bloquea el Stop (exit 2).
# Es de solo lectura: el agente hace la corrección, así que un turno que no editó nada no paga el build.
input=$(cat)
printf '%s' "$input" | grep -q '"stop_hook_active"[[:space:]]*:[[:space:]]*true' && exit 0
cd "$CLAUDE_PROJECT_DIR" || exit 0
[ -n "$(git status --porcelain -- src public astro.config.mjs package.json 2>/dev/null)" ] || exit 0
command -v npm >/dev/null || exit 0
if ! out=$(node scripts/check-claims.mjs 2>&1); then
  printf 'check-claims falló. Corrige el copy (reglas en .agents/product-marketing.md):\n%s\n' "$out" >&2
  exit 2
fi
if ! out=$(npm run build 2>&1); then
  printf 'npm run build falló:\n%s\n' "$(printf '%s' "$out" | tail -40)" >&2
  exit 2
fi
exit 0
