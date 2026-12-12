#!/usr/bin/env node
// Revisa que cada enlace interno de dist/ apunte a una página o archivo que existe, y que cada #ancla exista.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const DIST = new URL('../dist/', import.meta.url).pathname;
if (!existsSync(DIST)) { console.error('No existe dist/. Corre npm run build primero.'); process.exit(1); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(DIST).filter((p) => p.endsWith('.html'));

const resolveFile = (path) => {
    const clean = decodeURIComponent(path.replace(/\/$/, ''));
    for (const c of [join(DIST, clean, 'index.html'), join(DIST, `${clean}.html`), join(DIST, clean)]) {
        if (existsSync(c) && statSync(c).isFile()) return c;
    }
    return null;
};
const idsCache = new Map();
const idsOf = (file) => {
    if (!idsCache.has(file)) idsCache.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
    return idsCache.get(file);
};

const errors = [];
let checked = 0;
for (const page of pages) {
    const html = readFileSync(page, 'utf8');
    for (const [, href] of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
        if (!href.startsWith('/') && !href.startsWith('#')) continue;
        if (href.startsWith('//')) continue;
        checked++;
        const [withQuery, hash] = href.split('#');
        const path = withQuery.split('?')[0]; // ?v=2 en favicons: se ignora la query
        const target = path === '' ? page : resolveFile(path || '/');
        if (!target) { errors.push(`${relative(DIST, page)} → ${href} (no existe)`); continue; }
        if (hash && target.endsWith('.html') && !idsOf(target).has(hash)) errors.push(`${relative(DIST, page)} → ${href} (falta #${hash})`);
    }
}
if (errors.length) { console.error(`check-links: ${errors.length} enlace(s) roto(s) de ${checked}:\n` + errors.join('\n')); process.exit(1); }
console.log(`check-links: OK (${checked} enlaces internos en ${pages.length} páginas)`);
