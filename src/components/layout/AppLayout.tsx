
/**
 * AppLayout Component
 * 
 * Purpose: Main layout wrapper that provides consistent structure across all pages
 * Features:
 * - Responsive navigation with sidebar and mobile menu
 * - Authentication-aware layout adjustments
 * - Mobile-friendly bottom navigation with working routes
 * - Sidebar collapse/expand functionality
 * - Proper spacing and layout management
 * - Smooth scrolling behavior throughout
 * - Clean design without circular line decorations
 * 
 * Layout Structure:
 * - Fixed navbar at top
 * - Collapsible sidebar for authenticated users
 * - Main content area with responsive padding
 * - Mobile bottom navigation bar with functional routing
 * 
 * State Management:
 * - sidebarCollapsed: Controls sidebar visibility
 * - isMobile: Responsive behavior detection
 * - isInitialRender: Prevents animations on first load
 * 
 * Updated: Added functional mobile navigation with proper routing
 */

import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Home, Search, PlusCircle, MessageSquare, User } from 'lucide-react';

interface AppLayoutProps {
  children: React.ReactNode;
  isAuthenticated?: boolean;
}

const AppLayout = ({ children, isAuthenticated = false }: AppLayoutProps) => {
  // State for controlling sidebar visibility
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  
  // Hook to detect mobile screen size
  const isMobile = useIsMobile();
  
  // Get current location for active state detection
  const location = useLocation();
  
  // Track initial render to prevent unwanted animations
  const [isInitialRender, setIsInitialRender] = useState(true);

  // Auto-collapse sidebar on mobile devices for better UX
  useEffect(() => {
    if (isMobile) {
      setSidebarCollapsed(true);
    } else {
      setSidebarCollapsed(false);
    }
    // Disable initial render flag after first effect
    setIsInitialRender(false);
  }, [isMobile]);

  // Toggle sidebar visibility (triggered by menu button)
  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  return (
    <div className="flex flex-col min-h-screen bg-charcoal text-white scroll-smooth no-circle-lines">
      {/* Fixed navbar at top of layout */}
      <Navbar isLoggedIn={isAuthenticated} onMenuClick={toggleSidebar} />
      
      {/* Main content area with sidebar */}
      <div className="flex flex-1 overflow-hidden relative">
        
        {/* Sidebar - only shown for authenticated users */}
        {isAuthenticated && (
          <div className={cn(
            "transition-all duration-300 ease-in-out",
            // Mobile-specific styling for overlay behavior
            isMobile ? (
              sidebarCollapsed 
                ? "w-0 opacity-0" 
                : "fixed inset-0 z-50 w-full sm:w-64 opacity-100"
            ) : (
              "relative"
            ),
            // Prevent animation flash on initial page load
            isInitialRender ? "transition-none" : ""
          )}>
            <Sidebar collapsed={sidebarCollapsed} />
          </div>
        )}
        
        {/* Main content area with responsive padding and smooth scrolling */}
        <main className={cn(
          "flex-1 overflow-auto p-2 xs:p-3 sm:p-4 md:p-6 scroll-smooth",
          // Extra bottom padding for mobile navigation
          isAuthenticated ? "pb-16 xs:pb-18 sm:pb-6" : "",
          // Dim content when mobile sidebar is open
          isMobile && !sidebarCollapsed && isAuthenticated ? "opacity-20 pointer-events-none" : ""
        )}>
          {children}
        </main>
      </div>
      
      {/* Mobile bottom navigation - only for authenticated users on small screens */}
      {isAuthenticated && (
        <div className="sm:hidden fixed bottom-0 left-0 right-0 glassmorphism py-2 px-2 xs:px-3 border-t border-white/5 flex justify-around items-center safe-area-pb no-circle-lines z-40">
          <MobileNavItem 
            icon={<Home size={16} />} 
            label="Home" 
            to="/home"
            isActive={location.pathname === '/home' || location.pathname === '/'}
          />
          <MobileNavItem 
            icon={<Search size={16} />} 
            label="Discover" 
            to="/discover"
            isActive={location.pathname === '/discover'}
          />
          <MobileNavItem 
            icon={<PlusCircle size={18} />} 
            label="Create" 
            to="/create-post"
            isActive={location.pathname === '/create-post'}
            isPrimary 
          />
          <MobileNavItem 
            icon={<MessageSquare size={16} />} 
            label="Chat" 
            to="/chat"
            isActive={location.pathname === '/chat'}
          />
          <MobileNavItem 
            icon={<User size={16} />} 
            label="Profile" 
            to="/profile"
            isActive={location.pathname === '/profile'}
          />
        </div>
      )}
    </div>
  );
};

/**
 * MobileNavItem Component
 * 
 * Purpose: Individual navigation item for mobile bottom bar
 * Features:
 * - Icon and label display
 * - Active state styling for current route
 * - Primary state styling for main actions (Create button)
 * - Responsive text sizing
 * - Touch-friendly sizing with proper routing
 * - Smooth hover and active transitions
 * - Gaming-themed colors (electric blue for active states)
 */
const MobileNavItem = ({ 
  icon, 
  label, 
  to,
  isActive = false,
  isPrimary = false 
}: { 
  icon: React.ReactNode; 
  label: string; 
  to: string;
  isActive?: boolean;
  isPrimary?: boolean;
}) => {
  return (
    <Link 
      to={to}
      className="flex flex-col items-center justify-center p-1 xs:p-1.5 min-w-0 transition-all duration-300 hover:scale-110"
    >
      {/* Icon with conditional primary and active styling */}
      <div className={cn(
        "mb-0.5 xs:mb-1 transition-colors duration-300",
        isPrimary ? "text-electric-blue" : 
        isActive ? "text-electric-blue" : "text-muted-gray"
      )}>
        {icon}
      </div>
      {/* Label with responsive text sizing and active state */}
      <span className={cn(
        "text-[9px] xs:text-[10px] leading-none truncate max-w-full transition-colors duration-300",
        isActive ? "text-electric-blue font-medium" : "text-muted-gray"
      )}>
        {label}
      </span>
    </Link>
  );
};

export default AppLayout;
