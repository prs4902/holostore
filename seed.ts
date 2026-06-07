import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres-js';
import postgres from 'postgres';
import { products } from './src/db/schema';

const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  throw new Error('DATABASE_URL is not set');
}

const client = postgres(connectionString);
const db = drizzle(client);

const seedProducts = [
  // ── Mens ──
  {
    title: 'Cyberpunk Jacket 2077',
    price: '299.00',
    description: 'Limited edition holographic neon jacket with built-in thermal regulation.',
    category: 'mens',
    imageUrl: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&q=80&w=800',
    stock: 15,
  },
  {
    title: 'Apex Series Hoodie',
    price: '195.00',
    description: 'Ultra-soft nano-fiber hoodie with adaptive temperature control.',
    category: 'mens',
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800',
    stock: 30,
  },
  {
    title: 'Stealth Hoodie',
    price: '180.00',
    description: 'Matte black pullover with signal-blocking fabric and hidden pockets.',
    category: 'mens',
    imageUrl: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&q=80&w=800',
    stock: 22,
  },
  {
    title: 'Phantom Cargo Pants',
    price: '165.00',
    description: 'Lightweight tactical cargo pants with reinforced knee panels.',
    category: 'mens',
    imageUrl: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?auto=format&fit=crop&q=80&w=800',
    stock: 18,
  },
  {
    title: 'Fusion Sneakers',
    price: '189.00',
    description: 'Gravity-defying sneakers with carbon-fiber soles and LED accents.',
    category: 'mens',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800',
    stock: 25,
  },

  // ── Womens ──
  {
    title: 'Lunar Silk Dress',
    price: '320.00',
    description: 'Adaptive silk dress that changes opacity based on ambient light levels.',
    category: 'womens',
    imageUrl: 'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800',
    stock: 12,
  },
  {
    title: 'Zenith Crop Top',
    price: '95.00',
    description: 'Breathable mesh crop top with holographic thread detailing.',
    category: 'womens',
    imageUrl: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&q=80&w=800',
    stock: 40,
  },
  {
    title: 'Nova Bodysuit',
    price: '145.00',
    description: 'Second-skin bodysuit with UV-reactive patterns and seamless construction.',
    category: 'womens',
    imageUrl: 'https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&q=80&w=800',
    stock: 20,
  },
  {
    title: 'Prism Skirt',
    price: '175.00',
    description: 'Pleated midi skirt with light-refracting fabric that shifts color as you move.',
    category: 'womens',
    imageUrl: 'https://images.unsplash.com/photo-1583496661160-fb5886a0uj9a?auto=format&fit=crop&q=80&w=800',
    stock: 16,
  },
  {
    title: 'Eclipse Jacket',
    price: '260.00',
    description: 'Tailored bomber jacket with reflective panels and magnetic closures.',
    category: 'womens',
    imageUrl: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&q=80&w=800',
    stock: 14,
  },

  // ── Accessories ──
  {
    title: 'Neural Shade Sunglasses',
    price: '210.00',
    description: 'Smart eyewear with heads-up display and real-time environment analysis.',
    category: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=800',
    stock: 35,
  },
  {
    title: 'Ion Bracelet',
    price: '120.00',
    description: 'Titanium-alloy bracelet with biometric health monitoring sensors.',
    category: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&q=80&w=800',
    stock: 50,
  },
  {
    title: 'Titan Belt',
    price: '85.00',
    description: 'Minimalist belt with magnetic buckle and RFID-blocking lining.',
    category: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    stock: 45,
  },
  {
    title: 'Holo Backpack',
    price: '230.00',
    description: 'Waterproof backpack with solar-charging panel and anti-theft lock.',
    category: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=800',
    stock: 20,
  },
  {
    title: 'Quantum Watch',
    price: '450.00',
    description: 'Precision timepiece with e-ink display and wireless charging case.',
    category: 'accessories',
    imageUrl: 'https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=800',
    stock: 10,
  },
];

async function seed() {
  console.log('🌱 Seeding HOLOSTORE database...');

  // Clear existing products
  await db.delete(products);
  console.log('  Cleared existing products.');

  // Insert seed data
  await db.insert(products).values(seedProducts);
  console.log(`  Inserted ${seedProducts.length} products.`);

  console.log('✅ Seeding complete!');
  process.exit(0);
}

seed().catch((err) => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
