
import React from 'react';
import { cn } from '@/lib/utils';

interface GlowingCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: string;
  intensity?: 'low' | 'medium' | 'high';
}

const GlowingCard = ({ 
  children, 
  className, 
  glowColor = '#00FFFF',
  intensity = 'medium'
}: GlowingCardProps) => {
  const intensityClass = {
    low: 'hover:shadow-[0_0_20px_rgba(0,255,255,0.3)]',
    medium: 'hover:shadow-[0_0_30px_rgba(0,255,255,0.5)]',
    high: 'hover:shadow-[0_0_40px_rgba(0,255,255,0.7)]'
  }[intensity];

  return (
    <div
      className={cn(
        'glassmorphism border border-white/10 rounded-xl transition-all duration-500 transform hover:scale-105',
        intensityClass,
        'hover:border-opacity-50',
        className
      )}
      style={{
        '--glow-color': glowColor
      } as React.CSSProperties}
    >
      {children}
    </div>
  );
};

export default GlowingCard;
