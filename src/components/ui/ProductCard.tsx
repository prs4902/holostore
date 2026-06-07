import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { addItem } from '../../store/cartStore';
import { Plus, Check } from 'lucide-react';

interface ProductCardProps {
  id: string;
  title: string;
  price: number;
  image?: string;
  category: string;
  stock?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({ id, title, price, image, category, stock }) => {
  const [isAdded, setIsAdded] = useState(false);

  const soldOut = typeof stock === 'number' && stock === 0;
  const fewLeft = typeof stock === 'number' && stock > 0 && stock <= 5;

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (soldOut) return;
    addItem({ id, title, price, image });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <a
      href={`/product/${id}`}
      className="block h-full"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -8 }}
        className="glass-card overflow-hidden group h-full flex flex-col cursor-pointer"
      >
        <div className="relative aspect-square overflow-hidden dark:bg-slate-900/50 bg-slate-100">
          {image ? (
            <img
              src={image}
              alt={title}
              className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 ${soldOut ? 'grayscale opacity-50' : ''}`}
              style={{ viewTransitionName: `product-image-${id}` }}
            />
          ) : (
            <div className={`w-full h-full flex items-center justify-center dark:text-slate-700 text-slate-300 font-bold text-4xl ${soldOut ? 'grayscale opacity-50' : ''}`}>
              {title[0]}
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {/* Stock Badge */}
          <AnimatePresence>
            {soldOut && (
              <motion.span
                key="sold-out"
                initial={{ opacity: 0, y: -6, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', damping: 22, stiffness: 320 }}
                className="absolute top-4 left-4 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider bg-slate-900/60 border border-white/10 text-slate-200"
              >
                Sold Out
              </motion.span>
            )}
            {fewLeft && (
              <motion.span
                key="few-left"
                initial={{ opacity: 0, y: -6, scale: 0.9 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  boxShadow: [
                    '0 0 0 0 rgba(245,158,11,0)',
                    '0 0 18px 2px rgba(245,158,11,0.35)',
                    '0 0 0 0 rgba(245,158,11,0)',
                  ],
                }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{
                  opacity: { duration: 0.3 },
                  y: { type: 'spring', damping: 22, stiffness: 320 },
                  scale: { type: 'spring', damping: 22, stiffness: 320 },
                  boxShadow: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
                }}
                className="absolute top-4 left-4 backdrop-blur-md rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider bg-amber-500/20 border border-amber-400/40 text-amber-400"
              >
                Few Left
              </motion.span>
            )}
          </AnimatePresence>

          <button
            onClick={handleAdd}
            disabled={soldOut}
            className={`absolute bottom-4 right-4 p-3 rounded-full shadow-xl transition-all duration-300 flex items-center justify-center
              ${soldOut
                ? 'bg-slate-800/70 text-slate-500 cursor-not-allowed opacity-0 group-hover:opacity-100'
                : isAdded
                  ? 'bg-green-500 text-white scale-110'
                  : 'bg-white text-slate-950 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 hover:bg-holographic-cyan hover:text-white'}
            `}
          >
            <AnimatePresence mode="wait">
              {isAdded ? (
                <motion.div
                  key="check"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Check className="w-5 h-5" />
                </motion.div>
              ) : (
                <motion.div
                  key="plus"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                >
                  <Plus className="w-5 h-5" />
                </motion.div>
              )}
            </AnimatePresence>
          </button>
        </div>

        <div className="p-6 flex-1 flex flex-col">
          <span className="text-xs font-semibold text-holographic-cyan tracking-wider uppercase mb-2">
            {category}
          </span>
          <h3 className="text-lg font-bold dark:text-white text-slate-900 mb-2 leading-tight">
            {title}
          </h3>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-black dark:text-white/90 text-slate-800">
              ${price.toFixed(2)}
            </span>
          </div>
        </div>
      </motion.div>
    </a>
  );
};
