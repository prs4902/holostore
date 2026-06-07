import type { APIRoute } from 'astro';
import { addProductSchema } from '../../../lib/product-validation';
import { insertProduct } from '../../../db/queries';

export const prerender = false;

export const POST: APIRoute = async ({ request, locals }) => {
  // Admin guard — middleware already blocks non-admin from /admin,
  // but API routes under /api/admin need explicit check
  const user = locals.user;
  if (!user || user.role !== 'admin') {
    return new Response(
      JSON.stringify({ error: 'Forbidden' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await request.json();
    const parsed = addProductSchema.safeParse(body);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: parsed.error.errors[0].message }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { title, price, description, category, imageUrl, stock } = parsed.data;

    const product = await insertProduct({
      title,
      price: price.toFixed(2),
      description,
      category,
      imageUrl: imageUrl || null,
      stock,
    });

    return new Response(
      JSON.stringify({ product }),
      { status: 201, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Add product error:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
