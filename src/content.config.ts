import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const optionalText = z.preprocess((value) => value === '' || value === null ? undefined : value, z.string().optional());
const optionalUrl = z.preprocess((value) => value === '' || value === null ? undefined : value, z.string().url().optional());

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    featured: z.boolean().default(false),
    order: z.number(),
    category: z.enum(['AI & ML', 'Software']),
    video: optionalText,
    github: optionalUrl,
    live: optionalUrl,
    linkedin: optionalUrl,
    cover: optionalText,
    coverAlt: optionalText,
    tools: z.preprocess((value) => value == null ? [] : value, z.array(z.string())),
    problem: optionalText,
    approach: optionalText,
    role: optionalText,
    result: optionalText,
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: z.coerce.date(),
    status: z.enum(['draft', 'published']).default('draft'),
    cover: z.string().optional(),
    coverAlt: z.string().optional(),
    tags: z.preprocess((value) => value == null ? [] : value, z.array(z.string())),
    relatedProject: z.string().optional(),
  }),
});

export const collections = { projects, blog };
