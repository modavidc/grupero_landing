// Único lugar para los enlaces que cambian. Reemplaza los valores marcados antes de publicar.

/** Formulario para anotarse a la beta (Google Forms, Tally, etc.). Sin backend propio. */
export const BETA_SIGNUP_URL = 'https://forms.gle/REEMPLAZAR-FORMULARIO-BETA';

/** Correo de contacto. Se usa en mailto: y en las páginas legales. */
export const CONTACT_EMAIL = 'REEMPLAZAR@correo.com';

/** Cupos que buscamos en la beta cerrada. Es una meta, no una métrica. */
export const BETA_SEATS = 20;

export const SITE = {
    name: 'Grupero',
    url: 'https://grupero.modavidc.com',
    maker: 'Moisés Cedeño',
    makerUrl: 'https://modavidc.com',
    version: '0.1.0',
} as const;

export const mailto = (subject: string) =>
    `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`;
