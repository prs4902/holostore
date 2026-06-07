import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@nanostores/react';
import { $cartItems, $isCartOpen, $totalPrice, updateQuantity, removeItem } from '../../store/cartStore';
import { X, Minus, Plus, ShoppingBag } from 'lucide-react';

export const CartDrawer: React.FC = () => {
  const isCartOpen = useStore($isCartOpen);
  const items = useStore($cartItems);
  const totalPrice = useStore($totalPrice);
  const cartEntries = Object.values(items);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => $isCartOpen.set(false)}
            className="fixed inset-0 bg-[var(--overlay-bg)] backdrop-blur-sm z-[60]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-[var(--drawer-bg)] shadow-2xl z-[70] flex flex-col glass border-l border-[var(--glass-border)]"
          >
            <div className="p-6 border-b border-[var(--glass-border)] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-holographic-cyan" />
                <h2 className="text-xl font-bold dark:text-white text-slate-900 uppercase tracking-tight">Your Cart</h2>
              </div>
              <button
                onClick={() => $isCartOpen.set(false)}
                className="p-2 hover:bg-[var(--glass-hover-bg)] rounded-full dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-slate-900 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cartEntries.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center dark:text-slate-500 text-slate-400 space-y-4">
                  <ShoppingBag className="w-12 h-12 opacity-20" />
                  <p className="italic">Your cart is empty</p>
                </div>
              ) : (
                cartEntries.map((item) => (
                  <div key={item.id} className="flex gap-4 group">
                    <div className="w-20 h-20 rounded-xl overflow-hidden bg-[var(--surface)] flex-shrink-0">
                      {item.image && <img src={item.image} alt={item.title} className="w-full h-full object-cover" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="dark:text-white text-slate-900 font-medium truncate">{item.title}</h4>
                      <p className="dark:text-slate-400 text-slate-500 text-sm mb-2">${item.price.toFixed(2)}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 bg-[var(--surface)] rounded-lg p-1 border border-[var(--glass-border)]">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:text-holographic-cyan transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold w-4 text-center dark:text-white text-slate-900">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:text-holographic-cyan transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-xs text-slate-500 hover:text-red-400 transition-colors uppercase font-bold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="p-6 border-t border-[var(--glass-border)] bg-[var(--surface)] backdrop-blur-xl">
              <div className="flex justify-between items-center mb-6">
                <span className="dark:text-slate-400 text-slate-500 uppercase text-xs font-bold tracking-widest">Total cost</span>
                <span className="text-2xl font-black dark:text-white text-slate-900">${totalPrice.toFixed(2)}</span>
              </div>
              <button
                disabled={cartEntries.length === 0}
                className="w-full py-4 bg-holographic-cyan hover:bg-holographic-cyan/80 disabled:opacity-50 disabled:cursor-not-allowed text-slate-950 font-black uppercase tracking-tighter rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-holographic-cyan/20"
              >
                Proceed to Checkout
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
