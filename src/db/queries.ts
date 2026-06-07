import { db } from './index';
import { products } from './schema';
import { eq } from 'drizzle-orm';
import type { NewProduct } from './schema';

export async function insertProduct(data: NewProduct) {
  const [product] = await db.insert(products).values(data).returning();
  return product;
}

export async function getProductById(id: number) {
  const [product] = await db.select().from(products).where(eq(products.id, id));
  return product ?? null;
}

export async function updateProduct(id: number, data: Partial<Omit<NewProduct, 'id'>>) {
  const [product] = await db.update(products).set(data).where(eq(products.id, id)).returning();
  return product ?? null;
}

export async function deleteProduct(id: number) {
  const [deleted] = await db.delete(products).where(eq(products.id, id)).returning();
  return deleted ?? null;
}
