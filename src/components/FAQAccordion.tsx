import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type { FAQItem } from '../types';
import { cn } from '../utils/format';

interface FAQAccordionProps {
  items: FAQItem[];
  defaultOpenId?: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ items, defaultOpenId }) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId ?? null);

  return (
    <div className="space-y-2.5">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={cn(
              'rounded-2xl border transition-colors overflow-hidden',
              isOpen
                ? 'bg-[#131317] border-noid-red/45'
                : 'bg-[#0D0D10] border-white/[0.08] hover:border-white/20',
            )}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left"
            >
              <span className="text-[13px] sm:text-sm font-semibold text-white leading-snug">{item.question}</span>
              <span
                className={cn(
                  'w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-all',
                  isOpen ? 'bg-noid-red/20 text-noid-red rotate-180' : 'bg-white/5 text-noid-secondary',
                )}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4 text-[13px] text-noid-secondary leading-relaxed border-t border-white/[0.06] pt-3">
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
};
