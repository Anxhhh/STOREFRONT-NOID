import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import type { CategorySlug } from '../types';
import { ProductCard } from '../components/ProductCard';
import { PageHeader } from '../components/PageHeader';
import { cn } from '../utils/format';

export const AllProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = (searchParams.get('category') as CategorySlug | 'all') || 'all';
  const initialSort = searchParams.get('sort') || 'featured';

  const [activeCategory, setActiveCategory] = useState<CategorySlug | 'all'>(initialCat);
  const [sortBy, setSortBy] = useState(initialSort);

  const filtered = useMemo(() => {
    let list = activeCategory === 'all' ? [...PRODUCTS] : PRODUCTS.filter((p) => p.category === activeCategory);
    if (sortBy === 'price-low') list.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-high') list.sort((a, b) => b.price - a.price);
    else if (sortBy === 'popular') list.sort((a, b) => b.reviewCount - a.reviewCount);
    else if (sortBy === 'newest') list.sort((a, b) => (b.isNewArrival ? 1 : 0) - (a.isNewArrival ? 1 : 0));
    return list;
  }, [activeCategory, sortBy]);

  const handleCatChange = (cat: CategorySlug | 'all') => {
    setActiveCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="NOID CATALOG"
        title="All Products"
        subtitle="NFC metal cards, digital Orbit passes, techwear drops, and everyday tap carry."
        breadcrumbs={[{ label: 'All Products' }]}
      />

      {/* Filter & Sort Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {[{ slug: 'all', label: 'All Gear' }, ...CATEGORIES.map((c) => ({ slug: c.slug, label: c.shortLabel }))].map(
            (chip) => {
              const active = activeCategory === chip.slug;
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => handleCatChange(chip.slug as CategorySlug | 'all')}
                  className={cn(
                    'px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition',
                    active
                      ? 'bg-noid-red text-white border-noid-red shadow-noid-glow-sm'
                      : 'bg-noid-card border-white/[0.09] text-noid-secondary hover:text-white hover:border-white/25',
                  )}
                >
                  {chip.label}
                </button>
              );
            },
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-4 h-4 text-noid-muted" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            aria-label="Sort products"
            className="bg-noid-card border border-white/10 rounded-xl px-3 py-2 text-xs font-semibold text-white outline-none focus:border-noid-red"
          >
            <option value="featured">Featured</option>
            <option value="popular">Most Popular</option>
            <option value="newest">Just Dropped</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <p className="text-xs text-noid-muted mb-4">Showing {filtered.length} products</p>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Bottom Orbit Callout */}
      <div className="mt-12 rounded-3xl noid-card-surface border-noid-red/25 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-noid-redBright">BUNDLE & SAVE</span>
          <h3 className="font-heading text-lg sm:text-xl font-bold mt-1">Need a complete creator setup?</h3>
          <p className="text-xs sm:text-sm text-noid-secondary mt-1">
            Get the Metal Card + MagSafe Phone Disc + 6 months Orbit Pro in one box.
          </p>
        </div>
        <Link
          to="/products/noid-orbit-creator-bundle"
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-xs sm:text-sm font-bold whitespace-nowrap shadow-noid-pill transition"
        >
          View Creator Bundle <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
