import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  Home,
  LayoutGrid,
  Orbit,
  Sparkles,
  Cpu,
  Info,
  Mail,
  HelpCircle,
  Package,
  MapPin,
  User,
  LogIn,
  Shield,
  ChevronRight,
  Search,
  Heart,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { NoidLogo } from './NoidLogo';
import { cn } from '../utils/format';

const GROUPS = [
  {
    title: 'Explore',
    items: [
      { label: 'Home', to: '/', icon: Home },
      { label: 'All Products', to: '/products', icon: LayoutGrid },
      { label: 'Collections', to: '/collections', icon: LayoutGrid },
      { label: 'NOID Orbit', to: '/orbit', icon: Orbit, badge: 'FLAGSHIP' },
      { label: 'Search Store', to: '/search', icon: Search },
    ],
  },
  {
    title: 'Learn & Brand',
    items: [
      { label: 'How It Works', to: '/how-it-works', icon: Sparkles },
      { label: 'Our Technology / Why NOID', to: '/technology', icon: Cpu },
      { label: 'About NOID', to: '/about', icon: Info },
      { label: 'FAQs', to: '/faq', icon: HelpCircle },
      { label: 'Contact Us', to: '/contact', icon: Mail },
    ],
  },
  {
    title: 'Account & Orders',
    items: [
      { label: 'My Account', to: '/account', icon: User },
      { label: 'My Orders', to: '/account/orders', icon: Package },
      { label: 'Track My Order', to: '/track-order', icon: Package },
      { label: 'My Wishlist', to: '/wishlist', icon: Heart },
      { label: 'My Addresses', to: '/account/addresses', icon: MapPin },
      { label: 'Login / Signup', to: '/login', icon: LogIn },
    ],
  },
  {
    title: 'Policies',
    items: [
      { label: 'Privacy Policy', to: '/legal/privacy-policy', icon: Shield },
      { label: 'Terms & Conditions', to: '/legal/terms', icon: Shield },
      { label: 'Return Policy', to: '/legal/return-policy', icon: Shield },
      { label: 'Refund Policy', to: '/legal/refund-policy', icon: Shield },
      { label: 'Shipping Policy', to: '/legal/shipping-policy', icon: Shield },
      { label: 'Cancellation Policy', to: '/legal/cancellation-policy', icon: Shield },
    ],
  },
];

export const NavDrawer: React.FC = () => {
  const { isDrawerOpen, setDrawerOpen, user, isAuthenticated } = useStore();
  const { pathname } = useLocation();

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 flex">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDrawerOpen(false)}
            className="fixed inset-0 bg-black/75 backdrop-blur-sm"
          />

          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', stiffness: 360, damping: 34 }}
            className="relative z-10 w-[86vw] max-w-sm bg-[#09090B] border-r border-white/10 h-full flex flex-col shadow-2xl"
          >
            <div className="px-4 h-16 flex items-center justify-between border-b border-white/[0.08] shrink-0">
              <Link to="/" onClick={() => setDrawerOpen(false)}>
                <NoidLogo size="md" />
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* User quick card */}
            <div className="p-4 border-b border-white/[0.06]">
              {isAuthenticated && user ? (
                <Link
                  to="/account"
                  onClick={() => setDrawerOpen(false)}
                  className="flex items-center gap-3 p-3 rounded-2xl bg-gradient-to-r from-noid-red/15 to-transparent border border-noid-red/25 hover:border-noid-red/50 transition"
                >
                  <div className="w-10 h-10 rounded-full bg-noid-red flex items-center justify-center font-display font-bold text-sm">
                    {user.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold truncate">{user.name}</div>
                    <div className="text-[11px] text-noid-redBright font-semibold">{user.orbitTier} • {user.orbitUrl}</div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-noid-secondary" />
                </Link>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setDrawerOpen(false)}
                    className="py-2.5 rounded-xl bg-noid-red text-center text-xs font-bold hover:bg-noid-redBright transition"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setDrawerOpen(false)}
                    className="py-2.5 rounded-xl bg-white/5 border border-white/10 text-center text-xs font-bold hover:bg-white/10 transition"
                  >
                    Create Account
                  </Link>
                </div>
              )}
            </div>

            <div className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
              {GROUPS.map((group) => (
                <div key={group.title}>
                  <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-[0.16em] text-noid-muted">
                    {group.title}
                  </p>
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active = pathname === item.to;
                      return (
                        <Link
                          key={item.to}
                          to={item.to}
                          onClick={() => setDrawerOpen(false)}
                          className={cn(
                            'flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition',
                            active
                              ? 'bg-noid-redSoft text-noid-redBright'
                              : 'text-white/85 hover:bg-white/[0.05] hover:text-white',
                          )}
                        >
                          <Icon className="w-4 h-4 shrink-0" />
                          <span className="flex-1">{item.label}</span>
                          {'badge' in item && item.badge && (
                            <span className="text-[9px] font-extrabold px-1.5 py-0.5 rounded bg-noid-red text-white">
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
