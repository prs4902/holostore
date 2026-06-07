import React, { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export const ThemeToggle: React.FC = () => {
  const [dark, setDark] = useState(() =>
    typeof document !== 'undefined'
      ? document.documentElement.classList.contains('dark')
      : true
  );

  const syncFromDOM = useCallback(() => {
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  useEffect(() => {
    // Sync on mount (covers SSR hydration mismatch)
    syncFromDOM();

    // Re-sync after View Transition swaps the document
    document.addEventListener('astro:after-swap', syncFromDOM);
    return () => document.removeEventListener('astro:after-swap', syncFromDOM);
  }, [syncFromDOM]);

  const toggle = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('theme', next ? 'dark' : 'light');
  };

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="relative w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--glass-border)] flex items-center justify-center text-[var(--body-text)] hover:bg-[var(--glass-hover-bg)] hover:border-[var(--glass-hover-border)] transition-all cursor-pointer"
    >
      <motion.div
        key={dark ? 'moon' : 'sun'}
        initial={{ scale: 0, rotate: -90, opacity: 0 }}
        animate={{ scale: 1, rotate: 0, opacity: 1 }}
        exit={{ scale: 0, rotate: 90, opacity: 0 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      >
        {dark ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
      </motion.div>
    </button>
  );
};
