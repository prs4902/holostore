import type { APIRoute } from 'astro';
import { editProductSchema } from '../../../lib/product-validation';
import { updateProduct, getProductById } from '../../../db/queries';

export const prerender = false;

export const PUT: APIRoute = async ({ request, locals }) => {
  const user = locals.user;
  if (!user || user.role !== 'admin') {
    return new Response(
      JSON.stringify({ error: 'Forbidden' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await request.json();
    const parsed = editProductSchema.safeParse(body);

    if (!parsed.success) {
      return new Response(
        JSON.stringify({ error: parsed.error.errors[0].message }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const { id, title, price, description, category, imageUrl, stock } = parsed.data;

    // Verify product exists
    const existing = await getProductById(id);
    if (!existing) {
      return new Response(
        JSON.stringify({ error: 'Product not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const product = await updateProduct(id, {
      title,
      price: price.toFixed(2),
      description,
      category,
      imageUrl: imageUrl || null,
      stock,
    });

    return new Response(
      JSON.stringify({ product }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Edit product error:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
