import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  ChevronRight,
  Gem,
  Infinity as InfinityIcon,
  Layers,
  Link2,
  Mail,
  Play,
  QrCode,
  RotateCcw,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Star,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import {
  CATEGORIES,
  FAQS,
  HERO_SLIDES,
  PRODUCTS,
  REVIEWS,
  VIDEO_REELS,
} from '../data/storeData';
import type { VideoReel } from '../types';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { FAQAccordion } from '../components/FAQAccordion';
import { NoidCard3D } from '../components/three/NoidCard3D';
import { OrbitSphere3D } from '../components/three/OrbitSphere3D';
import { IntroSplash } from '../components/IntroSplash';
import { MarqueeStrip, ScrollReveal, TiltSurface } from '../components/MotionPrimitives';
import { cn, formatINR } from '../utils/format';

export const HomePage: React.FC = () => {
  const { subscribeNewsletter } = useStore();
  const [showIntro, setShowIntro] = useState(() => {
    try {
      return !window.sessionStorage.getItem('noid_intro_seen_v1');
    } catch {
      return true;
    }
  });
  const [slideIndex, setSlideIndex] = useState(0);
  const [activeReel, setActiveReel] = useState<VideoReel | null>(null);
  const [email, setEmail] = useState('');
  const [subFeedback, setSubFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const dismissIntro = () => {
    setShowIntro(false);
    try {
      window.sessionStorage.setItem('noid_intro_seen_v1', '1');
    } catch {
      // ignore
    }
  };

  useEffect(() => {
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7500);
    return () => window.clearInterval(id);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];
  const bestsellers = PRODUCTS.filter((p) => p.isBestseller).slice(0, 4);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 4);
  const featuredFaqs = FAQS.filter((f) => f.featured);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    const res = subscribeNewsletter(email);
    setSubFeedback(res);
    if (res.ok) setEmail('');
  };

  return (
    <>
      <IntroSplash visible={showIntro} onComplete={dismissIntro} />

      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 pt-3 sm:pt-5 space-y-9 sm:space-y-14">
        {/* 3. INTERACTIVE 3D HERO BANNER */}
        <section aria-label="Featured" className="relative">
          <div className="relative rounded-3xl overflow-hidden border border-white/[0.12] bg-[#060608]/90 min-h-[540px] lg:min-h-[560px] flex items-center shadow-noid-card">
            {/* Background subtle eclipse lighting */}
            <div aria-hidden className="absolute inset-0 bg-grid-subtle opacity-45" />
            <div
              aria-hidden
              className="pointer-events-none absolute -right-24 -top-24 w-[480px] h-[480px] rounded-full bg-noid-red/22 blur-[120px] animate-pulse-glow"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -bottom-24 w-[360px] h-[360px] rounded-full bg-noid-red/12 blur-[100px]"
            />

            <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-center px-5 sm:px-10 lg:px-12 py-8 sm:py-10">
              {/* Left Copy */}
              <div className="lg:col-span-6 space-y-4">
                <div className="flex flex-wrap items-center gap-2">
                  <motion.span
                    key={`eyebrow-${currentSlide.id}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-noid-redSoft border border-noid-red/40 text-[10px] font-bold uppercase tracking-[0.2em] text-noid-redBright"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-noid-red animate-pulse" />
                    {currentSlide.eyebrow}
                  </motion.span>
                  <button
                    type="button"
                    onClick={() => setShowIntro(true)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/10 hover:border-noid-red/50 text-[10px] font-semibold text-noid-secondary hover:text-white transition"
                  >
                    <RotateCcw className="w-3 h-3" /> Replay Intro
                  </button>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <h1 className="font-display text-[32px] sm:text-5xl lg:text-[54px] font-black leading-[1.03] tracking-tight text-white whitespace-pre-line">
                      {currentSlide.headline}
                    </h1>
                    <p className="mt-3.5 text-[13px] sm:text-base text-white/75 leading-relaxed max-w-md">
                      {currentSlide.subtext}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Live Hardware Telemetry Chips */}
                <div className="flex flex-wrap gap-2 pt-1">
                  {[
                    { icon: Sparkles, label: 'ORBIT BASE 1' },
                    { icon: Wifi, label: 'NTAG 424 DNA' },
                    { icon: QrCode, label: 'Comet Map + QR' },
                  ].map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[10.5px] font-semibold text-white/80"
                    >
                      <Icon className="w-3 h-3 text-noid-redBright" />
                      {label}
                    </span>
                  ))}
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <Link
                    to={currentSlide.primaryCta.to}
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-white text-xs sm:text-sm font-bold shadow-noid-pill active:scale-95 transition"
                  >
                    {currentSlide.primaryCta.label}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    to={currentSlide.secondaryCta.to}
                    className="inline-flex items-center gap-2 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-black/50 backdrop-blur-md border border-white/25 hover:border-white/60 text-white text-xs sm:text-sm font-semibold active:scale-95 transition"
                  >
                    {currentSlide.secondaryCta.label}
                  </Link>
                </div>

                {/* Slide Dots */}
                <div className="flex items-center gap-2 pt-2">
                  {HERO_SLIDES.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={`Go to slide ${idx + 1}`}
                      onClick={() => setSlideIndex(idx)}
                      className={cn(
                        'h-1.5 rounded-full transition-all',
                        idx === slideIndex ? 'w-7 bg-noid-red shadow-noid-glow-sm' : 'w-2 bg-white/30 hover:bg-white/60',
                      )}
                    />
                  ))}
                </div>
              </div>

              {/* Right Interactive 3D NOID. ORBIT BASE 1 Card */}
              <div className="lg:col-span-6 relative">
                <NoidCard3D
                  finish="obsidian-red"
                  heightClass="h-[290px] sm:h-[360px] lg:h-[420px]"
                  showControls
                  autoFlipHint
                />
              </div>
            </div>
          </div>
        </section>

        {/* INFINITE FUTURISTIC TELEMETRY MARQUEE */}
        <MarqueeStrip className="-mx-3.5 sm:-mx-6" />

        {/* REAL CARD EDITION SHOWCASE ("Meet ORBIT BASE 1") */}
        <ScrollReveal>
          <section className="rounded-3xl overflow-hidden border border-noid-red/30 bg-gradient-to-br from-[#16080B] via-[#09090C] to-[#0B0B0F] grid grid-cols-1 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 relative aspect-square sm:aspect-[4/3] lg:aspect-auto lg:h-full min-h-[280px] overflow-hidden">
              <img
                src="./images/noid-orbit-base1-real.jpg"
                alt="NOID Orbit Base 1 Metal NFC Card — Front & Back Orbital Diagram"
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/70 backdrop-blur-md border border-noid-red/40 text-[10px] font-bold uppercase tracking-[0.18em] text-noid-redBright">
                Real Hardware • Base 1
              </div>
            </div>

            <div className="lg:col-span-6 p-6 sm:p-10 space-y-5">
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-noid-redBright">
                  FLAGSHIP DROP
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black leading-[1.06] mt-1.5">
                  ORBIT BASE 1.
                  <br />
                  <span className="text-white/75">Built Like an Artifact.</span>
                </h2>
                <p className="text-sm text-noid-secondary leading-relaxed mt-3">
                  Embossed obsidian metal stamped with brushed silver <span className="text-white font-semibold">NOID.</span> on the front, crimson anodized edges, and our signature solar comet orbital chart with dynamic QR etched on the back.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {[
                  { title: 'Front Face', sub: 'Silver NOID. Foil + Topographic Grain' },
                  { title: 'Reverse Map', sub: 'Halley, Encke & Saturn Orbital Etch' },
                  { title: 'Crimson Edge', sub: '0.8mm CNC Steel Anodized Bevel' },
                ].map((spec) => (
                  <div key={spec.title} className="rounded-2xl bg-black/50 border border-white/[0.08] p-3">
                    <p className="text-xs font-bold text-noid-redBright">{spec.title}</p>
                    <p className="text-[11px] text-noid-secondary mt-0.5 leading-snug">{spec.sub}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Link
                  to="/products/noid-orbit-card-metal"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-xs sm:text-sm font-bold shadow-noid-pill transition"
                >
                  Inspect Base 1 in 3D <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products/noid-orbit-creator-bundle"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 text-xs sm:text-sm font-semibold transition"
                >
                  Creator Bundle
                </Link>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 4. SHOP BY CATEGORY */}
        <ScrollReveal>
          <section>
            <SectionHeading title="Shop by Category" linkLabel="View All" linkTo="/collections" />
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
              {CATEGORIES.map((cat) => (
                <TiltSurface key={cat.slug} maxTilt={6}>
                  <Link
                    to={cat.slug === 'orbit' ? '/orbit' : `/collections/${cat.slug}`}
                    className="group flex flex-col items-center gap-2"
                  >
                    <div className="w-full aspect-square rounded-2xl noid-card-interactive overflow-hidden p-1.5 sm:p-2 relative">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <span className="text-[11px] sm:text-sm font-semibold text-white/90 group-hover:text-noid-redBright transition-colors text-center leading-tight">
                      {cat.shortLabel}
                    </span>
                  </Link>
                </TiltSurface>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 5. BESTSELLERS ("Most Wanted") */}
        <ScrollReveal>
          <section>
            <SectionHeading title="Most Wanted" subtitle="Our highest-rated tap hardware" linkLabel="View All" linkTo="/products?sort=popular" />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {bestsellers.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 6. NOID ORBIT SPOTLIGHT WITH 3D ORBIT SPHERE */}
        <ScrollReveal>
          <section className="relative rounded-3xl overflow-hidden border border-noid-red/35 bg-noid-orbit-card shadow-noid-glow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center min-h-[320px] sm:min-h-[380px]">
              <div className="lg:col-span-6 relative flex items-center justify-center p-4">
                <OrbitSphere3D heightClass="h-[260px] sm:h-[340px]" />
              </div>

              <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col items-start relative z-10">
                <span className="text-[10.5px] font-bold uppercase tracking-[0.22em] text-noid-redBright mb-2">
                  NOID ORBIT® • LIVE 3D SYSTEM
                </span>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black leading-[1.08] tracking-tight text-white">
                  ONE TAP.
                  <br />
                  YOUR ENTIRE
                  <br />
                  WORLD.
                </h2>
                <p className="mt-3 text-[13px] sm:text-sm text-white/75 leading-relaxed max-w-sm">
                  Create your digital profile, connect socials, portfolio & payments, and share everything in one effortless tap. Move your cursor to tilt the live orbital network.
                </p>
                <Link
                  to="/orbit"
                  className="mt-5 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-noid-red hover:bg-noid-redBright text-white text-xs sm:text-sm font-bold shadow-noid-pill transition active:scale-95"
                >
                  Explore Orbit
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 7. NEW ARRIVALS ("Just Dropped") */}
        <ScrollReveal>
          <section>
            <SectionHeading title="Just Dropped" subtitle="Limited techwear & everyday NFC carry" linkLabel="View All" linkTo="/products?sort=newest" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {newArrivals.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 8. HOW NOID WORKS */}
        <ScrollReveal>
          <section>
            <SectionHeading title="How NOID Works?" linkLabel="Learn More" linkTo="/how-it-works" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 relative">
              {[
                {
                  step: '01. Choose',
                  desc: 'Pick your BASE 1 metal card, PVC card, keychain, or NFC techwear drop.',
                  icon: ShoppingBag,
                },
                {
                  step: '02. Tap',
                  desc: 'Tap against any iPhone or Android — or scan the etched QR code.',
                  icon: Smartphone,
                },
                {
                  step: '03. Connect',
                  desc: 'Instantly launch your Orbit profile with zero app downloads required.',
                  icon: Link2,
                },
              ].map(({ step, desc, icon: Icon }, i) => (
                <TiltSurface key={step} maxTilt={5}>
                  <div className="relative noid-card-surface rounded-2xl p-4 sm:p-5 flex items-center gap-4 group hover:border-noid-red/40 transition h-full">
                    <div className="w-12 h-12 rounded-xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center shrink-0 group-hover:bg-noid-red group-hover:text-white text-noid-red transition">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm sm:text-base font-bold text-white">{step}</h3>
                      <p className="text-[12px] sm:text-[13px] text-noid-secondary mt-0.5 leading-snug">{desc}</p>
                    </div>
                    {i < 2 && (
                      <ChevronRight className="hidden md:block absolute -right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-noid-red/60 bg-black rounded-full z-10" />
                    )}
                  </div>
                </TiltSurface>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 9. WHY NOID */}
        <ScrollReveal>
          <section>
            <SectionHeading title="Why NOID?" linkLabel="Our Tech" linkTo="/technology" />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
              {[
                { label: 'Premium Build', detail: '304 Steel & Titanium', icon: Gem },
                { label: 'Smart & Simple', detail: 'Instant NTAG 424 Tap', icon: Zap },
                { label: 'All-in-One Identity', detail: 'Live Orbit Cloud Sync', icon: Layers },
                { label: 'Built for Gen Z', detail: 'Zero Paper Waste', icon: InfinityIcon },
              ].map(({ label, detail, icon: Icon }) => (
                <TiltSurface key={label} maxTilt={7}>
                  <Link
                    to="/technology"
                    className="noid-card-interactive rounded-2xl p-4 sm:p-5 flex flex-col items-center text-center gap-2.5 h-full"
                  >
                    <div className="w-11 h-11 rounded-xl bg-noid-redSoft border border-noid-red/25 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-noid-red" />
                    </div>
                    <div>
                      <h3 className="text-[13px] sm:text-sm font-bold text-white">{label}</h3>
                      <p className="text-[11px] text-noid-muted mt-0.5">{detail}</p>
                    </div>
                  </Link>
                </TiltSurface>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 10. CUSTOMER REVIEWS */}
        <ScrollReveal>
          <section>
            <SectionHeading
              title="They Get NOID."
              subtitle="Real reviews from creators, founders & students."
              linkLabel="Shop All"
              linkTo="/products"
            />
            <div className="relative">
              <div className="flex gap-3 sm:gap-4 overflow-x-auto no-scrollbar pb-2 snap-x pr-6">
                {REVIEWS.map((rev) => (
                  <article
                    key={rev.id}
                    className="snap-start shrink-0 w-[290px] sm:w-[340px] noid-card-surface rounded-2xl p-4 sm:p-5 flex flex-col justify-between gap-3"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-noid-red to-zinc-900 border border-white/15 flex items-center justify-center text-xs font-extrabold shrink-0">
                        {rev.avatarInitials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-white truncate">{rev.author}</span>
                          <div className="flex items-center gap-0.5 shrink-0">
                            {Array.from({ length: rev.rating }).map((_, idx) => (
                              <Star key={idx} className="w-3 h-3 fill-noid-red text-noid-red" />
                            ))}
                          </div>
                        </div>
                        <p className="text-[11px] text-noid-muted truncate">
                          {rev.role} • {rev.handle}
                        </p>
                      </div>
                    </div>
                    <p className="text-[13px] text-white/85 leading-relaxed">“{rev.quote}”</p>
                    <Link
                      to={`/products/${rev.productSlug}`}
                      className="text-[11px] font-semibold text-noid-redBright hover:underline inline-flex items-center gap-1"
                    >
                      Verified • {rev.productName}
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                  </article>
                ))}
              </div>
              <div aria-hidden className="pointer-events-none hidden sm:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent" />
            </div>
          </section>
        </ScrollReveal>

        {/* 11. INSTAGRAM (CUSTOMER TESTIMONIAL VIDEOS) */}
        <ScrollReveal>
          <section>
            <SectionHeading
              title="Seen on Instagram"
              subtitle="Tap demos & unboxings from the @noid.store community."
              linkLabel="Follow @noid"
              linkTo="/about"
            />
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
              {VIDEO_REELS.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="group relative aspect-[4/5] rounded-2xl overflow-hidden border border-white/[0.09] hover:border-noid-red/60 text-left transition bg-[#0A0A0D]"
                >
                  <img
                    src={reel.thumbnail}
                    alt={reel.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/30" />

                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/65 backdrop-blur-md text-[10px] font-semibold text-white/90">
                    {reel.duration}
                  </span>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 text-black flex items-center justify-center shadow-xl group-hover:bg-noid-red group-hover:text-white group-hover:scale-110 transition">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="text-[12.5px] font-bold text-white leading-tight line-clamp-1">{reel.title}</p>
                    <p className="text-[11px] text-white/70 mt-0.5">
                      {reel.handle} • {reel.views} views
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        </ScrollReveal>

        {/* 12. FAQs */}
        <ScrollReveal>
          <section>
            <SectionHeading
              title="FAQs"
              subtitle="Quick answers to common questions."
              linkLabel="All FAQs"
              linkTo="/faq"
            />
            <FAQAccordion items={featuredFaqs} defaultOpenId={featuredFaqs[0]?.id} />
          </section>
        </ScrollReveal>

        {/* 13. NEWSLETTER */}
        <ScrollReveal>
          <section>
            <div className="rounded-3xl p-5 sm:p-8 bg-noid-newsletter border border-noid-red/30 flex flex-col md:flex-row md:items-center justify-between gap-5 relative overflow-hidden">
              <div className="flex items-start sm:items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-noid-red/15 border border-noid-red/40 flex items-center justify-center shrink-0">
                  <Mail className="w-6 h-6 text-noid-redBright" />
                </div>
                <div>
                  <h2 className="font-heading text-lg sm:text-xl font-bold text-white">Stay in the Loop</h2>
                  <p className="text-[12.5px] sm:text-sm text-white/70 mt-0.5">
                    Get early access to limited drops, Orbit updates, and launch codes.
                  </p>
                </div>
              </div>

              <form onSubmit={handleNewsletter} className="w-full md:w-auto md:min-w-[380px]">
                <div className="flex items-center p-1 rounded-full bg-black/60 border border-white/15 focus-within:border-noid-red/70 transition">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="flex-1 bg-transparent px-4 py-2 text-sm text-white placeholder:text-noid-muted outline-none min-w-0"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="w-10 h-10 rounded-full bg-noid-red hover:bg-noid-redBright text-white flex items-center justify-center shrink-0 active:scale-95 transition shadow-noid-glow-sm"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {subFeedback && (
                  <p className={cn('text-xs mt-2 px-3', subFeedback.ok ? 'text-noid-greenText' : 'text-noid-redBright')}>
                    {subFeedback.message}
                  </p>
                )}
              </form>
            </div>
          </section>
        </ScrollReveal>

        {/* Instagram Reel Preview Modal */}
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
                    aria-label="Close preview"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  <div className="absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-semibold">
                    <span className="w-2 h-2 rounded-full bg-noid-red animate-pulse" />
                    Instagram Reel Preview
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 space-y-2">
                    <p className="text-xs font-bold text-noid-redBright">{activeReel.creator} • {activeReel.handle}</p>
                    <h3 className="text-base font-bold text-white leading-snug">{activeReel.title}</h3>
                    <p className="text-xs text-white/80 leading-relaxed">{activeReel.caption}</p>
                    {(() => {
                      const p = PRODUCTS.find((item) => item.slug === activeReel.productSlug);
                      if (!p) return null;
                      return (
                        <Link
                          to={`/products/${p.slug}`}
                          onClick={() => setActiveReel(null)}
                          className="mt-2 flex items-center gap-3 p-2.5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/15 hover:border-noid-red transition"
                        >
                          <img src={p.image} alt={p.name} className="w-11 h-11 rounded-xl object-cover" />
                          <div className="min-w-0 flex-1">
                            <div className="text-xs font-bold truncate">{p.shortName}</div>
                            <div className="text-[11px] text-noid-greenText font-semibold">{formatINR(p.price)}</div>
                          </div>
                          <span className="px-3 py-1.5 rounded-full bg-noid-red text-[11px] font-bold">Shop</span>
                        </Link>
                      );
                    })()}
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  linkLabel?: string;
  linkTo?: string;
}

const SectionHeading: React.FC<SectionHeadingProps> = ({ title, subtitle, linkLabel, linkTo }) => (
  <div className="flex items-end justify-between gap-3 mb-3.5 sm:mb-4">
    <div>
      <h2 className="font-heading text-lg sm:text-xl lg:text-2xl font-bold tracking-tight text-white">{title}</h2>
      {subtitle && <p className="text-[12px] sm:text-[13px] text-noid-muted mt-0.5">{subtitle}</p>}
    </div>
    {linkLabel && linkTo && (
      <Link
        to={linkTo}
        className="inline-flex items-center gap-1 text-[12px] sm:text-[13px] font-semibold text-noid-redBright hover:text-white transition whitespace-nowrap shrink-0"
      >
        {linkLabel}
        <ArrowRight className="w-3.5 h-3.5" />
      </Link>
    )}
  </div>
);
