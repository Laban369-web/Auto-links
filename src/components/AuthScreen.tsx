import React, { useState } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowLeft, Eye, EyeOff, Lock, Mail, User } from 'lucide-react';
import { UserProfile } from '../types/links';
import { loginDemoWorkspace, loginUser, registerUser } from '../services/authService';
import { isFirebaseConfigured } from '../services/firebase';

interface AuthScreenProps {
  initialMode: 'login' | 'register';
  onSwitchMode: (mode: 'login' | 'register') => void;
  onSuccess: (user: UserProfile, isNewRegistration: boolean) => void;
  onBackHome: () => void;
}

export const AuthScreen: React.FC<AuthScreenProps> = ({
  initialMode,
  onSwitchMode,
  onSuccess,
  onBackHome,
}) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isRegister = initialMode === 'register';
  const firebaseReady = isFirebaseConfigured();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      if (isRegister) {
        const user = await registerUser(name, email, password);
        onSuccess(user, true);
      } else {
        const user = await loginUser(email, password);
        onSuccess(user, false);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleDemoAccess = () => {
    const demoUser = loginDemoWorkspace();
    onSuccess(demoUser, false);
  };

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F4F8] flex flex-col justify-center px-4 py-10 relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[440px] bg-[radial-gradient(ellipse_70%_60%_at_50%_-15%,rgba(124,58,237,0.24),rgba(37,99,235,0.14)_50%,transparent_80%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto w-full max-w-md space-y-6">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 min-h-[44px] text-sm font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to TREAS AUTO LINKS</span>
        </button>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl surface-card p-6 sm:p-8 shadow-2xl"
        >
          {/* Mode Tabs */}
          <div className="grid grid-cols-2 gap-1 p-1 rounded-xl bg-[#060609] border border-white/[0.07] mb-6">
            <button
              type="button"
              onClick={() => {
                setError(null);
                onSwitchMode('login');
              }}
              className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors ${
                !isRegister
                  ? 'bg-gradient-to-r from-violet-600/35 to-blue-600/35 text-white border border-violet-400/40'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => {
                setError(null);
                onSwitchMode('register');
              }}
              className={`min-h-[40px] rounded-lg text-sm font-semibold transition-colors ${
                isRegister
                  ? 'bg-gradient-to-r from-violet-600/35 to-blue-600/35 text-white border border-violet-400/40'
                  : 'text-zinc-400 hover:text-white'
              }`}
            >
              Register Free
            </button>
          </div>

          <div className="space-y-1.5 mb-6">
            <h1 className="font-display text-2xl font-bold text-white">
              {isRegister ? 'Create Your Free Account' : 'Welcome Back'}
            </h1>
            <p className="text-sm text-zinc-400">
              {isRegister
                ? 'Free registration for everyone. Start organizing and tracking your social links.'
                : 'Sign in to manage your social media links and view real click analytics.'}
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-5 flex items-start gap-2.5 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-200"
            >
              <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {isRegister && (
              <div className="space-y-1.5">
                <label htmlFor="auth-name" className="block text-xs font-medium text-zinc-300">
                  Full Name
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jordan Taylor"
                    className="w-full min-h-[46px] rounded-xl bg-[#060609] border border-white/10 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                  />
                </div>
              </div>
            )}

            <div className="space-y-1.5">
              <label htmlFor="auth-email" className="block text-xs font-medium text-zinc-300">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full min-h-[46px] rounded-xl bg-[#060609] border border-white/10 pl-10 pr-4 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="auth-password" className="block text-xs font-medium text-zinc-300">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="auth-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 6 characters"
                  className="w-full min-h-[46px] rounded-xl bg-[#060609] border border-white/10 pl-10 pr-12 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-violet-500 focus:ring-1 focus:ring-violet-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 min-h-[38px] min-w-[38px] flex items-center justify-center rounded-lg text-zinc-400 hover:text-white"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full glow-btn min-h-[48px] rounded-xl text-sm font-semibold text-white disabled:opacity-60 disabled:cursor-not-allowed mt-2"
            >
              {loading
                ? isRegister
                  ? 'Creating Free Account...'
                  : 'Signing In...'
                : isRegister
                  ? 'Create Free Account'
                  : 'Sign In to Dashboard'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-white/[0.08] space-y-3">
            <button
              type="button"
              onClick={handleDemoAccess}
              className="w-full min-h-[44px] rounded-xl border border-white/15 bg-white/[0.03] hover:bg-white/[0.07] text-sm font-medium text-zinc-200 transition-colors"
            >
              Explore Sample Dashboard Instantly
            </button>
            <p className="text-[11px] text-center text-zinc-500 leading-relaxed">
              {firebaseReady
                ? 'Firebase Authentication environment configured.'
                : 'Ready for Firebase Authentication — running with local session storage until Firebase keys are configured.'}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
