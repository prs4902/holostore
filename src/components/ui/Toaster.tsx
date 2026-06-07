import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { subscribeToasts, type ToastPayload } from '../../lib/toast';

const AUTO_DISMISS_MS = 4200;

interface ToastItemProps {
  toast: ToastPayload;
  onDismiss: (id: string) => void;
}

function ToastItem({ toast, onDismiss }: ToastItemProps) {
  useEffect(() => {
    const t = setTimeout(() => onDismiss(toast.id), AUTO_DISMISS_MS);
    return () => clearTimeout(t);
  }, [toast.id, onDismiss]);

  const isSuccess = toast.type === 'success';
  const Icon = isSuccess ? CheckCircle2 : AlertCircle;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 32, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.9 }}
      transition={{ type: 'spring', damping: 26, stiffness: 340, mass: 0.85 }}
      className={`
        relative flex items-start gap-3 px-5 py-4 min-w-[320px] max-w-md overflow-hidden
        backdrop-blur-xl bg-white/60 dark:bg-white/10
        border rounded-2xl shadow-2xl
        ${isSuccess
          ? 'border-emerald-400/40 dark:border-emerald-400/30 shadow-emerald-500/10'
          : 'border-red-400/40 dark:border-red-400/30 shadow-red-500/10'
        }
      `}
      role={isSuccess ? 'status' : 'alert'}
    >
      {/* Holographic glow wash */}
      <div
        className={`
          absolute inset-0 pointer-events-none opacity-30
          ${isSuccess
            ? 'bg-gradient-to-r from-emerald-400/20 via-transparent to-cyan-400/20'
            : 'bg-gradient-to-r from-red-400/20 via-transparent to-orange-400/15'
          }
        `}
      />

      <Icon
        className={`
          relative w-5 h-5 shrink-0 mt-0.5
          ${isSuccess
            ? 'text-emerald-600 dark:text-emerald-300'
            : 'text-red-600 dark:text-red-300'
          }
        `}
      />
      <p className="relative text-sm font-medium flex-1 leading-snug dark:text-white text-slate-900">
        {toast.message}
      </p>
      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        className="relative opacity-50 hover:opacity-100 transition-opacity dark:text-slate-300 text-slate-600 shrink-0"
        aria-label="Dismiss"
      >
        <X className="w-4 h-4" />
      </button>
    </motion.div>
  );
}

export const Toaster: React.FC = () => {
  const [toasts, setToasts] = useState<ToastPayload[]>([]);

  useEffect(() => {
    return subscribeToasts((t) => setToasts((prev) => [...prev, t]));
  }, []);

  const dismiss = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-[500] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence mode="popLayout" initial={false}>
        {toasts.map((t) => (
          <div key={t.id} className="pointer-events-auto">
            <ToastItem toast={t} onDismiss={dismiss} />
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
};
