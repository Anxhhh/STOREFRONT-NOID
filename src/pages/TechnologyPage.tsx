import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  Cpu,
  Droplets,
  Gem,
  Leaf,
  Lock,
  Radio,
  X,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';

export const TechnologyPage: React.FC = () => {
  const pillars = [
    { icon: Radio, title: 'Dual-Antenna NTAG 424 DNA', desc: 'Tuned copper coil array with ferrite shielding reads cleanly through wallets and matte stainless steel.' },
    { icon: Gem, title: '304 Steel & Grade-5 Titanium', desc: 'PVD obsidian coated and precision laser-etched for scratch resistance that survives years in a pocket.' },
    { icon: Droplets, title: 'IP68 Sealed Core', desc: 'Spills, rain, and pool decks are no match. Zero exposed battery or delicate charging pins.' },
    { icon: Lock, title: 'Zero-Tracking Privacy', desc: 'End-to-end TLS 1.3 links. Share only what you toggle on — hide numbers or lock decks anytime.' },
    { icon: Cpu, title: 'Sub-250ms Redirects', desc: 'Edge-cached Orbit profiles open near-instantaneously on 4G, 5G, and Wi-Fi networks worldwide.' },
    { icon: Leaf, title: 'End Paper Waste', desc: 'One reusable NOID card replaces over 2,000 disposable paper business cards across your career.' },
  ];

  const compare = [
    { feature: 'Instant tap-to-save contact', noid: true, paper: false },
    { feature: 'Update links without reprinting', noid: true, paper: false },
    { feature: 'Waterproof & tear-proof metal build', noid: true, paper: false },
    { feature: 'Live tap analytics & click tracking', noid: true, paper: false },
    { feature: 'Zero app required for receivers', noid: true, paper: true },
    { feature: 'Zero trees cut per connection', noid: true, paper: false },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-12">
      <PageHeader
        eyebrow="HARDWARE & ENGINEERING"
        title="Our Technology / Why NOID"
        subtitle="Built like precision wearable hardware — engineered to outlast every paper stack you'll ever carry."
        breadcrumbs={[{ label: 'Our Technology' }]}
      />

      {/* Visual Hero Banner */}
      <div className="relative rounded-3xl overflow-hidden border border-white/10 min-h-[260px] flex items-center">
        <img
          src="./images/prod-titanium-card.jpg"
          alt="NOID Titanium Engineering"
          className="absolute inset-0 w-full h-full object-cover object-right opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-transparent" />
        <div className="relative z-10 p-6 sm:p-10 max-w-xl space-y-3">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-noid-redBright">
            PRECISION CRAFTED
          </span>
          <h2 className="font-display text-2xl sm:text-4xl font-black leading-tight">
            0.8mm Thin.
            <br />
            Built for 100,000+ Taps.
          </h2>
          <p className="text-sm text-white/75 leading-relaxed">
            Metal normally blocks radio waves. We solved it with a recessed acoustic-grade ferrite window and high-gain copper coil calibrated for modern smartphone NFC readers.
          </p>
        </div>
      </div>

      {/* Pillars */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {pillars.map(({ icon: Icon, title, desc }) => (
          <div key={title} className="noid-card-surface rounded-2xl p-5 space-y-2.5">
            <div className="w-11 h-11 rounded-xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center">
              <Icon className="w-5 h-5 text-noid-red" />
            </div>
            <h3 className="font-heading text-base font-bold">{title}</h3>
            <p className="text-xs sm:text-[13px] text-noid-secondary leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Comparison Matrix */}
      <section className="noid-card-surface rounded-3xl overflow-hidden">
        <div className="p-6 border-b border-white/[0.08]">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold">NOID vs Paper Business Cards</h2>
        </div>
        <div className="divide-y divide-white/[0.06]">
          <div className="grid grid-cols-12 px-5 py-3 text-[11px] font-bold uppercase tracking-wider text-noid-muted bg-black/40">
            <div className="col-span-6">Feature</div>
            <div className="col-span-3 text-center text-noid-redBright">NOID Card</div>
            <div className="col-span-3 text-center">Paper Card</div>
          </div>
          {compare.map((row) => (
            <div key={row.feature} className="grid grid-cols-12 px-5 py-3.5 items-center text-xs sm:text-sm">
              <div className="col-span-6 text-white/90 font-medium">{row.feature}</div>
              <div className="col-span-3 flex justify-center">
                <span className="w-6 h-6 rounded-full bg-noid-greenSoft flex items-center justify-center">
                  <Check className="w-3.5 h-3.5 text-noid-greenText" />
                </span>
              </div>
              <div className="col-span-3 flex justify-center">
                {row.paper ? (
                  <Check className="w-4 h-4 text-noid-muted" />
                ) : (
                  <X className="w-4 h-4 text-noid-red/70" />
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="flex justify-center">
        <Link
          to="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
        >
          Explore Hardware Lineup <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
