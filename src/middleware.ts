import { defineMiddleware } from 'astro:middleware';
import { verifyToken, parseCookies, AUTH_COOKIE } from './lib/auth';

export const onRequest = defineMiddleware(async (context, next) => {
  const { pathname } = context.url;

  // Parse the JWT from cookies
  const cookies = parseCookies(context.request.headers.get('cookie'));
  const token = cookies[AUTH_COOKIE];

  if (token) {
    const payload = await verifyToken(token);
    if (payload) {
      context.locals.user = {
        id: payload.userId,
        email: payload.email,
        role: payload.role,
      };
    }
  }

  // Protect /profile — require authenticated user
  if (pathname.startsWith('/profile')) {
    if (!context.locals.user) {
      return context.redirect('/login');
    }
  }

  // Protect /api/user routes — require authenticated user (return 401 JSON, not redirect)
  if (pathname.startsWith('/api/user')) {
    if (!context.locals.user) {
      return new Response(
        JSON.stringify({ error: 'Authentication required' }),
        { status: 401, headers: { 'Content-Type': 'application/json' } }
      );
    }
  }

  // Protect /admin and /api/admin routes — require authenticated admin
  if (pathname.startsWith('/admin') || pathname.startsWith('/api/admin')) {
    if (!context.locals.user) {
      return context.redirect('/login');
    }
    if (context.locals.user.role !== 'admin') {
      return context.redirect('/');
    }
  }

  return next();
});
