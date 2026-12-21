import React, { useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Check, ChevronRight, MapPin, Package, Search, Truck, XCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/PageHeader';
import { cn, formatINR } from '../utils/format';

const STATUS_STYLE: Record<string, string> = {
  Placed: 'bg-white/10 text-white border-white/20',
  Packed: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  Shipped: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  'Out for Delivery': 'bg-noid-redSoft text-noid-redBright border-noid-red/40',
  Delivered: 'bg-noid-greenSoft text-noid-greenText border-noid-green/35',
  Cancelled: 'bg-zinc-800 text-noid-muted border-white/10',
};

export const MyOrdersPage: React.FC = () => {
  const { orders } = useStore();

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="ORDER HISTORY"
        title="My Orders"
        subtitle="Review past purchases, view details, or track active shipments."
        breadcrumbs={[{ label: 'Account', to: '/account' }, { label: 'My Orders' }]}
        backTo="/account"
      />

      {orders.length === 0 ? (
        <div className="noid-card-surface rounded-3xl p-12 text-center space-y-3">
          <Package className="w-10 h-10 text-noid-red mx-auto" />
          <h3 className="font-heading text-lg font-bold">No orders yet</h3>
          <Link to="/products" className="inline-block px-6 py-2.5 rounded-full bg-noid-red text-xs font-bold">
            Shop Gear
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <Link
              key={order.id}
              to={`/account/orders/${order.id}`}
              className="block noid-card-interactive rounded-2xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.06]">
                <div>
                  <p className="text-sm font-bold">{order.id}</p>
                  <p className="text-[11px] text-noid-muted">Placed {order.date} • {order.paymentMethod}</p>
                </div>
                <span className={cn('px-3 py-1 rounded-full text-[11px] font-bold border', STATUS_STYLE[order.status])}>
                  {order.status}
                </span>
              </div>

              <div className="flex items-center gap-3 overflow-x-auto no-scrollbar">
                {order.items.map((item, i) => (
                  <img
                    key={i}
                    src={item.image}
                    alt={item.name}
                    className="w-14 h-14 rounded-xl object-cover border border-white/10 shrink-0"
                  />
                ))}
                <div className="ml-auto flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <p className="text-xs text-noid-muted">Total</p>
                    <p className="text-base font-extrabold">{formatINR(order.total)}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-noid-muted" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export const OrderDetailsPage: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>();
  const { getOrderById, cancelOrder } = useStore();
  const order = orderId ? getOrderById(orderId) : undefined;

  if (!order) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-3">
        <h1 className="font-display text-2xl font-bold">Order not found</h1>
        <Link to="/account/orders" className="inline-block px-6 py-2.5 rounded-full bg-noid-red text-xs font-bold">
          Back to My Orders
        </Link>
      </div>
    );
  }

  const canCancel = order.status === 'Placed' || order.status === 'Packed';

  return (
    <div className="max-w-5xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6">
      <PageHeader
        eyebrow={`PLACED ${order.date.toUpperCase()}`}
        title={`Order ${order.id}`}
        subtitle={`Tracking ID: ${order.trackingId} • ${order.estimatedDelivery}`}
        breadcrumbs={[
          { label: 'Account', to: '/account' },
          { label: 'Orders', to: '/account/orders' },
          { label: order.id },
        ]}
        backTo="/account/orders"
        action={
          <span className={cn('px-3.5 py-1.5 rounded-full text-xs font-bold border self-start', STATUS_STYLE[order.status])}>
            {order.status}
          </span>
        }
      />

      {/* Timeline */}
      <div className="noid-card-surface rounded-3xl p-5 sm:p-6">
        <h2 className="font-heading text-base font-bold mb-5 flex items-center gap-2">
          <Truck className="w-4 h-4 text-noid-red" /> Live Status
        </h2>
        <div className="space-y-4">
          {order.timeline.map((step, i) => (
            <div key={i} className="flex gap-3.5">
              <div className="flex flex-col items-center">
                <div
                  className={cn(
                    'w-6 h-6 rounded-full flex items-center justify-center border shrink-0',
                    step.completed
                      ? 'bg-noid-red border-noid-red text-white shadow-noid-glow-sm'
                      : 'bg-black border-white/20 text-transparent',
                  )}
                >
                  <Check className="w-3.5 h-3.5" />
                </div>
                {i < order.timeline.length - 1 && (
                  <div className={cn('w-0.5 flex-1 min-h-[24px] my-1', step.completed ? 'bg-noid-red/60' : 'bg-white/10')} />
                )}
              </div>
              <div className="pb-2">
                <p className={cn('text-sm font-bold', step.completed ? 'text-white' : 'text-noid-muted')}>
                  {step.status}
                </p>
                <p className="text-xs text-noid-secondary">
                  {step.date} • {step.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        <div className="md:col-span-7 noid-card-surface rounded-3xl p-5 space-y-4">
          <h2 className="font-heading text-base font-bold">Items ({order.items.length})</h2>
          {order.items.map((item, i) => (
            <Link key={i} to={`/products/${item.slug}`} className="flex items-center gap-3.5 group">
              <img src={item.image} alt={item.name} className="w-16 h-16 rounded-xl object-cover border border-white/10" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold group-hover:text-noid-redBright transition truncate">{item.name}</p>
                <p className="text-xs text-noid-muted">
                  Qty {item.quantity}{item.variantName ? ` • ${item.variantName}` : ''}
                </p>
                {item.engravingText && (
                  <p className="text-[11px] text-noid-redBright font-semibold">Engraving: {item.engravingText}</p>
                )}
              </div>
              <span className="text-sm font-bold">{formatINR(item.price * item.quantity)}</span>
            </Link>
          ))}
        </div>

        <div className="md:col-span-5 space-y-4">
          <div className="noid-card-surface rounded-3xl p-5 space-y-2 text-sm">
            <h2 className="font-heading text-base font-bold mb-2">Payment Summary</h2>
            <div className="flex justify-between text-noid-secondary">
              <span>Subtotal</span><span className="text-white">{formatINR(order.subtotal)}</span>
            </div>
            {order.discount > 0 && (
              <div className="flex justify-between text-noid-greenText">
                <span>Discount</span><span>−{formatINR(order.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-noid-secondary">
              <span>Shipping</span><span className="text-white">{order.shipping === 0 ? 'FREE' : formatINR(order.shipping)}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-white/10 font-extrabold text-base">
              <span>Total</span><span>{formatINR(order.total)}</span>
            </div>
            <p className="text-[11px] text-noid-muted pt-1">Paid via {order.paymentMethod}</p>
          </div>

          <div className="noid-card-surface rounded-3xl p-5 space-y-1">
            <p className="text-xs font-bold uppercase tracking-wider text-noid-muted flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-noid-red" /> Shipping Address
            </p>
            <p className="text-sm font-bold">{order.address.fullName}</p>
            <p className="text-xs text-noid-secondary leading-relaxed">
              {order.address.line1}, {order.address.city}, {order.address.state} — {order.address.pincode}
            </p>
            <p className="text-xs text-noid-muted">{order.address.phone}</p>
          </div>

          {canCancel && (
            <button
              type="button"
              onClick={() => cancelOrder(order.id)}
              className="w-full py-3 rounded-full bg-white/5 hover:bg-noid-red/20 border border-white/15 hover:border-noid-red/50 text-xs font-bold text-noid-redBright flex items-center justify-center gap-2 transition"
            >
              <XCircle className="w-4 h-4" /> Cancel Order
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export const TrackOrderPage: React.FC = () => {
  const [params] = useSearchParams();
  const { getOrderById, orders } = useStore();
  const [input, setInput] = useState(params.get('id') || orders[0]?.id || '');
  const [searchedId, setSearchedId] = useState(params.get('id') || orders[0]?.id || '');

  const order = searchedId ? getOrderById(searchedId) : undefined;

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6">
      <PageHeader
        eyebrow="LIVE TRACKING"
        title="Track My Order"
        subtitle="Enter your NOID Order ID (e.g. NOID-849201) or AWB tracking number."
        breadcrumbs={[{ label: 'Track Order' }]}
      />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSearchedId(input);
        }}
        className="flex flex-col sm:flex-row gap-2.5"
      >
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-noid-muted absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="NOID-849201 or BLR99402188IN"
            className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-noid-card border border-white/15 focus:border-noid-red outline-none text-sm"
          />
        </div>
        <button
          type="submit"
          className="px-7 py-3.5 rounded-2xl bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
        >
          Track Shipment
        </button>
      </form>

      {order ? (
        <div className="noid-card-surface rounded-3xl p-6 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/[0.08]">
            <div>
              <p className="text-xs text-noid-muted">Order {order.id} • AWB {order.trackingId}</p>
              <h2 className="font-display text-xl font-extrabold mt-0.5">{order.status}</h2>
              <p className="text-xs text-noid-greenText font-semibold mt-0.5">Est. Delivery: {order.estimatedDelivery}</p>
            </div>
            <Link
              to={`/account/orders/${order.id}`}
              className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-xs font-bold"
            >
              View Order Details
            </Link>
          </div>

          <div className="space-y-4">
            {order.timeline.map((step, i) => (
              <div key={i} className="flex gap-3.5">
                <div className="flex flex-col items-center">
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full flex items-center justify-center border shrink-0',
                      step.completed
                        ? 'bg-noid-red border-noid-red text-white shadow-noid-glow-sm'
                        : 'bg-black border-white/20 text-transparent',
                    )}
                  >
                    <Check className="w-4 h-4" />
                  </div>
                  {i < order.timeline.length - 1 && (
                    <div className={cn('w-0.5 flex-1 min-h-[26px] my-1', step.completed ? 'bg-noid-red/60' : 'bg-white/10')} />
                  )}
                </div>
                <div>
                  <p className={cn('text-sm font-bold', step.completed ? 'text-white' : 'text-noid-muted')}>
                    {step.status}
                  </p>
                  <p className="text-xs text-noid-secondary">
                    {step.date} • {step.location}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="noid-card-surface rounded-3xl p-10 text-center space-y-2">
          <Package className="w-9 h-9 text-noid-red mx-auto" />
          <p className="text-sm font-bold">No shipment found for “{searchedId}”</p>
          <p className="text-xs text-noid-secondary">Try one of your demo IDs: NOID-849201 or NOID-791044.</p>
        </div>
      )}
    </div>
  );
};
