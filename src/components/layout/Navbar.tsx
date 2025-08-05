
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';

/**
 * Navbar Component
 * 
 * Purpose: Main navigation header for the application
 * Features:
 * - Responsive design with mobile menu
 * - Authentication-aware navigation
 * - Smooth transitions and animations
 * - Brand logo with gradient text effect
 * - Clean layout without blinking effects
 * 
 * Used in: AppLayout component as the main header
 * Updated: Fixed blinking issues, improved smooth transitions
 */

interface NavbarProps {
  isLoggedIn?: boolean;
  onMenuClick?: () => void;
}

const Navbar = ({ isLoggedIn = false, onMenuClick }: NavbarProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();
  const location = useLocation();

  // Close menu when switching from mobile to desktop
  useEffect(() => {
    if (!isMobile) {
      setIsMenuOpen(false);
    }
  }, [isMobile]);

  // Close mobile menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const handleMenuClick = () => {
    if (isLoggedIn) {
      onMenuClick?.();
    } else {
      setIsMenuOpen(!isMenuOpen);
    }
  };

  return (
    <nav className="glassmorphism w-full py-2 sm:py-3 md:py-4 px-3 sm:px-4 md:px-6 flex items-center justify-between relative z-50 no-circle-lines">
      <div className="flex items-center gap-2 sm:gap-4">
        {isLoggedIn && (
          <Button
            variant="ghost"
            className="sm:hidden p-1.5 sm:p-2 transition-all duration-300 hover:bg-white/10"
            onClick={handleMenuClick}
          >
            <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
          </Button>
        )}
        <Link to="/" className="flex items-center transition-all duration-300 hover:scale-105">
          <span className="text-base sm:text-lg md:text-xl font-bold bg-gradient-to-r from-electric-blue to-neon-green bg-clip-text text-transparent">
            NexaSkill
          </span>
          <span className="ml-2 text-xs sm:text-sm text-light-gray hidden md:inline">Connect through skills</span>
        </Link>
      </div>

      {/* Desktop Navigation */}
      {!isLoggedIn && (
        <>
          <div className="hidden md:flex items-center space-x-4 lg:space-x-8">
            <NavLink href="/features">Features</NavLink>
            <NavLink href="/about">About</NavLink>
            <NavLink href="/how-it-works">How It Works</NavLink>
            <NavLink href="/pricing">Pricing</NavLink>
          </div>

          <div className="hidden md:flex items-center space-x-3">
            <Link to="/login">
              <Button variant="outline" className="text-sm border-electric-blue text-electric-blue hover:bg-electric-blue/10 transition-all duration-300">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="text-sm bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm btn-glow transition-all duration-300">
                Sign Up
              </Button>
            </Link>
          </div>
        </>
      )}

      {/* Mobile Menu Button */}
      {!isLoggedIn && (
        <button
          className="md:hidden text-light-gray focus:outline-none p-1.5 transition-all duration-300 hover:text-white"
          onClick={handleMenuClick}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      )}

      {/* Mobile Menu */}
      {isMenuOpen && !isLoggedIn && (
        <div className="absolute top-full left-0 right-0 glassmorphism p-3 sm:p-4 md:hidden z-50 animate-fade-in border-t border-white/10">
          <div className="flex flex-col space-y-2 sm:space-y-3">
            <NavLink href="/features" mobile>Features</NavLink>
            <NavLink href="/about" mobile>About</NavLink>
            <NavLink href="/how-it-works" mobile>How It Works</NavLink>
            <NavLink href="/pricing" mobile>Pricing</NavLink>
            <div className="pt-2 flex flex-col space-y-2">
              <Link to="/login" className="w-full">
                <Button variant="outline" className="w-full border-electric-blue text-electric-blue text-sm transition-all duration-300">
                  Login
                </Button>
              </Link>
              <Link to="/signup" className="w-full">
                <Button className="w-full bg-electric-blue text-black shadow-glow-sm text-sm transition-all duration-300">
                  Sign Up
                </Button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

/**
 * NavLink Component
 * 
 * Purpose: Individual navigation link with hover effects
 * Features:
 * - Smooth hover animations
 * - Responsive text sizing
 * - Active state styling
 * 
 * Props:
 * - href: Link destination
 * - children: Link text
 * - mobile: Mobile-specific styling
 */
interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  mobile?: boolean;
}

const NavLink = ({ href, children, mobile }: NavLinkProps) => {
  return (
    <Link 
      to={href} 
      className={cn(
        "text-light-gray hover:text-white transition-all duration-300 relative text-sm",
        mobile ? "py-2" : "py-1",
        "after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-electric-blue after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
      )}
    >
      {children}
    </Link>
  );
};

export default Navbar;
