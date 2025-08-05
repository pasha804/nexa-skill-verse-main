
/**
 * SidebarNavItem Component
 * 
 * Purpose: Individual navigation item for the sidebar
 * Features:
 * - Icon and label with active state styling
 * - Badge support for notifications/counts
 * - Responsive behavior for expanded/collapsed states
 * - Gaming-themed hover and active effects
 * - Pulse animation for urgent items
 */

import React from 'react';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface SidebarNavItemProps {
  icon: React.ElementType;
  label: string;
  path: string;
  active?: boolean;
  expanded?: boolean;
  badge?: number;
  isPulsing?: boolean;
}

export const SidebarNavItem = ({ 
  icon: Icon,
  label, 
  path, 
  active = false,
  expanded = true,
  badge,
  isPulsing = false
}: SidebarNavItemProps) => {
  return (
    <Link
      to={path}
      className={cn(
        "relative flex items-center px-3 py-2 rounded-md transition-all duration-200",
        "hover:bg-electric-blue/10 hover:text-white",
        active && [
          "bg-electric-blue/10 text-electric-blue font-semibold",
          "border-l-2 border-electric-blue shadow-[0_0_5px_rgba(0,255,255,0.5)]",
          "[&_svg]:scale-110 [&_svg]:opacity-100"
        ],
        !expanded && "justify-center px-2",
        isPulsing && "animate-pulse"
      )}
    >
      <div className="relative">
        <Icon className={cn(
          "h-5 w-5 transition-transform",
          active ? "opacity-100" : "opacity-70"
        )} />
        
        {badge && expanded && (
          <Badge 
            variant="destructive" 
            className="absolute -top-2 -right-2 h-4 min-w-4 p-0 flex items-center justify-center rounded-full text-[10px]"
          >
            {badge}
          </Badge>
        )}
      </div>
      
      {expanded && (
        <span className={cn(
          "ml-3 text-sm transition-all",
          active ? "font-semibold" : "font-normal"
        )}>
          {label}
        </span>
      )}
      
      {/* Show badge in collapsed state */}
      {badge && !expanded && (
        <Badge 
          variant="destructive" 
          className="absolute -top-1 -right-1 h-4 min-w-4 p-0 flex items-center justify-center rounded-full text-[10px]"
        >
          {badge}
        </Badge>
      )}
    </Link>
  );
};
