import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import Navbar from '@/components/layout/Navbar';
import { cn } from '@/lib/utils';
import SkillBadge from '@/components/skills/SkillBadge';
import ModernHeroScene from '@/components/3d/ModernHeroScene';
import InteractiveBackground from '@/components/3d/InteractiveBackground';
import AnimatedSection from '@/components/modern/AnimatedSection';
import GlowingCard from '@/components/modern/GlowingCard';

const Landing = () => {
  return (
    <div className="min-h-screen bg-charcoal text-white">
      {/* Navbar for non-authenticated users */}
      <Navbar isLoggedIn={false} />
      
      {/* Hero Section with Enhanced 3D Background */}
      <section className="relative min-h-[90vh] flex items-center justify-center py-12 md:py-20 overflow-hidden">
        {/* Enhanced 3D Canvas Background */}
        <div className="absolute inset-0 z-0">
          <ModernHeroScene />
        </div>
        
        {/* Dynamic overlay with animated gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/40 via-transparent to-deep-gray/40 z-10"></div>
        
        <div className="container px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="flex flex-col items-center text-center space-y-8 md:space-y-12">
            <AnimatedSection animationType="scale" delay={200}>
              <div className="space-y-4 md:space-y-6 max-w-4xl">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold bg-gradient-to-r from-electric-blue via-white to-neon-green bg-clip-text text-transparent drop-shadow-2xl leading-tight">
                  Connect Through Skills, <br className="hidden sm:block" />Build Amazing Things
                </h1>
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-light-gray max-w-3xl mx-auto drop-shadow-lg px-4">
                  NexaSkill connects people based on complementary skills, helping you find collaborators, mentors, or team members for any project in a fully immersive 3D environment.
                </p>
              </div>
            </AnimatedSection>
            
            <AnimatedSection animationType="fade" delay={600}>
              <div className="flex flex-col sm:flex-row gap-4 md:gap-6 justify-center items-center w-full max-w-md sm:max-w-none">
                <Link to="/signup" className="w-full sm:w-auto">
                  <Button className="w-full sm:w-auto bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-6 md:px-8 py-4 md:py-6 text-base md:text-lg backdrop-blur-sm transform hover:scale-110 transition-all duration-300">
                    Enter NexaSkill Universe
                  </Button>
                </Link>
                <Link to="/login" className="w-full sm:w-auto">
                  <Button variant="outline" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 px-6 md:px-8 py-4 md:py-6 text-base md:text-lg backdrop-blur-sm transform hover:scale-110 transition-all duration-300">
                    Sign In
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
            
            <AnimatedSection animationType="scale" delay={1200}>
              <GlowingCard className="p-6 md:p-8 backdrop-blur-md max-w-sm mx-auto" intensity="high">
                <p className="text-light-gray text-base md:text-lg">
                  <span className="font-semibold text-electric-blue text-xl md:text-2xl">2,500+</span> people joined NexaSkill this month!
                </p>
              </GlowingCard>
            </AnimatedSection>
          </div>
        </div>
      </section>
      
      {/* How It Works Section with Enhanced 3D Background */}
      <section className="relative py-16 md:py-24 bg-deep-gray/50 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <InteractiveBackground />
        </div>
        
        <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection animationType="fade" delay={200}>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">How NexaSkill Works</h2>
              <p className="text-lg md:text-xl text-light-gray max-w-3xl mx-auto px-4">
                Experience the future of professional networking in our immersive 3D environment
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "Create Your 3D Avatar",
                description: "Build your professional presence in our immersive 3D space with skills visualization.",
                icon: "🚀",
                color: "#00FFFF",
              },
              {
                title: "AI-Powered Matching",
                description: "Our advanced algorithms find perfect skill complements in real-time 3D space.",
                icon: "🧠",
                color: "#39FF14",
              },
              {
                title: "Immersive Collaboration",
                description: "Meet, chat, and collaborate in stunning 3D environments designed for productivity.",
                icon: "🌟",
                color: "#FFD700",
              },
            ].map((step, index) => (
              <AnimatedSection key={index} animationType="scale" delay={400 + index * 200}>
                <GlowingCard 
                  className="p-6 md:p-8 h-full" 
                  glowColor={step.color}
                  intensity="medium"
                >
                  <div className="text-3xl md:text-4xl mb-4 md:mb-6">{step.icon}</div>
                  <h3 className="text-lg md:text-xl font-semibold text-white mb-3 md:mb-4">{step.title}</h3>
                  <p className="text-sm md:text-base text-light-gray">{step.description}</p>
                </GlowingCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      
      {/* Enhanced Features Section */}
      <section className="py-16 md:py-24">
        <div className="container px-4 sm:px-6 lg:px-8">
          <AnimatedSection animationType="fade" delay={200}>
            <div className="text-center mb-12 md:mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 md:mb-6">Next-Generation Features</h2>
              <p className="text-lg md:text-xl text-light-gray max-w-3xl mx-auto px-4">
                Experience professional networking like never before with cutting-edge 3D technology
              </p>
            </div>
          </AnimatedSection>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto">
            {[
              {
                title: "3D Skill Visualization",
                description: "See skills come to life in interactive 3D space with real-time compatibility analysis.",
                gradient: "from-blue-400/20 to-blue-600/20",
                border: "border-blue-400/30",
                color: "#0066FF",
              },
              {
                title: "Virtual Meeting Spaces",
                description: "Collaborate in stunning 3D environments with spatial audio and immersive tools.",
                gradient: "from-purple-400/20 to-purple-600/20",
                border: "border-purple-400/30",
                color: "#8B5CF6",
              },
              {
                title: "AI Avatar Assistant",
                description: "Your personal AI guide helps navigate the 3D world and find perfect matches.",
                gradient: "from-green-400/20 to-green-600/20",
                border: "border-green-400/30",
                color: "#10B981",
              },
              {
                title: "Holographic Portfolios",
                description: "Showcase your work in immersive 3D galleries that bring projects to life.",
                gradient: "from-orange-400/20 to-orange-600/20",
                border: "border-orange-400/30",
                color: "#F97316",
              },
              {
                title: "Neural Network Matching",
                description: "Advanced AI creates perfect team formations based on skill synergy analysis.",
                gradient: "from-pink-400/20 to-pink-600/20",
                border: "border-pink-400/30",
                color: "#EC4899",
              },
              {
                title: "Quantum Collaboration",
                description: "Real-time project synchronization across multiple 3D workspaces simultaneously.",
                gradient: "from-yellow-400/20 to-yellow-600/20",
                border: "border-yellow-400/30",
                color: "#EAB308",
              },
            ].map((feature, index) => (
              <AnimatedSection key={index} animationType="scale" delay={300 + index * 100}>
                <GlowingCard
                  className={cn("p-4 md:p-6 h-full", feature.gradient, feature.border)}
                  glowColor={feature.color}
                  intensity="low"
                >
                  <h3 className="text-base md:text-lg font-semibold text-white mb-3 md:mb-4">{feature.title}</h3>
                  <p className="text-sm md:text-base text-light-gray">{feature.description}</p>
                </GlowingCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
      
      {/* Enhanced CTA Section */}
      <section className="py-16 md:py-20 bg-gradient-to-r from-muted-navy/70 to-deep-gray/70 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <InteractiveBackground />
        </div>
        
        <div className="container px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection animationType="scale" delay={200}>
            <GlowingCard 
              className="p-8 md:p-12 max-w-5xl mx-auto text-center" 
              intensity="high"
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 md:mb-8">Ready to Enter the Future?</h2>
              <p className="text-lg md:text-xl text-light-gray mb-8 md:mb-10 max-w-3xl mx-auto px-4">
                Join thousands of professionals already exploring the next generation of collaboration in our immersive 3D universe.
              </p>
              <Link to="/signup" className="inline-block">
                <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-8 md:px-12 py-6 md:py-8 text-lg md:text-xl transform hover:scale-110 transition-all duration-300">
                  Launch Into NexaSkill
                </Button>
              </Link>
            </GlowingCard>
          </AnimatedSection>
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-charcoal py-8 md:py-12 border-t border-white/5">
        <div className="container px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            <div>
              <h3 className="font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">NexaSkill</h3>
              <ul className="space-y-2 text-muted-gray text-sm">
                <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Press</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">Resources</h3>
              <ul className="space-y-2 text-muted-gray text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Community</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">Legal</h3>
              <ul className="space-y-2 text-muted-gray text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cookie Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GDPR</a></li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3 md:mb-4 text-sm md:text-base">Connect</h3>
              <ul className="space-y-2 text-muted-gray text-sm">
                <li><a href="#" className="hover:text-white transition-colors">Twitter</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Instagram</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-white/5 text-center text-muted-gray text-sm">
            <p>&copy; {new Date().getFullYear()} NexaSkill. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
