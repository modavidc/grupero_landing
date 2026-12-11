import type { APIRoute } from 'astro';
import { SITE } from '../config';

// Se genera desde SITE.url para que el dominio viva en un solo lugar (src/config.ts).
export const GET: APIRoute = () =>
    new Response(`User-agent: *\nAllow: /\n\nSitemap: ${new URL('/sitemap-index.xml', SITE.url)}\n`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
