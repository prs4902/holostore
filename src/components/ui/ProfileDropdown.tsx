import React, { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LogOut, User, Shield, Loader2 } from 'lucide-react';

interface ProfileDropdownProps {
  email: string;
  role: 'user' | 'admin';
}

export const ProfileDropdown: React.FC<ProfileDropdownProps> = ({ email, role }) => {
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const initial = email.charAt(0).toUpperCase();
  const isAdmin = role === 'admin';

  const handleEnter = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
  };

  const handleLeave = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 250);
  };

  const handleLogout = useCallback(async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      window.location.href = '/';
    } catch {
      setLoggingOut(false);
    }
  }, []);

  return (
    <div
      className="relative"
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      {/* Trigger — Avatar */}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-2 group"
      >
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-holographic-purple to-holographic-cyan flex items-center justify-center text-xs font-bold text-white shadow-lg shadow-holographic-cyan/10 transition-shadow group-hover:shadow-holographic-cyan/25">
          {initial}
        </div>
      </button>

      {/* Dropdown Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 6 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 6 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            style={{ transformOrigin: 'top right' }}
            className="
              absolute top-full right-0 mt-3 w-72 z-[200]
              backdrop-blur-2xl bg-white/95 dark:bg-slate-950/90
              border border-slate-200 dark:border-white/10
              rounded-2xl overflow-hidden
              shadow-2xl shadow-black/20 dark:shadow-black/60
            "
          >
            {/* Header */}
            <div className="px-5 pt-5 pb-4">
              <p className="text-sm font-bold dark:text-white text-slate-900 truncate">{email}</p>
              <div className="flex items-center gap-1.5 mt-1.5">
                <Shield className="w-3 h-3 text-slate-500" />
                <span className={`text-xs font-semibold uppercase tracking-wider ${isAdmin ? 'text-holographic-purple' : 'text-holographic-cyan'}`}>
                  {role}
                </span>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-slate-200 dark:bg-white/10 mx-4" />

            {/* Actions */}
            <div className="p-2">
              <a
                href="/profile"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm dark:text-slate-300 text-slate-600 cursor-pointer hover:bg-blue-900 dark:hover:text-white hover:text-slate-900 transition-colors"
              >
                <User className="w-4 h-4" />
                Profile
              </a>

              {isAdmin && (
                <a
                  href="/admin/dashboard"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm dark:text-slate-300 text-slate-600 cursor-pointer hover:bg-blue-900 dark:hover:text-white hover:text-slate-900 transition-colors"
                >
                  <Shield className="w-4 h-4" />
                  Admin Dashboard
                </a>
              )}
            </div>

            {/* Divider */}
            <div className="h-px bg-slate-200 dark:bg-white/10 mx-4" />

            {/* Logout */}
            <div className="p-2">
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-red-400 hover:bg-red-500/10 cursor-pointer hover:text-red-700 transition-colors disabled:opacity-50"
              >
                {loggingOut ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <LogOut className="w-4 h-4" />
                )}
                Logout
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
