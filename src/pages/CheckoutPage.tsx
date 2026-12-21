import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Check, CreditCard, Lock, MapPin, Plus, ShieldCheck, Smartphone, Truck, Wallet } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/PageHeader';
import { cn, formatINR } from '../utils/format';

const PAYMENT_METHODS = [
  { id: 'UPI (GPay / PhonePe / Paytm)', label: 'UPI Instant Pay', sub: 'Fastest • Zero fee', icon: Smartphone },
  { id: 'Credit / Debit Card', label: 'Credit / Debit Card', sub: 'Visa, Mastercard, RuPay', icon: CreditCard },
  { id: 'Netbanking / Wallets', label: 'Netbanking / Wallets', sub: 'All major Indian banks', icon: Wallet },
  { id: 'Cash on Delivery (COD)', label: 'Cash on Delivery', sub: 'Pay at your doorstep', icon: Truck },
];

export const CheckoutPage: React.FC = () => {
  const navigate = useNavigate();
  const { cart, addresses, cartSubtotal, promoDiscount, shippingFee, cartTotal, placeOrder, showToast } = useStore();
  const [selectedAddrId, setSelectedAddrId] = useState(addresses.find((a) => a.isDefault)?.id || addresses[0]?.id);
  const [payment, setPayment] = useState(PAYMENT_METHODS[0].id);
  const [processing, setProcessing] = useState(false);

  if (cart.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-2xl font-bold">Nothing to check out yet</h1>
        <Link to="/products" className="inline-block px-6 py-3 rounded-full bg-noid-red text-sm font-bold">
          Browse Products
        </Link>
      </div>
    );
  }

  const handlePlaceOrder = () => {
    const addr = addresses.find((a) => a.id === selectedAddrId) || addresses[0];
    if (!addr) {
      showToast('Please add a delivery address first.', 'error');
      navigate('/account/addresses');
      return;
    }
    setProcessing(true);
    window.setTimeout(() => {
      const order = placeOrder(addr, payment);
      navigate(`/order-confirmation/${order.id}`);
    }, 650);
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="SECURE CHECKOUT"
        title="Complete Your Order"
        breadcrumbs={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]}
        backTo="/cart"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
        <div className="lg:col-span-7 space-y-6">
          {/* Delivery Address */}
          <section className="noid-card-surface rounded-3xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-heading text-base sm:text-lg font-bold flex items-center gap-2">
                <MapPin className="w-4 h-4 text-noid-red" /> 1. Delivery Address
              </h2>
              <Link
                to="/account/addresses"
                className="text-xs font-semibold text-noid-redBright hover:underline inline-flex items-center gap-1"
              >
                <Plus className="w-3.5 h-3.5" /> Manage
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {addresses.map((addr) => {
                const active = addr.id === selectedAddrId;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => setSelectedAddrId(addr.id)}
                    className={cn(
                      'text-left p-4 rounded-2xl border transition relative',
                      active
                        ? 'bg-noid-redSoft border-noid-red'
                        : 'bg-black/40 border-white/10 hover:border-white/25',
                    )}
                  >
                    {active && (
                      <span className="absolute top-3 right-3 w-5 h-5 rounded-full bg-noid-red flex items-center justify-center">
                        <Check className="w-3 h-3 text-white" />
                      </span>
                    )}
                    <span className="text-[10px] font-bold uppercase tracking-wider text-noid-redBright">{addr.label}</span>
                    <p className="text-sm font-bold text-white mt-0.5">{addr.fullName}</p>
                    <p className="text-xs text-noid-secondary mt-1 leading-relaxed">
                      {addr.line1}, {addr.city}, {addr.state} — {addr.pincode}
                    </p>
                    <p className="text-[11px] text-noid-muted mt-1">{addr.phone}</p>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Payment */}
          <section className="noid-card-surface rounded-3xl p-5 sm:p-6 space-y-4">
            <h2 className="font-heading text-base sm:text-lg font-bold flex items-center gap-2">
              <Lock className="w-4 h-4 text-noid-red" /> 2. Payment Method
            </h2>
            <div className="space-y-2.5">
              {PAYMENT_METHODS.map(({ id, label, sub, icon: Icon }) => {
                const active = payment === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setPayment(id)}
                    className={cn(
                      'w-full flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition',
                      active
                        ? 'bg-noid-redSoft border-noid-red'
                        : 'bg-black/40 border-white/10 hover:border-white/25',
                    )}
                  >
                    <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center shrink-0', active ? 'bg-noid-red text-white' : 'bg-white/5 text-noid-secondary')}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-white">{label}</p>
                      <p className="text-xs text-noid-muted">{sub}</p>
                    </div>
                    <div className={cn('w-5 h-5 rounded-full border-2 flex items-center justify-center', active ? 'border-noid-red' : 'border-white/25')}>
                      {active && <span className="w-2.5 h-2.5 rounded-full bg-noid-red" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </div>

        {/* Summary */}
        <aside className="lg:col-span-5">
          <div className="noid-card-surface rounded-3xl p-5 sm:p-6 space-y-4 lg:sticky lg:top-24">
            <h2 className="font-heading text-lg font-bold">Order Items ({cart.length})</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto pr-1">
              {cart.map((item, i) => (
                <div key={i} className="flex items-center gap-3">
                  <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold truncate">{item.name}</p>
                    <p className="text-[11px] text-noid-muted">
                      Qty {item.quantity}{item.engravingText ? ` • “${item.engravingText}”` : ''}
                    </p>
                  </div>
                  <span className="text-xs font-bold">{formatINR(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="space-y-2 pt-3 border-t border-white/[0.08] text-sm">
              <div className="flex justify-between text-noid-secondary">
                <span>Subtotal</span>
                <span className="text-white">{formatINR(cartSubtotal)}</span>
              </div>
              {promoDiscount > 0 && (
                <div className="flex justify-between text-noid-greenText">
                  <span>Discount</span>
                  <span>−{formatINR(promoDiscount)}</span>
                </div>
              )}
              <div className="flex justify-between text-noid-secondary">
                <span>Shipping</span>
                <span className={shippingFee === 0 ? 'text-noid-greenText' : 'text-white'}>
                  {shippingFee === 0 ? 'FREE' : formatINR(shippingFee)}
                </span>
              </div>
              <div className="flex justify-between pt-3 border-t border-white/[0.08] text-lg font-black">
                <span>Payable Total</span>
                <span>{formatINR(cartTotal)}</span>
              </div>
            </div>

            <button
              type="button"
              disabled={processing}
              onClick={handlePlaceOrder}
              className="w-full py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright disabled:opacity-60 text-sm font-bold shadow-noid-pill transition"
            >
              {processing ? 'Confirming Order...' : `Place Order • ${formatINR(cartTotal)}`}
            </button>

            <p className="text-[11px] text-noid-muted flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-noid-greenText" />
              Encrypted demo checkout — no real charge is made.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
};
