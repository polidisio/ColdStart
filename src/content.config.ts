import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    slug: z.string(),
    summary: z.string(),
    status: z.enum(['activo', 'en desarrollo', 'archivado']),
    platform: z.string(),
    repoUrl: z.string().url().optional(),
    appStoreUrl: z.string().url().optional(),
    websiteUrl: z.string().url().optional(),
    privacyUrl: z.string().url().optional(),
    icon: z.string().optional(),
    cover: z.string().optional(),
    order: z.number().int().default(0),
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    project: reference('projects'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    cover: z.string().optional(),
    lang: z.enum(['es', 'en']).default('es'),
    // Id del artículo original cuando esta es su traducción (empareja ES/EN en listados)
    translationOf: z.string().optional(),
  }),
});

export const collections = { projects, posts };
