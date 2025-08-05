
import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  MessageSquare, Search, UserCheck, Clock, Calendar, 
  UserPlus, MoreHorizontal, Star, Coffee
} from 'lucide-react';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem,
  DropdownMenuSeparator 
} from '@/components/ui/dropdown-menu';
import { toast } from 'sonner';

// Mock data for friends list
const mockFriends = [
  {
    id: '1',
    name: 'Morgan Chen',
    avatar: 'https://i.pravatar.cc/150?img=4',
    skills: ['UI Design', 'Figma', 'UX Research'],
    status: 'online',
    lastActive: 'Active now',
    connectionStrength: 0.9,
    recentActivity: 'Shared a new design portfolio',
    category: 'collaborator',
    notes: 'Great UI designer, worked together on the finance app',
    relationship: {
      lastChat: '2 days ago',
      upcomingMeeting: 'Tomorrow, 2:00 PM',
      lastMeeting: '1 week ago'
    }
  },
  {
    id: '2',
    name: 'Jordan Lee',
    avatar: 'https://i.pravatar.cc/150?img=5',
    skills: ['JavaScript', 'React Native', 'Mobile Dev'],
    status: 'away',
    lastActive: 'Active 2h ago',
    connectionStrength: 0.7,
    recentActivity: 'Commented on your post',
    category: 'colleague',
    notes: 'Mobile dev expert, very responsive',
    relationship: {
      lastChat: '5 days ago',
      upcomingMeeting: null,
      lastMeeting: '3 weeks ago'
    }
  },
  {
    id: '3',
    name: 'Casey Rivera',
    avatar: 'https://i.pravatar.cc/150?img=6',
    skills: ['Product Management', 'Agile', 'Leadership'],
    status: 'offline',
    lastActive: 'Last seen yesterday',
    connectionStrength: 0.8,
    recentActivity: 'Started a new project',
    category: 'mentor',
    notes: 'Great mentor for product strategy',
    relationship: {
      lastChat: '1 week ago',
      upcomingMeeting: null,
      lastMeeting: '2 weeks ago'
    }
  },
  {
    id: '4',
    name: 'Robin White',
    avatar: 'https://i.pravatar.cc/150?img=7',
    skills: ['Data Analysis', 'SQL', 'Visualization'],
    status: 'online',
    lastActive: 'Active now',
    connectionStrength: 0.6,
    recentActivity: 'Updated their skills',
    category: 'colleague',
    notes: '',
    relationship: {
      lastChat: '3 days ago',
      upcomingMeeting: 'Friday, 11:00 AM',
      lastMeeting: null
    }
  },
  {
    id: '5',
    name: 'Taylor Swift',
    avatar: 'https://i.pravatar.cc/150?img=8',
    skills: ['Music', 'Songwriting', 'Performing'],
    status: 'online',
    lastActive: 'Active now',
    connectionStrength: 0.95,
    recentActivity: 'Released a new album',
    category: 'friend',
    notes: 'Amazing songwriter, very supportive',
    relationship: {
      lastChat: 'Yesterday',
      upcomingMeeting: null,
      lastMeeting: '1 month ago'
    }
  },
];

const FriendsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortOrder, setSortOrder] = useState('recent');
  const [filterSkill, setFilterSkill] = useState('');
  const [filterConnection, setFilterConnection] = useState('all'); // Changed to 'all' instead of empty string
  const [viewMode, setViewMode] = useState('grid');
  const [filterCategory, setFilterCategory] = useState('all');
  const [selectedFriend, setSelectedFriend] = useState(null);
  const [notes, setNotes] = useState({});
  
  // Initialize notes from mock data
  React.useEffect(() => {
    const initialNotes = {};
    mockFriends.forEach(friend => {
      if (friend.notes) {
        initialNotes[friend.id] = friend.notes;
      }
    });
    setNotes(initialNotes);
  }, []);
  
  const handleMessage = (id) => {
    toast.info(`Opening chat with friend`);
    // In a real app, you'd open a chat dialog or navigate to chat page
  };
  
  const handleMeet = (id) => {
    toast.info(`Scheduling a meeting`);
    // In a real app, you'd open a meeting scheduler
  };
  
  const handleAddNote = (id) => {
    const note = prompt("Add a note about this connection:", notes[id] || "");
    if (note !== null) {
      setNotes({...notes, [id]: note});
      toast.success("Note saved");
    }
  };
  
  const handleChangeCategory = (id, category) => {
    // In a real app, you'd update the backend
    toast.success(`Connection categorized as ${category}`);
  };
  
  const handleCatchUp = (id) => {
    toast.info("Suggested catch-up topics", {
      description: "Recent activity, shared interests, and potential collaborations"
    });
  };

  // Filter and sort friends based on current filters
  const filteredFriends = mockFriends
    .filter(friend => {
      // Search term filter
      if (searchTerm && !friend.name.toLowerCase().includes(searchTerm.toLowerCase()) && 
          !friend.skills.some(skill => skill.toLowerCase().includes(searchTerm.toLowerCase()))) {
        return false;
      }
      
      // Skill filter
      if (filterSkill && !friend.skills.includes(filterSkill)) {
        return false;
      }
      
      // Connection strength filter
      if (filterConnection && filterConnection !== 'all') { // Modified to check for 'all' instead of empty string
        const strength = friend.connectionStrength;
        if (filterConnection === 'strong' && strength < 0.8) return false;
        if (filterConnection === 'medium' && (strength < 0.4 || strength >= 0.8)) return false;
        if (filterConnection === 'new' && strength >= 0.4) return false;
      }
      
      // Category filter
      if (filterCategory !== 'all' && friend.category !== filterCategory) {
        return false;
      }
      
      return true;
    })
    .sort((a, b) => {
      // Sort based on selected option
      if (sortOrder === 'recent') {
        return a.status === 'online' ? -1 : b.status === 'online' ? 1 : 0;
      } else if (sortOrder === 'alphabetical') {
        return a.name.localeCompare(b.name);
      } else if (sortOrder === 'relevance') {
        return b.connectionStrength - a.connectionStrength;
      } else if (sortOrder === 'lastContact') {
        const getContactValue = (friend) => {
          if (friend.relationship.lastChat === 'Yesterday') return 1;
          if (friend.relationship.lastChat === 'Today') return 0;
          if (friend.relationship.lastChat?.includes('day')) {
            return parseInt(friend.relationship.lastChat);
          }
          return 100; // Some large number for "weeks" or unknown
        };
        return getContactValue(a) - getContactValue(b);
      }
      return 0;
    });

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-2xl font-semibold">My Connections</h2>
        
        <div className="flex gap-2 mt-2 sm:mt-0">
          <Tabs value={viewMode} onValueChange={setViewMode} className="w-[120px]">
            <TabsList>
              <TabsTrigger value="grid" className="w-12">
                <i className="grid-view-icon"></i>
                Grid
              </TabsTrigger>
              <TabsTrigger value="list" className="w-12">
                <i className="list-view-icon"></i>
                List
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>
      </div>
      
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search friends by name or skill"
            className="pl-8"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <Select value={sortOrder} onValueChange={setSortOrder}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Sort by" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="recent">Recent Activity</SelectItem>
            <SelectItem value="alphabetical">Alphabetical</SelectItem>
            <SelectItem value="relevance">Connection Strength</SelectItem>
            <SelectItem value="lastContact">Last Contact</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Category" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            <SelectItem value="colleague">Colleagues</SelectItem>
            <SelectItem value="friend">Friends</SelectItem>
            <SelectItem value="mentor">Mentors</SelectItem>
            <SelectItem value="mentee">Mentees</SelectItem>
            <SelectItem value="collaborator">Collaborators</SelectItem>
          </SelectContent>
        </Select>
        
        <Select value={filterConnection} onValueChange={setFilterConnection}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Connection" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Connections</SelectItem> {/* Changed from empty string to 'all' */}
            <SelectItem value="strong">Strong</SelectItem>
            <SelectItem value="medium">Medium</SelectItem>
            <SelectItem value="new">New</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {filteredFriends.length === 0 ? (
        <div className="text-center p-8 border rounded-lg">
          <p className="text-muted-foreground">No friends match your filters</p>
          <Button 
            variant="outline" 
            onClick={() => {
              setSearchTerm('');
              setFilterSkill('');
              setFilterConnection('');
              setFilterCategory('all');
            }} 
            className="mt-4"
          >
            Clear filters
          </Button>
        </div>
      ) : (
        viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredFriends.map(friend => (
              <Card key={friend.id} className="overflow-hidden">
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="relative">
                      <Avatar className="h-16 w-16">
                        <AvatarImage src={friend.avatar} alt={friend.name} />
                        <AvatarFallback>{friend.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-background
                        ${friend.status === 'online' ? 'bg-green-500' : 
                          friend.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'}`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between items-start">
                        <div>
                          <div className="flex items-center gap-1">
                            <h3 className="font-medium text-lg">{friend.name}</h3>
                            {friend.category === 'mentor' && (
                              <Badge variant="outline" className="text-xs">Mentor</Badge>
                            )}
                          </div>
                          <p className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {friend.lastActive}
                          </p>
                        </div>
                        
                        <div className="connection-strength">
                          <div className="w-8 h-1.5 bg-gray-200 rounded-full">
                            <div 
                              className="h-full bg-primary rounded-full"
                              style={{ width: `${friend.connectionStrength * 100}%` }}
                            />
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-2">
                        {friend.skills.slice(0, 2).map(skill => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {friend.skills.length > 2 && (
                          <Badge variant="outline" className="text-xs">
                            +{friend.skills.length - 2}
                          </Badge>
                        )}
                      </div>
                      
                      {notes[friend.id] && (
                        <p className="text-xs mt-2 italic text-muted-foreground">
                          "{notes[friend.id]}"
                        </p>
                      )}
                      
                      <div className="flex justify-between items-center mt-3">
                        <p className="text-sm text-muted-foreground truncate max-w-[180px]">
                          {friend.recentActivity}
                        </p>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleCatchUp(friend.id)}>
                              <Coffee className="h-4 w-4 mr-2" />
                              Suggest Catch-up
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleAddNote(friend.id)}>
                              Add/Edit Note
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => handleChangeCategory(friend.id, 'colleague')}>
                              Categorize as Colleague
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleChangeCategory(friend.id, 'mentor')}>
                              Categorize as Mentor
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleChangeCategory(friend.id, 'collaborator')}>
                              Categorize as Collaborator
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      
                      {friend.relationship && (
                        <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground mt-3">
                          {friend.relationship.lastChat && (
                            <div className="flex items-center gap-1">
                              <MessageSquare className="h-3 w-3" />
                              <span>Chat: {friend.relationship.lastChat}</span>
                            </div>
                          )}
                          
                          {friend.relationship.upcomingMeeting && (
                            <div className="flex items-center gap-1 text-primary">
                              <Calendar className="h-3 w-3" />
                              <span>Meeting: {friend.relationship.upcomingMeeting}</span>
                            </div>
                          )}
                        </div>
                      )}
                      
                      <div className="flex gap-2 mt-3">
                        <Button 
                          size="sm" 
                          variant="outline"
                          className="flex-1"
                          onClick={() => handleMessage(friend.id)}
                        >
                          <MessageSquare className="h-4 w-4 mr-1" />
                          Message
                        </Button>
                        <Button 
                          size="sm"
                          variant="outline" 
                          className="flex-1"
                          onClick={() => handleMeet(friend.id)}
                        >
                          <UserCheck className="h-4 w-4 mr-1" />
                          Meet
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-2">
            {filteredFriends.map(friend => (
              <Card key={friend.id}>
                <CardContent className="p-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <Avatar className="h-12 w-12">
                        <AvatarImage src={friend.avatar} alt={friend.name} />
                        <AvatarFallback>{friend.name.substring(0, 2)}</AvatarFallback>
                      </Avatar>
                      <span className={`absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full border-2 border-background
                        ${friend.status === 'online' ? 'bg-green-500' : 
                          friend.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'}`} />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium">{friend.name}</h3>
                        <span className="text-xs text-muted-foreground">{friend.lastActive}</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {friend.skills.slice(0, 3).map(skill => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <Button 
                        size="sm" 
                        variant="ghost"
                        className="h-8 w-8 p-0"
                        onClick={() => handleMessage(friend.id)}
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span className="sr-only">Message</span>
                      </Button>
                      <Button 
                        size="sm"
                        variant="ghost"
                        className="h-8 w-8 p-0"
                        onClick={() => handleMeet(friend.id)}
                      >
                        <Calendar className="h-4 w-4" />
                        <span className="sr-only">Schedule</span>
                      </Button>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">More options</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleCatchUp(friend.id)}>
                            Suggest Catch-up
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => handleAddNote(friend.id)}>
                            Add/Edit Note
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuItem>View Profile</DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )
      )}
    </div>
  );
};

export default FriendsList;
