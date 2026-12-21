import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ChevronRight,
  Heart,
  HelpCircle,
  LogOut,
  MapPin,
  Orbit,
  Package,
  Truck,
  UserCog,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/PageHeader';
import { formatINR } from '../utils/format';

export const AccountDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, orders, wishlist, addresses, logout } = useStore();

  if (!isAuthenticated || !user) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center space-y-5">
        <div className="w-16 h-16 rounded-2xl bg-noid-card border border-white/10 flex items-center justify-center mx-auto">
          <Orbit className="w-8 h-8 text-noid-red" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-extrabold">Sign in to Your NOID Account</h1>
        <p className="text-sm text-noid-secondary">
          Track orders, manage saved addresses, edit your Orbit profile, and access your wishlist.
        </p>
        <div className="flex gap-3 justify-center pt-2">
          <Link to="/login" className="px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill">
            Sign In
          </Link>
          <Link to="/signup" className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-bold">
            Create Account
          </Link>
        </div>
      </div>
    );
  }

  const latestOrder = orders[0];

  const menuItems = [
    { icon: Package, label: 'My Orders', sub: `${orders.length} order${orders.length === 1 ? '' : 's'} placed`, to: '/account/orders' },
    { icon: Truck, label: 'Track My Order', sub: 'Live courier timeline', to: '/track-order' },
    { icon: Heart, label: 'My Wishlist', sub: `${wishlist.length} saved items`, to: '/wishlist' },
    { icon: MapPin, label: 'My Addresses', sub: `${addresses.length} saved locations`, to: '/account/addresses' },
    { icon: UserCog, label: 'Edit Profile', sub: 'Name, email, phone & handle', to: '/account/profile' },
    { icon: HelpCircle, label: 'Help & FAQs', sub: 'Setup guides & support', to: '/faq' },
  ];

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6">
      <PageHeader
        eyebrow="MEMBER HUB"
        title="My Account"
        action={
          <button
            type="button"
            onClick={() => {
              logout();
              navigate('/login');
            }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-noid-red/20 border border-white/10 hover:border-noid-red/40 text-xs font-semibold transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign Out
          </button>
        }
      />

      {/* Profile Hero Card */}
      <div className="rounded-3xl p-5 sm:p-7 bg-gradient-to-r from-noid-red/20 via-[#120B0D] to-[#0D0D10] border border-noid-red/35 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-noid-red flex items-center justify-center font-display text-2xl font-black shadow-noid-glow-sm shrink-0">
            {user.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-heading text-xl font-bold">{user.name}</h2>
              <span className="px-2 py-0.5 rounded-full bg-noid-red text-[10px] font-bold uppercase tracking-wider">
                {user.orbitTier}
              </span>
            </div>
            <p className="text-xs text-noid-secondary mt-0.5">{user.email} • {user.phone}</p>
            <p className="text-xs font-semibold text-noid-redBright mt-1">{user.orbitUrl} • Member since {user.memberSince}</p>
          </div>
        </div>
        <Link
          to="/orbit"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-black hover:bg-noid-red hover:text-white text-xs font-bold transition whitespace-nowrap"
        >
          <Orbit className="w-4 h-4" /> Open Orbit Hub
        </Link>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Orders', value: orders.length, to: '/account/orders' },
          { label: 'Wishlist', value: wishlist.length, to: '/wishlist' },
          { label: 'Addresses', value: addresses.length, to: '/account/addresses' },
        ].map((s) => (
          <Link key={s.label} to={s.to} className="noid-card-interactive rounded-2xl p-4 text-center">
            <div className="font-display text-2xl font-black">{s.value}</div>
            <div className="text-xs text-noid-secondary mt-0.5">{s.label}</div>
          </Link>
        ))}
      </div>

      {/* Latest Order Banner */}
      {latestOrder && (
        <Link
          to={`/account/orders/${latestOrder.id}`}
          className="block noid-card-interactive rounded-2xl p-4 sm:p-5"
        >
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-noid-redBright">LATEST ORDER</span>
              <p className="text-sm sm:text-base font-bold mt-0.5">
                {latestOrder.id} • {latestOrder.status}
              </p>
              <p className="text-xs text-noid-secondary mt-0.5">
                {latestOrder.items.length} item{latestOrder.items.length > 1 ? 's' : ''} • {formatINR(latestOrder.total)} • Est. {latestOrder.estimatedDelivery}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-noid-muted" />
          </div>
        </Link>
      )}

      {/* Navigation Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {menuItems.map(({ icon: Icon, label, sub, to }) => (
          <Link
            key={to}
            to={to}
            className="noid-card-interactive rounded-2xl p-4 flex items-center gap-3.5"
          >
            <div className="w-11 h-11 rounded-xl bg-noid-redSoft border border-noid-red/25 flex items-center justify-center shrink-0">
              <Icon className="w-5 h-5 text-noid-red" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white">{label}</p>
              <p className="text-xs text-noid-muted truncate">{sub}</p>
            </div>
            <ChevronRight className="w-4 h-4 text-noid-muted" />
          </Link>
        ))}
      </div>
    </div>
  );
};
