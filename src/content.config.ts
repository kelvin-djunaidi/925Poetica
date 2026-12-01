import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const image = z.object({
  src: z.string(),
  alt: z.string().default(''),
  caption: z.string().optional(),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(999),
    year: z.string().optional(),
    location: z.string().optional(),
    summary: z.string().optional(),
    medium: z.string().optional(),
    credits: z.string().optional(),
    exhibition: z.string().optional(),
    documentationUrl: z.string().optional(),
    cover: z.string().optional(),
    gallery: z.array(image).default([]),
    draft: z.boolean().default(false),
  }),
});

export const researchCategories = [
  'Writings',
  'Encounters',
  'Experiments',
  'Field Notes',
  'Conversations',
] as const;

const research = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    order: z.number().default(999),
    categories: z.array(z.enum(researchCategories)).default([]),
    summary: z.string().optional(),
    meta: z.array(z.string()).default([]),
    doi: z.string().optional(),
    url: z.string().optional(),
    urlLabel: z.string().optional(),
    image: z.string().optional(),
    imageAlt: z.string().default(''),
    imageCaption: z.string().optional(),
    status: z.string().optional(),
    timeline: z.string().optional(),
    location: z.string().optional(),
    context: z.string().optional(),
    related: z
      .array(
        z.object({
          label: z.string(),
          title: z.string(),
          href: z.string(),
          note: z.string().optional(),
        }),
      )
      .default([]),
    draft: z.boolean().default(false),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({ title: z.string() }),
});

export const collections = { projects, research, pages };
