import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { articleSchema, caseSchema, seoSchema, serviceSchema } from './content/schema';

export const collections = {
  services: defineCollection({ loader: glob({ base: './src/content/services', pattern: '*.md' }), schema: serviceSchema }),
  seo: defineCollection({ loader: glob({ base: './src/content/seo', pattern: '*.md' }), schema: seoSchema }),
  articles: defineCollection({ loader: glob({ base: './src/content/articles', pattern: '*.md' }), schema: articleSchema }),
  cases: defineCollection({ loader: glob({ base: './src/content/cases', pattern: '*.md' }), schema: caseSchema }),
};
