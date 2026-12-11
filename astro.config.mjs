// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE } from './src/config.ts';

// https://astro.build/config
export default defineConfig({
    // El dominio se cambia solo en src/config.ts.
    site: SITE.url,
    integrations: [sitemap()],
});
