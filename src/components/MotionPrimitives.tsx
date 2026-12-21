import React, { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { cn } from '../utils/format';

/** Razor-thin glowing crimson scroll progress indicator pinned under Header */
export const ScrollProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 32, restDelta: 0.001 });

  return (
    <motion.div
      aria-hidden
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 inset-x-0 h-[2px] z-[60] bg-gradient-to-r from-noid-redDark via-noid-red to-noid-redBright shadow-noid-glow-sm pointer-events-none"
    />
  );
};

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/** Staggered futuristic entrance animation on scroll */
export const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, className, delay = 0, y = 26 }) => (
  <motion.div
    initial={{ opacity: 0, y }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.12 }}
    transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

interface TiltSurfaceProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
}

/** Subtle pointer-reactive 3D perspective tilt + crimson sheen spotlight */
export const TiltSurface: React.FC<TiltSurfaceProps> = ({ children, className, maxTilt = 7 }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('perspective(900px) rotateX(0deg) rotateY(0deg)');
  const [glow, setGlow] = useState({ x: 50, y: 50, opacity: 0 });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * maxTilt * 2;
    const ry = (px - 0.5) * maxTilt * 2;
    setTransform(`perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(4px)`);
    setGlow({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const handleLeave = () => {
    setTransform('perspective(900px) rotateX(0deg) rotateY(0deg) translateZ(0px)');
    setGlow((g) => ({ ...g, opacity: 0 }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={{ transform, transition: 'transform 180ms ease-out' }}
      className={cn('relative will-change-transform', className)}
    >
      {children}
      <div
        aria-hidden
        style={{
          opacity: glow.opacity,
          background: `radial-gradient(240px circle at ${glow.x}% ${glow.y}%, rgba(229,25,55,0.16), transparent 65%)`,
          transition: 'opacity 220ms ease',
        }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] z-20"
      />
    </div>
  );
};

interface MarqueeStripProps {
  items?: string[];
  className?: string;
}

const DEFAULT_ITEMS = [
  'NOID. ORBIT BASE 1',
  'ONE TAP. INFINITE LINKS.',
  'NTAG 424 DNA ENCRYPTED',
  '304 BRUSHED STAINLESS STEEL',
  'EMBOSSED OBSIDIAN EDITION',
  'ZERO APPS REQUIRED',
  'LAUNCHING 01 JAN 2027',
];

/** Infinite horizontal futuristic telemetry marquee */
export const MarqueeStrip: React.FC<MarqueeStripProps> = ({ items = DEFAULT_ITEMS, className }) => {
  const repeated = [...items, ...items];
  return (
    <div
      className={cn(
        'relative overflow-hidden border-y border-white/[0.08] bg-[#08080B]/85 backdrop-blur-md py-3 select-none',
        className,
      )}
    >
      <div className="flex w-max animate-marquee gap-8 sm:gap-12 items-center">
        {repeated.map((text, idx) => (
          <div key={`${text}-${idx}`} className="flex items-center gap-8 sm:gap-12 whitespace-nowrap">
            <span className="font-display text-[11px] sm:text-xs font-extrabold tracking-[0.2em] text-white/80">
              {text}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-noid-red shadow-noid-glow-sm shrink-0" />
          </div>
        ))}
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-black to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-black to-transparent" />
    </div>
  );
};
