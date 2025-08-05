
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { SearchIcon, Users, TrendingUp, Lightbulb, Filter } from 'lucide-react';
import SkillBadge from '@/components/skills/SkillBadge';
import { cn } from '@/lib/utils';

const Discover = () => {
  const [activeTab, setActiveTab] = useState('people');
  const [searchQuery, setSearchQuery] = useState('');
  
  // Mock data for the discover page
  const suggestedPeople = [
    {
      id: '1',
      name: 'Jamie Wilson',
      role: 'UI/UX Designer',
      avatar: '',
      initials: 'JW',
      skills: ['UI Design', 'Figma', 'User Research'],
      mutualConnections: 5,
    },
    {
      id: '2',
      name: 'Taylor Ramirez',
      role: 'Frontend Developer',
      avatar: '',
      initials: 'TR',
      skills: ['React', 'TypeScript', 'TailwindCSS'],
      mutualConnections: 3,
    },
    {
      id: '3',
      name: 'Morgan Chen',
      role: 'Product Manager',
      avatar: '',
      initials: 'MC',
      skills: ['Product Strategy', 'User Stories', 'Agile'],
      mutualConnections: 2,
    },
    {
      id: '4',
      name: 'Casey Jordan',
      role: 'Backend Developer',
      avatar: '',
      initials: 'CJ',
      skills: ['Node.js', 'Python', 'SQL'],
      mutualConnections: 1,
    },
  ];
  
  const trendingSkills = [
    { name: 'React', growth: '+12%', category: 'programming' },
    { name: 'TypeScript', growth: '+10%', category: 'programming' },
    { name: 'UI Design', growth: '+8%', category: 'design' },
    { name: 'Data Science', growth: '+15%', category: 'data' },
    { name: 'Product Management', growth: '+7%', category: 'business' },
    { name: 'UX Research', growth: '+9%', category: 'design' },
  ];
  
  return (
    <AppLayout isAuthenticated>
      <div className="max-w-5xl mx-auto">
        <div className="mb-8 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-gray h-5 w-5" />
            <Input 
              type="search"
              placeholder="Search people, skills, or content..."
              className="glass-input text-white pl-10 py-6"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 flex gap-2">
            <Filter className="h-4 w-4" />
            <span>Filters</span>
          </Button>
        </div>
        
        <Tabs 
          defaultValue="people" 
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
        >
          <div className="flex items-center justify-between mb-6">
            <TabsList className="glassmorphism border-white/10">
              <TabsTrigger 
                value="people" 
                className="data-[state=active]:text-electric-blue flex gap-2 items-center"
              >
                <Users className="h-4 w-4" />
                <span>People</span>
              </TabsTrigger>
              <TabsTrigger 
                value="trending" 
                className="data-[state=active]:text-electric-blue flex gap-2 items-center"
              >
                <TrendingUp className="h-4 w-4" />
                <span>Trending</span>
              </TabsTrigger>
              <TabsTrigger 
                value="for-you" 
                className="data-[state=active]:text-electric-blue flex gap-2 items-center"
              >
                <Lightbulb className="h-4 w-4" />
                <span>For You</span>
              </TabsTrigger>
            </TabsList>
            
            <div className="hidden sm:block">
              <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm">
                Find Connections
              </Button>
            </div>
          </div>
          
          <TabsContent value="people" className="mt-0 space-y-6">
            <h2 className="text-xl font-semibold text-white mb-4">Suggested People</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {suggestedPeople.map(person => (
                <div 
                  key={person.id}
                  className="glassmorphism border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-electric-blue/30 hover:shadow-glow-sm"
                >
                  <div className="flex items-center gap-4">
                    <Avatar className="h-12 w-12 border border-white/10">
                      <AvatarImage src={person.avatar} />
                      <AvatarFallback className="bg-electric-blue/20 text-white">
                        {person.initials}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-white">{person.name}</h3>
                      <p className="text-sm text-muted-gray">{person.role}</p>
                    </div>
                    
                    <Button variant="outline" size="sm" className="border-electric-blue text-electric-blue">
                      Connect
                    </Button>
                  </div>
                  
                  <div className="mt-4">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {person.skills.map((skill, index) => (
                        <SkillBadge key={index} name={skill} />
                      ))}
                    </div>
                    
                    <p className="text-xs text-muted-gray">
                      {person.mutualConnections} mutual connection{person.mutualConnections !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="flex justify-center mt-8">
              <Button variant="outline" className="border-white/10 text-white hover:bg-white/5">
                Load More
              </Button>
            </div>
          </TabsContent>
          
          <TabsContent value="trending" className="mt-0 space-y-6">
            <h2 className="text-xl font-semibold text-white mb-4">Trending Skills</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {trendingSkills.map((skill, index) => (
                <div 
                  key={index}
                  className="glassmorphism border-white/5 rounded-xl p-6 transition-all duration-300 hover:border-electric-blue/30 hover:shadow-glow-sm"
                >
                  <div className="flex justify-between items-start">
                    <SkillBadge 
                      name={skill.name} 
                      category={skill.category}
                      level="expert" 
                    />
                    <span className="text-neon-green font-semibold">{skill.growth}</span>
                  </div>
                  
                  <div className="mt-4">
                    <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full bg-gradient-to-r",
                          skill.category === 'programming' ? "from-blue-400 to-blue-600" :
                          skill.category === 'design' ? "from-purple-400 to-purple-600" :
                          skill.category === 'business' ? "from-green-400 to-green-600" :
                          "from-electric-blue to-blue-600"
                        )}
                        style={{ width: `${parseInt(skill.growth)}0%` }}
                      ></div>
                    </div>
                    
                    <div className="flex justify-between mt-2">
                      <span className="text-xs text-muted-gray">Last Month</span>
                      <span className="text-xs text-muted-gray">This Month</span>
                    </div>
                  </div>
                  
                  <Button variant="link" className="text-electric-blue p-0 h-auto mt-4 text-sm">
                    Find Related People
                  </Button>
                </div>
              ))}
            </div>
            
            <div className="glassmorphism border-white/5 rounded-xl p-6">
              <h3 className="font-semibold text-white mb-4">Trending Categories</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {['Programming', 'Design', 'Marketing', 'Data Science'].map((category, index) => (
                  <div 
                    key={index}
                    className={cn(
                      "p-4 rounded-lg bg-gradient-to-br border border-white/10 text-center cursor-pointer transition-transform hover:scale-105",
                      index === 0 ? "from-blue-500/20 to-blue-700/20" :
                      index === 1 ? "from-purple-500/20 to-purple-700/20" :
                      index === 2 ? "from-orange-500/20 to-orange-700/20" :
                      "from-green-500/20 to-green-700/20"
                    )}
                  >
                    <h4 className="text-lg font-semibold text-white">{category}</h4>
                    <p className="text-sm text-muted-gray mt-1">Explore Skills &rarr;</p>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="for-you" className="mt-0">
            <div className="glassmorphism border-white/5 rounded-xl p-8 text-center">
              <h2 className="text-2xl font-semibold text-white mb-4">Personalized Recommendations</h2>
              <p className="text-muted-gray mb-6 max-w-lg mx-auto">
                We're building personalized recommendations based on your skills and interests. 
                Complete your profile to get the most relevant suggestions.
              </p>
              
              <Button className="bg-electric-blue text-black hover:bg-electric-blue/90 shadow-glow-sm">
                Complete Your Profile
              </Button>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

export default Discover;
