# 🚀 HoloStore - Modern E-commerce with Astro

HoloStore is a high-performance, full-stack e-commerce platform built with **Astro 6**, **React 19**, and **Tailwind CSS 4**. It leverages **Drizzle ORM** and **PostgreSQL** for robust data management, providing a seamless shopping experience with server-side rendering and dynamic interactivity.

---

## 🛠️ Tech Stack

- **Framework**: [Astro 6.x](https://astro.build/) (SSR mode)
- **Frontend Library**: [React 19.x](https://react.dev/)
- **Styling**: [Tailwind CSS 4.x](https://tailwindcss.com/)
- **ORM**: [Drizzle ORM](https://orm.drizzle.team/)
- **Database**: [PostgreSQL](https://www.postgresql.org/) (via `postgres` driver)
- **State Management**: [Nanostores](https://github.com/nanostores/nanostores) (Persistent state)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Authentication**: JWT-based via [jose](https://github.com/panva/jose)
- **Validation**: [Zod](https://zod.dev/)

---

## ✨ Key Features

- 🛒 **Dynamic Product Catalog**: Fast, SEO-friendly product listings.
- 📂 **Categorized Browsing**: Filter products by Men's, Women's, and Accessories.
- 🔐 **Authentication System**: Secure user login and profile management.
- 🛡️ **Admin Dashboard**: Manage products and view store analytics.
- 🏃 **Blazing Fast Performance**: Zero-JS by default, hydrated only where needed.
- 📱 **Responsive Design**: Fully optimized for mobile and desktop using Tailwind CSS.
- ✨ **Smooth Interactions**: Micro-animations powered by Framer Motion.

---

## 🚀 Getting Started

### Prerequisites

- **Node.js**: `v22.12.0` or higher
- **PostgreSQL**: A running database instance

### Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd holostore-astrobuild
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Environment Setup**:
   Create a `.env` file in the root directory and add your connection string:
   ```env
   DATABASE_URL=postgres://user:password@localhost:5432/holostore
   ```

4. **Initialize Database**:
   ```bash
   # Generate Drizzle migrations
   npm run db:generate

   # Push the schema to your database
   npm run db:push

   # Seed the database with initial products and an admin user
   npm run db:seed
   ```

---

## 📖 Available Scripts

| Command | Action |
| :--- | :--- |
| `npm run dev` | Starts the development server at `localhost:4321`. |
| `npm run build` | Builds the project for production. |
| `npm run preview` | Previews the production build locally. |
| `npm run db:generate` | Generates SQL migrations from the Drizzle schema. |
| `npm run db:push` | Synchronizes the database schema with the Drizzle schema. |
| `npm run db:seed` | Populates the database with sample products and users. |

---

## 📂 Project Structure

```text
/
├── drizzle/            # Database migrations and logs
├── public/             # Static assets (images, fonts, etc.)
├── src/
│   ├── components/     # React & Astro components
│   ├── db/             # Drizzle schema and queries
│   ├── layouts/        # Page layouts
│   ├── lib/            # Utility functions and shared logic
│   ├── pages/          # File-based routing (Index, Login, Admin, etc.)
│   ├── store/          # Nanostores for state management
│   └── styles/         # Global styles and Tailwind config
├── astro.config.mjs    # Astro configuration
└── drizzle.config.ts   # Drizzle configuration
```

---

## 🛡️ License

Built with ❤️ by the Paras Sharma [prs4902].
