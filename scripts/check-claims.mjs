#!/usr/bin/env node
// Falla si src/ contiene afirmaciones prohibidas (privacidad absoluta, precios, ratings, testimonios ficticios).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SRC = join(ROOT, 'src');
const EXT = /\.(astro|ts|js|mjs|md|mdx|css|json|html)$/;

const RULES = [
  // Privacidad: AMIVA AI usa la nube, así que no se puede afirmar que todo es local (ver .agents/product-brief.md).
  { name: 'todo local (absoluto)', re: /nunca\s+salen?\s+de\s+tu\s+tel[eé]fono|100\s?%\s*(local|offline)|sin\s+servidores|never\s+leave[s]?\s+your\s+(phone|device)|100\s?%\s*(local|offline|on-device)/i },
  { name: 'precio ($n)', re: /\$\s?[0-9]/ },
  { name: 'rating de Play Store', re: /play\s*store[^\n]{0,40}?(\d[.,]\d|rating|estrellas|★)|(\d[.,]\d|rating|★)[^\n]{0,40}?play\s*store/i },
  { name: 'estrella ★', re: /[★☆]/ },
  { name: 'testimonio ficticio', re: /\b(Roberto M\.|Claudia P\.|Javier V\.)/ },
];

function walk(dir) {
  return readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : EXT.test(p) ? [p] : [];
  });
}

const hits = [];
for (const file of walk(SRC)) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, i) => {
    for (const { name, re } of RULES) {
      if (re.test(line)) hits.push(`${relative(ROOT, file)}:${i + 1}  [${name}]  ${line.trim().slice(0, 120)}`);
    }
  });
}

if (hits.length) {
  console.error(`check-claims: ${hits.length} coincidencia(s) prohibida(s):\n` + hits.join('\n'));
  process.exit(1);
}
console.log('check-claims: OK');
