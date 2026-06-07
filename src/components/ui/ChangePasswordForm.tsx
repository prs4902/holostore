import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Lock, KeyRound, Eye, EyeOff, Check, ArrowLeft } from 'lucide-react';
import { changePasswordSchema } from '../../lib/validation';
import { toast } from '../../lib/toast';

interface ChangePasswordFormProps {
  onBack?: () => void;
  onSuccess?: () => void;
}

function PasswordInput({
  id,
  label,
  value,
  onChange,
  error,
  icon: Icon,
  autoComplete,
  index,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  icon: React.FC<{ className?: string }>;
  autoComplete: string;
  index: number;
}) {
  const [focused, setFocused] = useState(false);
  const [show, setShow] = useState(false);
  const active = focused || value.length > 0;

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] as const, delay: index * 0.08 },
        },
      }}
      className="relative"
    >
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 z-10" />
        <input
          id={id}
          type={show ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          autoComplete={autoComplete}
          className={`
            w-full pl-11 pr-12 pt-6 pb-2 rounded-xl
            bg-[var(--surface)] border dark:text-white text-slate-900 text-sm
            outline-none transition-all duration-300
            placeholder-transparent
            ${error
              ? 'border-red-500/50 focus:border-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]'
              : 'border-[var(--glass-border)] focus:border-holographic-cyan/50'
            }
            ${focused ? 'bg-[var(--glass-hover-bg)]' : ''}
          `}
          placeholder={label}
        />
        <motion.label
          htmlFor={id}
          animate={{
            y: active ? -10 : 0,
            scale: active ? 0.75 : 1,
            opacity: active ? 0.7 : 0.4,
          }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="absolute left-11 top-1/2 -translate-y-1/2 text-sm text-slate-400 pointer-events-none origin-left"
        >
          {label}
        </motion.label>
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          aria-label={show ? 'Hide password' : 'Show password'}
        >
          {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="text-red-400 text-xs mt-1.5 pl-1"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export const ChangePasswordForm: React.FC<ChangePasswordFormProps> = ({ onBack, onSuccess }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [shake, setShake] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 500);
  };

  // Clear a field's error as soon as the user starts typing
  const clearFieldError = (field: 'currentPassword' | 'newPassword' | 'confirmPassword') => {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const onChangeCurrent = (v: string) => {
    setCurrentPassword(v);
    clearFieldError('currentPassword');
  };
  const onChangeNew = (v: string) => {
    setNewPassword(v);
    clearFieldError('newPassword');
  };
  const onChangeConfirm = (v: string) => {
    setConfirmPassword(v);
    clearFieldError('confirmPassword');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const result = changePasswordSchema.safeParse({ currentPassword, newPassword, confirmPassword });

    if (!result.success) {
      const issues = result.error.issues;
      const fieldErrors: Record<string, string> = {};
      issues.forEach((issue) => {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      triggerShake();
      const firstError = issues[0]?.message;
      if (firstError) toast.error(firstError);
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('/api/user/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
      });

      const json = await res.json().catch(() => ({}));

      if (!res.ok) {
        if (res.status === 401) {
          const incorrect = 'Current password is incorrect.';
          toast.error(incorrect);
          setErrors({ currentPassword: incorrect });
        } else if (res.status === 400) {
          toast.error(json.error || 'Please check your inputs and try again.');
        } else if (res.status >= 500) {
          toast.error('Server error. Please try again later.');
        } else {
          toast.error(json.error || 'Could not update password.');
        }
        triggerShake();
        return;
      }

      toast.success('Password updated successfully!');
      setSuccess(true);
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setTimeout(() => {
        setSuccess(false);
        onSuccess?.();
      }, 1600);
    } catch {
      toast.error('Server error. Please try again later.');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <motion.div
        animate={shake ? { x: [0, -10, 10, -8, 8, -4, 4, 0] } : { x: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col gap-6"
      >
        {/* Header */}
        <div className="flex items-start gap-3">
          {onBack && (
            <button
              type="button"
              onClick={onBack}
              disabled={loading}
              className="w-9 h-9 rounded-xl bg-[var(--surface)] border border-[var(--glass-border)] flex items-center justify-center dark:text-slate-400 text-slate-500 dark:hover:text-white hover:text-slate-900 hover:bg-[var(--glass-hover-bg)] transition-all disabled:opacity-50 disabled:cursor-not-allowed shrink-0 mt-0.5"
              aria-label="Back"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          )}
          <div className="flex-1 min-w-0">
            <h3 className="text-base font-bold dark:text-white text-slate-900">Change Password</h3>
            <p className="text-xs text-slate-500 mt-0.5">Keep your account secure with a strong password</p>
          </div>
        </div>

        {/* Form */}
        <motion.form
          onSubmit={handleSubmit}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
          }}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-4"
        >
          <PasswordInput
            id="currentPassword"
            label="Current Password"
            value={currentPassword}
            onChange={onChangeCurrent}
            error={errors.currentPassword}
            icon={Lock}
            autoComplete="current-password"
            index={0}
          />
          <PasswordInput
            id="newPassword"
            label="New Password"
            value={newPassword}
            onChange={onChangeNew}
            error={errors.newPassword}
            icon={KeyRound}
            autoComplete="new-password"
            index={1}
          />
          <PasswordInput
            id="confirmPassword"
            label="Confirm New Password"
            value={confirmPassword}
            onChange={onChangeConfirm}
            error={errors.confirmPassword}
            icon={KeyRound}
            autoComplete="new-password"
            index={2}
          />

          <motion.button
            type="submit"
            disabled={loading || success}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.4, delay: 0.32 } },
            }}
            whileHover={{ scale: loading || success ? 1 : 1.01 }}
            whileTap={{ scale: loading || success ? 1 : 0.98 }}
            className={`
              mt-2 w-full py-3.5 rounded-xl font-semibold text-sm uppercase tracking-wider
              transition-all duration-300 flex items-center justify-center gap-2
              ${success
                ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                : loading
                  ? 'bg-[var(--surface)] dark:text-slate-400 text-slate-500 cursor-not-allowed'
                  : 'bg-gradient-to-r from-holographic-purple to-holographic-cyan text-white hover:shadow-lg hover:shadow-holographic-cyan/20'
              }
            `}
          >
            <AnimatePresence mode="wait" initial={false}>
              {success ? (
                <motion.span
                  key="success"
                  initial={{ opacity: 0, scale: 0.6 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  className="flex items-center gap-2"
                >
                  <motion.span
                    initial={{ scale: 0, rotate: -90 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="w-5 h-5 rounded-full bg-emerald-400/90 flex items-center justify-center"
                  >
                    <Check className="w-3.5 h-3.5 text-emerald-950" strokeWidth={3} />
                  </motion.span>
                  Password Updated
                </motion.span>
              ) : loading ? (
                <motion.span
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-2"
                >
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Securing...
                </motion.span>
              ) : (
                <motion.span
                  key="idle"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  Update Password
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        </motion.form>
      </motion.div>
    </>
  );
};
