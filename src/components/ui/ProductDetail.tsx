import React from 'react';
import { motion } from 'framer-motion';

interface ProductDetailProps {
  title: string;
  description: string;
  category: string;
  price: string;
  stock: number;
}

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.15 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' as const } },
};

export const ProductDetail: React.FC<ProductDetailProps> = ({ title, description, category, price, stock }) => {
  const priceNum = parseFloat(price);

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="flex flex-col gap-6"
    >
      {/* Category badge */}
      <motion.span
        variants={fadeUp}
        className="inline-flex self-start px-3 py-1.5 rounded-lg bg-holographic-cyan/10 border border-holographic-cyan/20 text-holographic-cyan text-xs font-semibold uppercase tracking-wider"
      >
        {category}
      </motion.span>

      {/* Title */}
      <motion.h1
        variants={fadeUp}
        className="text-3xl md:text-5xl font-black dark:text-white text-slate-900 leading-tight tracking-tight"
      >
        {title}
      </motion.h1>

      {/* Price */}
      <motion.div variants={fadeUp} className="flex items-baseline gap-3">
        <span className="text-3xl font-black holographic-text">
          ${priceNum.toFixed(2)}
        </span>
        {stock > 0 ? (
          <span className="text-sm text-emerald-400 font-medium">{stock} in stock</span>
        ) : (
          <span className="text-sm text-red-400 font-medium">Out of stock</span>
        )}
      </motion.div>

      {/* Divider */}
      <motion.div variants={fadeUp} className="h-px bg-[var(--glass-border)]" />

      {/* Description */}
      <motion.div variants={fadeUp}>
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Description</h3>
        <p className="dark:text-slate-400 text-slate-600 leading-relaxed text-sm">
          {description}
        </p>
      </motion.div>
    </motion.div>
  );
};
