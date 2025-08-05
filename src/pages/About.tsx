
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import InteractiveBackground from '@/components/3d/InteractiveBackground';
import AnimatedSection from '@/components/modern/AnimatedSection';
import GlowingCard from '@/components/modern/GlowingCard';

const About = () => {
  const team = [
    {
      name: "Alex Chen",
      role: "CEO & Co-Founder",
      avatar: "",
      initials: "AC",
      bio: "Former tech lead at Google with 10+ years in building collaborative platforms.",
      skills: ["Leadership", "Product Strategy", "AI/ML"]
    },
    {
      name: "Sarah Rodriguez",
      role: "CTO & Co-Founder", 
      avatar: "",
      initials: "SR",
      bio: "Ex-Microsoft engineer passionate about connecting people through technology.",
      skills: ["Full-Stack Dev", "System Architecture", "DevOps"]
    },
    {
      name: "Marcus Johnson",
      role: "Head of Design",
      avatar: "",
      initials: "MJ", 
      bio: "Design expert focused on creating intuitive user experiences.",
      skills: ["UX Design", "Product Design", "User Research"]
    },
    {
      name: "Dr. Emily Watson",
      role: "Head of AI Research",
      avatar: "",
      initials: "EW",
      bio: "PhD in Computer Science, specializing in recommendation algorithms.",
      skills: ["Machine Learning", "Data Science", "Research"]
    }
  ];

  const stats = [
    { number: "2,500+", label: "Active Users" },
    { number: "150+", label: "Countries" },
    { number: "1,200+", label: "Skills Mapped" },
    { number: "95%", label: "Match Success Rate" }
  ];

  return (
    <AppLayout>
      {/* Enhanced Hero Section */}
      <section className="relative min-h-[70vh] flex items-center justify-center py-20 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-30">
          <InteractiveBackground />
        </div>
        
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal/40 via-transparent to-deep-gray/40 z-10"></div>
        
        <div className="container px-4 md:px-6 relative z-20">
          <AnimatedSection animationType="scale" delay={200}>
            <div className="text-center mb-16">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold bg-gradient-to-r from-electric-blue via-white to-neon-green bg-clip-text text-transparent mb-8">
                About NexaSkill
              </h1>
              <p className="text-xl md:text-2xl text-light-gray max-w-4xl mx-auto">
                We're pioneering the future of professional networking through immersive 3D experiences, connecting minds across the digital universe to build tomorrow's innovations.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <div className="container px-4 md:px-6 py-12">
        {/* Enhanced Stats Section */}
        <AnimatedSection animationType="fade" delay={200}>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
            {stats.map((stat, index) => (
              <AnimatedSection key={index} animationType="scale" delay={400 + index * 100}>
                <GlowingCard className="p-8 text-center" intensity="medium">
                  <div className="text-4xl md:text-5xl font-bold text-electric-blue mb-4">{stat.number}</div>
                  <div className="text-light-gray text-lg">{stat.label}</div>
                </GlowingCard>
              </AnimatedSection>
            ))}
          </div>
        </AnimatedSection>

        {/* Enhanced Mission Section */}
        <AnimatedSection animationType="slide" delay={200}>
          <GlowingCard className="p-12 mb-20 text-center" intensity="high">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Our Mission</h2>
            <p className="text-xl text-light-gray leading-relaxed max-w-5xl mx-auto">
              In today's interconnected world, the biggest barrier to innovation isn't lack of ideas—it's finding the right people to bring those ideas to life. NexaSkill bridges this gap by creating immersive 3D environments where professionals connect through complementary skills, shared interests, and project needs. We believe that when the right people come together in the right space, extraordinary things happen.
            </p>
          </GlowingCard>
        </AnimatedSection>

        {/* Enhanced Story Section */}
        <AnimatedSection animationType="fade" delay={200}>
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Our Story</h2>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <AnimatedSection animationType="slide" delay={400}>
                <div>
                  <h3 className="text-2xl font-semibold text-electric-blue mb-6">The Problem We Saw</h3>
                  <p className="text-light-gray mb-8 text-lg">
                    As professionals ourselves, we experienced the frustration of having great ideas but lacking the right team to execute them. Traditional networking felt superficial, and finding people with complementary skills was like searching for a needle in a haystack.
                  </p>
                  <h3 className="text-2xl font-semibold text-electric-blue mb-6">Our Solution</h3>
                  <p className="text-light-gray text-lg">
                    We built NexaSkill to solve this problem using intelligent algorithms and immersive 3D environments that understand not just what skills people have, but how those skills work together in collaborative spaces.
                  </p>
                </div>
              </AnimatedSection>
              
              <AnimatedSection animationType="scale" delay={600}>
                <GlowingCard className="p-10" intensity="medium">
                  <h3 className="text-2xl font-semibold text-white mb-6">Founded in 2023</h3>
                  <p className="text-light-gray mb-6 text-lg">
                    Started by a team of engineers, designers, and visionaries who believed technology could make professional collaboration more human and effective through immersive experiences.
                  </p>
                  <div className="space-y-4">
                    <div className="flex items-center text-light-gray">
                      <span className="w-3 h-3 bg-electric-blue rounded-full mr-4"></span>
                      <span>Launched beta with 100 users in 3D space</span>
                    </div>
                    <div className="flex items-center text-light-gray">
                      <span className="w-3 h-3 bg-neon-green rounded-full mr-4"></span>
                      <span>Grew to 2,500+ active users across virtual worlds</span>
                    </div>
                    <div className="flex items-center text-light-gray">
                      <span className="w-3 h-3 bg-metallic-gold rounded-full mr-4"></span>
                      <span>Facilitated 5,000+ successful connections</span>
                    </div>
                  </div>
                </GlowingCard>
              </AnimatedSection>
            </div>
          </div>
        </AnimatedSection>

        {/* Enhanced Team Section */}
        <AnimatedSection animationType="fade" delay={200}>
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Meet Our Team</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {team.map((member, index) => (
                <AnimatedSection key={index} animationType="scale" delay={300 + index * 150}>
                  <GlowingCard className="p-8 text-center h-full" intensity="medium">
                    <Avatar className="h-24 w-24 mx-auto mb-6">
                      <AvatarImage src={member.avatar} />
                      <AvatarFallback className="bg-electric-blue text-black text-xl">
                        {member.initials}
                      </AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold text-white mb-2">{member.name}</h3>
                    <p className="text-electric-blue text-sm mb-4">{member.role}</p>
                    <p className="text-light-gray text-sm mb-6">{member.bio}</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {member.skills.map((skill, skillIndex) => (
                        <Badge key={skillIndex} variant="secondary" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </GlowingCard>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Enhanced Values Section */}
        <AnimatedSection animationType="slide" delay={200}>
          <GlowingCard className="p-12 mb-20" intensity="high">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">Our Values</h2>
            <div className="grid md:grid-cols-3 gap-12">
              {[
                {
                  title: "Immersive Connection",
                  description: "We believe meaningful professional relationships are best formed in immersive, engaging environments that foster genuine collaboration."
                },
                {
                  title: "Skills Over Titles",
                  description: "What you can do in our 3D spaces matters more than what your business card says. We focus on capabilities, not credentials."
                },
                {
                  title: "Future-First Mindset",
                  description: "We're building for tomorrow's workforce, creating tools and experiences that prepare professionals for the future of work."
                }
              ].map((value, index) => (
                <AnimatedSection key={index} animationType="scale" delay={400 + index * 200}>
                  <div className="text-center">
                    <h3 className="text-2xl font-semibold text-electric-blue mb-6">{value.title}</h3>
                    <p className="text-light-gray text-lg">{value.description}</p>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </GlowingCard>
        </AnimatedSection>

        {/* Enhanced CTA Section */}
        <AnimatedSection animationType="scale" delay={200}>
          <GlowingCard className="text-center p-12" intensity="high">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Join Our Mission</h2>
            <p className="text-xl text-light-gray mb-10 max-w-3xl mx-auto">
              Ready to be part of a community that values skills, collaboration, and meaningful connections in immersive 3D environments?
            </p>
            <Link to="/signup">
              <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-12 py-8 text-xl transform hover:scale-110 transition-all duration-300">
                Enter the Future Today
              </Button>
            </Link>
          </GlowingCard>
        </AnimatedSection>
      </div>
    </AppLayout>
  );
};

export default About;
