
import React, { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { 
  DropdownMenu, 
  DropdownMenuTrigger, 
  DropdownMenuContent, 
  DropdownMenuItem 
} from '@/components/ui/dropdown-menu';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { MoreHorizontal, UserPlus, Clock, Users, ThumbsUp, ThumbsDown } from 'lucide-react';
import { toast } from 'sonner';

// Mock data for friend requests
const mockRequests = [
  {
    id: '1',
    name: 'Alex Johnson',
    avatar: 'https://i.pravatar.cc/150?img=1',
    skills: ['React', 'TypeScript', 'UI/UX'],
    mutualFriends: 4,
    message: "Hey! I saw your React projects and would love to connect!",
    timeReceived: '2 days ago',
    source: 'Skill match',
    skillCompatibility: 0.85,
  },
  {
    id: '2',
    name: 'Jamie Smith',
    avatar: 'https://i.pravatar.cc/150?img=2',
    skills: ['Node.js', 'MongoDB', 'API Design'],
    mutualFriends: 2,
    message: "",
    timeReceived: '5 hours ago',
    source: 'Mutual connection',
    skillCompatibility: 0.65,
  },
  {
    id: '3',
    name: 'Taylor Reed',
    avatar: 'https://i.pravatar.cc/150?img=3',
    skills: ['Python', 'Data Science', 'Machine Learning'],
    mutualFriends: 0,
    message: "We met at the tech conference last week. Would be great to stay connected!",
    timeReceived: 'Just now',
    source: 'Tech Conference',
    skillCompatibility: 0.75,
  },
];

// Mock data for sent requests
const mockSentRequests = [
  {
    id: '4',
    name: 'Jordan Rivera',
    avatar: 'https://i.pravatar.cc/150?img=4',
    skills: ['UI Design', 'Wireframing', 'User Research'],
    mutualFriends: 1,
    message: "Hi Jordan, I'm impressed with your design portfolio and would love to collaborate!",
    timeSent: '1 day ago',
    status: 'pending'
  },
  {
    id: '5',
    name: 'Casey Morgan',
    avatar: 'https://i.pravatar.cc/150?img=5',
    skills: ['DevOps', 'AWS', 'Kubernetes'],
    mutualFriends: 3,
    message: "",
    timeSent: '3 days ago',
    status: 'pending'
  }
];

const FriendRequests = () => {
  const [receivedRequests, setReceivedRequests] = useState(mockRequests);
  const [sentRequests, setSentRequests] = useState(mockSentRequests);
  const [requestType, setRequestType] = useState('received');
  const [savedForLater, setSavedForLater] = useState<string[]>([]);
  
  const handleAccept = (id: string) => {
    toast.success(`Friend request accepted!`);
    setReceivedRequests(receivedRequests.filter(req => req.id !== id));
    // In a real app, you'd update the context or make an API call
    
    // Show welcome message options
    toast.info("Send a welcome message to your new connection", {
      action: {
        label: "Send",
        onClick: () => toast.success("Welcome message sent!")
      }
    });
  };

  const handleDecline = (id: string) => {
    toast.info(`Friend request declined`);
    setReceivedRequests(receivedRequests.filter(req => req.id !== id));
    // In a real app, you'd update the context or make an API call
  };

  const handleDefer = (id: string) => {
    setSavedForLater([...savedForLater, id]);
    toast.info(`Request saved for later`);
    // In a real app, you'd update the context or make an API call
  };

  const handleBlock = (id: string) => {
    toast.warning(`User blocked`);
    setReceivedRequests(receivedRequests.filter(req => req.id !== id));
    // In a real app, you'd update the context or make an API call
  };

  const handleRequestInfo = (id: string) => {
    toast.info(`Requesting more information`);
    // In a real app, you'd open a dialog or navigate to a new page
  };

  const handleMessage = (id: string) => {
    toast.info(`Opening message dialog`);
    // In a real app, you'd open a message dialog
  };
  
  const handleCancelRequest = (id: string) => {
    toast.info("Friend request canceled");
    setSentRequests(sentRequests.filter(req => req.id !== id));
  };

  return (
    <div>
      <Tabs value={requestType} onValueChange={setRequestType} className="mb-6">
        <TabsList>
          <TabsTrigger value="received">
            Received
            {receivedRequests.length > 0 && (
              <Badge variant="secondary" className="ml-2">{receivedRequests.length}</Badge>
            )}
          </TabsTrigger>
          <TabsTrigger value="sent">
            Sent
            {sentRequests.length > 0 && (
              <Badge variant="secondary" className="ml-2">{sentRequests.length}</Badge>
            )}
          </TabsTrigger>
        </TabsList>
      </Tabs>
      
      <TabsContent value="received" className="mt-0">
        <h2 className="text-2xl font-semibold mb-4">Friend Requests</h2>
        
        {receivedRequests.length === 0 ? (
          <div className="text-center p-8 border rounded-lg">
            <p className="text-muted-foreground">No pending friend requests</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {receivedRequests.map(request => (
              <Card key={request.id} className={`overflow-hidden ${savedForLater.includes(request.id) ? 'opacity-60' : ''}`}>
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={request.avatar} alt={request.name} />
                      <AvatarFallback>{request.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <div className="flex justify-between">
                        <h3 className="font-medium text-lg">{request.name}</h3>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleRequestInfo(request.id)}>
                              Request Info
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleMessage(request.id)}>
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleDefer(request.id)}>
                              Maybe Later
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleBlock(request.id)} className="text-destructive">
                              Block
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mt-1">
                        {request.skills.map(skill => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      
                      <div className="mt-3 flex items-center gap-1 text-xs">
                        <p className="text-muted-foreground">Source: {request.source}</p>
                      </div>
                      
                      <div className="mt-2">
                        <p className="text-xs text-muted-foreground">Skill compatibility</p>
                        <div className="w-full h-1.5 bg-gray-200 rounded-full mt-1">
                          <div 
                            className={`h-full rounded-full ${
                              request.skillCompatibility > 0.8 ? 'bg-green-500' : 
                              request.skillCompatibility > 0.6 ? 'bg-blue-500' : 'bg-amber-500'
                            }`}
                            style={{ width: `${request.skillCompatibility * 100}%` }}
                          />
                        </div>
                      </div>
                      
                      {request.mutualFriends > 0 && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-3">
                          <Users className="h-3 w-3" />
                          <span>{request.mutualFriends} mutual connection{request.mutualFriends !== 1 && 's'}</span>
                        </div>
                      )}
                      
                      {request.message && (
                        <p className="text-sm mt-3 p-2 bg-secondary/30 rounded-md">
                          "{request.message}"
                        </p>
                      )}
                      
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-3">
                        <Clock className="h-3 w-3" />
                        <span>Received {request.timeReceived}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
                
                <CardFooter className="flex gap-2 px-6 pb-6 pt-0">
                  <Button 
                    onClick={() => handleAccept(request.id)} 
                    className="flex-1"
                    disabled={savedForLater.includes(request.id)}
                  >
                    <ThumbsUp className="h-4 w-4 mr-2" />
                    Accept
                  </Button>
                  <Button 
                    variant="outline" 
                    onClick={() => handleDecline(request.id)} 
                    className="flex-1"
                    disabled={savedForLater.includes(request.id)}
                  >
                    <ThumbsDown className="h-4 w-4 mr-2" />
                    Decline
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}
        
        {savedForLater.length > 0 && (
          <div className="mt-8">
            <h3 className="text-lg font-medium mb-2">Saved for later</h3>
            <Button 
              variant="outline" 
              onClick={() => setSavedForLater([])}
              className="mb-4"
            >
              Restore all
            </Button>
          </div>
        )}
      </TabsContent>
      
      <TabsContent value="sent" className="mt-0">
        <h2 className="text-2xl font-semibold mb-4">Sent Requests</h2>
        
        {sentRequests.length === 0 ? (
          <div className="text-center p-8 border rounded-lg">
            <p className="text-muted-foreground">No sent requests</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {sentRequests.map(request => (
              <Card key={request.id} className="overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <Avatar className="h-12 w-12">
                      <AvatarImage src={request.avatar} alt={request.name} />
                      <AvatarFallback>{request.name.substring(0, 2)}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1">
                      <h3 className="font-medium text-lg">{request.name}</h3>
                      
                      <div className="flex flex-wrap gap-1 mt-1">
                        {request.skills.map(skill => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      
                      {request.message && (
                        <p className="text-sm mt-3 p-2 bg-secondary/30 rounded-md">
                          You: "{request.message}"
                        </p>
                      )}
                      
                      {request.mutualFriends > 0 && (
                        <div className="flex items-center gap-1 text-sm text-muted-foreground mt-3">
                          <Users className="h-3 w-3" />
                          <span>{request.mutualFriends} mutual connection{request.mutualFriends !== 1 && 's'}</span>
                        </div>
                      )}
                      
                      <div className="flex items-center gap-1 text-xs text-muted-foreground mt-3">
                        <Clock className="h-3 w-3" />
                        <span>Sent {request.timeSent}</span>
                      </div>
                      
                      <Button 
                        variant="outline"
                        size="sm"
                        onClick={() => handleCancelRequest(request.id)} 
                        className="mt-4"
                      >
                        Cancel Request
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </TabsContent>
    </div>
  );
};

export default FriendRequests;
