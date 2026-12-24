import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const posts = defineCollection({
  // Every .md file in src/content/posts is a post. Files starting with "_" are ignored (drafts/templates).
  loader: glob({
    pattern: '**/[^_]*.md',
    base: './src/content/posts',
    // "2026-01-13-TidyFirst_part_1.md" -> "TidyFirst_part_1"
    generateId: ({ entry }) =>
      entry.replace(/\.md$/, '').split('/').pop()!.replace(/^\d{4}-\d{2}-\d{2}-/, ''),
  }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    layout: z.string().optional(), // left over from Jekyll; ignored
  }),
});

export const collections = { posts };
