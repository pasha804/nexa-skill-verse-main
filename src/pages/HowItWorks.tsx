
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { 
  UserPlus, Search, MessageSquare, Rocket, 
  CheckCircle, Users, Target, Zap 
} from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: UserPlus,
      title: "Create Your Profile",
      description: "Sign up and build your skill profile by adding your expertise, experience level, and interests.",
      details: [
        "Add your core skills and expertise levels",
        "Describe your interests and project goals",
        "Upload portfolio examples or certifications",
        "Set your collaboration preferences"
      ]
    },
    {
      icon: Search,
      title: "Discover Matches",
      description: "Our AI algorithm analyzes your profile and finds people with complementary skills.",
      details: [
        "AI-powered skill compatibility analysis",
        "Filter by location, availability, and project type",
        "Browse recommended matches daily",
        "See detailed compatibility scores"
      ]
    },
    {
      icon: MessageSquare,
      title: "Connect & Collaborate",
      description: "Start conversations, join projects, or invite others to collaborate on your ideas.",
      details: [
        "Send connection requests with personalized messages",
        "Join existing projects or create new ones",
        "Use built-in chat and video calling",
        "Share files and collaborate in real-time"
      ]
    },
    {
      icon: Rocket,
      title: "Build Amazing Things",
      description: "Work together on projects, learn new skills, and achieve your goals faster.",
      details: [
        "Access collaborative workspaces",
        "Track project progress together",
        "Learn from your collaborators",
        "Build lasting professional relationships"
      ]
    }
  ];

  const useCases = [
    {
      icon: Target,
      title: "Find Project Partners",
      description: "Looking to start a side project? Find developers, designers, marketers, and other professionals to bring your idea to life."
    },
    {
      icon: Users,
      title: "Build Your Team",
      description: "Growing your startup? Connect with talented individuals who complement your skills and share your vision."
    },
    {
      icon: Zap,
      title: "Learn New Skills",
      description: "Want to expand your expertise? Connect with mentors and peers who can guide your learning journey."
    },
    {
      icon: CheckCircle,
      title: "Offer Your Expertise",
      description: "Have valuable skills to share? Help others while building your network and reputation in the community."
    }
  ];

  return (
    <AppLayout>
      <div className="container px-4 md:px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-electric-blue via-white to-neon-green bg-clip-text text-transparent mb-6">
            How NexaSkill Works
          </h1>
          <p className="text-xl text-light-gray max-w-3xl mx-auto">
            Discover how our intelligent matching system connects you with the right people to turn your ideas into reality.
          </p>
        </div>

        {/* Steps Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Get Started in 4 Simple Steps</h2>
          <div className="space-y-12">
            {steps.map((step, index) => (
              <div key={index} className="flex flex-col lg:flex-row items-center gap-8">
                <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="glassmorphism p-8 rounded-xl">
                    <div className="flex items-center mb-6">
                      <div className="bg-electric-blue text-black rounded-full p-3 mr-4">
                        <step.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <span className="text-electric-blue text-sm font-semibold">Step {index + 1}</span>
                        <h3 className="text-2xl font-bold text-white">{step.title}</h3>
                      </div>
                    </div>
                    <p className="text-light-gray text-lg mb-6">{step.description}</p>
                    <ul className="space-y-2">
                      {step.details.map((detail, detailIndex) => (
                        <li key={detailIndex} className="flex items-center text-light-gray">
                          <CheckCircle className="h-4 w-4 text-electric-blue mr-3 flex-shrink-0" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className={`lg:w-1/2 ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="bg-gradient-to-br from-electric-blue/20 to-neon-green/20 rounded-xl p-12 text-center">
                    <step.icon className="h-24 w-24 text-electric-blue mx-auto mb-4" />
                    <div className="text-6xl font-bold text-white/20">{index + 1}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Use Cases Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Perfect For Every Goal</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, index) => (
              <div key={index} className="glassmorphism p-6 rounded-xl border border-electric-blue/20">
                <useCase.icon className="h-12 w-12 text-electric-blue mb-4" />
                <h3 className="text-xl font-semibold text-white mb-3">{useCase.title}</h3>
                <p className="text-light-gray">{useCase.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Example Flow */}
        <div className="glassmorphism border-white/5 rounded-xl p-10 mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">See It In Action</h2>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="absolute left-8 top-16 bottom-16 w-0.5 bg-electric-blue/30"></div>
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="bg-electric-blue text-black rounded-full p-2 mr-6 z-10">
                    <UserPlus className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Sarah joins as a UI Designer</h4>
                    <p className="text-light-gray text-sm">Looking for developers to build a mobile app idea</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-electric-blue text-black rounded-full p-2 mr-6 z-10">
                    <Search className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">NexaSkill finds perfect matches</h4>
                    <p className="text-light-gray text-sm">Connected with Mike (React Native) and Anna (Backend)</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-electric-blue text-black rounded-full p-2 mr-6 z-10">
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Team collaborates seamlessly</h4>
                    <p className="text-light-gray text-sm">Using built-in tools to plan, design, and develop together</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-electric-blue text-black rounded-full p-2 mr-6 z-10">
                    <Rocket className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">App launches successfully</h4>
                    <p className="text-light-gray text-sm">Team continues working together on new projects</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Get Started?</h2>
          <p className="text-lg text-light-gray mb-8 max-w-2xl mx-auto">
            Join thousands of professionals who are already using NexaSkill to find collaborators and build amazing projects.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup">
              <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-8 py-6 text-lg">
                Create Your Profile
              </Button>
            </Link>
            <Link to="/features">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg">
                Explore Features
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default HowItWorks;
