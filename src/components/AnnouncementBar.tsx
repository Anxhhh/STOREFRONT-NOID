import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ANNOUNCEMENT_MESSAGES } from '../data/storeData';

export const AnnouncementBar: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 4500);
    return () => window.clearInterval(id);
  }, []);

  const current = ANNOUNCEMENT_MESSAGES[index];

  return (
    <div className="bg-noid-red text-white relative z-50">
      <Link
        to={current.to}
        className="max-w-7xl mx-auto px-3 h-8 sm:h-9 flex items-center justify-center gap-2 text-[11px] sm:text-xs font-semibold tracking-wide hover:bg-black/10 transition-colors"
      >
        <span className="truncate">{current.text}</span>
        <ArrowRight className="w-3.5 h-3.5 shrink-0" />
      </Link>
    </div>
  );
};
