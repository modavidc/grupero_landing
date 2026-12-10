#!/usr/bin/env node
// Falla si src/ contiene afirmaciones prohibidas (IA, precios, ratings, testimonios ficticios).
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SRC = join(ROOT, 'src');
const EXT = /\.(astro|ts|js|mjs|md|mdx|css|json|html)$/;

const RULES = [
  { name: 'IA', re: /(?<![\p{L}\d_-])IA(?![\p{L}\d_-])/u },
  { name: 'inteligencia artificial', re: /inteligencia\s+artificial/i },
  { name: 'OpenAI', re: /open\s*ai/i },
  { name: 'Ask AI', re: /ask\s+ai/i },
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
