// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';

// Las páginas en español vivían en la raíz hasta que la web pasó a inglés (/) y español (/es/).
const moved = ['features', 'faq', 'contacto', 'changelog', 'privacidad', 'terminos', 'cookies', 'ayuda'];
const helpSlugs = ['analisis-estadisticas', 'cuenta-suscripcion', 'errores-comunes', 'eventos-convocatorias', 'exportar-compartir', 'grupos-deportivos', 'importar-chat', 'primeros-pasos', 'privacidad-seguridad'];

// https://astro.build/config
export default defineConfig({
    // El dominio se cambia solo en src/config.ts.
    site: SITE.url,
    i18n: {
        defaultLocale: 'en',
        locales: ['en', 'es'],
        routing: { prefixDefaultLocale: false },
    },
    redirects: Object.fromEntries([
        ...moved.map((p) => [`/${p}`, `/es/${p}`]),
        ...helpSlugs.map((s) => [`/ayuda/${s}`, `/es/ayuda/${s}`]),
    ]),
    integrations: [sitemap({ i18n: { defaultLocale: 'en', locales: { en: 'en', es: 'es' } } })],
});
