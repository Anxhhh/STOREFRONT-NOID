import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Sparkles, X } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import { ProductCard } from '../components/ProductCard';
import { PageHeader } from '../components/PageHeader';

const TRENDING_TAGS = ['Metal Card', 'Orbit', 'Titanium', 'Tee', 'Hoodie', 'Cap', 'Keychain', 'Sticker'];

export const SearchPage: React.FC = () => {
  const [params, setParams] = useSearchParams();
  const [query, setQuery] = useState(params.get('q') || '');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [query]);

  const updateQuery = (value: string) => {
    setQuery(value);
    if (value.trim()) setParams({ q: value }, { replace: true });
    else setParams({}, { replace: true });
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="INSTANT DISCOVERY"
        title="Search NOID"
        subtitle="Find NFC cards, Orbit bundles, apparel, and accessories."
        breadcrumbs={[{ label: 'Search' }]}
      />

      {/* Search Input */}
      <div className="relative max-w-2xl mb-5">
        <Search className="w-5 h-5 text-noid-muted absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          type="search"
          autoFocus
          value={query}
          onChange={(e) => updateQuery(e.target.value)}
          placeholder="Search metal card, Orbit, hoodie, keychain..."
          className="w-full pl-12 pr-12 py-4 rounded-2xl bg-noid-card border border-white/15 focus:border-noid-red text-sm sm:text-base text-white placeholder:text-noid-muted outline-none shadow-noid-card"
        />
        {query && (
          <button
            type="button"
            onClick={() => updateQuery('')}
            aria-label="Clear search"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Trending chips */}
      <div className="flex flex-wrap items-center gap-2 mb-8">
        <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-noid-muted mr-1">
          <Sparkles className="w-3.5 h-3.5 text-noid-red" /> Trending
        </span>
        {TRENDING_TAGS.map((tag) => (
          <button
            key={tag}
            type="button"
            onClick={() => updateQuery(tag)}
            className="px-3 py-1.5 rounded-full bg-noid-surface border border-white/10 hover:border-noid-red/60 text-xs font-medium text-white/85 transition"
          >
            {tag}
          </button>
        ))}
      </div>

      <p className="text-xs text-noid-muted mb-4">
        {query.trim()
          ? `${results.length} result${results.length === 1 ? '' : 's'} for “${query.trim()}”`
          : `Showing all ${results.length} products`}
      </p>

      {results.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {results.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="rounded-3xl noid-card-surface p-12 text-center space-y-3">
          <Search className="w-10 h-10 text-noid-red mx-auto opacity-80" />
          <h3 className="font-heading text-lg font-bold">No gear matched “{query}”</h3>
          <p className="text-sm text-noid-secondary">Try searching for “metal”, “Orbit”, “tee”, or “keychain”.</p>
          <button
            type="button"
            onClick={() => updateQuery('')}
            className="px-5 py-2.5 rounded-full bg-noid-red text-xs font-bold"
          >
            Reset Search
          </button>
        </div>
      )}
    </div>
  );
};
