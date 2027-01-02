import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { youtubeVideoId } from './lib/youtube';

const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string().min(1),
    seoTitle: z.string().min(1).optional(),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    series: z.enum(['episode', 'explainer', 'special', 'weekly']),
    cover: z.string().startsWith('/images/').optional(),
    coverAlt: z.string().min(1).optional(),
    releaseAt: z.iso.datetime({ offset: true }).optional(),
    video: z.url({ protocol: /^https$/ }).optional(),
    sources: z.array(z.object({ title: z.string().min(1), url: z.url({ protocol: /^https$/ }) })).default([]),
  }).refine(({ cover, coverAlt }) => Boolean(cover) === Boolean(coverAlt), {
    message: 'A cover image needs alt text.',
    path: ['coverAlt'],
  }).refine(({ video, releaseAt }) => !video || Boolean(releaseAt && youtubeVideoId(video)), {
    message: 'A video needs a YouTube watch link and a release time with an explicit UTC offset.',
    path: ['video'],
  }).refine(({ sources, releaseAt, video }) => sources.length > 0 || Boolean(releaseAt && !video), {
    message: 'Published articles need a source. Scheduled teasers can omit sources.',
    path: ['sources'],
  }),
});

export const collections = { blog };
