import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Loader2, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { ToastContainer, type ToastData } from './Toast';
import { loginSchema, registerSchema } from '../../lib/validation';

type Mode = 'login' | 'register';

function FloatingInput({
  id,
  label,
  type = 'text',
  value,
  onChange,
  error,
  icon: Icon,
}: {
  id: string;
  label: string;
  type?: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  icon: React.FC<{ className?: string }>;
}) {
  const [focused, setFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const isPassword = type === 'password';
  const active = focused || value.length > 0;

  return (
    <div className="relative">
      <div className="relative">
        <Icon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 z-10" />
        <input
          id={id}
          type={isPassword && showPassword ? 'text' : type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          className={`
            w-full pl-11 pr-${isPassword ? '12' : '4'} pt-6 pb-2 rounded-xl
            bg-[var(--surface)] border dark:text-white text-slate-900 text-sm
            outline-none transition-all duration-300
            placeholder-transparent
            ${error
              ? 'border-red-500/50 focus:border-red-400'
              : 'border-[var(--glass-border)] focus:border-holographic-cyan/50'
            }
            ${focused ? 'bg-[var(--glass-hover-bg)]' : ''}
          `}
          placeholder={label}
          autoComplete={isPassword ? 'current-password' : 'email'}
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
        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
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
    </div>
  );
}

export const AuthForm: React.FC = () => {
  const [mode, setMode] = useState<Mode>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [shake, setShake] = useState(false);
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const addToast = useCallback((type: 'success' | 'error', message: string) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { id, type, message }]);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const triggerShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 600);
  };

  const resetForm = () => {
    setEmail('');
    setPassword('');
    setConfirmPassword('');
    setErrors({});
  };

  const switchMode = (newMode: Mode) => {
    resetForm();
    setMode(newMode);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    // Client-side validation
    const schema = mode === 'login' ? loginSchema : registerSchema;
    const data = mode === 'login' ? { email, password } : { email, password, confirmPassword };
    const result = schema.safeParse(data);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as string;
        if (!fieldErrors[field]) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      triggerShake();
      // Show the first validation error as a toast
      const firstError = result.error.errors[0]?.message;
      if (firstError) addToast('error', firstError);
      return;
    }

    setLoading(true);

    try {
      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const payload = mode === 'login' ? { email, password } : { email, password, confirmPassword };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (!res.ok) {
        addToast('error', json.error || 'Something went wrong');
        triggerShake();
        return;
      }

      if (mode === 'register') {
        addToast('success', 'Account created successfully!');
        // Redirect after brief delay so user sees the toast
        setTimeout(() => {
          window.location.href = '/';
        }, 800);
      } else {
        addToast('success', 'Welcome back!');
        setTimeout(() => {
          window.location.href = json.redirect || '/';
        }, 800);
      }
    } catch {
      addToast('error', 'Network error. Please try again.');
      triggerShake();
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      <motion.div
        animate={shake ? { x: [0, -12, 12, -8, 8, -4, 4, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md mx-auto"
      >
        {/* Card */}
        <div
          className="
            backdrop-blur-2xl bg-[var(--glass-bg)] border border-[var(--glass-border)]
            rounded-3xl shadow-[var(--glass-shadow)] overflow-hidden
          "
        >
          {/* Tab Switcher */}
          <div className="flex border-b border-[var(--surface-border)]">
            {(['login', 'register'] as Mode[]).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => switchMode(m)}
                className={`
                  flex-1 py-5 text-sm font-semibold uppercase tracking-widest
                  transition-all duration-300 relative
                  ${mode === m ? 'dark:text-white text-slate-900' : 'text-slate-500 dark:hover:text-slate-300 hover:text-slate-700'}
                `}
              >
                {m === 'login' ? 'Sign In' : 'Sign Up'}
                {mode === m && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-holographic-purple to-holographic-cyan"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Form Area */}
          <div className="p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: mode === 'login' ? -20 : 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: mode === 'login' ? 20 : -20 }}
                transition={{ duration: 0.25 }}
              >
                <div className="mb-8">
                  <h2 className="text-2xl font-bold dark:text-white text-slate-900 mb-1">
                    {mode === 'login' ? 'Welcome back' : 'Create account'}
                  </h2>
                  <p className="text-sm text-slate-500">
                    {mode === 'login'
                      ? 'Enter your credentials to access your account'
                      : 'Join HoloStore for a premium experience'}
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                  <FloatingInput
                    id="email"
                    label="Email"
                    type="email"
                    value={email}
                    onChange={setEmail}
                    error={errors.email}
                    icon={Mail}
                  />

                  <FloatingInput
                    id="password"
                    label="Password"
                    type="password"
                    value={password}
                    onChange={setPassword}
                    error={errors.password}
                    icon={Lock}
                  />

                  {mode === 'register' && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                    >
                      <FloatingInput
                        id="confirmPassword"
                        label="Confirm Password"
                        type="password"
                        value={confirmPassword}
                        onChange={setConfirmPassword}
                        error={errors.confirmPassword}
                        icon={Lock}
                      />
                    </motion.div>
                  )}

                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: loading ? 1 : 1.01 }}
                    whileTap={{ scale: loading ? 1 : 0.98 }}
                    className={`
                      w-full py-4 rounded-xl font-semibold text-sm uppercase tracking-wider
                      transition-all duration-300 flex items-center justify-center gap-2
                      ${loading
                        ? 'bg-[var(--surface)] dark:text-slate-400 text-slate-500 cursor-not-allowed'
                        : 'bg-gradient-to-r from-holographic-purple to-holographic-cyan text-white hover:shadow-lg hover:shadow-holographic-cyan/20'
                      }
                    `}
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      mode === 'login' ? 'Sign In' : 'Create Account'
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </>
  );
};
