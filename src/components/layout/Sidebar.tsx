
/**
 * Sidebar Component
 * 
 * Purpose: Main sidebar navigation for authenticated users
 * Features:
 * - Collapsible design with hover expansion on desktop
 * - User profile section at top
 * - Main navigation menu
 * - Create post button (prominent gaming action)
 * - Logout functionality at bottom
 * - Mobile overlay behavior
 * - Gaming-themed glassmorphism styling
 */

import React from 'react';
import { cn } from '@/lib/utils';
import { PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SidebarUserProfile } from './sidebar/SidebarUserProfile';
import { SidebarNavigation } from './sidebar/SidebarNavigation';
import { SidebarActions } from './sidebar/SidebarActions';
import { useIsMobile } from '@/hooks/use-mobile';
import { useNavigate } from 'react-router-dom';

const Sidebar = ({ collapsed = false }: { collapsed?: boolean }) => {
  const [isHovering, setIsHovering] = React.useState(false);
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  
  // On mobile, don't use hover state
  const expanded = isMobile ? !collapsed : (isHovering || !collapsed);
  
  return (
    <aside 
      className={cn(
        "h-screen glassmorphism border-r border-white/5 py-4 sm:py-6 flex flex-col transition-all duration-300 ease-in-out",
        expanded ? "w-full sm:w-64" : "w-16 sm:w-20",
        isMobile ? "z-50" : ""
      )}
      onMouseEnter={() => !isMobile && setIsHovering(true)}
      onMouseLeave={() => !isMobile && setIsHovering(false)}
    >
      <SidebarUserProfile expanded={expanded} />
      <SidebarNavigation expanded={expanded} />
      
      {/* Create Post Button */}
      <div className="px-2 py-3">
        <Button 
          className={cn(
            "bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm w-full flex items-center justify-center gap-2",
            !expanded && "p-2"
          )}
          onClick={() => navigate('/create-post')}
        >
          <PlusCircle className="h-5 w-5" />
          {expanded && <span className="text-sm">Create Post</span>}
        </Button>
      </div>
      
      <SidebarActions expanded={expanded} />
    </aside>
  );
};

export default Sidebar;
