import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    featured: z.boolean(),
    order: z.number().int(),
    category: z.enum(['AI & ML', 'Software']),
    video: z.string().optional(),
    github: z.string().url().optional(),
    live: z.string().url().optional(),
    tools: z.array(z.string()),
    problem: z.string().optional(),
    approach: z.string().optional(),
    role: z.string().optional(),
    result: z.string().optional(),
  }),
});

export const collections = { projects };
