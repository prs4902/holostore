import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface Section {
  heading: string;
  body: string;
}

interface LegalModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  lastUpdated: string;
  sections: Section[];
}

export const LegalModal: React.FC<LegalModalProps> = ({ isOpen, onClose, title, lastUpdated, sections }) => {
  // Lock body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Close on Escape key
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === 'Escape') onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      return () => document.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, handleKeyDown]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-4 md:p-8">
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[var(--overlay-bg)] backdrop-blur-sm"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="
              relative w-full max-w-2xl max-h-[85vh] flex flex-col
              backdrop-blur-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)]
              rounded-3xl shadow-[var(--glass-shadow)]
              overflow-hidden
            "
          >
            {/* Header */}
            <div className="flex items-center justify-between px-8 pt-8 pb-4 border-b border-[var(--glass-border)] shrink-0">
              <div>
                <h2 className="text-xl font-bold dark:text-white text-slate-900">{title}</h2>
                <p className="text-xs text-slate-500 mt-1">Last updated: {lastUpdated}</p>
              </div>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--glass-border)] flex items-center justify-center dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-slate-900 hover:bg-[var(--glass-hover-bg)] transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Scrollable content */}
            <div
              className="
                flex-1 overflow-y-auto px-8 py-6 space-y-6
                [scrollbar-width:thin] [scrollbar-color:var(--scrollbar-thumb)_transparent]
                [&::-webkit-scrollbar]:w-1.5
                [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)]
                [&::-webkit-scrollbar-thumb]:rounded-full
                [&::-webkit-scrollbar-thumb:hover]:bg-[var(--scrollbar-hover)]
              "
            >
              {sections.map((section, i) => (
                <div key={i}>
                  <h3 className="text-sm font-bold dark:text-white text-slate-900 mb-2">{section.heading}</h3>
                  <p className="text-sm dark:text-slate-400 text-slate-600 leading-relaxed">{section.body}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="px-8 py-5 border-t border-[var(--glass-border)] shrink-0">
              <button
                onClick={onClose}
                className="w-full py-3 rounded-xl text-sm font-semibold bg-[var(--surface)] border border-[var(--glass-border)] dark:text-slate-300 text-slate-600 hover:bg-[var(--glass-hover-bg)] dark:hover:text-white hover:text-slate-900 transition-all"
              >
                I Understand
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
