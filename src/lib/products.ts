import { db } from '../db';
import { products } from '../db/schema';
import { eq } from 'drizzle-orm';
import type { Product } from '../db/schema';

export async function getProducts(category?: string): Promise<Product[]> {
  if (category) {
    return db.select().from(products).where(eq(products.category, category.toLowerCase()));
  }
  return db.select().from(products);
}

export async function getFeaturedProducts(limit = 6): Promise<Product[]> {
  return db.select().from(products).limit(limit);
}

export async function getCategories(): Promise<string[]> {
  const rows = await db.selectDistinct({ category: products.category }).from(products);
  return rows.map(r => r.category);
}
