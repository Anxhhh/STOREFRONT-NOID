import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight } from 'lucide-react';

interface PageHeaderProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  breadcrumbs?: { label: string; to?: string }[];
  backTo?: string;
  action?: React.ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  eyebrow,
  title,
  subtitle,
  breadcrumbs,
  backTo,
  action,
}) => (
  <div className="mb-6 sm:mb-8">
    {breadcrumbs && (
      <nav className="flex items-center gap-1.5 text-[11px] text-noid-muted mb-3 overflow-x-auto no-scrollbar">
        <Link to="/" className="hover:text-white transition whitespace-nowrap">
          Home
        </Link>
        {breadcrumbs.map((b, i) => (
          <React.Fragment key={i}>
            <ChevronRight className="w-3 h-3 shrink-0" />
            {b.to ? (
              <Link to={b.to} className="hover:text-white transition whitespace-nowrap">
                {b.label}
              </Link>
            ) : (
              <span className="text-noid-secondary whitespace-nowrap">{b.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>
    )}
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
      <div className="flex items-start gap-3">
        {backTo && (
          <Link
            to={backTo}
            aria-label="Go back"
            className="mt-1 w-9 h-9 rounded-xl bg-white/[0.05] border border-white/10 flex items-center justify-center hover:border-noid-red transition shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
        )}
        <div>
          {eyebrow && (
            <p className="text-[10.5px] font-bold uppercase tracking-[0.18em] text-noid-redBright mb-1">
              {eyebrow}
            </p>
          )}
          <h1 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white">
            {title}
          </h1>
          {subtitle && <p className="text-sm text-noid-secondary mt-1.5 max-w-2xl leading-relaxed">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  </div>
);
