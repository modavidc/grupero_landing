// Único lugar para los enlaces que cambian. Reemplaza los valores marcados antes de publicar.

/** Ficha de Amiva en la App Store (iPhone). */
export const APP_STORE_URL = 'https://apps.apple.com/app/REEMPLAZAR-ID-APP-STORE';

/** Ficha de Amiva en Google Play (Android). */
export const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=REEMPLAZAR.ID.ANDROID';

/** Correo de contacto. Se usa en mailto: y en las páginas legales. */
export const CONTACT_EMAIL = 'REEMPLAZAR@correo.com';

export const SITE = {
    name: 'Amiva',
    url: 'https://grupero.modavidc.com',
    maker: 'Moisés Cedeño',
    makerUrl: 'https://modavidc.com',
    version: '0.1.0',
} as const;

export const mailto = (subject: string) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
