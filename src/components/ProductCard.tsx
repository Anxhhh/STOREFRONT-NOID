import React from 'react';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { TiltSurface } from './MotionPrimitives';
import { cn, formatINR, getSavings } from '../utils/format';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact';
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, variant = 'default', className }) => {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.id);
  const savings = getSavings(product.price, product.mrp);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  if (variant === 'compact') {
    return (
      <Link
        to={`/products/${product.slug}`}
        className={cn(
          'group noid-card-interactive rounded-2xl overflow-hidden flex flex-col shrink-0',
          className,
        )}
      >
        <div className="relative aspect-square bg-[#09090B] overflow-hidden">
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <button
            type="button"
            onClick={handleWishlist}
            aria-label={saved ? 'Remove from wishlist' : 'Save to wishlist'}
            className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/60 backdrop-blur-md border border-white/10 flex items-center justify-center hover:border-noid-red transition"
          >
            <Heart
              className={cn('w-3.5 h-3.5 transition-colors', saved ? 'fill-noid-red text-noid-red' : 'text-white/80')}
            />
          </button>
        </div>
        <div className="p-2.5 flex flex-col gap-0.5">
          <h3 className="text-[12px] font-semibold text-white truncate group-hover:text-noid-redBright transition-colors">
            {product.shortName}
          </h3>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[12px] font-bold text-white/95">{formatINR(product.price)}</span>
            {savings > 0 && (
              <span className="text-[10px] text-noid-muted line-through">{formatINR(product.mrp)}</span>
            )}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <TiltSurface maxTilt={5} className="h-full rounded-2xl">
    <Link
      to={`/products/${product.slug}`}
      className={cn(
        'group noid-card-interactive rounded-2xl overflow-hidden flex flex-col justify-between relative h-full',
        className,
      )}
    >
      <div className="relative aspect-[4/3] sm:aspect-square bg-[#08080A] overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F0F12] via-[#0F0F12]/40 to-transparent" />

        {product.badge && (
          <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold tracking-wide bg-noid-red text-white shadow-noid-glow-sm">
            {product.badge}
          </span>
        )}

        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}
          className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center hover:border-noid-red active:scale-90 transition"
        >
          <Heart
            className={cn('w-4 h-4 transition-colors', saved ? 'fill-noid-red text-noid-red' : 'text-white')}
          />
        </button>
      </div>

      <div className="p-3 sm:p-3.5 flex flex-col gap-1.5 flex-1 justify-between">
        <div>
          <h3 className="text-[13px] sm:text-sm font-semibold text-white leading-snug line-clamp-1 group-hover:text-noid-redBright transition-colors">
            {product.name}
          </h3>
          <div className="flex items-center gap-1 mt-1 text-[11px] text-noid-secondary">
            <Star className="w-3 h-3 fill-noid-amber text-noid-amber" />
            <span className="font-semibold text-white/90">{product.rating.toFixed(1)}</span>
            <span className="text-noid-muted">
              ({product.reviewCount >= 1000 ? `${(product.reviewCount / 1000).toFixed(1)}k` : product.reviewCount})
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1.5">
          <div className="flex flex-wrap items-center gap-x-1.5 gap-y-1 min-w-0">
            <span className="text-[15px] sm:text-base font-extrabold text-white tracking-tight">
              {formatINR(product.price)}
            </span>
            {product.mrp > product.price && (
              <span className="text-[11px] text-noid-muted line-through">{formatINR(product.mrp)}</span>
            )}
            {savings > 0 && (
              <span className="px-1.5 py-0.5 rounded-full text-[9.5px] font-bold bg-noid-greenSoft text-noid-greenText whitespace-nowrap">
                Save {formatINR(savings)}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`Add ${product.name} to cart`}
            className="w-8 h-8 sm:w-9 sm:h-9 shrink-0 rounded-xl bg-white text-black flex items-center justify-center hover:bg-noid-red hover:text-white active:scale-90 transition shadow-sm"
          >
            <ShoppingCart className="w-4 h-4 stroke-[2.2]" />
          </button>
        </div>
      </div>
    </Link>
    </TiltSurface>
  );
};
