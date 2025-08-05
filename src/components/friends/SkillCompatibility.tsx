
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser } from '@/context/UserContext';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { toast } from 'sonner';

// Mock data for connected users
const mockConnections = [
  {
    id: '1',
    name: 'Jamie Rodriguez',
    avatar: 'https://i.pravatar.cc/150?img=14',
    skills: [
      { id: '1', name: 'JavaScript', level: 0.9 },
      { id: '2', name: 'React', level: 0.85 },
      { id: '3', name: 'Node.js', level: 0.7 },
      { id: '4', name: 'UI Design', level: 0.4 },
      { id: '5', name: 'TypeScript', level: 0.8 },
    ],
    complementarySkills: ['UI Design', 'Project Management'],
    gapSkills: ['Python', 'Data Science'],
    potentialExchange: {
      canTeach: ['React', 'TypeScript'],
      canLearn: ['UI Design', 'UX Research']
    }
  },
  {
    id: '2',
    name: 'Morgan Peterson',
    avatar: 'https://i.pravatar.cc/150?img=15',
    skills: [
      { id: '1', name: 'UI Design', level: 0.95 },
      { id: '2', name: 'UX Research', level: 0.9 },
      { id: '3', name: 'Figma', level: 0.85 },
      { id: '4', name: 'HTML/CSS', level: 0.6 },
      { id: '5', name: 'JavaScript', level: 0.4 },
    ],
    complementarySkills: ['JavaScript', 'React', 'Backend Development'],
    gapSkills: ['Database Design', 'API Development'],
    potentialExchange: {
      canTeach: ['UI Design', 'UX Research', 'Figma'],
      canLearn: ['JavaScript', 'React']
    }
  },
  {
    id: '3',
    name: 'Taylor Washington',
    avatar: 'https://i.pravatar.cc/150?img=16',
    skills: [
      { id: '1', name: 'Python', level: 0.9 },
      { id: '2', name: 'Data Science', level: 0.85 },
      { id: '3', name: 'Machine Learning', level: 0.8 },
      { id: '4', name: 'SQL', level: 0.7 },
      { id: '5', name: 'Data Visualization', level: 0.75 },
    ],
    complementarySkills: ['Frontend Development', 'UI Design'],
    gapSkills: ['React', 'Mobile Development'],
    potentialExchange: {
      canTeach: ['Python', 'Data Science', 'Machine Learning'],
      canLearn: ['JavaScript', 'React', 'UI Design']
    }
  }
];

// Define a set of colors for the radar chart
const skillColors = [
  'rgba(99, 102, 241, 0.7)', // Indigo
  'rgba(239, 68, 68, 0.7)',  // Red
  'rgba(59, 130, 246, 0.7)',  // Blue
  'rgba(16, 185, 129, 0.7)',  // Green
  'rgba(245, 158, 11, 0.7)'   // Amber
];

