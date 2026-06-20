import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  // Use the glob loader to load all Markdown files in src/content/projects/
  loader: glob({ pattern: '**/[^_]*.md', base: "./src/content/projects" }),
  schema: z.object({
    title: z.string(),
    tagline: z.string(),
    category: z.string(),
    tech: z.array(z.string()),
    timeframe: z.string(),
    role: z.string(),
    link: z.string().optional(),
    summary: z.string(),
    keyResults: z.array(z.string()).optional(),
    featured: z.boolean().optional().default(false),
    order: z.number().optional().default(99),
  })
});

export const collections = {
  projects: projects,
};
