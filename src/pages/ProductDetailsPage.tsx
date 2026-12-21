import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  Check,
  Heart,
  MessageSquarePlus,
  Minus,
  Play,
  Plus,
  Quote,
  ShieldCheck,
  ShoppingCart,
  Sparkles,
  Star,
  Truck,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PRODUCTS, REVIEWS, VIDEO_REELS } from '../data/storeData';
import type { Review, VideoReel } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { NoidCard3D, type CardFinish } from '../components/three/NoidCard3D';
import { cn, formatINR, getDiscountPercent, getSavings } from '../utils/format';

export const ProductDetailsPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isWishlisted, showToast } = useStore();

  const product = useMemo(() => PRODUCTS.find((p) => p.slug === slug), [slug]);
  const [activeImg, setActiveImg] = useState(0);
  const [viewMode, setViewMode] = useState<'photo' | '3d'>(product?.category === 'cards' ? '3d' : 'photo');
  const [variantIdx, setVariantIdx] = useState(0);
  const [size, setSize] = useState<string | undefined>(product?.sizes?.[1] || product?.sizes?.[0]);
  const [qty, setQty] = useState(1);
  const [engraving, setEngraving] = useState('');
  const [activeReel, setActiveReel] = useState<VideoReel | null>(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [customReviews, setCustomReviews] = useState<Review[]>([]);
  const [revName, setRevName] = useState('');
  const [revRole, setRevRole] = useState('');
  const [revRating, setRevRating] = useState(5);
  const [revQuote, setRevQuote] = useState('');

  if (!product) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Product Not Found</h1>
        <p className="text-noid-secondary mt-2">This drop might be sold out or moved.</p>
        <Link to="/products" className="inline-block mt-6 px-6 py-3 rounded-full bg-noid-red text-sm font-bold">
          Browse All Products
        </Link>
      </div>
    );
  }

  const selectedVariant = product.variants[variantIdx] || product.variants[0];
  const cardFinish: CardFinish =
    selectedVariant?.id?.includes('titanium') || selectedVariant?.name?.toLowerCase().includes('silver') || selectedVariant?.id === 'gunmetal'
      ? 'titanium'
      : selectedVariant?.id?.includes('stealth') || selectedVariant?.id === 'carbon-black'
        ? 'stealth-black'
        : 'obsidian-red';
  const effectivePrice = product.price + (selectedVariant?.priceDelta || 0);
  const effectiveMrp = product.mrp + (selectedVariant?.priceDelta || 0);
  const savings = getSavings(effectivePrice, effectiveMrp);
  const discountPct = getDiscountPercent(effectivePrice, effectiveMrp);
  const saved = isWishlisted(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id && (p.category === product.category || p.isBestseller)).slice(0, 4);
  const exactReviews = REVIEWS.filter((r) => r.productSlug === product.slug);
  const fallbackReviews = REVIEWS.filter((r) => r.productSlug !== product.slug);
  const displayedTestimonials = [...customReviews, ...exactReviews, ...fallbackReviews].slice(0, 4 + customReviews.length);
  const orderedReels = [
    ...VIDEO_REELS.filter((v) => v.productSlug === product.slug),
    ...VIDEO_REELS.filter((v) => v.productSlug !== product.slug),
  ].slice(0, 3);

  const ratingBreakdown = [
    { stars: 5, pct: 86 },
    { stars: 4, pct: 10 },
    { stars: 3, pct: 3 },
    { stars: 2, pct: 1 },
    { stars: 1, pct: 0 },
  ];

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revQuote.trim()) return;
    const initials = revName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0]?.toUpperCase() || '')
      .join('');
    const newRev: Review = {
      id: `custom-${Date.now()}`,
      author: revName.trim(),
      handle: `@${revName.trim().toLowerCase().replace(/\s+/g, '')}`,
      role: revRole.trim() || 'Verified Customer',
      rating: revRating,
      quote: revQuote.trim(),
      productSlug: product.slug,
      productName: product.name,
      verified: true,
      date: 'Just now',
      avatarInitials: initials || 'NO',
    };
    setCustomReviews((prev) => [newRev, ...prev]);
    setRevName('');
    setRevRole('');
    setRevQuote('');
    setRevRating(5);
    setShowReviewForm(false);
    showToast('Thanks for sharing your testimonial!', 'success');
  };

  const handleAdd = () => {
    addToCart(product, {
      variantName: selectedVariant?.name,
      size: product.sizes ? size || product.sizes[0] : undefined,
      engravingText: product.engravable ? engraving : undefined,
      quantity: qty,
      priceOverride: effectivePrice,
    });
  };

  const handleBuyNow = () => {
    handleAdd();
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-5 sm:py-9">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-[11px] text-noid-muted mb-5">
        <Link to="/" className="hover:text-white">Home</Link>
        <span>/</span>
        <Link to={`/collections/${product.category}`} className="capitalize hover:text-white">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-noid-secondary truncate">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10">
        {/* Gallery */}
        <div className="lg:col-span-6 space-y-3">
          {product.category === 'cards' && (
            <div className="flex items-center gap-2">
              {(['3d', 'photo'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setViewMode(m)}
                  className={cn(
                    'px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider border transition',
                    viewMode === m
                      ? 'bg-noid-red border-noid-red text-white shadow-noid-glow-sm'
                      : 'bg-noid-card border-white/10 text-noid-secondary hover:text-white',
                  )}
                >
                  {m === '3d' ? 'Interactive 3D' : 'Photos'}
                </button>
              ))}
            </div>
          )}

          <div className="relative aspect-square rounded-3xl overflow-hidden noid-card-surface flex items-center justify-center">
            {viewMode === '3d' && product.category === 'cards' ? (
              <NoidCard3D
                finish={cardFinish}
                engravingText={product.engravable ? engraving : undefined}
                heightClass="h-[290px] sm:h-[360px]"
                showControls
                className="w-full h-full flex flex-col justify-center pb-3 pt-4"
              />
            ) : (
              <>
                <img
                  src={product.gallery[activeImg] || product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                {product.engravable && engraving.trim() && (
                  <div className="absolute bottom-6 inset-x-0 flex justify-center pointer-events-none">
                    <div className="px-4 py-1.5 rounded-full bg-black/75 backdrop-blur-md border border-white/20 text-[11px] tracking-[0.28em] uppercase font-bold text-white/90">
                      Preview: {engraving}
                    </div>
                  </div>
                )}
              </>
            )}
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-noid-red text-xs font-bold shadow-noid-glow-sm pointer-events-none">
                {product.badge}
              </span>
            )}
            <button
              type="button"
              onClick={() => toggleWishlist(product.id)}
              aria-label="Toggle wishlist"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 backdrop-blur-md border border-white/15 flex items-center justify-center hover:border-noid-red transition"
            >
              <Heart className={cn('w-5 h-5', saved ? 'fill-noid-red text-noid-red' : 'text-white')} />
            </button>
          </div>

          {product.gallery.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto no-scrollbar">
              {product.gallery.map((img, i) => (
                <button
                  key={img + i}
                  type="button"
                  onClick={() => {
                    setViewMode('photo');
                    setActiveImg(i);
                  }}
                  className={cn(
                    'w-20 h-20 rounded-2xl overflow-hidden border-2 shrink-0 transition',
                    viewMode === 'photo' && activeImg === i ? 'border-noid-red shadow-noid-glow-sm' : 'border-white/10 opacity-65 hover:opacity-100',
                  )}
                >
                  <img src={img} alt={`${product.name} view ${i + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Details & Buy Box */}
        <div className="lg:col-span-6 space-y-5">
          <div>
            <div className="flex items-center gap-2 text-xs text-noid-secondary mb-2">
              <span className="inline-flex items-center gap-1 font-bold text-white">
                <Star className="w-3.5 h-3.5 fill-noid-amber text-noid-amber" />
                {product.rating.toFixed(1)}
              </span>
              <span>({product.reviewCount} verified reviews)</span>
              {product.nfcChip && (
                <span className="ml-auto inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-semibold">
                  <Wifi className="w-3 h-3 text-noid-red" />
                  {product.nfcChip}
                </span>
              )}
            </div>

            <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-noid-secondary mt-2">{product.tagline}</p>
          </div>

          {/* Pricing */}
          <div className="flex flex-wrap items-center gap-3 p-4 rounded-2xl noid-card-surface">
            <span className="text-3xl font-black tracking-tight">{formatINR(effectivePrice)}</span>
            {effectiveMrp > effectivePrice && (
              <>
                <span className="text-base text-noid-muted line-through">{formatINR(effectiveMrp)}</span>
                <span className="px-2.5 py-1 rounded-full bg-noid-greenSoft text-noid-greenText text-xs font-bold">
                  Save {formatINR(savings)} ({discountPct}% OFF)
                </span>
              </>
            )}
            <p className="w-full text-[11px] text-noid-muted">Inclusive of all taxes • Free shipping on orders ₹999+</p>
          </div>

          {/* Variant Selector */}
          {product.variants.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-noid-secondary mb-2.5">
                Finish: <span className="text-white">{selectedVariant?.name}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => setVariantIdx(idx)}
                    className={cn(
                      'flex items-center gap-2 px-3.5 py-2 rounded-xl border text-xs font-semibold transition',
                      variantIdx === idx
                        ? 'border-noid-red bg-noid-redSoft text-white'
                        : 'border-white/10 bg-noid-card text-noid-secondary hover:border-white/30',
                    )}
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/25"
                      style={{ backgroundColor: v.colorHex }}
                    />
                    {v.name}
                    {v.priceDelta ? <span className="text-noid-muted">+{formatINR(v.priceDelta)}</span> : null}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-noid-secondary mb-2.5">
                Size: <span className="text-white">{size || product.sizes[0]}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={cn(
                      'w-12 h-10 rounded-xl border text-xs font-bold transition',
                      (size || product.sizes?.[0]) === s
                        ? 'border-noid-red bg-noid-red text-white shadow-noid-glow-sm'
                        : 'border-white/10 bg-noid-card text-noid-secondary hover:border-white/30',
                    )}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Engraving */}
          {product.engravable && (
            <div>
              <label htmlFor="engraving" className="text-xs font-bold uppercase tracking-wider text-noid-secondary flex items-center justify-between mb-2">
                <span>Custom Laser Engraving (Free)</span>
                <span className="text-[10px] text-noid-muted">{engraving.length}/22</span>
              </label>
              <input
                id="engraving"
                maxLength={22}
                value={engraving}
                onChange={(e) => setEngraving(e.target.value)}
                placeholder="Enter name or @handle (optional)"
                className="w-full px-4 py-3 rounded-xl bg-noid-card border border-white/10 focus:border-noid-red outline-none text-sm text-white placeholder:text-noid-muted uppercase tracking-wider"
              />
            </div>
          )}

          {/* Qty + CTAs */}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center rounded-full bg-noid-card border border-white/15 h-12 px-1.5">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="w-8 text-center text-sm font-bold">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-white/10"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="flex-1 h-12 rounded-full bg-white text-black hover:bg-zinc-200 font-bold text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>

            <button
              type="button"
              onClick={handleBuyNow}
              className="flex-1 h-12 rounded-full bg-noid-red hover:bg-noid-redBright text-white font-bold text-sm flex items-center justify-center gap-2 shadow-noid-pill active:scale-[0.98] transition"
            >
              <Zap className="w-4 h-4" />
              Buy Now
            </button>
          </div>

          {/* Trust Pills */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[
              { icon: Truck, label: 'Fast Dispatch', sub: '24–48 hrs' },
              { icon: ShieldCheck, label: '2-Yr Warranty', sub: 'NFC chip cover' },
              { icon: Sparkles, label: 'Orbit Ready', sub: 'Free lifetime ID' },
            ].map(({ icon: Icon, label, sub }) => (
              <div key={label} className="rounded-2xl bg-white/[0.03] border border-white/[0.07] p-3 text-center">
                <Icon className="w-4 h-4 text-noid-red mx-auto mb-1" />
                <div className="text-[11px] font-bold">{label}</div>
                <div className="text-[10px] text-noid-muted">{sub}</div>
              </div>
            ))}
          </div>

          {/* Description & Highlights */}
          <div className="space-y-4 pt-3 border-t border-white/[0.08]">
            <div>
              <h2 className="font-heading text-base font-bold mb-2">Overview</h2>
              <p className="text-sm text-noid-secondary leading-relaxed">{product.description}</p>
            </div>
            <ul className="space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2.5 text-sm text-white/90">
                  <span className="mt-0.5 w-4 h-4 rounded-full bg-noid-red/20 flex items-center justify-center shrink-0">
                    <Check className="w-2.5 h-2.5 text-noid-redBright" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>
            <div>
              <h2 className="font-heading text-base font-bold mb-3">Specifications</h2>
              <div className="rounded-2xl overflow-hidden border border-white/[0.08] divide-y divide-white/[0.06]">
                {product.specs.map((spec) => (
                  <div key={spec.label} className="flex items-center justify-between gap-4 px-4 py-2.5 bg-noid-surface text-xs">
                    <span className="text-noid-muted">{spec.label}</span>
                    <span className="font-semibold text-white text-right">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Testimonials Section */}
      <section className="mt-14 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-noid-redBright mb-1">
              COMMUNITY PROOF
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
              Customer Testimonials
            </h2>
            <p className="text-xs sm:text-sm text-noid-secondary mt-1">
              Real experiences from creators, founders &amp; students using {product.shortName}.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowReviewForm((v) => !v)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-noid-red border border-white/15 hover:border-noid-red text-xs font-bold transition whitespace-nowrap self-start sm:self-auto"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {showReviewForm ? 'Close Form' : 'Write a Review'}
          </button>
        </div>

        {/* Interactive Write-a-Review Form */}
        <AnimatePresence>
          {showReviewForm && (
            <motion.form
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleReviewSubmit}
              className="overflow-hidden"
            >
              <div className="noid-card-surface rounded-3xl p-5 sm:p-6 border-noid-red/35 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-heading text-base font-bold">Share Your Experience</h3>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <button
                        key={n}
                        type="button"
                        onClick={() => setRevRating(n)}
                        aria-label={`Rate ${n} stars`}
                        className="p-0.5 transition hover:scale-110"
                      >
                        <Star
                          className={cn(
                            'w-5 h-5',
                            n <= revRating ? 'fill-noid-red text-noid-red' : 'text-white/25',
                          )}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    required
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="Your Name"
                    className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
                  />
                  <input
                    value={revRole}
                    onChange={(e) => setRevRole(e.target.value)}
                    placeholder="Role (e.g. Designer, Founder)"
                    className="px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
                  />
                </div>
                <textarea
                  required
                  rows={3}
                  value={revQuote}
                  onChange={(e) => setRevQuote(e.target.value)}
                  placeholder={`What do you love about ${product.shortName}?`}
                  className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm resize-none"
                />
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-full bg-noid-red hover:bg-noid-redBright text-xs font-bold shadow-noid-pill transition"
                >
                  Post Testimonial
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        {/* Rating Summary + Distribution Bars */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-4 noid-card-surface rounded-3xl p-6 flex flex-col justify-center items-center text-center gap-2 border-noid-red/20">
            <span className="font-display text-5xl font-black tracking-tight text-white">
              {product.rating.toFixed(1)}
            </span>
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-noid-red text-noid-red" />
              ))}
            </div>
            <p className="text-xs text-noid-secondary">
              Based on <span className="text-white font-semibold">{product.reviewCount + customReviews.length}</span> verified ratings
            </p>
            <span className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-noid-greenSoft text-noid-greenText text-[11px] font-bold">
              <Check className="w-3 h-3" /> 96% Would Recommend
            </span>
          </div>

          <div className="md:col-span-8 noid-card-surface rounded-3xl p-6 flex flex-col justify-center gap-2.5">
            {ratingBreakdown.map(({ stars, pct }) => (
              <div key={stars} className="flex items-center gap-3 text-xs">
                <span className="w-9 font-semibold text-white/85 flex items-center gap-1 shrink-0">
                  {stars} <Star className="w-3 h-3 fill-noid-amber text-noid-amber" />
                </span>
                <div className="flex-1 h-2 rounded-full bg-white/[0.08] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-noid-redDark to-noid-redBright"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                <span className="w-9 text-right text-noid-muted font-medium">{pct}%</span>
              </div>
            ))}
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {displayedTestimonials.map((rev) => {
            const isExact = rev.productSlug === product.slug;
            return (
              <article
                key={rev.id}
                className="noid-card-surface rounded-2xl p-5 flex flex-col justify-between gap-3 relative overflow-hidden hover:border-noid-red/40 transition"
              >
                <Quote className="w-10 h-10 text-noid-red/15 absolute top-3 right-3 pointer-events-none" />
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-noid-red to-zinc-900 border border-white/15 flex items-center justify-center text-xs font-extrabold shrink-0">
                    {rev.avatarInitials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm font-bold text-white">{rev.author}</span>
                      <span className="px-2 py-0.5 rounded-full bg-noid-greenSoft text-noid-greenText text-[9.5px] font-bold">
                        Verified Buyer
                      </span>
                    </div>
                    <p className="text-[11px] text-noid-muted">
                      {rev.role} • {rev.handle} • {rev.date}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={cn(
                        'w-3.5 h-3.5',
                        i < rev.rating ? 'fill-noid-red text-noid-red' : 'text-white/20',
                      )}
                    />
                  ))}
                </div>

                <p className="text-sm text-white/90 leading-relaxed">“{rev.quote}”</p>

                <p className="text-[11px] text-noid-secondary">
                  Reviewed:{' '}
                  <span className={cn('font-semibold', isExact ? 'text-noid-redBright' : 'text-white/80')}>
                    {rev.productName}
                  </span>
                </p>
              </article>
            );
          })}
        </div>

        {/* Video Testimonials Strip */}
        <div className="pt-2">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-heading text-base font-bold">Video Testimonials</h3>
            <span className="text-[11px] font-semibold text-noid-muted">From @noid.store community</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            {orderedReels.map((reel) => (
              <button
                key={reel.id}
                type="button"
                onClick={() => setActiveReel(reel)}
                className="group relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden border border-white/[0.09] hover:border-noid-red/60 text-left transition bg-[#0A0A0D]"
              >
                <img
                  src={reel.thumbnail}
                  alt={reel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-black/25" />
                <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-semibold">
                  {reel.duration}
                </span>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-white/90 text-black flex items-center justify-center shadow-xl group-hover:bg-noid-red group-hover:text-white group-hover:scale-110 transition">
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-3">
                  <p className="text-xs font-bold text-white line-clamp-1">{reel.title}</p>
                  <p className="text-[10.5px] text-white/70">
                    {reel.creator} • {reel.views} views
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Video Testimonial Modal */}
      <AnimatePresence>
        {activeReel && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveReel(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="relative z-10 w-full max-w-sm rounded-3xl overflow-hidden border border-white/15 bg-[#0D0D10] shadow-2xl"
            >
              <div className="relative aspect-[4/5]">
                <img src={activeReel.thumbnail} alt={activeReel.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50" />
                <button
                  type="button"
                  onClick={() => setActiveReel(null)}
                  className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 backdrop-blur-md flex items-center justify-center border border-white/15"
                  aria-label="Close video preview"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute inset-x-0 bottom-0 p-4 space-y-2">
                  <p className="text-xs font-bold text-noid-redBright">
                    {activeReel.creator} • {activeReel.handle}
                  </p>
                  <h3 className="text-base font-bold text-white">{activeReel.title}</h3>
                  <p className="text-xs text-white/80 leading-relaxed">{activeReel.caption}</p>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Related Products */}
      <section className="mt-14">
        <h2 className="font-heading text-xl font-bold mb-4">Complete Your Setup</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
};
