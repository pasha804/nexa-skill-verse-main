
/**
 * SidebarActions Component
 * 
 * Purpose: Action buttons for the sidebar (logout, etc.)
 * Features:
 * - Logout button with gaming-themed styling
 * - Responsive behavior for expanded/collapsed states
 * - Integration with user context for logout functionality
 * - Hover effects and transitions
 */

import React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { LogOut } from 'lucide-react';
import { useUser } from '@/context/UserContext';

interface SidebarActionsProps {
  expanded: boolean;
}

export const SidebarActions = ({ expanded }: SidebarActionsProps) => {
  const { logout } = useUser();
  
  return (
    <div className="mt-auto px-2 py-4">
      <Button 
        variant="outline" 
        className={cn(
          "border-white/10 hover:bg-white/10 hover:text-white w-full flex items-center justify-center gap-2",
          !expanded && "p-2"
        )}
        onClick={logout}
      >
        <LogOut className="h-5 w-5" />
        {expanded && <span className="text-sm">Logout</span>}
      </Button>
    </div>
  );
};
