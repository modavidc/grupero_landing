#!/usr/bin/env bash
# Evita que se acumulen .md sueltos: los planes, mocks y auditorías van en el commit o el PR, no en el repo.
input=$(cat)
path=$(printf '%s' "$input" | sed -n 's/.*"file_path"[[:space:]]*:[[:space:]]*"\([^"]*\)".*/\1/p' | head -1)
root=$(git rev-parse --show-toplevel 2>/dev/null) || exit 0
case "$path" in "$root"/*) ;; *) exit 0 ;; esac
rel=${path#"$root"/}
case "$rel" in *.md|*.mdx) ;; *) exit 0 ;; esac
[ -e "$path" ] && exit 0
case "$rel" in
  CLAUDE.md|AGENTS.md|README.md|DESIGN.md|docs/*|.agents/*|.claude/skills/*|src/content/*) exit 0 ;;
esac
echo "Un .md nuevo va en docs/ (decisiones, runbooks) o en .agents/. Planes, auditorías y capturas van en el commit o el PR." >&2
exit 2
