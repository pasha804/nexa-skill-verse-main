
/**
 * SidebarNavigation Component
 * 
 * Purpose: Main navigation menu for the sidebar
 * Features:
 * - Complete navigation structure with all main pages
 * - Badge indicators for unread content/notifications
 * - Active state detection based on current route
 * - Responsive behavior for expanded/collapsed sidebar
 * - Gaming-themed icons and styling
 */

import React from 'react';
import { cn } from "@/lib/utils";
import { SidebarNavItem } from './SidebarNavItem';
import { 
  Home, Search, Users, MessageSquare, 
  Video, Bell, User, Settings, LogOut 
} from 'lucide-react';
import { useLocation } from 'react-router-dom';

interface SidebarNavigationProps {
  expanded: boolean;
}

interface NavItem {
  icon: React.ElementType;
  label: string;
  path: string;
  badge?: number;
  isPulsing?: boolean;
}

export const SidebarNavigation = ({ expanded }: SidebarNavigationProps) => {
  const location = useLocation();
  const currentPath = location.pathname;
  
  const navItems: NavItem[] = [
    { 
      icon: Home, 
      label: 'Home', 
      path: '/home',
      badge: 3 // Unread content
    },
    { 
      icon: Search, 
      label: 'Discover', 
      path: '/discover',
      isPulsing: true // New connections available
    },
    { 
      icon: Users, 
      label: 'Friends', 
      path: '/friends',
      badge: 2 // Pending requests
    },
    { 
      icon: MessageSquare, 
      label: 'Chat', 
      path: '/chat',
      badge: 5 // Unread messages
    },
    { 
      icon: Video, 
      label: 'Meetings', 
      path: '/meetings',
      badge: 1 // Upcoming meeting
    },
    { 
      icon: Bell, 
      label: 'Notifications', 
      path: '/notifications',
      badge: 3 // Unread notifications
    },
    { 
      icon: User, 
      label: 'Profile', 
      path: '/profile' 
    },
    { 
      icon: Settings, 
      label: 'Settings', 
      path: '/settings' 
    }
  ];
  
  return (
    <div className="px-2 flex-1 overflow-y-auto">
      <nav className={cn(
        "flex flex-col gap-1",
        !expanded && "items-center"
      )}>
        {navItems.map(item => (
          <SidebarNavItem 
            key={item.path}
            icon={item.icon} 
            label={item.label} 
            path={item.path}
            badge={item.badge}
            isPulsing={item.isPulsing} 
            active={currentPath === item.path}
            expanded={expanded}
          />
        ))}
      </nav>
    </div>
  );
};
