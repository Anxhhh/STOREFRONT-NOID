import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  Check,
  Globe,
  Instagram,
  Layers,
  Link2,
  QrCode,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserPlus,
  Youtube,
  Zap,
} from 'lucide-react';
import { PRODUCTS } from '../data/storeData';
import { useStore } from '../context/StoreContext';
import { OrbitSphere3D } from '../components/three/OrbitSphere3D';
import { NoidCard3D } from '../components/three/NoidCard3D';
import { ScrollReveal } from '../components/MotionPrimitives';
import { cn, formatINR } from '../utils/format';

const ORBIT_MODES = [
  {
    id: 'creator',
    label: 'Creator Mode',
    name: 'Sahil Kumar ✓',
    role: 'Visual Director • Bengaluru',
    links: [
      { label: 'YouTube — 120K subs', icon: Youtube },
      { label: 'Instagram @sahil.creates', icon: Instagram },
      { label: 'Latest Showreel 2027', icon: Globe },
      { label: 'Book a Shoot', icon: Link2 },
    ],
  },
  {
    id: 'founder',
    label: 'Founder Mode',
    name: 'Sahil Kumar ✓',
    role: 'Co-Founder @ NOID Lab',
    links: [
      { label: 'Pitch Deck (Private)', icon: Layers },
      { label: 'Schedule 15-min Intro', icon: Zap },
      { label: 'Save Contact Card (.vcf)', icon: UserPlus },
      { label: 'Company Press Kit', icon: Globe },
    ],
  },
];

