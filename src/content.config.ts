import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Case studies live in src/content/work/en and src/content/work/es, with the same file names.
const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    client: z.string(),
    system: z.string(),
    summary: z.string(),
    order: z.number(),
    role: z.string(),
    team: z.string(),
    scope: z.string(),
    stack: z.string(),
    period: z.string().optional(),
    reference: z.object({ label: z.string(), url: z.string() }).optional(),
    cover: z.string(),
    coverAlt: z.string(),
  }),
});

export const collections = { work };
