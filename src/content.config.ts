import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const ayuda = defineCollection({
    loader: glob({ pattern: '*.md', base: './src/content/ayuda' }),
    schema: z.object({
        title: z.string(),
        description: z.string(),
        order: z.number(),
        icon: z.string(),
    }),
});

export const collections = { ayuda };
