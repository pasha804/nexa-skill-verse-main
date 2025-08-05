
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { 
  Check, X, Star, Zap, Crown, 
  Users, MessageSquare, Video, Shield 
} from 'lucide-react';

const Pricing = () => {
  const plans = [
    {
      name: "Free",
      price: "0",
      description: "Perfect for getting started with skill-based networking",
      icon: Users,
      popular: false,
      features: [
        { name: "Basic profile creation", included: true },
        { name: "5 connection requests per month", included: true },
        { name: "Public skill matching", included: true },
        { name: "Basic messaging", included: true },
        { name: "Community access", included: true },
        { name: "Advanced matching algorithm", included: false },
        { name: "Unlimited connections", included: false },
        { name: "Video calling", included: false },
        { name: "Private workspaces", included: false },
        { name: "Priority support", included: false }
      ],
      buttonText: "Get Started Free",
      buttonVariant: "outline" as const
    },
    {
      name: "Pro",
      price: "19",
      description: "Ideal for professionals actively seeking collaborations",
      icon: Zap,
      popular: true,
      features: [
        { name: "Everything in Free", included: true },
        { name: "Advanced matching algorithm", included: true },
        { name: "Unlimited connection requests", included: true },
        { name: "Video calling & screen sharing", included: true },
        { name: "Private project workspaces", included: true },
        { name: "Skill verification badges", included: true },
        { name: "Priority matching", included: true },
        { name: "Analytics dashboard", included: false },
        { name: "Team management tools", included: false },
        { name: "Dedicated support", included: false }
      ],
      buttonText: "Start Pro Trial",
      buttonVariant: "default" as const
    },
    {
      name: "Enterprise",
      price: "99",
      description: "For teams and organizations building collaborative cultures",
      icon: Crown,
      popular: false,
      features: [
        { name: "Everything in Pro", included: true },
        { name: "Team management dashboard", included: true },
        { name: "Advanced analytics & insights", included: true },
        { name: "Custom skill taxonomies", included: true },
        { name: "SSO integration", included: true },
        { name: "Dedicated account manager", included: true },
        { name: "API access", included: true },
        { name: "Custom branding", included: true },
        { name: "Priority support (24/7)", included: true },
        { name: "Training & onboarding", included: true }
      ],
      buttonText: "Contact Sales",
      buttonVariant: "outline" as const
    }
  ];

  const faqs = [
    {
      question: "Can I change plans anytime?",
      answer: "Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments."
    },
    {
      question: "Is there a free trial for Pro?",
      answer: "Absolutely! We offer a 14-day free trial for the Pro plan. No credit card required to start your trial."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, MasterCard, American Express) and PayPal for monthly and annual subscriptions."
    },
    {
      question: "How does the matching algorithm work?",
      answer: "Our AI analyzes your skills, experience, and project interests to find people with complementary abilities. Pro users get access to advanced matching based on availability, location, and collaboration history."
    },
    {
      question: "Do you offer discounts for students or nonprofits?",
      answer: "Yes! We offer 50% discounts for verified students and registered nonprofits. Contact our support team to learn more about eligibility."
    },
    {
      question: "What's included in Enterprise support?",
      answer: "Enterprise customers get dedicated account management, 24/7 priority support, custom training sessions, and direct access to our product team for feedback and feature requests."
    }
  ];

  return (
    <AppLayout>
      <div className="container px-4 md:px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold bg-gradient-to-r from-electric-blue via-white to-neon-green bg-clip-text text-transparent mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-light-gray max-w-3xl mx-auto mb-8">
            Choose the plan that fits your needs. Start free and upgrade as you grow your network and collaborations.
          </p>
          <div className="inline-flex items-center bg-deep-gray/50 rounded-lg p-1">
            <span className="px-4 py-2 text-light-gray">Monthly</span>
            <span className="px-4 py-2 bg-electric-blue text-black rounded-md font-medium">Save 20% with Annual</span>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`glassmorphism rounded-xl p-8 relative ${
                plan.popular 
                  ? 'border-2 border-electric-blue shadow-glow-lg' 
                  : 'border border-white/10'
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-electric-blue text-black">
                  Most Popular
                </Badge>
              )}
              
              <div className="text-center mb-8">
                <plan.icon className="h-12 w-12 text-electric-blue mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-4">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="text-light-gray">/month</span>
                </div>
                <p className="text-light-gray">{plan.description}</p>
              </div>

              <div className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <div key={featureIndex} className="flex items-center">
                    {feature.included ? (
                      <Check className="h-5 w-5 text-electric-blue mr-3 flex-shrink-0" />
                    ) : (
                      <X className="h-5 w-5 text-muted-gray mr-3 flex-shrink-0" />
                    )}
                    <span className={feature.included ? 'text-white' : 'text-muted-gray'}>
                      {feature.name}
                    </span>
                  </div>
                ))}
              </div>

              <Button 
                className={`w-full ${
                  plan.popular 
                    ? 'bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm' 
                    : ''
                }`}
                variant={plan.buttonVariant}
                asChild
              >
                <Link to={plan.name === 'Enterprise' ? '/contact' : '/signup'}>
                  {plan.buttonText}
                </Link>
              </Button>
            </div>
          ))}
        </div>

        {/* Features Comparison */}
        <div className="glassmorphism border-white/5 rounded-xl p-10 mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-8">What's Included</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <MessageSquare className="h-12 w-12 text-electric-blue mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Smart Messaging</h3>
              <p className="text-light-gray text-sm">Connect with relevant professionals through intelligent conversation starters.</p>
            </div>
            <div className="text-center">
              <Video className="h-12 w-12 text-electric-blue mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Video Collaboration</h3>
              <p className="text-light-gray text-sm">Built-in video calls and screen sharing for seamless remote collaboration.</p>
            </div>
            <div className="text-center">
              <Shield className="h-12 w-12 text-electric-blue mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Verified Skills</h3>
              <p className="text-light-gray text-sm">Peer endorsements and optional challenges to validate expertise levels.</p>
            </div>
            <div className="text-center">
              <Star className="h-12 w-12 text-electric-blue mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">AI Matching</h3>
              <p className="text-light-gray text-sm">Advanced algorithms that understand skill complementarity and project fit.</p>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
          <div className="max-w-4xl mx-auto space-y-6">
            {faqs.map((faq, index) => (
              <div key={index} className="glassmorphism p-6 rounded-xl">
                <h3 className="text-lg font-semibold text-white mb-3">{faq.question}</h3>
                <p className="text-light-gray">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-6">Ready to Find Your Perfect Collaborators?</h2>
          <p className="text-lg text-light-gray mb-8 max-w-2xl mx-auto">
            Start connecting with skilled professionals today. No credit card required to get started.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/signup">
              <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-lg px-8 py-6 text-lg">
                Start Free Today
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-white/20 text-white hover:bg-white/5 px-8 py-6 text-lg">
                Contact Sales
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </AppLayout>
  );
};

export default Pricing;
