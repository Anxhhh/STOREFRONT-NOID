import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search, ShoppingBag } from 'lucide-react';

export const NotFoundPage: React.FC = () => (
  <div className="max-w-3xl mx-auto px-4 py-20 sm:py-28 text-center">
    <div className="relative inline-block">
      <span className="font-display text-[96px] sm:text-[148px] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white via-white/80 to-noid-red/40 select-none">
        404
      </span>
      <span className="absolute -bottom-1 inset-x-0 h-1 bg-gradient-to-r from-transparent via-noid-red to-transparent blur-[2px]" />
    </div>
    <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-4">Signal Lost in Orbit.</h1>
    <p className="text-sm text-noid-secondary mt-2 max-w-md mx-auto">
      The page you tried to tap doesn&apos;t exist or has been relocated to another coordinate.
    </p>

    <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
      <Link
        to="/"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
      >
        <Home className="w-4 h-4" /> Back Home
      </Link>
      <Link
        to="/products"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold transition"
      >
        <ShoppingBag className="w-4 h-4" /> Shop All
      </Link>
      <Link
        to="/search"
        className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 hover:bg-white/15 border border-white/10 text-sm font-semibold transition"
      >
        <Search className="w-4 h-4" /> Search
      </Link>
    </div>
  </div>
);
