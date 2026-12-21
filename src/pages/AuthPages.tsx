import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Lock, Mail, Phone, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { NoidLogo } from '../components/NoidLogo';

export const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useStore();
  const [email, setEmail] = useState('sahil@noid.store');
  const [password, setPassword] = useState('••••••••');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(email, password);
    if (!res.ok) {
      setError(res.message || 'Unable to sign in');
      return;
    }
    navigate('/account');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-20">
      <div className="noid-card-surface rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-3">
            <NoidLogo size="lg" />
          </div>
          <h1 className="font-display text-2xl font-extrabold">Welcome Back</h1>
          <p className="text-xs text-noid-secondary">Sign in to manage orders, addresses, and your Orbit ID.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-noid-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-noid-secondary">Password</label>
              <Link to="/forgot-password" className="text-[11px] font-semibold text-noid-redBright hover:underline">
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-noid-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
              />
            </div>
          </div>

          {error && <p className="text-xs text-noid-redBright">{error}</p>}

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold flex items-center justify-center gap-2 shadow-noid-pill transition"
          >
            Sign In <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-noid-secondary">
          New to NOID?{' '}
          <Link to="/signup" className="font-bold text-white hover:text-noid-redBright">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export const SignupPage: React.FC = () => {
  const navigate = useNavigate();
  const { signup } = useStore();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = signup(name, email, phone, password);
    if (!res.ok) {
      setError(res.message || 'Check your details.');
      return;
    }
    navigate('/account');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-12 sm:py-16">
      <div className="noid-card-surface rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-3">
            <NoidLogo size="lg" />
          </div>
          <h1 className="font-display text-2xl font-extrabold">Create Account</h1>
          <p className="text-xs text-noid-secondary">Claim your free NOID Orbit handle & faster checkout.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Full Name</label>
            <div className="relative">
              <User className="w-4 h-4 text-noid-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-noid-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Phone</label>
            <div className="relative">
              <Phone className="w-4 h-4 text-noid-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
              />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-noid-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Min 6 characters"
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
              />
            </div>
          </div>

          {error && <p className="text-xs text-noid-redBright">{error}</p>}

          <button
            type="submit"
            className="w-full py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold flex items-center justify-center gap-2 shadow-noid-pill transition"
          >
            Join NOID <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <p className="text-center text-xs text-noid-secondary">
          Already have an account?{' '}
          <Link to="/login" className="font-bold text-white hover:text-noid-redBright">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="noid-card-surface rounded-3xl p-6 sm:p-8 space-y-5 text-center">
        <div className="flex justify-center">
          <NoidLogo size="md" />
        </div>
        {sent ? (
          <>
            <CheckCircle2 className="w-12 h-12 text-noid-greenText mx-auto" />
            <h1 className="font-display text-xl font-bold">Reset Link Sent</h1>
            <p className="text-xs text-noid-secondary">Check {email} for instructions to reset your password.</p>
            <Link to="/login" className="inline-block px-6 py-2.5 rounded-full bg-noid-red text-xs font-bold">
              Back to Sign In
            </Link>
          </>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSent(true);
            }}
            className="space-y-4 text-left"
          >
            <div className="text-center">
              <h1 className="font-display text-2xl font-extrabold">Reset Password</h1>
              <p className="text-xs text-noid-secondary mt-1">We&apos;ll email you a secure one-time reset link.</p>
            </div>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
            />
            <button type="submit" className="w-full py-3 rounded-full bg-noid-red text-sm font-bold shadow-noid-pill">
              Send Reset Link
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
