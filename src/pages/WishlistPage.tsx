import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Heart } from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { PageHeader } from '../components/PageHeader';

export const WishlistPage: React.FC = () => {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="SAVED GEAR"
        title={`My Wishlist (${savedProducts.length})`}
        subtitle="Items you love — move them to cart whenever you're ready."
        breadcrumbs={[{ label: 'Wishlist' }]}
      />

      {savedProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {savedProducts.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      ) : (
        <div className="noid-card-surface rounded-3xl p-14 text-center space-y-4">
          <div className="w-14 h-14 rounded-2xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center mx-auto">
            <Heart className="w-7 h-7 text-noid-red" />
          </div>
          <h2 className="font-heading text-xl font-bold">Your wishlist is empty</h2>
          <p className="text-sm text-noid-secondary">Tap the heart icon on any card or drop to save it here.</p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill"
          >
            Explore Store <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      )}
    </div>
  );
};
