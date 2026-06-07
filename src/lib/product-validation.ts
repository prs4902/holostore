import { z } from 'zod';

export const CATEGORIES = ['mens', 'womens', 'accessories', 'collections'] as const;
export type Category = (typeof CATEGORIES)[number];

export const addProductSchema = z.object({
  title: z.string().min(1, 'Title is required').max(200, 'Title is too long'),
  price: z.coerce.number().positive('Price must be greater than 0').max(99999, 'Price is too high'),
  description: z.string().min(1, 'Description is required').max(2000, 'Description is too long'),
  category: z.enum(CATEGORIES, { error: 'Select a valid category' }),
  imageUrl: z.string().url('Must be a valid URL').or(z.literal('')).optional(),
  stock: z.coerce.number().int('Stock must be a whole number').min(0, 'Stock cannot be negative').default(0),
});

export type AddProductInput = z.infer<typeof addProductSchema>;

export const editProductSchema = addProductSchema.extend({
  id: z.coerce.number().int().positive('Invalid product ID'),
});

export type EditProductInput = z.infer<typeof editProductSchema>;
