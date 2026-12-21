import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ArrowRight } from 'lucide-react';
import { FAQS } from '../data/storeData';
import { FAQAccordion } from '../components/FAQAccordion';
import { PageHeader } from '../components/PageHeader';
import { cn } from '../utils/format';

const CATEGORIES = ['All', 'General', 'NFC & Setup', 'NOID Orbit', 'Orders & Shipping', 'Returns & Warranty'] as const;

export const FAQPage: React.FC = () => {
  const [cat, setCat] = useState<(typeof CATEGORIES)[number]>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    return FAQS.filter((item) => {
      const catMatch = cat === 'All' || item.category === cat;
      const q = query.trim().toLowerCase();
      const qMatch = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [cat, query]);

  return (
    <div className="max-w-4xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10 space-y-6">
      <PageHeader
        eyebrow="HELP CENTER"
        title="Frequently Asked Questions"
        subtitle="Everything about NFC setup, Orbit profiles, delivery timelines, and warranties."
        breadcrumbs={[{ label: 'FAQs' }]}
      />

      <div className="relative">
        <Search className="w-4 h-4 text-noid-muted absolute left-4 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search questions (e.g. shipping, iPhone, Orbit, warranty)..."
          className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-noid-card border border-white/10 focus:border-noid-red outline-none text-sm"
        />
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={cn(
              'px-3.5 py-2 rounded-full text-xs font-semibold whitespace-nowrap border transition',
              cat === c
                ? 'bg-noid-red text-white border-noid-red shadow-noid-glow-sm'
                : 'bg-noid-card border-white/10 text-noid-secondary hover:text-white',
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {filtered.length > 0 ? (
        <FAQAccordion items={filtered} defaultOpenId={filtered[0]?.id} />
      ) : (
        <div className="noid-card-surface rounded-2xl p-8 text-center text-sm text-noid-secondary">
          No FAQs matched your search.
        </div>
      )}

      <div className="noid-card-surface rounded-3xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
        <div>
          <h3 className="font-heading text-base font-bold">Still need help?</h3>
          <p className="text-xs text-noid-secondary mt-0.5">Our support crew answers fast via email or studio line.</p>
        </div>
        <Link
          to="/contact"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-noid-red hover:bg-noid-redBright text-xs font-bold whitespace-nowrap"
        >
          Contact Support <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
};
