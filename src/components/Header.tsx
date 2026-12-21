import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingCart, User } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { NoidEmblem, NoidLogo } from './NoidLogo';
import { cn } from '../utils/format';

const DESKTOP_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/products' },
  { label: 'Orbit', to: '/orbit' },
  { label: 'How It Works', to: '/how-it-works' },
  { label: 'Technology', to: '/technology' },
];

export const Header: React.FC = () => {
  const { cartCount, wishlist, setDrawerOpen } = useStore();
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 glass-bar border-b border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-3">
        {/* Left: Hamburger + Desktop Links */}
        <div className="flex items-center gap-4 min-w-0">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className="w-9 h-9 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] flex items-center justify-center transition active:scale-95"
          >
            <Menu className="w-5 h-5 text-white" />
          </button>

          {/* Desktop brand left-aligned; mobile brand centered below */}
          <Link to="/" className="hidden md:flex items-center">
            <NoidLogo size="md" />
          </Link>

          <nav className="hidden lg:flex items-center gap-1 ml-4">
            {DESKTOP_LINKS.map((link) => {
              const active = link.to === '/' ? pathname === '/' : pathname.startsWith(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={cn(
                    'px-3 py-1.5 rounded-full text-[13px] font-medium transition',
                    active
                      ? 'bg-noid-redSoft text-noid-redBright border border-noid-red/30'
                      : 'text-noid-secondary hover:text-white hover:bg-white/[0.05]',
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Center NOID. Wordmark Logo on Mobile (Larger & Dead-Centered) */}
        <Link
          to="/"
          className="md:hidden absolute left-1/2 -translate-x-1/2 flex items-center"
          aria-label="NOID Home"
        >
          <NoidLogo size="lg" className="h-[26px] sm:h-[30px] max-w-[132px] drop-shadow-[0_0_12px_rgba(255,255,255,0.16)]" />
        </Link>

        {/* Right Actions */}
        <div className="flex items-center gap-0.5 sm:gap-2">
          <Link
            to="/search"
            aria-label="Search products"
            className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl hover:bg-white/[0.08] flex items-center justify-center transition active:scale-95"
          >
            <Search className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] text-white/90" />
          </Link>

          <Link
            to="/wishlist"
            aria-label="Wishlist"
            className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl hover:bg-white/[0.08] flex items-center justify-center transition active:scale-95"
          >
            <Heart className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] text-white/90" />
            {wishlist.length > 0 && (
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full bg-noid-red ring-2 ring-black" />
            )}
          </Link>

          <Link
            to="/account"
            aria-label="My Account"
            className="hidden sm:flex w-9 h-9 rounded-xl hover:bg-white/[0.08] items-center justify-center transition active:scale-95"
          >
            <User className="w-[19px] h-[19px] text-white/90" />
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping cart"
            className="relative w-8 h-8 sm:w-9 sm:h-9 rounded-xl hover:bg-white/[0.08] flex items-center justify-center transition active:scale-95"
          >
            <ShoppingCart className="w-[18px] h-[18px] sm:w-[19px] sm:h-[19px] text-white" />
            {cartCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-noid-red text-white text-[10px] font-extrabold flex items-center justify-center shadow-noid-glow-sm">
                {cartCount > 9 ? '9+' : cartCount}
              </span>
            )}
          </Link>

          {/* NOID Emblem in Top Right Corner (Desktop/Tablet) */}
          <Link
            to="/"
            aria-label="NOID Home"
            className="hidden md:flex items-center pl-2.5 ml-1 border-l border-white/[0.12] hover:opacity-85 active:scale-95 transition"
          >
            <NoidEmblem size="md" className="h-7 drop-shadow-[0_0_10px_rgba(255,255,255,0.16)]" />
          </Link>
        </div>
      </div>
    </header>
  );
};
