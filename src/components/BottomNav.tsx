import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Home, LayoutGrid, Orbit, User } from 'lucide-react';
import { cn } from '../utils/format';

const TABS = [
  { label: 'Home', to: '/', icon: Home },
  { label: 'Shop', to: '/products', icon: LayoutGrid },
  { label: 'Orbit', to: '/orbit', icon: Orbit },
  { label: 'Wishlist', to: '/wishlist', icon: Heart },
  { label: 'Account', to: '/account', icon: User },
];

export const BottomNav: React.FC = () => {
  const { pathname } = useLocation();

  return (
    <nav
      aria-label="App Navigation"
      className="fixed bottom-0 inset-x-0 z-40 lg:hidden glass-bar border-t border-white/[0.09] pb-safe"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 h-16">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const active =
            tab.to === '/'
              ? pathname === '/'
              : tab.to === '/products'
                ? pathname.startsWith('/products') || pathname.startsWith('/collections') || pathname.startsWith('/search')
                : pathname.startsWith(tab.to);

          return (
            <Link
              key={tab.to}
              to={tab.to}
              className="relative flex flex-col items-center justify-center gap-1 transition active:scale-90"
            >
              {active && (
                <span className="absolute top-0 w-10 h-0.5 rounded-full bg-noid-red shadow-noid-glow-sm" />
              )}
              <Icon
                className={cn(
                  'w-5 h-5 transition-colors',
                  active ? 'text-noid-red' : 'text-noid-secondary',
                  active && tab.label === 'Home' && 'fill-noid-red',
                )}
              />
              <span
                className={cn(
                  'text-[10px] font-semibold tracking-wide transition-colors',
                  active ? 'text-noid-redBright' : 'text-noid-secondary',
                )}
              >
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};
