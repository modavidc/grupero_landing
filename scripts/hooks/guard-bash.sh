#!/usr/bin/env bash
# Bloquea comandos que rompen reglas del repo antes de que corran.
# El texto entre comillas y los heredocs se ignoran, así un mensaje de commit que menciona una regla no se bloquea.
exec node -e '
let raw = "";
process.stdin.on("data", (c) => (raw += c)).on("end", () => {
  let cmd = "";
  try { cmd = JSON.parse(raw).tool_input?.command ?? ""; } catch { process.exit(0); }
  const bare = cmd
    .replace(/<<-?\s*["\x27]?(\w+)["\x27]?[\s\S]*?\n\1\b/g, "")
    .replace(/"(?:[^"\\]|\\.)*"/g, "\"\"")
    .replace(/\x27[^\x27]*\x27/g, "\x27\x27");
  const rules = [
    [/git\s+(commit|push|merge|rebase)\b[^;&|]*\s--no-verify\b/, "Los hooks se quedan prendidos: quita la bandera que los salta y arregla lo que reportan."],
    [/\b(cat|less|more|head|tail|bat|sed|awk)\s[^|;&]*\.env(\.[A-Za-z]+)*(\s|$)/, "Nunca imprimas un archivo .env. Lista solo los nombres: grep -oE \"^[A-Z_]+=\" <archivo>."],
    [/docker-compose\.prod|docker(-compose)?\s[^;&|]*\b(push|prod)\b/, "No se despliega desde un agente ni se toca la config de producción."],
    [/(sed\s+-i|perl\s+-p?i|\btee\b|>{1,2})[^;&|]*\b(Dockerfile|docker-compose[\w.-]*\.ya?ml|\.dockerignore)\b/, "No se edita la infraestructura de producción desde un agente: Dockerfile*, docker-compose*."],
  ];
  for (const [re, msg] of rules) if (re.test(bare)) { console.error(msg); process.exit(2); }
});
'
