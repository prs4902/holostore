import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Shield, Calendar, Package, Settings, ChevronRight } from 'lucide-react';
import { AccountSettingsDrawer } from './AccountSettingsDrawer';
import { ChangePasswordModal } from './ChangePasswordModal';

interface ProfileProps {
  email: string;
  role: string;
  joinDate: string;
}

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] as const } },
};

export const ProfileDashboard: React.FC<ProfileProps> = ({ email, role, joinDate }) => {
  const initial = email.charAt(0).toUpperCase();
  const isAdmin = role === 'admin';
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [passwordModalOpen, setPasswordModalOpen] = useState(false);

  // Close the sidebar first, then open the centered modal after the exit animation
  const handleChangePassword = () => {
    setSettingsOpen(false);
    setTimeout(() => setPasswordModalOpen(true), 320);
  };

  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[180px] md:auto-rows-[200px]"
    >
      {/* Tile 1 — User Info (Large, spans 2x2) */}
      <motion.div
        variants={fadeUp}
        className="md:col-span-2 md:row-span-2 relative overflow-hidden rounded-3xl"
      >
        {/* Holographic glow */}
        <div className="absolute -top-20 -left-20 w-60 h-60 bg-holographic-purple/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -right-16 w-48 h-48 bg-holographic-cyan/15 rounded-full blur-3xl pointer-events-none" />

        <div className="relative h-full backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-3xl p-8 flex flex-col">
          {/* Avatar */}
          <div className="flex items-start gap-6 mb-6">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-holographic-purple to-holographic-cyan flex items-center justify-center shrink-0 shadow-lg shadow-holographic-cyan/20">
              <span className="text-3xl font-black text-white">{initial}</span>
            </div>
            <div className="min-w-0 flex-1 pt-1">
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold dark:text-white text-slate-900 truncate">{email}</h2>
              </div>
              <span className={`
                inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold uppercase tracking-wider
                ${isAdmin
                  ? 'bg-holographic-purple/15 text-holographic-purple border border-holographic-purple/20'
                  : 'bg-holographic-cyan/15 text-holographic-cyan border border-holographic-cyan/20'
                }
              `}>
                <Shield className="w-3 h-3" />
                {role}
              </span>
            </div>
          </div>

          {/* Details */}
          <div className="mt-auto space-y-4">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-slate-500" />
              <span className="dark:text-slate-400 text-slate-600">{email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Calendar className="w-4 h-4 text-slate-500" />
              <span className="dark:text-slate-400 text-slate-600">Member since {joinDate}</span>
            </div>
            {isAdmin && (
              <a
                href="/admin/dashboard"
                className="flex items-center gap-2 text-sm text-holographic-purple hover:text-holographic-cyan transition-colors mt-2"
              >
                <Shield className="w-4 h-4" />
                Go to Admin Dashboard
                <ChevronRight className="w-3 h-3" />
              </a>
            )}
          </div>
        </div>
      </motion.div>

      {/* Tile 2 — Order History (Medium, spans 2x1) */}
      <motion.div
        variants={fadeUp}
        className="md:col-span-2 md:row-span-1 backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-3xl p-6 flex flex-col"
      >
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
            <Package className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold dark:text-white text-slate-900">Order History</h3>
            <p className="text-xs text-slate-500">Your recent purchases</p>
          </div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-slate-500 text-sm">No orders yet</p>
            <a href="/category/mens" className="text-xs text-holographic-cyan dark:hover:text-white hover:text-indigo-700 transition-colors mt-1 inline-block">
              Start shopping →
            </a>
          </div>
        </div>
      </motion.div>

      {/* Tile 3 — Account Settings (clickable, spans 2x1, opens drawer) */}
      <motion.button
        type="button"
        variants={fadeUp}
        onClick={() => setSettingsOpen(true)}
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.99 }}
        className="md:col-span-2 md:row-span-1 relative overflow-hidden group backdrop-blur-xl bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-3xl p-6 flex items-center gap-5 text-left transition-colors hover:bg-[var(--glass-hover-bg)] hover:border-holographic-cyan/30"
      >
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-holographic-cyan/10 rounded-full blur-3xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 transition-transform group-hover:rotate-12 duration-500">
          <Settings className="w-6 h-6 text-cyan-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-sm font-bold dark:text-white text-slate-900 mb-0.5">Account Settings</h3>
          <p className="text-xs text-slate-500">Password, preferences, privacy & more</p>
        </div>
        <ChevronRight className="w-5 h-5 dark:text-slate-600 text-slate-400 shrink-0 group-hover:text-holographic-cyan group-hover:translate-x-0.5 transition-all" />
      </motion.button>

      <AccountSettingsDrawer
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        onChangePassword={handleChangePassword}
      />
      <ChangePasswordModal
        isOpen={passwordModalOpen}
        onClose={() => setPasswordModalOpen(false)}
      />
    </motion.div>
  );
};