export const OrbitPage: React.FC = () => {
  const { addToCart } = useStore();
  const [mode, setMode] = useState<'creator' | 'founder'>('creator');
  const [tapped, setTapped] = useState(false);

  const activeProfile = ORBIT_MODES.find((m) => m.id === mode)!;
  const orbitPass = PRODUCTS.find((p) => p.slug === 'noid-orbit-pro-annual')!;
  const bundle = PRODUCTS.find((p) => p.slug === 'noid-orbit-creator-bundle')!;

  const triggerTap = () => {
    setTapped(true);
    window.setTimeout(() => setTapped(false), 1800);
  };

  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-12 sm:space-y-16">
      {/* Hero */}
      <section className="relative rounded-3xl overflow-hidden border border-noid-red/35 bg-noid-orbit-card shadow-noid-glow">
        <img
          src="./images/orbit-spotlight.jpg"
          alt="NOID Orbit"
          className="absolute inset-0 w-full h-full object-cover object-left opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-black via-black/85 to-black/35" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-10 lg:p-14 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-noid-redSoft border border-noid-red/40 text-[10.5px] font-bold uppercase tracking-[0.22em] text-noid-redBright">
              <Sparkles className="w-3 h-3" /> NOID ORBIT® • LAUNCHING 01 JAN 2027
            </span>
            <h1 className="font-display text-3xl sm:text-5xl font-black leading-[1.04] tracking-tight">
              ONE TAP.
              <br />
              YOUR ENTIRE
              <br />
              <span className="text-noid-redBright text-glow-red">UNIVERSE.</span>
            </h1>
            <p className="text-sm sm:text-base text-white/75 leading-relaxed max-w-lg">
              Orbit is the operating system behind every NOID card. Build a living dark-mode digital identity, switch between Founder & Creator modes live, and track every real-world tap.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <button
                type="button"
                onClick={() => addToCart(bundle)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition active:scale-95"
              >
                Pre-Order Bundle • {formatINR(bundle.price)}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={triggerTap}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-sm font-semibold transition"
              >
                <Smartphone className="w-4 h-4 text-noid-redBright" />
                Simulate NFC Tap
              </button>
            </div>
          </div>

          {/* Interactive Live Phone Preview */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="flex gap-2 mb-4 bg-black/70 p-1 rounded-full border border-white/15">
              {ORBIT_MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id as 'creator' | 'founder')}
                  className={cn(
                    'px-4 py-1.5 rounded-full text-xs font-bold transition',
                    mode === m.id ? 'bg-noid-red text-white shadow-noid-glow-sm' : 'text-noid-secondary hover:text-white',
                  )}
                >
                  {m.label}
                </button>
              ))}
            </div>

            <div
              className={cn(
                'w-[270px] rounded-[34px] p-3 bg-gradient-to-b from-zinc-800 to-zinc-950 border transition-all duration-300 shadow-2xl',
                tapped ? 'border-noid-red shadow-noid-glow scale-[1.03]' : 'border-white/20',
              )}
            >
              <div className="rounded-[26px] bg-[#08080A] border border-white/[0.08] p-4 relative overflow-hidden">
                <div className="w-16 h-1 bg-white/20 rounded-full mx-auto mb-4" />
                {tapped && (
                  <div className="mb-3 px-3 py-1.5 rounded-full bg-noid-greenSoft border border-noid-green/40 text-[10px] font-bold text-noid-greenText text-center animate-pulse">
                    ✓ NFC Tap Detected — Profile Loaded
                  </div>
                )}
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-br from-noid-red to-black border-2 border-noid-red/60 flex items-center justify-center font-display text-lg font-extrabold shadow-noid-glow-sm">
                    SK
                  </div>
                  <h3 className="mt-2.5 text-sm font-bold text-white">{activeProfile.name}</h3>
                  <p className="text-[11px] text-noid-secondary">{activeProfile.role}</p>
                </div>

                <div className="mt-4 space-y-2">
                  {activeProfile.links.map(({ label, icon: Icon }) => (
                    <div
                      key={label}
                      className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.09] hover:border-noid-red/50 transition text-xs font-medium"
                    >
                      <Icon className="w-3.5 h-3.5 text-noid-redBright shrink-0" />
                      <span className="truncate">{label}</span>
                    </div>
                  ))}
                </div>
                <p className="mt-4 text-center text-[9.5px] tracking-[0.2em] uppercase text-noid-muted">
                  Powered by NOID Orbit®
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 3D Orbit Sphere & Base 1 Card Showcase */}
      <ScrollReveal>
        <section className="rounded-3xl noid-card-surface border-noid-red/25 p-5 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-6 space-y-2 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-noid-redBright">
              INTERACTIVE 3D NETWORK
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-bold">Your Links in Living Orbit</h3>
            <OrbitSphere3D heightClass="h-[260px] sm:h-[320px]" />
          </div>
          <div className="lg:col-span-6 space-y-2 text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-noid-redBright">
              BASE 1 PHYSICAL KEY
            </span>
            <h3 className="font-heading text-lg sm:text-xl font-bold">Embossed Metal + Orbital Map</h3>
            <NoidCard3D finish="obsidian-red" heightClass="h-[260px] sm:h-[320px]" showControls />
          </div>
        </section>
      </ScrollReveal>

      {/* Orbit Capabilities */}
      <section>
        <div className="text-center max-w-2xl mx-auto mb-8">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-noid-redBright">DIGITAL IDENTITY OS</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">Built to Replace Linktrees & Paper</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Zap, title: 'Instant Switch Modes', desc: 'Flip between Work, Creator, and Event cards in one tap from your phone.' },
            { icon: BarChart3, title: 'Live Tap Analytics', desc: 'See exact tap counts, top clicked links, cities, and device types in real time.' },
            { icon: QrCode, title: 'Dynamic QR Engine', desc: 'Auto-generated vector QR code matches your card even on older smartphones.' },
            { icon: ShieldCheck, title: 'Private Controls', desc: 'Hide phone numbers or toggle PIN-locked pitch decks whenever you want.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="noid-card-surface rounded-2xl p-5 space-y-2.5">
              <div className="w-10 h-10 rounded-xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center">
                <Icon className="w-5 h-5 text-noid-red" />
              </div>
              <h3 className="font-heading text-base font-bold">{title}</h3>
              <p className="text-xs text-noid-secondary leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Plans */}
      <section>
        <div className="text-center max-w-xl mx-auto mb-8">
          <p className="text-[10.5px] font-bold uppercase tracking-[0.2em] text-noid-redBright">SIMPLE PRICING</p>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold mt-1">Orbit Free vs Orbit Pro</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          <div className="noid-card-surface rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-noid-muted">STARTER</span>
              <h3 className="font-display text-2xl font-extrabold mt-1">Orbit Free</h3>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-4xl font-black">₹0</span>
                <span className="text-xs text-noid-muted">/ forever with any NOID card</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-white/85">
                {['1 Custom dark-mode Orbit profile', 'Unlimited social & web links', 'One-tap VCF contact download', 'Dynamic QR fallback'].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-noid-greenText shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <Link
              to="/collections/cards"
              className="mt-8 w-full py-3 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-center text-sm font-bold transition"
            >
              Get a Card Free Included
            </Link>
          </div>

          <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-b from-noid-red/18 via-[#120A0C] to-[#0B0B0D] border border-noid-red/50 shadow-noid-glow-sm flex flex-col justify-between relative overflow-hidden">
            <span className="absolute top-4 right-4 px-2.5 py-1 rounded-full bg-noid-red text-[10px] font-bold uppercase">
              Most Popular
            </span>
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-noid-redBright">CREATORS & FOUNDERS</span>
              <h3 className="font-display text-2xl font-extrabold mt-1">Orbit Pro</h3>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="text-4xl font-black">{formatINR(orbitPass.price)}</span>
                <span className="text-sm text-noid-muted line-through">{formatINR(orbitPass.mrp)}</span>
                <span className="text-xs text-noid-secondary">/ year</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm text-white/90">
                {[
                  'Everything in Orbit Free',
                  'Multiple Modes (Creator / Work / Event)',
                  'Custom domain & verified badge',
                  'Real-time tap analytics & CSV lead export',
                  'Priority motion themes & video embeds',
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2.5">
                    <Check className="w-4 h-4 text-noid-redBright shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              onClick={() => addToCart(orbitPass)}
              className="mt-8 w-full py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold shadow-noid-pill transition"
            >
              Add Orbit Pro to Cart
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
