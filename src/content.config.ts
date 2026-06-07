import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const products = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/products" }),
  schema: z.object({
    title: z.string(),
    price: z.number(),
    description: z.string(),
    image: z.string().optional(),
    category: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  'products': products,
};

