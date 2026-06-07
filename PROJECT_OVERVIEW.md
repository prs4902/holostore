# HoloStore Astro E-commerce Project Overview

## Project Summary

This repository is a full-stack e-commerce storefront built with **Astro 6**, **React 19**, **Tailwind CSS 4**, and **PostgreSQL**. It includes customer-facing pages, dynamic category/product routes, cart state management, user authentication, profile management, and an admin dashboard for product CRUD.

## Tech Stack

- **Framework**: Astro 6
- **UI Library**: React 19
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **ORM**: Drizzle ORM
- **Database Driver**: `postgres`
- **Validation**: Zod
- **Authentication**: JWT via `jose`
- **State Management**: Nanostores with persistent client-side cart state
- **Runtime Adapter**: `@astrojs/node` standalone mode

## Project Structure

- `astro.config.mjs` - Astro config with React integration, Tailwind plugin, and Node adapter.
- `package.json` - Scripts, dependencies, and engine requirement.
- `.env` - Database connection and JWT secret.
- `drizzle.config.ts` - Drizzle migration/config file.
- `seed.ts` - Database seed script for initial product data.
- `src/` - Main application source.

### Key Directories

- `src/pages/` - Astro page routes.
- `src/components/ui/` - React and Astro UI components.
- `src/db/` - Database connector, schema, and query helpers.
- `src/lib/` - Shared utilities, auth, validation, and product helpers.
- `src/store/` - Nanostores cart state.
- `src/layouts/` - Main layout shell and page wrapper.
- `src/styles/` - global styles.
- `src/content/products/` - product markdown files for content (static content folder present).

## Important Files

- `package.json`
- `astro.config.mjs`
- `drizzle.config.ts`
- `seed.ts`
- `src/middleware.ts`
- `src/db/schema.ts`
- `src/db/index.ts`
- `src/db/queries.ts`
- `src/lib/auth.ts`
- `src/lib/validation.ts`
- `src/lib/product-validation.ts`
- `src/lib/products.ts`
- `src/layouts/MainLayout.astro`

## Database Schema

### `products`
- `id` (serial primary key)
- `title` (text)
- `price` (numeric precision 10 scale 2)
- `description` (text)
- `category` (text, normalized lowercase categories: `mens`, `womens`, `accessories`)
- `image_url` (text)
- `stock` (integer)

### `users`
- `id` (serial primary key)
- `email` (text, unique)
- `password_hash` (text)
- `role` (enum `user` | `admin`)
- `created_at` (timestamp with timezone)

## Authentication & Middleware

- JWT is created and verified in `src/lib/auth.ts`.
- Tokens are stored in an HTTP-only cookie named `holo_token`.
- Passwords are hashed with Node's `scrypt`.
- `src/middleware.ts`:
  - parses cookies and verifies JWT
  - attaches `context.locals.user`
  - protects `/profile` routes
  - protects `/api/user` routes with JSON 401 responses
  - protects `/admin` and `/api/admin` routes, redirecting unauthorized users

## API Endpoints

### Auth
- `POST /api/auth/login` - login with email/password
- `POST /api/auth/register` - signup and auto-login
- `POST /api/auth/logout` - clear auth cookie

### User
- `POST /api/user/change-password` - authenticated password update

### Admin
- `POST /api/admin/add-product` - add new product
- `PUT /api/admin/edit-product` - update product
- `DELETE /api/admin/delete-product` - remove product

## Pages and Routes

### Public pages
- `/` - home page with featured products
- `/login` - login/register page
- `/collections/all` - all products grid
- `/category/[category]` - category-specific browsing
- `/product/[id]` - product detail page

### User pages
- `/profile` - user profile dashboard

### Admin pages
- `/admin/dashboard` - admin product inventory and metrics
- `/admin/add-product` - add new product form
- `/admin/edit-product/[id]` - edit product form

## UI Components

Major UI components include:
- `ProductCard` - product listing card with add-to-cart button
- `ProductDetail` - product detail panel
- `AddToCartButton` - cart interaction
- `ProductForm` - admin add/edit product form
- `AuthForm` - login/register form with animations
- `CartBadge` and `CartDrawer` - persistent shopping cart UI
- `ProfileDashboard` - user account overview
- `LogoutButton`, `ThemeToggle`, `Toaster`, and modal components

## Cart State

- `src/store/cartStore.ts` uses `nanostores` and `@nanostores/persistent`.
- Cart state persists in the browser storage under key `cart`.
- Derived values compute total item count and total price.

## Data Seeding

- `seed.ts` inserts sample products into the `products` table.
- It first clears existing products and then inserts a catalog of `mens`, `womens`, and `accessories` products.
- Run with:
  ```bash
  npm run db:seed
  ```

## Run and Build

### Requirements
- Node.js `>=22.12.0`
- PostgreSQL running and accessible

### Setup
1. Install packages:
   ```bash
   npm install
   ```
2. Configure `.env`:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/HOLOSTORE"
   JWT_SECRET="your-jwt-secret"
   ```
3. Initialize DB schema:
   ```bash
   npm run db:generate
   npm run db:push
   npm run db:seed
   ```
4. Start dev server:
   ```bash
   npm run dev
   ```

### Other scripts
- `npm run build` - production build
- `npm run preview` - preview production build locally
- `npm run db:generate` - generate Drizzle migrations
- `npm run db:push` - sync schema to database
- `npm run db:seed` - seed database data

## Notes

- The project uses server-rendered Astro pages with interactive React components loaded on demand (`client:load`, `client:visible`).
- `MainLayout.astro` provides the site shell, nav, theme JS, cart drawer, and mobile menu.
- Admin API routes include explicit role checks even though middleware protects the routes.
- The app has a futuristic "HoloStore" design theme with glassmorphism.

## Summary

This project is a full-stack Astro e-commerce demo that supports:
- product browsing
- category filtering
- product detail pages
- persistent cart
- user auth + profile
- admin product management
- PostgreSQL-backed data storage
- server-side and client-side interactivity

It is ready to run after installing dependencies, setting `DATABASE_URL` and `JWT_SECRET`, and seeding the database.
