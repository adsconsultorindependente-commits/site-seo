import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: ({ image }) =>
    z.object({
      title: z.string().min(10),
      seoTitle: z.string().min(10).max(75),
      description: z.string().min(40).max(165),
      intro: z.string().min(30),
      category: z.enum([
        'terror',
        'suspense-e-misterio',
        'ficcao-cientifica',
        'finais-explicados',
        'ordem-cronologica',
      ]),
      format: z.enum([
        'final-explicado',
        'guia-cronologico',
        'analise',
        'curiosidades',
        'recomendacoes',
      ]),
      mediaType: z.enum(['filme', 'serie']),
      author: z.string().default('Redação Demonstrativa'),
      publishedAt: z.coerce.date(),
      updatedAt: z.coerce.date().optional(),
      coverImage: image(),
      coverAlt: z.string().min(15),
      featured: z.boolean().default(false),
      isExample: z.boolean().default(true),
      readingMinutes: z.number().int().positive().default(6),
      relatedSlugs: z.array(z.string()).default([]),
      sources: z
        .array(
          z.object({
            label: z.string(),
            note: z.string().optional(),
          }),
        )
        .default([]),
    }),
});

export const collections = { artigos };
