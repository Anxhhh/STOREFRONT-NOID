import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Package, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatINR } from '../utils/format';

export const OrderConfirmationPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById } = useStore();
  const order = orderId ? getOrderById(orderId) : undefined;

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 sm:py-16 space-y-6">
      <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-b from-noid-green/12 via-noid-card to-noid-surface border border-noid-green/35 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-noid-greenSoft border border-noid-green/40 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-9 h-9 text-noid-greenText" />
        </div>
        <span className="inline-block text-[10.5px] font-bold uppercase tracking-[0.22em] text-noid-greenText">
          ORDER CONFIRMED
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-black">Thank You for Choosing NOID.</h1>
        <p className="text-sm text-noid-secondary max-w-md mx-auto">
          Your order <span className="text-white font-bold">{order?.id || orderId}</span> is locked in. We&apos;ll send your live tracking link once it leaves our studio.
        </p>

        {order && (
          <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 text-left">
            <div className="rounded-2xl bg-black/50 border border-white/[0.08] p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-noid-muted">Order ID</p>
              <p className="text-sm font-bold mt-0.5">{order.id}</p>
            </div>
            <div className="rounded-2xl bg-black/50 border border-white/[0.08] p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-noid-muted">Estimated Delivery</p>
              <p className="text-sm font-bold text-noid-greenText mt-0.5">{order.estimatedDelivery}</p>
            </div>
            <div className="rounded-2xl bg-black/50 border border-white/[0.08] p-3.5">
              <p className="text-[10px] uppercase tracking-wider text-noid-muted">Amount Paid</p>
              <p className="text-sm font-bold mt-0.5">{formatINR(order.total)}</p>
            </div>
          </div>
        )}
      </div>

      {order && (
        <div className="noid-card-surface rounded-3xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold">
            <Package className="w-4 h-4 text-noid-red" /> Items in Your Shipment
          </div>
          <div className="space-y-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover border border-white/10" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate">{item.name}</p>
                  <p className="text-xs text-noid-muted">Qty {item.quantity} {item.variantName ? `• ${item.variantName}` : ''}</p>
                </div>
                <span className="text-sm font-bold">{formatINR(item.price * item.quantity)}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          to={order ? `/track-order?id=${order.id}` : '/track-order'}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
        >
          <Truck className="w-4 h-4" /> Track My Order
        </Link>
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-sm font-semibold transition"
        >
          Continue Shopping <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
