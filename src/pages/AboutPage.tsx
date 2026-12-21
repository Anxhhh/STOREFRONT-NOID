import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, Sparkles, Target, Users } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { NoidLogo } from '../components/NoidLogo';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-12">
      <PageHeader
        eyebrow="THE MANIFESTO"
        title="About NOID"
        subtitle="We believe first impressions shouldn't end up crumpled in a pocket or thrown in the trash."
        breadcrumbs={[{ label: 'About NOID' }]}
      />

      <div className="relative rounded-3xl overflow-hidden border border-white/10 p-8 sm:p-14 bg-gradient-to-br from-[#16070A] via-black to-[#0B0B0D]">
        <NoidLogo size="xl" className="mb-6" />
        <h2 className="font-display text-2xl sm:text-4xl font-black leading-tight max-w-3xl">
          Built for creators, founders, and builders moving faster than paper.
        </h2>
        <p className="mt-4 text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
          Born in Bengaluru in 2026, NOID started with one obsession: merging minimalist luxury hardware with frictionless digital identity. Our name stands for <span className="text-white font-semibold">Next-Gen Orbit Identity</span> — sleek obsidian objects that bridge your physical presence and online universe in a single tap.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { stat: '25K+', label: 'Taps Powered Daily' },
          { stat: '4.9★', label: 'Average Card Rating' },
          { stat: '19K+', label: 'Indian Pincodes Served' },
          { stat: '2M+', label: 'Paper Cards Replaced' },
        ].map(({ stat, label }) => (
          <div key={label} className="noid-card-surface rounded-2xl p-6 text-center">
            <div className="font-display text-3xl sm:text-4xl font-black text-noid-redBright">{stat}</div>
            <div className="text-xs text-noid-secondary mt-1.5">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { icon: Sparkles, title: 'Design Obsessed', desc: 'OLED black finishes, razor typography, and brushed metal textures you actually want to pull out of your wallet.' },
          { icon: Target, title: 'Zero Friction', desc: 'No app downloads, no awkward typing of handles, no broken links. Tap once and connect immediately.' },
          { icon: Users, title: 'Community Driven', desc: 'Shaped directly by feedback from filmmakers, designers, DJs, engineers, and startup teams across India.' },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="noid-card-surface rounded-2xl p-6 space-y-2.5">
            <div className="w-10 h-10 rounded-xl bg-noid-redSoft border border-noid-red/30 flex items-center justify-center">
              <Icon className="w-5 h-5 text-noid-red" />
            </div>
            <h3 className="font-heading text-lg font-bold">{title}</h3>
            <p className="text-xs sm:text-sm text-noid-secondary leading-relaxed">{desc}</p>
          </div>
        ))}
      </div>

      <div className="rounded-3xl noid-card-surface p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Globe className="w-7 h-7 text-noid-red shrink-0" />
          <div>
            <h3 className="font-heading text-lg font-bold">Custom Cards for Your Team?</h3>
            <p className="text-xs sm:text-sm text-noid-secondary">We engrave branded batches for startups, agencies & events.</p>
          </div>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-noid-red hover:bg-noid-redBright text-sm font-bold whitespace-nowrap shadow-noid-pill transition"
        >
          Talk to Us <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
};
