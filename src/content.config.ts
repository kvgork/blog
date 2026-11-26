import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string().trim()).default([]),
    draft: z.boolean().default(false),
  }),
});

// Standalone pages (About-style). `nav` adds a menu link; `draft` hides the page in production.
const pages = defineCollection({
  loader: glob({ pattern: '*.{md,mdx}', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    nav: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts, pages };
