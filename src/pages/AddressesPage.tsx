import React, { useState } from 'react';
import { Check, MapPin, Plus, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/PageHeader';
import { cn } from '../utils/format';

export const AddressesPage: React.FC = () => {
  const { addresses, addAddress, deleteAddress, setDefaultAddress } = useStore();
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({
    label: 'Home',
    fullName: '',
    phone: '',
    line1: '',
    line2: '',
    city: '',
    state: '',
    pincode: '',
    isDefault: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addAddress({ ...form, isDefault: form.isDefault || addresses.length === 0 });
    setAdding(false);
    setForm({ label: 'Home', fullName: '', phone: '', line1: '', line2: '', city: '', state: '', pincode: '', isDefault: false });
  };

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6">
      <PageHeader
        eyebrow="DELIVERY BOOK"
        title="My Addresses"
        subtitle="Manage saved locations for faster one-tap checkout."
        breadcrumbs={[{ label: 'Account', to: '/account' }, { label: 'My Addresses' }]}
        backTo="/account"
        action={
          <button
            type="button"
            onClick={() => setAdding((v) => !v)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-noid-red hover:bg-noid-redBright text-xs font-bold shadow-noid-pill transition"
          >
            {adding ? <X className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
            {adding ? 'Cancel' : 'Add Address'}
          </button>
        }
      />

      {adding && (
        <form onSubmit={handleSubmit} className="noid-card-surface rounded-3xl p-5 sm:p-6 space-y-4">
          <h2 className="font-heading text-base font-bold">New Delivery Address</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <input required placeholder="Label (Home / Studio / Work)" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
            <input required placeholder="Full Name" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
            <input required placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
            <input required placeholder="Pincode" value={form.pincode} onChange={(e) => setForm({ ...form, pincode: e.target.value })} className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
            <input required placeholder="Address Line 1 (House / Building / Street)" value={form.line1} onChange={(e) => setForm({ ...form, line1: e.target.value })} className="sm:col-span-2 px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
            <input required placeholder="City" value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
            <input required placeholder="State" value={form.state} onChange={(e) => setForm({ ...form, state: e.target.value })} className="px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm" />
          </div>
          <label className="flex items-center gap-2 text-xs text-noid-secondary cursor-pointer">
            <input type="checkbox" checked={form.isDefault} onChange={(e) => setForm({ ...form, isDefault: e.target.checked })} className="accent-[#E51937]" />
            Set as default shipping address
          </label>
          <button type="submit" className="px-6 py-3 rounded-full bg-noid-red text-sm font-bold shadow-noid-pill">
            Save Address
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {addresses.map((addr) => (
          <div
            key={addr.id}
            className={cn(
              'rounded-2xl p-5 border space-y-2 relative transition',
              addr.isDefault ? 'bg-noid-redSoft border-noid-red/50' : 'noid-card-surface',
            )}
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-noid-redBright">
                <MapPin className="w-3.5 h-3.5" /> {addr.label}
              </span>
              {addr.isDefault && (
                <span className="px-2 py-0.5 rounded-full bg-noid-red text-[9.5px] font-bold uppercase flex items-center gap-1">
                  <Check className="w-3 h-3" /> Default
                </span>
              )}
            </div>
            <p className="text-sm font-bold text-white">{addr.fullName}</p>
            <p className="text-xs text-noid-secondary leading-relaxed">
              {addr.line1}{addr.line2 ? `, ${addr.line2}` : ''}<br />
              {addr.city}, {addr.state} — {addr.pincode}
            </p>
            <p className="text-xs text-noid-muted">{addr.phone}</p>

            <div className="flex items-center gap-3 pt-3 border-t border-white/[0.08]">
              {!addr.isDefault && (
                <button
                  type="button"
                  onClick={() => setDefaultAddress(addr.id)}
                  className="text-xs font-semibold text-white hover:text-noid-redBright"
                >
                  Set as Default
                </button>
              )}
              <button
                type="button"
                onClick={() => deleteAddress(addr.id)}
                className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-noid-muted hover:text-noid-redBright"
              >
                <Trash2 className="w-3.5 h-3.5" /> Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
