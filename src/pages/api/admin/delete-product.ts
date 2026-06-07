import type { APIRoute } from 'astro';
import { deleteProduct, getProductById } from '../../../db/queries';

export const prerender = false;

export const DELETE: APIRoute = async ({ request, locals }) => {
  const user = locals.user;
  if (!user || user.role !== 'admin') {
    return new Response(
      JSON.stringify({ error: 'Forbidden' }),
      { status: 403, headers: { 'Content-Type': 'application/json' } }
    );
  }

  try {
    const body = await request.json().catch(() => ({}));
    const idRaw = body?.id;
    const id = typeof idRaw === 'number' ? idRaw : parseInt(String(idRaw ?? ''), 10);

    if (!Number.isInteger(id) || id <= 0) {
      return new Response(
        JSON.stringify({ error: 'Invalid product id' }),
        { status: 400, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const existing = await getProductById(id);
    if (!existing) {
      return new Response(
        JSON.stringify({ error: 'Product not found' }),
        { status: 404, headers: { 'Content-Type': 'application/json' } }
      );
    }

    const deleted = await deleteProduct(id);

    return new Response(
      JSON.stringify({ product: deleted }),
      { status: 200, headers: { 'Content-Type': 'application/json' } }
    );
  } catch (err) {
    console.error('Delete product error:', err);
    return new Response(
      JSON.stringify({ error: 'Internal server error' }),
      { status: 500, headers: { 'Content-Type': 'application/json' } }
    );
  }
};
