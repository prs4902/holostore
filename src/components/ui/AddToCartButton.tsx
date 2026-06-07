import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Check, Loader2 } from 'lucide-react';
import { addItem } from '../../store/cartStore';

interface AddToCartButtonProps {
  id: string;
  title: string;
  price: number;
  image?: string;
}

export const AddToCartButton: React.FC<AddToCartButtonProps> = ({ id, title, price, image }) => {
  const [state, setState] = useState<'idle' | 'adding' | 'added'>('idle');

  const handleClick = () => {
    setState('adding');
    setTimeout(() => {
      addItem({ id, title, price, image });
      setState('added');
      setTimeout(() => setState('idle'), 2000);
    }, 300);
  };

  return (
    <motion.button
      onClick={handleClick}
      disabled={state !== 'idle'}
      whileHover={{ scale: state === 'idle' ? 1.02 : 1 }}
      whileTap={{ scale: state === 'idle' ? 0.97 : 1 }}
      className={`
        w-full py-4 px-8 rounded-xl font-semibold text-sm uppercase tracking-wider
        transition-all duration-300 flex items-center justify-center gap-3
        ${state === 'added'
          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
          : state === 'adding'
            ? 'bg-white/10 text-slate-400 cursor-not-allowed'
            : 'bg-gradient-to-r from-holographic-purple to-holographic-cyan text-white hover:shadow-lg hover:shadow-holographic-cyan/25'
        }
      `}
    >
      <AnimatePresence mode="wait">
        {state === 'added' ? (
          <motion.span key="added" initial={{ scale: 0 }} animate={{ scale: 1 }} className="flex items-center gap-2">
            <Check className="w-5 h-5" /> Added to Cart
          </motion.span>
        ) : state === 'adding' ? (
          <motion.span key="adding" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
            <Loader2 className="w-5 h-5 animate-spin" /> Adding...
          </motion.span>
        ) : (
          <motion.span key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5" /> Add to Cart
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};
