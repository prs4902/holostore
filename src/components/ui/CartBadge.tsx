import React from 'react';
import { useStore } from '@nanostores/react';
import { $totalItems, $isCartOpen } from '../../store/cartStore';
import { ShoppingCart } from 'lucide-react';

export const CartBadge: React.FC = () => {
  const totalItems = useStore($totalItems);

  return (
    <button 
      onClick={() => $isCartOpen.set(true)}
      className="relative p-2 dark:text-slate-300 text-slate-600 dark:hover:text-white hover:text-slate-900 transition-colors"
      aria-label="Open cart"
    >
      <ShoppingCart className="w-6 h-6" />
      {totalItems > 0 && (
        <span className="absolute -top-1 -right-1 bg-holographic-cyan text-slate-950 text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center animate-in zoom-in duration-300">
          {totalItems}
        </span>
      )}
    </button>
  );
};

