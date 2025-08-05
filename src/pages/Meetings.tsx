import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useUser } from '@/context/UserContext';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Calendar, 
  Video,
  Users,
  Clock,
  Plus,
  ChevronLeft,
  ChevronRight,
  PlusCircle,
  BarChart3,
  Settings,
  Play,
  Eye,
  Edit
} from 'lucide-react';
import MeetingCreator from '@/components/meetings/MeetingCreator';
import EditMeetingDialog from '@/components/meetings/EditMeetingDialog';
import MeetingRoom from '@/components/meetings/MeetingRoom';
import MeetingAnalytics from '@/components/meetings/MeetingAnalytics';
import { Meeting, MeetingStatus } from '@/types/meeting';

const Meetings = () => {
  const { isAuthenticated, currentUser } = useUser();
  const [showCreator, setShowCreator] = useState(false);
  const [editingMeeting, setEditingMeeting] = useState<Meeting | null>(null);
  const [activeMeeting, setActiveMeeting] = useState<Meeting | null>(null);
  const [currentTab, setCurrentTab] = useState('upcoming');
  const today = new Date();

  // Mock meetings data
  const [meetings, setMeetings] = useState<Meeting[]>([
    {
      id: '1',
      title: 'Weekly Team Sync',
      description: 'Regular team sync to discuss progress and blockers',
      type: 'collaboration',
      hostId: currentUser?.id || '1',
      startTime: Date.now() + (2 * 60 * 60 * 1000), // 2 hours from now
      endTime: Date.now() + (3 * 60 * 60 * 1000),
      timezone: 'UTC',
      duration: 60,
      status: 'scheduled',
      participants: [
        {
          id: currentUser?.id || '1',
          name: currentUser?.fullName || 'You',
          email: currentUser?.email || 'you@example.com',
          role: 'host',
          rsvpStatus: 'accepted',
          isOnPlatform: true
        },
        {
          id: '2',
          name: 'Alex Morgan',
          email: 'alex@example.com',
          role: 'attendee',
          rsvpStatus: 'accepted',
          isOnPlatform: true
        }
      ],
      waitlist: [],
      agenda: [
        { id: '1', title: 'Project Updates', duration: 20, order: 0, completed: false },
        { id: '2', title: 'Blockers Discussion', duration: 15, order: 1, completed: false }
      ],
      materials: [],
      outcomes: [],
      actionItems: [],
      roomSettings: {
        allowRecording: true,
        autoMute: true,
        waitingRoom: false,
        backgroundsEnabled: true,
        screenSharingEnabled: true,
        whiteboardEnabled: true,
        breakoutRoomsEnabled: true,
        pollsEnabled: true,
        chatEnabled: true
      },
      permissions: {
        requireApproval: false,
        sameSkillAutoAccept: true,
        verificationThreshold: 0,
        allowGuests: true,
        skillBasedAccess: []
      },
      analytics: {
        attendanceRate: 0,
        averageDuration: 0,
        participationScore: 0,
        skillsUtilized: [],
        connectionsFormed: 0
      },
      createdAt: Date.now() - (24 * 60 * 60 * 1000),
      updatedAt: Date.now()
    }
  ]);

  const handleCreateMeeting = (meetingData: Partial<Meeting>) => {
    const newMeeting: Meeting = {
      id: Math.random().toString(36).substr(2, 9),
      status: 'scheduled',
      timezone: 'UTC',
      waitlist: [],
      materials: [],
      outcomes: [],
      actionItems: [],
      analytics: {
        attendanceRate: 0,
        averageDuration: 0,
        participationScore: 0,
        skillsUtilized: [],
        connectionsFormed: 0
      },
      createdAt: Date.now(),
      updatedAt: Date.now(),
      ...meetingData
    } as Meeting;

    setMeetings([...meetings, newMeeting]);
  };

  const handleUpdateMeeting = (meetingId: string, updates: Partial<Meeting>) => {
    setMeetings(meetings.map(meeting => 
      meeting.id === meetingId 
        ? { ...meeting, ...updates }
        : meeting
    ));
  };

  const handleJoinMeeting = (meeting: Meeting) => {
    setActiveMeeting(meeting);
  };

  const handleLeaveMeeting = () => {
    setActiveMeeting(null);
  };

  const handleEditMeeting = (meeting: Meeting) => {
    setEditingMeeting(meeting);
  };

  if (activeMeeting) {
    return (
      <MeetingRoom
        meeting={activeMeeting}
        currentUserId={currentUser?.id || '1'}
        onLeaveMeeting={handleLeaveMeeting}
      />
    );
  }

  return (
    <AppLayout isAuthenticated={isAuthenticated}>
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold">Meetings</h1>
            <p className="text-light-gray">Schedule and join video conferences</p>
          </div>
          
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-white/10 hover:bg-white/5"
              onClick={() => setCurrentTab('analytics')}
            >
              <BarChart3 className="h-4 w-4 mr-2" />
              Analytics
            </Button>
            <Button 
              className="bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm flex items-center gap-2"
              onClick={() => setShowCreator(true)}
            >
              <PlusCircle className="h-4 w-4" />
              <span>New Meeting</span>
            </Button>
          </div>
        </div>

        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4 gap-4">
            <TabsList className="bg-deep-gray/30">
              <TabsTrigger value="upcoming" className="data-[state=active]:bg-electric-blue/10">
                Upcoming
              </TabsTrigger>
              <TabsTrigger value="calendar" className="data-[state=active]:bg-electric-blue/10">
                Calendar
              </TabsTrigger>
              <TabsTrigger value="recordings" className="data-[state=active]:bg-electric-blue/10">
                Recordings
              </TabsTrigger>
              <TabsTrigger value="analytics" className="data-[state=active]:bg-electric-blue/10">
                Analytics
              </TabsTrigger>
            </TabsList>
            
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm">May 2025</span>
              <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          <TabsContent value="upcoming" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {meetings.map((meeting) => (
                <MeetingCard 
                  key={meeting.id}
                  meeting={meeting}
                  onJoin={() => handleJoinMeeting(meeting)}
                  onEdit={() => handleEditMeeting(meeting)}
                />
              ))}
              
              <Card className="glassmorphism border-white/10 border-dashed p-6 flex flex-col items-center justify-center text-center h-64">
                <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mb-4">
                  <Plus className="h-5 w-5 text-electric-blue" />
                </div>
                <h3 className="text-lg font-medium mb-1">Schedule Meeting</h3>
                <p className="text-sm text-muted-gray mb-4">Create a new meeting with your team</p>
                <Button 
                  variant="outline" 
                  className="border-electric-blue text-electric-blue hover:bg-electric-blue/10"
                  onClick={() => setShowCreator(true)}
                >
                  Create New
                </Button>
              </Card>
            </div>
          </TabsContent>
          
          <TabsContent value="calendar" className="mt-0">
            <Card className="glassmorphism border-white/10 p-0 overflow-hidden">
              <div className="grid grid-cols-7 border-b border-white/10 text-center py-2">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-xs font-medium text-light-gray">{day}</div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 grid-rows-5 gap-px bg-white/5">
                {Array.from({ length: 35 }, (_, i) => {
                  const isToday = i === 14;
                  const hasEvent = [10, 14, 15, 20, 21, 28].includes(i);
                  
                  return (
                    <div 
                      key={i} 
                      className={`h-24 p-1 relative ${i < 3 || i > 30 ? 'bg-deep-gray/20 opacity-50' : 'bg-deep-gray/40'} ${isToday ? 'ring-1 ring-electric-blue shadow-glow-sm' : ''}`}
                    >
                      <span className={`text-xs ${isToday ? 'font-bold text-electric-blue' : 'text-light-gray'}`}>
                        {((i - 3 + 1) % 30) || 30}
                      </span>
                      
                      {hasEvent && (
                        <div className={`mt-1 text-xs p-1 rounded ${isToday ? 'bg-electric-blue/30 text-white' : 'bg-white/10 text-light-gray'} truncate`}>
                          {i === 14 ? "2:00 PM Team Sync" : "Meeting"}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          </TabsContent>
          
          <TabsContent value="recordings" className="mt-0">
            <div className="space-y-4">
              <Card className="glassmorphism border-white/10 p-4">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-deep-gray/60 rounded flex items-center justify-center">
                    <Video className="h-8 w-8 text-light-gray" />
                  </div>
                  
                  <div className="flex-1">
                    <h3 className="font-medium">Weekly Team Sync</h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1">
                      <span className="text-xs text-muted-gray flex items-center gap-1">
                        <Calendar className="h-3 w-3" /> April 25, 2025
                      </span>
                      <span className="text-xs text-muted-gray flex items-center gap-1">
                        <Clock className="h-3 w-3" /> 58 minutes
                      </span>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="border-white/10 hover:bg-white/5">
                    <Eye className="h-4 w-4 mr-2" />
                    View
                  </Button>
                </div>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="mt-0">
            <MeetingAnalytics />
          </TabsContent>
        </Tabs>
      </div>

      <MeetingCreator
        isOpen={showCreator}
        onClose={() => setShowCreator(false)}
        onCreateMeeting={handleCreateMeeting}
      />

      <EditMeetingDialog
        isOpen={!!editingMeeting}
        onClose={() => setEditingMeeting(null)}
        meeting={editingMeeting}
        onUpdateMeeting={handleUpdateMeeting}
      />
    </AppLayout>
  );
};

interface MeetingCardProps {
  meeting: Meeting;
  onJoin: () => void;
  onEdit: () => void;
}

const MeetingCard = ({ meeting, onJoin, onEdit }: MeetingCardProps) => {
  const isReady = meeting.startTime <= Date.now() + (10 * 60 * 1000); // 10 minutes before
  const isLive = meeting.startTime <= Date.now() && meeting.endTime > Date.now();

  return (
    <Card className="glassmorphism border-white/10 overflow-hidden">
      <div className={`p-4 border-b border-white/10 ${isReady ? 'bg-electric-blue/10' : ''}`}>
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-medium">{meeting.title}</h3>
          {isLive && (
            <Badge variant="destructive" className="flex items-center gap-1">
              <div className="w-2 h-2 bg-red-400 rounded-full animate-pulse" />
              Live
            </Badge>
          )}
        </div>
        <div className="flex flex-wrap gap-x-4 gap-y-1">
          <span className="text-xs text-muted-gray flex items-center gap-1">
            <Calendar className="h-3 w-3" /> 
            {new Date(meeting.startTime).toLocaleDateString()}
          </span>
          <span className="text-xs text-muted-gray flex items-center gap-1">
            <Clock className="h-3 w-3" /> 
            {meeting.duration} minutes
          </span>
          <span className="text-xs text-muted-gray flex items-center gap-1">
            <Users className="h-3 w-3" /> 
            {meeting.participants.length} participants
          </span>
        </div>
        {meeting.description && (
          <p className="text-xs text-muted-gray mt-2 line-clamp-2">{meeting.description}</p>
        )}
      </div>
      
      <div className="p-4 flex items-center justify-between">
        {isReady ? (
          <Button 
            className="bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm flex items-center gap-2"
            onClick={onJoin}
          >
            <Play className="h-4 w-4" />
            <span>{isLive ? 'Join Now' : 'Join Early'}</span>
          </Button>
        ) : (
          <Button variant="outline" className="border-white/10 hover:bg-white/5">
            View Details
          </Button>
        )}
        
        <div className="flex gap-1">
          <Button 
            variant="ghost" 
            size="sm"
            className="text-muted-gray hover:text-white"
            onClick={onEdit}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="text-muted-gray hover:text-white">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default Meetings;
