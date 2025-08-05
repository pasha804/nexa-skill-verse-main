
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { 
  Search, Users, MessageSquare, Video, Shield, 
  Zap, Globe, Award, Target, Brain, Cpu, Eye,
  Rocket, Sparkles, Wand2, Bot
} from 'lucide-react';
import FeatureScene from '@/components/3d/FeatureScene';
import InteractiveBackground from '@/components/3d/InteractiveBackground';
import AnimatedSection from '@/components/modern/AnimatedSection';
import GlowingCard from '@/components/modern/GlowingCard';

const Features = () => {
  const features = [
    {
      icon: Brain,
      title: "Neural AI Matching",
      description: "Advanced neural networks analyze skill patterns and personality traits for perfect team chemistry.",
      gradient: "from-blue-400/20 to-blue-600/20",
      border: "border-blue-400/30",
      color: "#0066FF",
      emoji: "🧠"
    },
    {
      icon: Users,
      title: "3D Team Formation",
      description: "Build diverse teams in immersive 3D spaces with real-time collaboration visualization.",
      gradient: "from-purple-400/20 to-purple-600/20",
      border: "border-purple-400/30",
      color: "#8B5CF6",
      emoji: "👥"
    },
    {
      icon: MessageSquare,
      title: "Spatial Communication",
      description: "Experience next-level collaboration with spatial audio and holographic presence.",
      gradient: "from-green-400/20 to-green-600/20",
      border: "border-green-400/30",
      color: "#10B981",
      emoji: "💬"
    },
    {
      icon: Video,
      title: "Immersive Meetings",
      description: "Host meetings in stunning 3D environments with interactive whiteboards and tools.",
      gradient: "from-orange-400/20 to-orange-600/20",
      border: "border-orange-400/30",
      color: "#F97316",
      emoji: "🎥"
    },
    {
      icon: Shield,
      title: "Quantum Security",
      description: "Military-grade quantum encryption protects your data and professional identity.",
      gradient: "from-pink-400/20 to-pink-600/20",
      border: "border-pink-400/30",
      color: "#EC4899",
      emoji: "🛡️"
    },
    {
      icon: Zap,
      title: "Lightning Connections",
      description: "Connect with professionals instantly using our hyper-fast matching algorithms.",
      gradient: "from-yellow-400/20 to-yellow-600/20",
      border: "border-yellow-400/30",
      color: "#EAB308",
      emoji: "⚡"
    },
    {
      icon: Globe,
      title: "Metaverse Network",
      description: "Access a global network of professionals across multiple virtual worlds.",
      gradient: "from-cyan-400/20 to-cyan-600/20",
      border: "border-cyan-400/30",
      color: "#06B6D4",
      emoji: "🌐"
    },
    {
      icon: Award,
      title: "NFT Achievements",
      description: "Earn unique NFT badges and achievements for your professional milestones.",
      gradient: "from-indigo-400/20 to-indigo-600/20",
      border: "border-indigo-400/30",
      color: "#6366F1",
      emoji: "🏆"
    },
    {
      icon: Target,
      title: "Project Holograms",
      description: "Visualize projects as interactive holograms with real-time progress tracking.",
      gradient: "from-red-400/20 to-red-600/20",
      border: "border-red-400/30",
      color: "#EF4444",
      emoji: "🎯"
    },
    {
      icon: Cpu,
      title: "AI Skill Analysis",
      description: "Get deep insights into skill gaps and growth opportunities with AI analysis.",
      gradient: "from-emerald-400/20 to-emerald-600/20",
      border: "border-emerald-400/30",
      color: "#10B981",
      emoji: "🤖"
    },
    {
      icon: Eye,
      title: "Augmented Profiles",
      description: "View enhanced AR profiles with skill visualization and compatibility scores.",
      gradient: "from-violet-400/20 to-violet-600/20",
      border: "border-violet-400/30",
      color: "#8B5CF6",
      emoji: "👁️"
    },
    {
      icon: Sparkles,
      title: "Magic Matching",
      description: "Experience magical moments when finding the perfect collaboration partner.",
      gradient: "from-rose-400/20 to-rose-600/20",
      border: "border-rose-400/30",
      color: "#F43F5E",
      emoji: "✨"
    }
  ];

  return (
    <AppLayout>
      {/* Hero Section with 3D Background */}
      <section className="relative min-h-[85vh] flex items-center justify-center py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-40">
          <InteractiveBackground />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/50 via-transparent to-deep-gray/50 z-10"></div>
        
        <div className="container px-4 md:px-6 relative z-20">
          <AnimatedSection animationType="scale" delay={200}>
            <div className="text-center mb-16">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-electric-blue via-white to-neon-green bg-clip-text text-transparent mb-8">
                Next-Generation Features for <br />Future Collaboration
              </h1>
              <p className="text-xl md:text-2xl text-light-gray max-w-4xl mx-auto mb-12">
                Discover revolutionary tools and capabilities that make NexaSkill the ultimate platform for finding collaborators, mentors, and building extraordinary projects in immersive 3D environments.
              </p>
              <Link to="/signup">
                <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-10 py-8 text-xl transform hover:scale-110 transition-all duration-300">
                  Experience the Future Now
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Enhanced Features Grid */}
      <section className="py-24">
        <div className="container px-4 md:px-6">
          <AnimatedSection animationType="fade" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Revolutionary Capabilities</h2>
              <p className="text-xl text-light-gray max-w-3xl mx-auto">
                Experience the future of professional collaboration with cutting-edge technology
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection key={index} animationType="scale" delay={300 + index * 100}>
                <GlowingCard
                  className={cn(
                    "p-6 h-full",
                    feature.gradient, 
                    feature.border
                  )}
                  glowColor={feature.color}
                  intensity="medium"
                >
                  <div className="flex items-center mb-6">
                    <div className="relative w-16 h-16 mr-4">
                      <div className="absolute inset-0 rounded-full bg-gradient-to-r from-electric-blue/20 to-neon-green/20">
                        <FeatureScene icon={feature.emoji} color={feature.color} />
                      </div>
                    </div>
                    <div>
                      <feature.icon className="h-8 w-8 text-electric-blue mb-2" />
                      <h3 className="text-lg font-semibold text-white">{feature.title}</h3>
                    </div>
                  </div>
                  <p className="text-light-gray text-sm">{feature.description}</p>
                </GlowingCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Advanced Features Showcase */}
      <section className="py-24 bg-deep-gray/30 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <InteractiveBackground />
        </div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <AnimatedSection animationType="fade" delay={200}>
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Advanced Technology Stack</h2>
              <p className="text-xl text-light-gray max-w-3xl mx-auto">
                Built on cutting-edge technologies that power the future of work
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Bot,
                title: "GPT-4 Integration",
                description: "Advanced AI powered by the latest language models for intelligent matching and communication.",
                color: "#00FFFF"
              },
              {
                icon: Rocket,
                title: "WebXR Technology",
                description: "Immersive web-based extended reality experiences that work on any device.",
                color: "#39FF14"
              },
              {
                icon: Wand2,
                title: "Quantum Computing",
                description: "Leverage quantum algorithms for unprecedented matching accuracy and speed.",
                color: "#FFD700"
              }
            ].map((tech, index) => (
              <AnimatedSection key={index} animationType="scale" delay={400 + index * 200}>
                <GlowingCard className="p-8 text-center" glowColor={tech.color} intensity="high">
                  <tech.icon className="h-16 w-16 mx-auto mb-6" style={{ color: tech.color }} />
                  <h3 className="text-2xl font-bold text-white mb-4">{tech.title}</h3>
                  <p className="text-light-gray">{tech.description}</p>
                </GlowingCard>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <InteractiveBackground />
        </div>
        
        <div className="container px-4 md:px-6 relative z-10">
          <AnimatedSection animationType="scale" delay={200}>
            <GlowingCard className="p-12 text-center max-w-5xl mx-auto" intensity="high">
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Ready to Experience These Features?</h2>
              <p className="text-xl text-light-gray mb-10 max-w-3xl mx-auto">
                Join thousands of professionals who are already using NexaSkill's revolutionary features to find collaborators and build the future.
              </p>
              <div className="flex flex-wrap gap-6 justify-center">
                <Link to="/signup">
                  <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-10 py-8 text-xl transform hover:scale-110 transition-all duration-300">
                    Start Free Trial
                  </Button>
                </Link>
                <Link to="/pricing">
                  <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 px-10 py-8 text-xl transform hover:scale-110 transition-all duration-300">
                    View Pricing
                  </Button>
                </Link>
              </div>
            </GlowingCard>
          </AnimatedSection>
        </div>
      </section>
    </AppLayout>
  );
};

export default Features;
