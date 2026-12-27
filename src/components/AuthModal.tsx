import { useState } from 'react';
import { Utensils, X } from 'lucide-react';

interface AuthModalProps {
  open: boolean;
  mode: 'login' | 'signup';
  defaultEmail: string;
  defaultName: string;
  onModeChange: (mode: 'login' | 'signup') => void;
  onClose: () => void;
  onSubmit: (name: string, email: string) => void;
}

export function AuthModal({
  open,
  mode,
  defaultEmail,
  defaultName,
  onModeChange,
  onClose,
  onSubmit,
}: AuthModalProps) {
  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [password, setPassword] = useState('');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(mode === 'signup' ? name : defaultName, email);
    setPassword('');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/50 shadow-xl p-6 sm:p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close sign in dialog"
          className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-light-on-surface-variant hover:bg-light-surface-container-low cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <span className="w-8 h-8 rounded-lg bg-light-primary text-white flex items-center justify-center">
            <Utensils className="w-4 h-4" />
          </span>
          <span className="font-headline text-xl text-light-on-surface">FoodieHub</span>
        </div>

        <h2 id="auth-modal-title" className="font-headline text-2xl text-light-on-surface mb-1">
          {mode === 'login' ? 'Welcome back' : 'Create your account'}
        </h2>
        <p className="text-sm text-light-on-surface-variant mb-5">
          {mode === 'login'
            ? 'Sign in to access your saved addresses, wishlist, and live orders.'
            : 'Order from Austin neighborhood kitchens with faster checkout.'}
        </p>

        <div className="flex gap-1 p-1 rounded-lg bg-light-surface-container-low mb-5">
          <button
            type="button"
            onClick={() => onModeChange('login')}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mode === 'login'
                ? 'bg-white text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => onModeChange('signup')}
            className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
              mode === 'signup'
                ? 'bg-white text-light-on-surface shadow-sm'
                : 'text-light-on-surface-variant'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {mode === 'signup' && (
            <label className="flex flex-col gap-1">
              <span className="text-xs font-semibold text-light-on-surface-variant">Full Name</span>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Maya Lin"
                className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm text-light-on-surface"
              />
            </label>
          )}

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">Email Address</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maya.lin@foodiehub.co"
              className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm text-light-on-surface"
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-light-on-surface-variant">Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-lg border border-light-outline-variant bg-light-surface-container-low px-4 py-2.5 text-sm text-light-on-surface"
            />
          </label>

          <button
            type="submit"
            className="w-full py-2.5 mt-1 rounded-full bg-light-primary text-light-on-primary text-sm font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            {mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>
      </div>
    </div>
  );
}
