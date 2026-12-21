import React, { useState } from 'react';
import { Save } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PageHeader } from '../components/PageHeader';

export const EditProfilePage: React.FC = () => {
  const { user, updateProfile } = useStore();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [handle, setHandle] = useState(user?.handle || '');
  const [orbitUrl, setOrbitUrl] = useState(user?.orbitUrl || '');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone, handle, orbitUrl });
  };

  return (
    <div className="max-w-3xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow="ACCOUNT SETTINGS"
        title="Edit Profile"
        subtitle="Update your contact info and public NOID Orbit handle."
        breadcrumbs={[{ label: 'Account', to: '/account' }, { label: 'Edit Profile' }]}
        backTo="/account"
      />

      <form onSubmit={handleSubmit} className="noid-card-surface rounded-3xl p-6 sm:p-8 space-y-5">
        <div className="flex items-center gap-4 pb-5 border-b border-white/[0.08]">
          <div className="w-16 h-16 rounded-2xl bg-noid-red flex items-center justify-center font-display text-2xl font-black shadow-noid-glow-sm">
            {(name || 'N').slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-bold">{name || 'NOID Member'}</p>
            <p className="text-xs text-noid-muted">{orbitUrl}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Full Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Creator Handle</label>
            <input
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Phone Number</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-noid-secondary block mb-1.5">Orbit Public URL</label>
          <input
            value={orbitUrl}
            onChange={(e) => setOrbitUrl(e.target.value)}
            className="w-full px-4 py-3 rounded-xl bg-black/60 border border-white/10 focus:border-noid-red outline-none text-sm"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
        >
          <Save className="w-4 h-4" /> Save Changes
        </button>
      </form>
    </div>
  );
};