const SkillCompatibility = () => {
  const { currentUser } = useUser();
  const [selectedConnectionId, setSelectedConnectionId] = useState(mockConnections[0]?.id);
  const [comparisonView, setComparisonView] = useState('radar');
  
  const selectedConnection = mockConnections.find(c => c.id === selectedConnectionId);
  
  const handleCompare = (id: string) => {
    setSelectedConnectionId(id);
  };

  // Simulate the calculation of combined skills
  const combinedSkills = selectedConnection ? [
    { name: 'Frontend Dev', value: 0.85 },
    { name: 'Backend Dev', value: 0.75 },
    { name: 'Design', value: 0.65 },
    { name: 'Data', value: 0.45 },
    { name: 'DevOps', value: 0.30 }
  ] : [];
  
  // Helper function to render a radar chart using CSS
  const renderRadarChart = (skills, maxSkills = 5) => {
    const displaySkills = skills.slice(0, maxSkills);
    const sides = displaySkills.length;
    const anglePerSide = 360 / sides;
    
    return (
      <div className="relative w-64 h-64 mx-auto">
        {/* Background grid */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-3/4 h-3/4 border border-gray-200 rounded-full"></div>
          <div className="absolute w-1/2 h-1/2 border border-gray-200 rounded-full"></div>
          <div className="absolute w-1/4 h-1/4 border border-gray-200 rounded-full"></div>
        </div>
        
        {/* Skill points */}
        {displaySkills.map((skill, index) => {
          const angle = (anglePerSide * index - 90) * (Math.PI / 180);
          // Convert level (0-1) to distance from center (0-100%)
          const distance = 50 * skill.level;
          const x = 50 + distance * Math.cos(angle);
          const y = 50 + distance * Math.sin(angle);
          
          return (
            <TooltipProvider key={index}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <div 
                    className="absolute h-3 w-3 rounded-full bg-primary cursor-pointer"
                    style={{
                      left: `${x}%`, 
                      top: `${y}%`,
                      backgroundColor: skillColors[index % skillColors.length]
                    }}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{skill.name}: {Math.round(skill.level * 100)}%</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          );
        })}
        
        {/* Skill labels */}
        {displaySkills.map((skill, index) => {
          const angle = (anglePerSide * index - 90) * (Math.PI / 180);
          const x = 50 + 60 * Math.cos(angle);
          const y = 50 + 60 * Math.sin(angle);
          
          return (
            <div 
              key={`label-${index}`}
              className="absolute text-xs font-medium transform -translate-x-1/2 -translate-y-1/2"
              style={{
                left: `${x}%`, 
                top: `${y}%`,
              }}
            >
              {skill.name}
            </div>
          );
        })}
        
        {/* Connecting lines */}
        <svg className="absolute inset-0 w-full h-full" style={{ transform: 'rotateZ(-90deg)' }}>
          <polygon 
            points={displaySkills.map((skill, index) => {
              const angle = (360 / sides) * index * (Math.PI / 180);
              const distance = 32 * skill.level;
              const x = 32 + distance * Math.cos(angle);
              const y = 32 + distance * Math.sin(angle);
              return `${x},${y}`;
            }).join(' ')}
            fill={skillColors[0]}
            fillOpacity="0.5"
            stroke={skillColors[0]}
            strokeWidth="2"
            style={{ transformOrigin: 'center' }}
          />
        </svg>
      </div>
    );
  };
  
  // Helper function to render the skill strength as bars
  const renderSkillBars = (skills) => {
    return (
      <div className="space-y-4">
        {skills.map((skill, index) => (
          <div key={index} className="space-y-1">
            <div className="flex justify-between text-sm">
              <span>{skill.name}</span>
              <span>{Math.round(skill.level * 100)}%</span>
            </div>
            <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full" 
                style={{ 
                  width: `${skill.level * 100}%`,
                  backgroundColor: skillColors[index % skillColors.length]
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">Skill Compatibility</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left sidebar: connection list */}
        <Card className="lg:col-span-1 h-fit">
          <CardContent className="p-4">
            <h3 className="font-medium mb-4">Select Connection</h3>
            
            <div className="space-y-4">
              {mockConnections.map(connection => (
                <div 
                  key={connection.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-secondary/50 transition-colors
                    ${selectedConnectionId === connection.id ? 'bg-secondary' : ''}`}
                  onClick={() => handleCompare(connection.id)}
                >
                  <Avatar>
                    <AvatarImage src={connection.avatar} alt={connection.name} />
                    <AvatarFallback>{connection.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  
                  <div>
                    <h4 className="font-medium">{connection.name}</h4>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {connection.skills.slice(0, 2).map(skill => (
                        <Badge key={skill.id} variant="outline" className="text-xs">
                          {skill.name}
                        </Badge>
                      ))}
                      {connection.skills.length > 2 && (
                        <Badge variant="outline" className="text-xs">
                          +{connection.skills.length - 2}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <Button 
              variant="outline" 
              className="w-full mt-4"
              onClick={() => toast.info("Finding more connections to compare")}
            >
              Load More Connections
            </Button>
          </CardContent>
        </Card>
        
        {/* Right content: compatibility visualization */}
        <Card className="lg:col-span-2">
          <CardContent className="p-6">
            {selectedConnection ? (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={selectedConnection.avatar} alt={selectedConnection.name} />
                      <AvatarFallback>{selectedConnection.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    <h3 className="text-xl font-semibold">Your compatibility with {selectedConnection.name}</h3>
                  </div>
                  
                  <div>
                    <Button 
                      variant={comparisonView === 'radar' ? 'default' : 'outline'} 
                      className="h-9 px-3 mr-2"
                      onClick={() => setComparisonView('radar')}
                    >
                      Radar View
                    </Button>
                    <Button 
                      variant={comparisonView === 'bars' ? 'default' : 'outline'} 
                      className="h-9 px-3"
                      onClick={() => setComparisonView('bars')}
                    >
                      Bar View
                    </Button>
                  </div>
                </div>
                
                <Tabs defaultValue="skills">
                  <TabsList className="grid grid-cols-4 mb-6">
                    <TabsTrigger value="skills">Skills</TabsTrigger>
                    <TabsTrigger value="complementary">Complementary</TabsTrigger>
                    <TabsTrigger value="gaps">Gaps</TabsTrigger>
                    <TabsTrigger value="potential">Exchange</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="skills" className="pt-2">
                    <h4 className="text-lg font-medium mb-4">Skill Comparison</h4>
                    
                    {comparisonView === 'radar' ? (
                      <div className="my-6">
                        {renderRadarChart(selectedConnection.skills)}
                      </div>
                    ) : (
                      <div className="my-6 max-w-lg mx-auto">
                        {renderSkillBars(selectedConnection.skills)}
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 gap-6 mt-8">
                      <div>
                        <h5 className="text-sm font-medium text-muted-foreground mb-2">YOUR STRONGEST SKILLS</h5>
                        <div className="space-y-1">
                          <p>JavaScript - Expert</p>
                          <p>React - Advanced</p>
                          <p>CSS - Proficient</p>
                        </div>
                      </div>
                      <div>
                        <h5 className="text-sm font-medium text-muted-foreground mb-2">THEIR STRONGEST SKILLS</h5>
                        <div className="space-y-1">
                          <p>{selectedConnection.skills[0].name} - Expert</p>
                          <p>{selectedConnection.skills[1].name} - Advanced</p>
                          <p>{selectedConnection.skills[2].name} - Proficient</p>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="complementary" className="pt-2">
                    <h4 className="text-lg font-medium mb-4">Complementary Skills</h4>
                    <p className="text-muted-foreground mb-6">
                      These are areas where your connection has skills that complement your own, 
                      making potential collaboration valuable.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardContent className="p-6">
                          <h5 className="font-medium mb-3">Their Complementary Skills</h5>
                          <div className="space-y-2">
                            {selectedConnection.complementarySkills.map((skill, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-primary"></div>
                                <p>{skill}</p>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardContent className="p-6">
                          <h5 className="font-medium mb-3">Combined Team Capabilities</h5>
                          <div className="space-y-3 mt-4">
                            {combinedSkills.map((skill, index) => (
                              <div key={index} className="space-y-1">
                                <div className="flex justify-between text-sm">
                                  <span>{skill.name}</span>
                                  <span>{Math.round(skill.value * 100)}%</span>
                                </div>
                                <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-primary rounded-full" 
                                    style={{ width: `${skill.value * 100}%` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="gaps" className="pt-2">
                    <h4 className="text-lg font-medium mb-4">Skill Gaps</h4>
                    <p className="text-muted-foreground mb-6">
                      These are areas where both you and your connection could benefit from improvement,
                      potentially through learning from other connections.
                    </p>
                    
                    <Card>
                      <CardContent className="p-6">
                        <h5 className="font-medium mb-4">Identified Skill Gaps</h5>
                        <div className="grid grid-cols-2 gap-6">
                          <div>
                            <h6 className="text-sm font-medium text-muted-foreground mb-2">YOUR GAPS</h6>
                            <ul className="list-disc pl-5 space-y-1">
                              <li>UI Design</li>
                              <li>Project Management</li>
                              <li>Data Visualization</li>
                            </ul>
                          </div>
                          <div>
                            <h6 className="text-sm font-medium text-muted-foreground mb-2">THEIR GAPS</h6>
                            <ul className="list-disc pl-5 space-y-1">
                              {selectedConnection.gapSkills.map((skill, index) => (
                                <li key={index}>{skill}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                        
                        <div className="mt-6">
                          <h6 className="text-sm font-medium text-muted-foreground mb-2">SUGGESTED CONNECTIONS FOR GAP SKILLS</h6>
                          <div className="flex gap-2 mt-2">
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="https://i.pravatar.cc/150?img=24" alt="Suggested connection" />
                              <AvatarFallback>SC</AvatarFallback>
                            </Avatar>
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="https://i.pravatar.cc/150?img=25" alt="Suggested connection" />
                              <AvatarFallback>SC</AvatarFallback>
                            </Avatar>
                            <Avatar className="h-8 w-8">
                              <AvatarImage src="https://i.pravatar.cc/150?img=26" alt="Suggested connection" />
                              <AvatarFallback>SC</AvatarFallback>
                            </Avatar>
                            <Button variant="outline" size="sm" className="h-8">View All</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="potential" className="pt-2">
                    <h4 className="text-lg font-medium mb-4">Skill Exchange Potential</h4>
                    <p className="text-muted-foreground mb-6">
                      This shows the skills you could teach each other, potentially leading to mutual growth.
                    </p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Card>
                        <CardContent className="p-6">
                          <h5 className="font-medium mb-3">Skills You Could Teach</h5>
                          <div className="space-y-2">
                            {selectedConnection.potentialExchange.canLearn.map((skill, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-green-500"></div>
                                <p>{skill}</p>
                              </div>
                            ))}
                          </div>
                          <Button className="w-full mt-4" variant="outline">
                            Offer to Mentor
                          </Button>
                        </CardContent>
                      </Card>
                      
                      <Card>
                        <CardContent className="p-6">
                          <h5 className="font-medium mb-3">Skills They Could Teach</h5>
                          <div className="space-y-2">
                            {selectedConnection.potentialExchange.canTeach.map((skill, index) => (
                              <div key={index} className="flex items-center gap-2">
                                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                                <p>{skill}</p>
                              </div>
                            ))}
                          </div>
                          <Button className="w-full mt-4">
                            Request Mentoring
                          </Button>
                        </CardContent>
                      </Card>
                    </div>
                  </TabsContent>
                </Tabs>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-muted-foreground">Select a connection to see compatibility</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SkillCompatibility;
