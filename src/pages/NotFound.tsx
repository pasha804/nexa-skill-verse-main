
/**
 * NotFound (404) Page Component
 * 
 * Purpose: Handle invalid routes and provide user-friendly error page
 * Features:
 * - Clean 404 error display with gaming aesthetics
 * - Navigation back to home with glowing effects
 * - Error logging for debugging
 * - Gaming-themed styling with neon effects and animations
 * - Responsive design for all screen sizes
 */

import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home, AlertTriangle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  // Log 404 errors for debugging purposes
  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-charcoal relative overflow-hidden">
      {/* Gaming background effects */}
      <div className="absolute inset-0 bg-cyber-grid bg-cyber-grid opacity-20"></div>
      <div className="absolute inset-0 bg-gaming-mesh"></div>
      
      {/* Floating particles for gaming atmosphere */}
      <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-electric-blue rounded-full animate-float-slow opacity-60"></div>
      <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-neon-green rounded-full animate-float-medium opacity-40"></div>
      <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-plasma-pink rounded-full animate-float-fast opacity-30"></div>
      <div className="absolute top-1/2 right-1/4 w-1.5 h-1.5 bg-volt-yellow rounded-full animate-float-slow opacity-50"></div>
      
      {/* Main content container with glassmorphism */}
      <div className="glassmorphism p-8 sm:p-12 rounded-2xl text-center max-w-md mx-4 animate-scale-in">
        {/* Glitch effect container for 404 text */}
        <div className="relative mb-6">
          <h1 className="text-6xl sm:text-8xl font-gaming font-bold text-electric-blue animate-neon-flicker">
            404
          </h1>
          {/* Glitch overlay effect */}
          <div className="absolute inset-0 text-6xl sm:text-8xl font-gaming font-bold text-neon-green opacity-50 animate-cyber-glitch">
            404
          </div>
        </div>
        
        {/* Error icon with gaming styling */}
        <div className="flex justify-center mb-4">
          <AlertTriangle className="h-12 w-12 text-warning-orange animate-glow-pulse" />
        </div>
        
        {/* Error message with gaming typography */}
        <h2 className="text-2xl sm:text-3xl font-gaming font-semibold text-white mb-2 animate-text-reveal">
          CONNECTION LOST
        </h2>
        <p className="text-lg text-muted-gray mb-6 animate-text-reveal animate-delay-200">
          The page you're looking for doesn't exist in this dimension
        </p>
        
        {/* Path info for debugging */}
        <div className="bg-deep-gray/50 rounded-lg p-3 mb-6 border border-white/10">
          <p className="text-xs text-muted-gray font-mono">
            Attempted path: <span className="text-electric-blue">{location.pathname}</span>
          </p>
        </div>
        
        {/* Gaming-themed navigation button */}
        <Button 
          asChild
          className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-md font-gaming font-semibold px-6 py-3 animate-button-press gaming-hover"
        >
          <a href="/" className="flex items-center gap-2">
            <Home className="h-5 w-5" />
            RETURN TO BASE
          </a>
        </Button>
        
        {/* Additional gaming elements */}
        <div className="mt-8 flex justify-center space-x-4">
          <div className="w-2 h-2 bg-electric-blue rounded-full animate-ping"></div>
          <div className="w-2 h-2 bg-neon-green rounded-full animate-ping animate-delay-100"></div>
          <div className="w-2 h-2 bg-plasma-pink rounded-full animate-ping animate-delay-200"></div>
        </div>
        
        {/* Scanning line effect */}
        <div className="mt-6 h-0.5 bg-gradient-to-r from-transparent via-electric-blue to-transparent animate-hologram-scan"></div>
      </div>
      
      {/* Additional atmospheric effects */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-electric-blue via-neon-green to-plasma-pink opacity-50 animate-electric-flow"></div>
    </div>
  );
};

export default NotFound;
