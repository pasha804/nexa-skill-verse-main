
import React from 'react';
import { cn } from '@/lib/utils';

interface SkillBadgeProps {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category?: string;
  onClick?: () => void;
  className?: string;
}

// Each skill category has its own gradient
const categoryGradients: Record<string, string> = {
  programming: 'from-blue-400 to-blue-600',
  design: 'from-purple-400 to-purple-600',
  business: 'from-green-400 to-green-600',
  marketing: 'from-orange-400 to-orange-600',
  default: 'from-electric-blue to-blue-600'
};

// Different styles based on expertise level
const levelStyles: Record<string, string> = {
  beginner: 'border-opacity-30',
  intermediate: 'border-opacity-50',
  advanced: 'border-opacity-80',
  expert: 'border-opacity-100 shadow-glow-sm'
};

export function SkillBadge({ 
  name, 
  level = 'intermediate', 
  category = 'default',
  onClick,
  className
}: SkillBadgeProps) {
  const gradient = categoryGradients[category] || categoryGradients.default;
  const levelStyle = levelStyles[level];
  
  return (
    <span 
      className={cn(
        "px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider",
        "bg-gradient-to-r text-white border border-white/10",
        gradient,
        levelStyle,
        onClick ? "cursor-pointer hover:scale-105 transition-transform" : "",
        className
      )}
      onClick={onClick}
    >
      {name}
      {level === 'expert' && (
        <span className="ml-1 text-xs">★</span>
      )}
    </span>
  );
}

export default SkillBadge;
