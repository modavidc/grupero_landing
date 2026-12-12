// Idiomas del sitio. Inglés en la raíz (/), español en /es/.
export const LANGS = ['en', 'es'] as const;
export type Lang = (typeof LANGS)[number];
export const DEFAULT_LANG: Lang = 'en';

export function langFromUrl(url: URL): Lang {
    return url.pathname === '/es' || url.pathname.startsWith('/es/') ? 'es' : 'en';
}

/** Ruta de una página en un idioma. `path` siempre sin prefijo de idioma: '/', '/#features', '/privacy'. */
export function localePath(lang: Lang, path: string): string {
    if (lang === 'en') return path;
    return path === '/' ? '/es/' : `/es${path}`;
}

/** Páginas que existen en los dos idiomas, para el selector y hreflang. */
export const PAGE_PAIRS: { en: string; es: string }[] = [
    { en: '/', es: '/es/' },
    { en: '/privacy', es: '/es/privacidad' },
];

export function alternateFor(pathname: string): { en?: string; es?: string } {
    const clean = pathname.replace(/\/$/, '') || '/';
    const norm = (p: string) => p.replace(/\/$/, '') || '/';
    return PAGE_PAIRS.find((p) => norm(p.en) === clean || norm(p.es) === clean) ?? {};
}

export const ui = {
    en: {
        skip: 'Skip to content',
        nav: [
            { href: '/#features', label: 'Features' },
            { href: '/#ai', label: 'AMIVA AI' },
            { href: '/#privacy', label: 'Privacy' },
            { href: '/#use-cases', label: 'Use cases' },
        ],
        navLabel: 'Main',
        navMobileLabel: 'Main (mobile)',
        download: 'Download AMIVA',
        ctaHref: '/#download',
        openMenu: 'Open menu',
        home: 'AMIVA, home',
        tagline: 'Community intelligence for WhatsApp groups. Local-first analytics, optional cloud AI.',
        cols: [
            { title: 'Product', links: [
                { href: '/#features', label: 'Features' },
                { href: '/#ai', label: 'AMIVA AI' },
                { href: '/#how-it-works', label: 'How it works' },
            ] },
            { title: 'Help', links: [
                { href: '/es/ayuda/importar-chat', label: 'How to export a chat (Spanish)' },
                { href: '/es/faq', label: 'FAQ (Spanish)' },
                { href: '/es/contacto', label: 'Contact' },
            ] },
            { title: 'Legal', links: [
                { href: '/privacy', label: 'Privacy' },
                { href: '/es/terminos', label: 'Terms (Spanish)' },
            ] },
        ],
        madeBy: 'Made by',
        marks: 'App Store is a trademark of Apple Inc. Google Play is a trademark of Google LLC. WhatsApp is a trademark of WhatsApp LLC. AMIVA is not affiliated with any of them.',
        langSwitch: { label: 'Español', title: 'Ver en español' },
        badges: { apple: ['Download on the', 'App Store'], google: ['Get it on', 'Google Play'], label: 'Download AMIVA' },
        illustration: 'Illustration with fictional data.',
    },
    es: {
        skip: 'Saltar al contenido',
        nav: [
            { href: '/es/#funciones', label: 'Funciones' },
            { href: '/es/#ia', label: 'AMIVA AI' },
            { href: '/es/#privacidad', label: 'Privacidad' },
            { href: '/es/#comunidades', label: 'Para quién' },
        ],
        navLabel: 'Principal',
        navMobileLabel: 'Principal (móvil)',
        download: 'Descargar AMIVA',
        ctaHref: '/es/#descargar',
        openMenu: 'Abrir menú',
        home: 'AMIVA, inicio',
        tagline: 'Inteligencia comunitaria para grupos de WhatsApp. Analítica local primero, IA opcional en la nube.',
        cols: [
            { title: 'Producto', links: [
                { href: '/es/#funciones', label: 'Funciones' },
                { href: '/es/features', label: 'Todo lo que calcula' },
                { href: '/es/changelog', label: 'Novedades' },
            ] },
            { title: 'Ayuda', links: [
                { href: '/es/ayuda', label: 'Centro de ayuda' },
                { href: '/es/faq', label: 'Preguntas frecuentes' },
                { href: '/es/ayuda/importar-chat', label: 'Cómo exportar un chat' },
                { href: '/es/contacto', label: 'Contacto' },
            ] },
            { title: 'Legal', links: [
                { href: '/es/privacidad', label: 'Privacidad' },
                { href: '/es/terminos', label: 'Términos' },
                { href: '/es/cookies', label: 'Cookies' },
            ] },
        ],
        madeBy: 'Hecho por',
        marks: 'App Store es una marca de Apple Inc. Google Play es una marca de Google LLC. WhatsApp es una marca de WhatsApp LLC. AMIVA no está afiliado a ninguna de ellas.',
        langSwitch: { label: 'English', title: 'View in English' },
        badges: { apple: ['Descárgala en la', 'App Store'], google: ['Disponible en', 'Google Play'], label: 'Descarga AMIVA' },
        illustration: 'Ilustración con datos ficticios.',
    },
} as const;
