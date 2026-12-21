import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Minus, Plus, ShieldCheck, ShoppingBag, Tag, Trash2, Truck, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/PageHeader';
import { formatINR } from '../utils/format';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    cartSubtotal,
    cartMrpTotal,
    promoCode,
    promoDiscount,
    shippingFee,
    cartTotal,
    updateQuantity,
    removeFromCart,
    applyPromo,
    removePromo,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; message: string } | null>(null);

  const freeShippingRemaining = Math.max(0, 999 - cartSubtotal);
  const progress = Math.min(100, (cartSubtotal / 999) * 100);
  const totalSavings = Math.max(0, cartMrpTotal - cartSubtotal) + promoDiscount;

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(codeInput);
    setPromoMsg(res);
    if (res.ok) setCodeInput('');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <div className="w-16 h-16 rounded-2xl bg-noid-card border border-white/10 flex items-center justify-center mx-auto">
          <ShoppingBag className="w-7 h-7 text-noid-red" />
        </div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Your Bag is Empty</h1>
        <p className="text-sm text-noid-secondary">Add an NFC card, Orbit pass, or drop item to get started.</p>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
        >
          Shop All Products <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="SHOPPING BAG"
        title={`Your Cart (${cart.reduce((s, i) => s + i.quantity, 0)})`}
        breadcrumbs={[{ label: 'Cart' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-8 space-y-4">
          {/* Free Shipping Bar */}
          <div className="noid-card-surface rounded-2xl p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
              <Truck className="w-4 h-4 text-noid-red shrink-0" />
              {freeShippingRemaining === 0 ? (
                <span className="text-noid-greenText">Unlocked Free Express Shipping across India!</span>
              ) : (
                <span>
                  Add <span className="text-white font-bold">{formatINR(freeShippingRemaining)}</span> more for Free Express Shipping
                </span>
              )}
            </div>
            <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-noid-red to-noid-redBright transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Items */}
          <div className="space-y-3">
            {cart.map((item, idx) => (
              <div
                key={`${item.productId}-${item.variantName}-${item.size}-${item.engravingText}-${idx}`}
                className="noid-card-surface rounded-2xl p-3.5 sm:p-4 flex gap-3.5 sm:gap-4"
              >
                <Link to={`/products/${item.slug}`} className="w-24 h-24 rounded-xl overflow-hidden bg-black shrink-0 border border-white/[0.06]">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <Link
                        to={`/products/${item.slug}`}
                        className="text-sm sm:text-base font-bold text-white hover:text-noid-redBright transition line-clamp-1"
                      >
                        {item.name}
                      </Link>
                      <div className="flex flex-wrap gap-x-2.5 gap-y-0.5 text-[11px] text-noid-secondary mt-0.5">
                        {item.variantName && <span>Finish: {item.variantName}</span>}
                        {item.size && <span>Size: {item.size}</span>}
                        {item.engravingText && (
                          <span className="text-noid-redBright font-semibold">Engrave: “{item.engravingText}”</span>
                        )}
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(idx)}
                      aria-label="Remove item"
                      className="text-noid-muted hover:text-noid-redBright p-1 transition"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-3 pt-2">
                    <div className="flex items-center rounded-full bg-black/60 border border-white/15 h-8 px-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(idx, item.quantity - 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-xs font-bold">{item.quantity}</span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(idx, item.quantity + 1)}
                        className="w-6 h-6 rounded-full flex items-center justify-center hover:bg-white/10"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="flex items-baseline gap-1.5">
                      <span className="text-sm sm:text-base font-extrabold">{formatINR(item.price * item.quantity)}</span>
                      {item.mrp > item.price && (
                        <span className="text-[11px] text-noid-muted line-through">{formatINR(item.mrp * item.quantity)}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-4 space-y-4">
          <div className="noid-card-surface rounded-3xl p-5 sm:p-6 space-y-4 lg:sticky lg:top-24">
            <h2 className="font-heading text-lg font-bold">Order Summary</h2>

            {/* Promo */}
            <form onSubmit={handlePromo} className="space-y-2">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-noid-muted absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder="Promo (NOID10, LAUNCH200)"
                    className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red text-xs uppercase outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-noid-red text-xs font-bold transition"
                >
                  Apply
                </button>
              </div>
              {promoCode && (
                <div className="flex items-center justify-between px-3 py-1.5 rounded-lg bg-noid-greenSoft text-noid-greenText text-xs font-semibold">
                  <span>{promoCode} applied (−{formatINR(promoDiscount)})</span>
                  <button type="button" onClick={removePromo} aria-label="Remove promo">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
              {promoMsg && !promoCode && (
                <p className="text-[11px] text-noid-redBright">{promoMsg.message}</p>
              )}
            </form>

            <div className="space-y-2.5 pt-2 border-t border-white/[0.08] text-sm">
              <div className="flex justify-between text-noid-secondary">
                <span>Subtotal</span>
                <span className="text-white font-semibold">{formatINR(cartSubtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-noid-greenText">
                  <span>Promo Discount</span>
                  <span className="font-semibold">−{formatINR(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-noid-secondary">
                <span>Shipping</span>
                <span className={shippingFee === 0 ? 'text-noid-greenText font-semibold' : 'text-white font-semibold'}>
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/[0.08] text-base font-extrabold">
                <span>Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
              {totalSavings > 0 && (
                <p className="text-xs text-noid-greenText font-semibold text-right">
                  You&apos;re saving {formatINR(totalSavings)} on this order!
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="w-full py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold flex items-center justify-center gap-2 shadow-noid-pill transition active:scale-[0.98]"
            >
              Proceed to Checkout <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-2 text-[11px] text-noid-muted pt-1">
              <ShieldCheck className="w-4 h-4 text-noid-greenText" />
              Secure SSL Checkout • UPI • Cards • COD
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
