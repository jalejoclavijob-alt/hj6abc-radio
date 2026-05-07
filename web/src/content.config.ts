import { defineCollection, z } from 'astro:content'

const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    category: z.enum(['HF & Antenas', 'Modos Digitales DMR', 'VHF & Emergencias', 'Regulatorio', 'Equipos']),
    tags: z.array(z.string()).default([]),
    readingTime: z.number().int().positive(),  // minutos
    draft: z.boolean().default(false),
    ogImage: z.string().optional(),
    featured: z.boolean().default(false),
  }),
})

export const collections = { blog }
