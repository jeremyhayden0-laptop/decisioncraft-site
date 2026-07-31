import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const cases = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cases' }),
  schema: z.object({
    title: z.string(),
    sector: z.string(),
    role: z.string(),
    status: z.enum(['complete', 'in-progress']).default('complete'),
    featured: z.boolean().default(false),
    order: z.number().default(50),
    summary: z.string().optional(),
    lookedAt: z.string(),
    found: z.string(),
    changed: z.string().optional(),
    metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    rung: z.string().optional(),
    order: z.number().default(50),
    blurb: z.string(),
    points: z.array(z.string()).default([]),
  }),
});

export const collections = { cases, services };
