import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/storeData';
import { ProductCard } from '../components/ProductCard';
import { PageHeader } from '../components/PageHeader';

export const CollectionsPage: React.FC = () => {
  const { slug } = useParams<{ slug?: string }>();

  // If no slug, show all collections hub
  if (!slug) {
    return (
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
        <PageHeader
          eyebrow="CURATED DROP LINES"
          title="Collections"
          subtitle="Explore NOID hardware, software, apparel, and everyday tap accessories."
          breadcrumbs={[{ label: 'Collections' }]}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {CATEGORIES.map((cat) => {
            const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
            return (
              <Link
                key={cat.slug}
                to={`/collections/${cat.slug}`}
                className="group relative rounded-3xl overflow-hidden border border-white/[0.1] hover:border-noid-red/60 bg-[#0A0A0D] min-h-[240px] sm:min-h-[280px] flex items-end transition"
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
                <div className="relative z-10 p-6 w-full flex items-end justify-between gap-4">
                  <div>
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-noid-red/20 border border-noid-red/40 text-[10px] font-bold uppercase tracking-wider text-noid-redBright mb-2">
                      {cat.accentText}
                    </span>
                    <h2 className="font-display text-2xl font-extrabold text-white">{cat.name}</h2>
                    <p className="text-xs sm:text-sm text-white/75 mt-1 max-w-md">{cat.description}</p>
                  </div>
                  <div className="shrink-0 flex flex-col items-end gap-2">
                    <span className="text-[11px] font-semibold text-white/70">{count} items</span>
                    <span className="w-10 h-10 rounded-full bg-white text-black group-hover:bg-noid-red group-hover:text-white flex items-center justify-center transition">
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const category = CATEGORIES.find((c) => c.slug === slug);
  if (!category) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold">Collection not found</h1>
        <p className="text-noid-secondary mt-2">Browse our available collections instead.</p>
        <Link to="/collections" className="inline-block mt-6 px-6 py-3 rounded-full bg-noid-red font-bold text-sm">
          All Collections
        </Link>
      </div>
    );
  }

  const items = PRODUCTS.filter((p) => p.category === category.slug);

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <div className="relative rounded-3xl overflow-hidden border border-white/10 mb-8 min-h-[190px] sm:min-h-[240px] flex items-end p-6 sm:p-8">
        <img src={category.image} alt={category.name} className="absolute inset-0 w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/30" />
        <div className="relative z-10 max-w-xl">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-noid-redBright">
            {category.accentText}
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black mt-1">{category.name}</h1>
          <p className="text-sm text-white/75 mt-2">{category.description}</p>
        </div>
      </div>

      <div className="flex items-center justify-between mb-4">
        <span className="text-xs text-noid-muted">{items.length} products in {category.name}</span>
        <Link to="/products" className="text-xs font-semibold text-noid-redBright hover:underline">
          View all store products
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {items.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};
