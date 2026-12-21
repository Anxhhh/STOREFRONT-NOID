import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { LEGAL_DOCUMENTS } from '../data/storeData';
import { PageHeader } from '../components/PageHeader';
import { cn } from '../utils/format';

export const LegalPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const doc = slug ? LEGAL_DOCUMENTS[slug] : undefined;
  const allDocs = Object.values(LEGAL_DOCUMENTS);

  if (!doc) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <h1 className="font-display text-3xl font-bold">Policy Not Found</h1>
        <Link to="/legal/privacy-policy" className="inline-block mt-5 px-6 py-3 rounded-full bg-noid-red text-sm font-bold">
          View Privacy Policy
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-3.5 sm:px-6 py-6 sm:py-10">
      <PageHeader
        eyebrow={`LEGAL • UPDATED ${doc.lastUpdated.toUpperCase()}`}
        title={doc.title}
        subtitle={doc.subtitle}
        breadcrumbs={[{ label: 'Policies' }, { label: doc.title }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3">
          <div className="flex lg:flex-col gap-1.5 overflow-x-auto no-scrollbar pb-2 lg:sticky lg:top-24">
            {allDocs.map((item) => (
              <Link
                key={item.slug}
                to={`/legal/${item.slug}`}
                className={cn(
                  'px-3.5 py-2.5 rounded-xl text-xs font-semibold whitespace-nowrap border transition',
                  item.slug === doc.slug
                    ? 'bg-noid-redSoft border-noid-red/40 text-noid-redBright'
                    : 'bg-noid-surface border-white/[0.06] text-noid-secondary hover:text-white',
                )}
              >
                {item.title}
              </Link>
            ))}
          </div>
        </aside>

        <article className="lg:col-span-9 space-y-5">
          <div className="rounded-2xl p-4 bg-noid-redSoft border border-noid-red/30 flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-noid-redBright shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-white/90 font-medium leading-relaxed">{doc.summary}</p>
          </div>

          <div className="noid-card-surface rounded-3xl p-6 sm:p-8 space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="font-heading text-base sm:text-lg font-bold text-white">{section.heading}</h2>
                {section.body.map((para, i) => (
                  <p key={i} className="text-xs sm:text-sm text-noid-secondary leading-relaxed">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </div>
    </div>
  );
};
