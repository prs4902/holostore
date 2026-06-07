import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { ChangePasswordForm } from './ChangePasswordForm';

interface ChangePasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ChangePasswordModal: React.FC<ChangePasswordModalProps> = ({ isOpen, onClose }) => {
  // Lock body scroll + close on Escape while open
  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[400] flex items-center justify-center p-4 md:p-8">
          {/* Frosted backdrop — blurs the page behind the modal */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/40 dark:bg-black/50 backdrop-blur-2xl"
          />

          {/* Centered modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: 'spring', damping: 24, stiffness: 320, mass: 0.9 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl"
            role="dialog"
            aria-modal="true"
            aria-label="Change Password"
          >
            {/* Holographic glow accents */}
            <div className="absolute -top-16 -right-16 w-48 h-48 bg-holographic-cyan/20 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -left-16 w-56 h-56 bg-holographic-purple/20 rounded-full blur-3xl pointer-events-none" />

            {/* Glassmorphic card — adapts to light & dark themes */}
            <div className="relative backdrop-blur-md bg-white/95 dark:bg-white/10 border border-slate-200/80 dark:border-white/10 rounded-3xl shadow-2xl shadow-black/40 p-6 md:p-8">
              {/* Close button */}
              <button
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/10 border border-slate-200 dark:border-white/15 flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-white/20 transition-all z-10"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>

              <ChangePasswordForm onSuccess={onClose} />
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
