import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    series: z.enum(['episode', 'explainer', 'weekly']),
    cover: z.string().startsWith('/images/').optional(),
    coverAlt: z.string().min(1).optional(),
    video: z.url().optional(),
    sources: z.array(z.object({ title: z.string().min(1), url: z.url() })).min(1),
  }).refine(({ cover, coverAlt }) => Boolean(cover) === Boolean(coverAlt), {
    message: 'A cover image needs alt text.',
    path: ['coverAlt'],
  }),
});

export const collections = { blog };
