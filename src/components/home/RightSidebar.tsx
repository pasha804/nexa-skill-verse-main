
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { CalendarIcon, Clock, MapPin, UserPlus } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

const RightSidebar = () => {
  // Mock data for connection suggestions
  const connectionSuggestions = [
    {
      id: '1',
      name: 'Emma Rodriguez',
      avatar: '',
      initials: 'ER',
      role: 'UX Designer',
      mutualConnections: 4,
      matchPercentage: 87,
      skills: ['UI/UX', 'Figma', 'User Research'],
    },
    {
      id: '2',
      name: 'David Kim',
      avatar: '',
      initials: 'DK',
      role: 'Frontend Engineer',
      mutualConnections: 2,
      matchPercentage: 75,
      skills: ['React', 'TypeScript', 'CSS'],
    },
  ];

  // Mock data for upcoming events
  const upcomingEvents = [
    {
      id: '1',
      title: 'React Advanced Workshop',
      dateTime: '2025-05-02T14:00:00',
      type: 'Virtual Workshop',
      participants: 128,
    },
    {
      id: '2',
      title: 'Design Systems Webinar',
      dateTime: '2025-05-05T10:30:00',
      type: 'Live Webinar',
      participants: 56,
    },
  ];

  // Format date for display
  const formatEventDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6 w-full lg:w-80 md:min-w-[18rem] xl:min-w-[22rem]">
      {/* Connection Suggestions */}
      <Card className="glassmorphism border-white/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex justify-between items-center">
            <span>People You May Know</span>
            <Button variant="link" className="text-electric-blue p-0 h-auto">See All</Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {connectionSuggestions.map((connection) => (
            <div key={connection.id} className="flex items-start gap-3">
              <Avatar className="h-10 w-10 border border-white/10">
                <AvatarImage src={connection.avatar} />
                <AvatarFallback className="bg-electric-blue/20 text-white">
                  {connection.initials}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline justify-between">
                  <h4 className="font-medium text-white truncate">{connection.name}</h4>
                  <span className="text-xs text-electric-blue font-medium">{connection.matchPercentage}% match</span>
                </div>
                
                <p className="text-sm text-muted-gray truncate">{connection.role}</p>
                
                <div className="mt-1 flex flex-wrap gap-1">
                  {connection.skills.slice(0, 2).map((skill, i) => (
                    <Badge 
                      key={i} 
                      variant="outline" 
                      className="text-[10px] border-white/10 text-light-gray"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {connection.skills.length > 2 && (
                    <Badge 
                      variant="outline" 
                      className="text-[10px] border-white/10 text-light-gray"
                    >
                      +{connection.skills.length - 2}
                    </Badge>
                  )}
                </div>
                
                <p className="text-xs text-muted-gray mt-1">
                  {connection.mutualConnections} mutual connections
                </p>
              </div>
              
              <Button size="sm" variant="outline" className="border-electric-blue text-electric-blue">
                <UserPlus size={14} className="mr-1" />
                Connect
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Upcoming Events */}
      <Card className="glassmorphism border-white/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg flex justify-between items-center">
            <span>Upcoming Events</span>
            <Button variant="link" className="text-electric-blue p-0 h-auto">See All</Button>
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="space-y-2">
              <h4 className="font-medium text-white">{event.title}</h4>
              
              <div className="flex items-center text-xs text-muted-gray gap-2">
                <CalendarIcon size={14} />
                <span>{formatEventDate(event.dateTime)}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <Badge className="bg-electric-blue/10 text-electric-blue border-none">
                  {event.type}
                </Badge>
                <span className="text-xs text-muted-gray">{event.participants} attending</span>
              </div>
              
              <Button variant="outline" size="sm" className="w-full border-white/10">
                Join Event
              </Button>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Quick Access Tools */}
      <Card className="glassmorphism border-white/10">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg">Quick Access</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="justify-start border-white/10 hover:border-electric-blue">
            Saved Posts
          </Button>
          <Button variant="outline" className="justify-start border-white/10 hover:border-electric-blue">
            Recent Searches
          </Button>
          <Button variant="outline" className="justify-start border-white/10 hover:border-electric-blue">
            My Connections
          </Button>
          <Button variant="outline" className="justify-start border-white/10 hover:border-electric-blue">
            Trending Topics
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default RightSidebar;
