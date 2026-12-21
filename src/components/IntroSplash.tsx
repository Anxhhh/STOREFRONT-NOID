import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { NoidLogo } from './NoidLogo';

interface IntroSplashProps {
  visible: boolean;
  onComplete: () => void;
}

/**
 * Sleek ~1.9s futuristic launch splash showcasing the NOID. brand mark
 * inside animated crimson orbital rings before revealing the storefront.
 */
export const IntroSplash: React.FC<IntroSplashProps> = ({ visible, onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return;
    setProgress(0);
    const start = performance.now();
    const duration = 1850;
    let raf = 0;

    const tick = (now: number) => {
      const pct = Math.min(100, ((now - start) / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        raf = window.requestAnimationFrame(tick);
      } else {
        window.setTimeout(onComplete, 180);
      }
    };
    raf = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(raf);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] bg-black flex flex-col items-center justify-center overflow-hidden px-6"
        >
          {/* Ambient radial crimson pulse */}
          <div
            aria-hidden
            className="absolute w-[520px] h-[520px] rounded-full bg-noid-red/15 blur-[110px] animate-pulse-glow"
          />

          {/* Orbital spinning SVG rings */}
          <motion.svg
            viewBox="0 0 320 320"
            className="absolute w-[290px] h-[290px] sm:w-[360px] sm:h-[360px] pointer-events-none"
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          >
            <ellipse
              cx="160"
              cy="160"
              rx="132"
              ry="52"
              fill="none"
              stroke="rgba(229,25,55,0.55)"
              strokeWidth="1.2"
              transform="rotate(-24 160 160)"
            />
            <ellipse
              cx="160"
              cy="160"
              rx="140"
              ry="48"
              fill="none"
              stroke="rgba(255,255,255,0.18)"
              strokeWidth="1"
              strokeDasharray="6 8"
              transform="rotate(32 160 160)"
            />
            <circle cx="282" cy="112" r="4" fill="#FF2442" />
            <circle cx="48" cy="204" r="2.8" fill="#FFFFFF" />
          </motion.svg>

          {/* Center NOID. logo reveal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 flex flex-col items-center gap-4"
          >
            <NoidLogo size="xl" className="h-10 sm:h-14 drop-shadow-[0_0_24px_rgba(229,25,55,0.45)]" />
            <div className="flex items-center gap-2 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.28em] text-noid-redBright">
              <span className="w-1.5 h-1.5 rounded-full bg-noid-red animate-pulse" />
              ORBIT OS // BASE 1 INITIALIZING
            </div>

            {/* Progress bar */}
            <div className="w-56 sm:w-64 h-[2px] bg-white/10 rounded-full overflow-hidden mt-3">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-noid-redDark via-noid-red to-white shadow-noid-glow-sm transition-none"
              />
            </div>

            <div className="font-mono text-[10px] tracking-[0.2em] text-noid-muted">
              SYNC {Math.round(progress).toString().padStart(3, '0')}%
            </div>
          </motion.div>

          {/* Skip button */}
          <button
            type="button"
            onClick={onComplete}
            className="absolute bottom-8 px-4 py-1.5 rounded-full border border-white/15 bg-white/[0.04] hover:border-noid-red/60 text-[10px] font-bold uppercase tracking-[0.2em] text-white/70 hover:text-white transition"
          >
            Skip Intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
