import React, { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, KeyRound, UserCog, Bell, ShieldCheck, ChevronRight, Settings as SettingsIcon } from 'lucide-react';

interface AccountSettingsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onChangePassword: () => void;
}

interface MenuItem {
  id: string;
  label: string;
  description: string;
  icon: React.FC<{ className?: string }>;
  action: () => void;
  disabled?: boolean;
}

const itemVariants = {
  hidden: { opacity: 0, x: 24 },
  visible: (i: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      delay: 0.08 + i * 0.07,
      duration: 0.4,
      ease: [0.25, 0.46, 0.45, 0.94] as const,
    },
  }),
};

export const AccountSettingsDrawer: React.FC<AccountSettingsDrawerProps> = ({ isOpen, onClose, onChangePassword }) => {
  // Lock body scroll + bind Escape while open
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

  const handleClose = useCallback(() => {
    onClose();
  }, [onClose]);

  const menuItems: MenuItem[] = [
    {
      id: 'edit-profile',
      label: 'Edit Profile',
      description: 'Update your display name and avatar',
      icon: UserCog,
      action: () => {},
      disabled: true,
    },
    {
      id: 'change-password',
      label: 'Change Password',
      description: 'Update your account password',
      icon: KeyRound,
      action: onChangePassword,
    },
    {
      id: 'preferences',
      label: 'Preferences',
      description: 'Notifications and appearance',
      icon: Bell,
      action: () => {},
      disabled: true,
    },
    {
      id: 'privacy',
      label: 'Privacy & Security',
      description: 'Control your data and sessions',
      icon: ShieldCheck,
      action: () => {},
      disabled: true,
    },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[300] flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={handleClose}
            className="absolute inset-0 bg-[var(--overlay-bg)] backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 32, stiffness: 280, mass: 0.9 }}
            className="
              relative h-full w-full max-w-md
              backdrop-blur-2xl bg-white/60 dark:bg-white/10
              shadow-2xl shadow-black/30
              flex flex-col
            "
            role="dialog"
            aria-modal="true"
            aria-label="Account Settings"
          >
            {/* Holographic glow border (left edge) */}
            <motion.div
              initial={{ opacity: 0, backgroundPosition: '0% 0%' }}
              animate={{ opacity: 1, backgroundPosition: '0% 100%' }}
              transition={{
                opacity: { duration: 0.6, delay: 0.1 },
                backgroundPosition: { duration: 6, ease: 'linear', repeat: Infinity, repeatType: 'reverse' },
              }}
              className="absolute inset-y-0 left-0 w-px pointer-events-none"
              style={{
                background: 'linear-gradient(to bottom, transparent 0%, var(--holographic-purple, #a855f7) 25%, var(--holographic-cyan, #22d3ee) 50%, var(--holographic-purple, #a855f7) 75%, transparent 100%)',
                backgroundSize: '100% 200%',
                filter: 'drop-shadow(0 0 6px rgba(139, 92, 246, 0.4))',
              }}
            />

            {/* Top ambient glows */}
            <div className="absolute -top-20 -left-20 w-60 h-60 bg-holographic-purple/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-16 w-72 h-72 bg-holographic-cyan/15 rounded-full blur-3xl pointer-events-none" />

            {/* Header */}
            <div className="relative flex items-center justify-between px-6 py-5 border-b border-[var(--glass-border)] shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-holographic-purple/10 border border-holographic-purple/20 flex items-center justify-center">
                  <SettingsIcon className="w-4 h-4 text-holographic-purple" />
                </div>
                <div>
                  <h2 className="text-base font-bold dark:text-white text-slate-900">Settings</h2>
                  <p className="text-xs text-slate-500">Manage your account</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--glass-border)] flex items-center justify-center dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-slate-900 hover:bg-[var(--glass-hover-bg)] transition-all"
                aria-label="Close settings"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Menu */}
            <div
              className="
                relative flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-2
                [scrollbar-width:thin] [scrollbar-color:var(--scrollbar-thumb)_transparent]
                [&::-webkit-scrollbar]:w-1.5
                [&::-webkit-scrollbar-track]:bg-transparent
                [&::-webkit-scrollbar-thumb]:bg-[var(--scrollbar-thumb)]
                [&::-webkit-scrollbar-thumb]:rounded-full
              "
            >
              {menuItems.map((item, i) => {
                const Icon = item.icon;
                const disabled = item.disabled;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    custom={i}
                    variants={itemVariants}
                    initial="hidden"
                    animate="visible"
                    onClick={() => !disabled && item.action()}
                    disabled={disabled}
                    whileHover={disabled ? undefined : { scale: 1.01 }}
                    whileTap={disabled ? undefined : { scale: 0.99 }}
                    className={`
                      group relative flex items-center gap-4 p-4 rounded-2xl text-left
                      border border-[var(--glass-border)] bg-[var(--surface)]
                      transition-all duration-300
                      ${disabled
                        ? 'opacity-50 cursor-not-allowed'
                        : 'hover:bg-[var(--glass-hover-bg)] hover:border-holographic-cyan/30'
                      }
                    `}
                  >
                    <div className={`
                      w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors
                      ${disabled
                        ? 'bg-slate-500/10 border border-slate-500/20'
                        : 'bg-holographic-purple/10 border border-holographic-purple/20 group-hover:bg-holographic-purple/15'
                      }
                    `}>
                      <Icon className={`w-5 h-5 ${disabled ? 'text-slate-500' : 'text-holographic-purple'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-semibold dark:text-white text-slate-900 truncate">
                          {item.label}
                        </h4>
                        {disabled && (
                          <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-500/10 text-slate-500">
                            Soon
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-500 truncate mt-0.5">{item.description}</p>
                    </div>
                    <ChevronRight className={`
                      w-4 h-4 shrink-0 transition-all
                      ${disabled
                        ? 'dark:text-slate-600 text-slate-400'
                        : 'dark:text-slate-500 text-slate-400 group-hover:text-holographic-cyan group-hover:translate-x-0.5'
                      }
                    `} />
                  </motion.button>
                );
              })}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
