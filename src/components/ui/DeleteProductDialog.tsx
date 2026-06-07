import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Loader2, AlertTriangle, X, Package } from 'lucide-react';
import { toast } from '../../lib/toast';
import { subscribeDeleteRequests, type DeleteProductRequest } from '../../lib/deleteProduct';

export const DeleteProductDialog: React.FC = () => {
  const [active, setActive] = useState<DeleteProductRequest | null>(null);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => subscribeDeleteRequests((p) => setActive(p)), []);

  useEffect(() => {
    if (!active) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !loading) setActive(null);
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', onKey);
    };
  }, [active, loading]);

  const close = () => {
    if (loading) return;
    setActive(null);
  };

  const handleDelete = async () => {
    if (!active) return;
    setLoading(true);
    try {
      const res = await fetch('/api/admin/delete-product', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: active.id }),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          toast.error('You are not authorized to perform this action.');
        } else if (res.status === 404) {
          toast.error(json.error || 'Product not found.');
        } else if (res.status >= 500) {
          toast.error('Server error. Please try again later.');
        } else {
          toast.error(json.error || 'Could not delete product.');
        }
        return;
      }

      toast.success(`"${active.title}" deleted successfully!`);
      setActive(null);
      setTimeout(() => window.location.reload(), 600);
    } catch {
      toast.error('Server error. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          {/* Background overlay — focus layer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={close}
            className="absolute inset-0 bg-black/40 dark:bg-black/50 backdrop-blur-md"
          />

          {/* Centered modal card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320, mass: 0.9 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
          >
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-red-500/25 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-16 w-56 h-56 bg-holographic-purple/20 rounded-full blur-3xl pointer-events-none" />

            <div className="relative backdrop-blur-md bg-white/95 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl shadow-black/40 p-6 md:p-8">
              <button
                type="button"
                onClick={close}
                disabled={loading}
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/20 transition-all z-10 disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-5 h-5 text-red-400" />
                </div>
                <div className="flex-1 min-w-0 pt-1">
                  <h3
                    id="delete-dialog-title"
                    className="text-base font-bold dark:text-white text-slate-900"
                  >
                    Delete Product?
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">This action cannot be undone.</p>
                </div>
              </div>

              <p className="text-sm dark:text-slate-300 text-slate-600 leading-relaxed mb-4">
                Are you sure you want to permanently delete this product from your inventory?
              </p>

              {/* Product preview */}
              <div className="flex items-center gap-3 p-3 mb-6 rounded-2xl bg-slate-100/80 dark:bg-white/5 border border-slate-200 dark:border-white/10">
                <div className="w-14 h-14 shrink-0 rounded-xl overflow-hidden bg-slate-200 dark:bg-slate-900/60 flex items-center justify-center">
                  {active.imageUrl ? (
                    <img
                      src={active.imageUrl}
                      alt={active.title}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        (e.target as HTMLImageElement).style.display = 'none';
                      }}
                    />
                  ) : (
                    <Package className="w-5 h-5 text-slate-400" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold dark:text-white text-slate-900 truncate">
                    {active.title}
                  </p>
                  {active.category && (
                    <span className="inline-block mt-1 px-2 py-0.5 rounded-md bg-holographic-cyan/10 text-holographic-cyan text-[10px] font-bold uppercase tracking-wider">
                      {active.category}
                    </span>
                  )}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={close}
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 dark:text-slate-200 text-slate-700 hover:bg-slate-200 dark:hover:bg-white/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleDelete}
                  disabled={loading}
                  className="flex-1 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-red-500 to-red-600 text-white hover:shadow-lg hover:shadow-red-500/30 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Deleting...
                    </>
                  ) : (
                    <>
                      <Trash2 className="w-4 h-4" />
                      Delete
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  );
};
