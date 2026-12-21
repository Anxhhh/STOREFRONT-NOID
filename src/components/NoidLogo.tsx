import React from 'react';
import { cn } from '../utils/format';

interface NoidLogoProps {
  className?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
}

const SIZE_MAP = {
  xs: 'h-4',
  sm: 'h-5',
  md: 'h-6',
  lg: 'h-8',
  xl: 'h-12',
};

export const NoidLogo: React.FC<NoidLogoProps> = ({ className, size = 'md' }) => (
  <img
    src="./assets/noid-logo.png"
    alt="NOID."
    className={cn(SIZE_MAP[size], 'w-auto object-contain select-none', className)}
    draggable={false}
  />
);

const EMBLEM_SIZE_MAP = {
  xs: 'h-5',
  sm: 'h-6',
  md: 'h-7',
  lg: 'h-9',
  xl: 'h-12',
};

export const NoidEmblem: React.FC<NoidLogoProps> = ({ className, size = 'md' }) => (
  <img
    src="./assets/noid-emblem.png"
    alt="NOID"
    className={cn(EMBLEM_SIZE_MAP[size], 'w-auto object-contain select-none', className)}
    draggable={false}
  />
);
