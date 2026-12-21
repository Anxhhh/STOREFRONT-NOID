import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Link2,
  QrCode,
  ShoppingBag,
  Smartphone,
  Wifi,
} from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { cn } from '../utils/format';

export const HowItWorksPage: React.FC = () => {
  const [platform, setPlatform] = useState<'iphone' | 'android'>('iphone');

  const steps = [
    {
      num: '01',
      title: 'Choose Your Hardware',
      desc: 'Pick from brushed stainless Metal, featherlight Carbon PVC, Titanium Edition, Keychain Tag, or MagSafe Phone Disc.',
      icon: ShoppingBag,
    },
    {
      num: '02',
      title: 'Activate Your Orbit ID',
      desc: 'Scan your card once upon unboxing to claim your noid.bio handle, upload links, socials, portfolio, and contact info in 60 seconds.',
      icon: Link2,
    },
    {
      num: '03',
      title: 'Tap to Share Anywhere',
      desc: 'Hold the card near the top edge of an iPhone or the back center of an Android. A notification pops up instantly.',
      icon: Smartphone,
    },
    {
      num: '04',
      title: 'QR Fallback for Every Phone',
      desc: 'On older devices without NFC enabled, anyone can scan the laser-etched high-contrast QR on the reverse side.',
      icon: QrCode,
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-12">
      <PageHeader
        eyebrow="ZERO APPS • ZERO FRICTION"
        title="How NFC Cards Work"
        subtitle="Near Field Communication (NFC) lets your NOID card launch your live digital profile in under half a second."
        breadcrumbs={[{ label: 'How It Works' }]}
      />

      {/* 4-Step Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {steps.map(({ num, title, desc, icon: Icon }) => (
          <div key={num} className="noid-card-surface rounded-2xl p-5 space-y-3 relative overflow-hidden">
            <span className="font-display text-3xl font-black text-white/[0.06] absolute top-3 right-4">
              {num}
            </span>
            <div className="w-11 h-11 rounded-xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center">
              <Icon className="w-5 h-5 text-noid-red" />
            </div>
            <h3 className="font-heading text-base font-bold">{title}</h3>
            <p className="text-xs sm:text-[13px] text-noid-secondary leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      {/* Where to Tap Guide */}
      <section className="rounded-3xl noid-card-surface p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-6 space-y-4">
          <span className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-noid-redBright">
            TAP ZONE GUIDE
          </span>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold">Where to Tap Your Card</h2>
          <div className="flex gap-2">
            {(['iphone', 'android'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPlatform(p)}
                className={cn(
                  'px-4 py-2 rounded-full text-xs font-bold capitalize border transition',
                  platform === p
                    ? 'bg-noid-red text-white border-noid-red shadow-noid-glow-sm'
                    : 'bg-black/50 border-white/10 text-noid-secondary hover:text-white',
                )}
              >
                {p === 'iphone' ? 'iPhone (iOS)' : 'Android'}
              </button>
            ))}
          </div>
          <p className="text-sm text-white/80 leading-relaxed">
            {platform === 'iphone'
              ? 'Hold your NOID card flat against the very top edge near the camera module. iPhone XR, XS, 11, 12, 13, 14, 15, and 16+ read NFC automatically in the background — no settings needed.'
              : 'Hold your NOID card near the upper-center back of the phone. Make sure NFC is toggled ON in Quick Settings (default on Samsung Galaxy, Pixel, OnePlus, Nothing, and Xiaomi flagships).'}
          </p>
          <ul className="space-y-2 text-xs text-noid-secondary">
            {[
              'Works through most slim silicone & TPU cases',
              'Battery-free — never needs charging',
              'Update your profile anytime without replacing the card',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-noid-greenText shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-6 flex justify-center">
          <div className="w-52 h-[380px] rounded-[36px] bg-gradient-to-b from-zinc-900 to-black border-2 border-white/20 p-4 relative flex flex-col items-center justify-between shadow-2xl">
            <div className="w-16 h-4 rounded-full bg-black border border-white/10" />
            <div
              className={cn(
                'absolute left-1/2 -translate-x-1/2 w-28 h-28 rounded-full border-2 border-noid-red/70 bg-noid-red/15 flex items-center justify-center transition-all duration-500 animate-pulse-glow',
                platform === 'iphone' ? 'top-6' : 'top-1/2 -translate-y-1/2',
              )}
            >
              <Wifi className="w-10 h-10 text-noid-redBright rotate-90" />
            </div>
            <div className="text-center pb-2">
              <p className="text-xs font-bold uppercase tracking-widest text-noid-redBright">
                {platform === 'iphone' ? 'Top Edge Antenna' : 'Center Back Antenna'}
              </p>
              <p className="text-[11px] text-noid-muted mt-1">Hold 1 sec to launch</p>
            </div>
          </div>
        </div>
      </section>

      <div className="text-center">
        <Link
          to="/collections/cards"
          className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
        >
          Shop NFC Cards <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
