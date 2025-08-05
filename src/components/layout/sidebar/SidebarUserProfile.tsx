
/**
 * SidebarUserProfile Component
 * 
 * Purpose: Display current user's profile information in sidebar
 * Features:
 * - User avatar with fallback to initials
 * - Full name and email display (when expanded)
 * - Gaming-themed styling with electric blue accents
 * - Responsive behavior for expanded/collapsed states
 * - Authentication state awareness
 */

import React from 'react';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useUser } from '@/context/UserContext';

interface SidebarUserProfileProps {
  expanded: boolean;
}

export const SidebarUserProfile = ({ expanded }: SidebarUserProfileProps) => {
  const { currentUser, isAuthenticated } = useUser();
  
  if (!isAuthenticated || !currentUser) {
    return null;
  }
  
  return (
    <div className="px-2 sm:px-4 py-4">
      <div className={cn(
        "flex items-center gap-3",
        !expanded && "justify-center"
      )}>
        <Avatar className="w-9 h-9 border border-white/10">
          <AvatarImage src={currentUser.avatar || ""} />
          <AvatarFallback className="bg-electric-blue/20">
            {currentUser.fullName.charAt(0)}
          </AvatarFallback>
        </Avatar>
        
        {expanded && (
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white truncate">
              {currentUser.fullName}
            </p>
            <p className="text-xs text-muted-gray truncate">
              {currentUser.email}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
