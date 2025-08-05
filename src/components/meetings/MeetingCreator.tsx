
/**
 * Meeting Creator Component
 * 
 * Purpose: Interface for creating and scheduling new meetings
 */

import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar as CalendarIcon, 
  Clock, 
  Users, 
  Settings,
  Plus,
  X,
  UserPlus,
  Repeat
} from 'lucide-react';
import { format } from 'date-fns';
import { Meeting, MeetingType, AgendaItem, MeetingParticipant } from '@/types/meeting';
import { useUser } from '@/context/UserContext';

interface MeetingCreatorProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateMeeting: (meeting: Partial<Meeting>) => void;
}

const MeetingCreator: React.FC<MeetingCreatorProps> = ({
  isOpen,
  onClose,
  onCreateMeeting
}) => {
  const { currentUser } = useUser();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [meetingType, setMeetingType] = useState<MeetingType>('collaboration');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState(60);
  const [maxParticipants, setMaxParticipants] = useState<number>();
  const [isRecurring, setIsRecurring] = useState(false);
  const [agenda, setAgenda] = useState<AgendaItem[]>([]);
  const [invitees, setInvitees] = useState<string[]>([]);
  const [currentTab, setCurrentTab] = useState('basic');

  // Mock users for demonstration
  const mockUsers = [
    { id: '1', name: 'Alex Morgan', email: 'alex@example.com', skills: ['JavaScript', 'React'] },
    { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', skills: ['Design', 'Figma'] },
    { id: '3', name: 'Mike Johnson', email: 'mike@example.com', skills: ['Python', 'Data Science'] },
    { id: '4', name: 'Emma Wilson', email: 'emma@example.com', skills: ['Marketing', 'Content'] },
  ];

  const durationTemplates = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 60, label: '1 hour' },
    { value: 90, label: '1.5 hours' },
    { value: 120, label: '2 hours' },
    { value: 180, label: '3 hours' },
  ];

  const addAgendaItem = () => {
    const newItem: AgendaItem = {
      id: Math.random().toString(36).substr(2, 9),
      title: '',
      duration: 15,
      order: agenda.length,
      completed: false
    };
    setAgenda([...agenda, newItem]);
  };

  const updateAgendaItem = (id: string, field: keyof AgendaItem, value: any) => {
    setAgenda(agenda.map(item => 
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const removeAgendaItem = (id: string) => {
    setAgenda(agenda.filter(item => item.id !== id));
  };

  const toggleInvitee = (userId: string) => {
    setInvitees(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const handleCreateMeeting = () => {
    if (!title.trim() || !selectedDate || !currentUser) return;

    const startDateTime = new Date(selectedDate);
    const [hours, minutes] = startTime.split(':');
    startDateTime.setHours(parseInt(hours), parseInt(minutes));

    const participants: MeetingParticipant[] = [
      {
        id: currentUser.id,
        name: currentUser.fullName,
        email: currentUser.email,
        role: 'host',
        rsvpStatus: 'accepted',
        isOnPlatform: true
      },
      ...invitees.map(inviteeId => {
        const user = mockUsers.find(u => u.id === inviteeId);
        return {
          id: inviteeId,
          name: user?.name || 'Unknown User',
          email: user?.email || '',
          role: 'attendee' as const,
          rsvpStatus: 'pending' as const,
          isOnPlatform: true,
          skills: user?.skills
        };
      })
    ];

    const meetingData: Partial<Meeting> = {
      title,
      description,
      type: meetingType,
      hostId: currentUser.id,
      startTime: startDateTime.getTime(),
      endTime: startDateTime.getTime() + (duration * 60 * 1000),
      duration,
      participants,
      maxParticipants,
      agenda,
      waitlist: [],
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
      }
    };

    onCreateMeeting(meetingData);
    onClose();
    resetForm();
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setMeetingType('collaboration');
    setSelectedDate(undefined);
    setStartTime('09:00');
    setDuration(60);
    setMaxParticipants(undefined);
    setIsRecurring(false);
    setAgenda([]);
    setInvitees([]);
    setCurrentTab('basic');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto bg-charcoal border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-electric-blue" />
            Create Meeting
          </DialogTitle>
        </DialogHeader>

        <Tabs value={currentTab} onValueChange={setCurrentTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-deep-gray/30">
            <TabsTrigger value="basic">Basic Info</TabsTrigger>
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="participants">Participants</TabsTrigger>
            <TabsTrigger value="agenda">Agenda</TabsTrigger>
          </TabsList>

          <TabsContent value="basic" className="space-y-4">
            <div>
              <Label htmlFor="title">Meeting Title *</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Enter meeting title"
                className="glass-input"
              />
            </div>

            <div>
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="What will this meeting cover?"
                className="glass-input min-h-[100px]"
              />
            </div>

            <div>
              <Label>Meeting Type</Label>
              <Select value={meetingType} onValueChange={(value: MeetingType) => setMeetingType(value)}>
                <SelectTrigger className="glass-input">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="collaboration">Collaboration</SelectItem>
                  <SelectItem value="mentoring">Mentoring</SelectItem>
                  <SelectItem value="presentation">Presentation</SelectItem>
                  <SelectItem value="workshop">Workshop</SelectItem>
                  <SelectItem value="one-on-one">One-on-One</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label>Date</Label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start glass-input">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, 'PPP') : 'Select date'}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0 bg-charcoal border-white/10">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={(date) => date < new Date()}
                    />
                  </PopoverContent>
                </Popover>
              </div>

              <div>
                <Label htmlFor="startTime">Start Time</Label>
                <Input
                  id="startTime"
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="glass-input"
                />
              </div>
            </div>

            <div>
              <Label>Duration</Label>
              <div className="flex flex-wrap gap-2 mt-2">
                {durationTemplates.map(template => (
                  <button
                    key={template.value}
                    onClick={() => setDuration(template.value)}
                    className={`px-3 py-1 rounded-full text-xs transition-colors ${
                      duration === template.value
                        ? 'bg-electric-blue/20 text-electric-blue border border-electric-blue'
                        : 'bg-deep-gray/40 text-muted-gray border border-white/10 hover:border-white/20'
                    }`}
                  >
                    {template.label}
                  </button>
                ))}
              </div>
              <Input
                type="number"
                value={duration}
                onChange={(e) => setDuration(parseInt(e.target.value))}
                placeholder="Custom duration (minutes)"
                className="glass-input mt-2"
                min="5"
                max="480"
              />
            </div>

            <div>
              <Label htmlFor="maxParticipants">Max Participants (Optional)</Label>
              <Input
                id="maxParticipants"
                type="number"
                value={maxParticipants || ''}
                onChange={(e) => setMaxParticipants(e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="No limit"
                className="glass-input"
                min="2"
                max="100"
              />
            </div>

            <div className="flex items-center gap-2">
              <Checkbox
                checked={isRecurring}
                onCheckedChange={(checked) => setIsRecurring(checked === true)}
              />
              <Label className="flex items-center gap-2">
                <Repeat className="h-4 w-4" />
                Recurring Meeting
              </Label>
            </div>
          </TabsContent>

          <TabsContent value="participants" className="space-y-4">
            <div>
              <Label className="flex items-center gap-2 mb-3">
                <UserPlus className="h-4 w-4" />
                Invite Participants
              </Label>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {mockUsers.map(user => (
                  <div key={user.id} className="flex items-center gap-3 p-2 rounded-lg bg-deep-gray/20">
                    <Checkbox
                      checked={invitees.includes(user.id)}
                      onCheckedChange={(checked) => {
                        if (checked === true) {
                          setInvitees(prev => [...prev, user.id]);
                        } else {
                          setInvitees(prev => prev.filter(id => id !== user.id));
                        }
                      }}
                    />
                    <div className="flex-1">
                      <div className="text-sm font-medium">{user.name}</div>
                      <div className="text-xs text-muted-gray">{user.email}</div>
                      <div className="flex gap-1 mt-1">
                        {user.skills.map(skill => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {invitees.length > 0 && (
              <div>
                <Label>Selected Participants ({invitees.length})</Label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {invitees.map(inviteeId => {
                    const user = mockUsers.find(u => u.id === inviteeId);
                    return (
                      <Badge key={inviteeId} variant="outline" className="flex items-center gap-1">
                        {user?.name}
                        <button
                          onClick={() => toggleInvitee(inviteeId)}
                          className="ml-1 hover:text-red-400"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    );
                  })}
                </div>
              </div>
            )}
          </TabsContent>

          <TabsContent value="agenda" className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>Meeting Agenda</Label>
              <Button
                variant="outline"
                size="sm"
                onClick={addAgendaItem}
                className="border-electric-blue text-electric-blue hover:bg-electric-blue/10"
              >
                <Plus className="h-4 w-4 mr-1" />
                Add Item
              </Button>
            </div>

            <div className="space-y-3">
              {agenda.map((item, index) => (
                <div key={item.id} className="p-3 rounded-lg bg-deep-gray/20 border border-white/10">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center text-sm font-medium text-electric-blue">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <Input
                        value={item.title}
                        onChange={(e) => updateAgendaItem(item.id, 'title', e.target.value)}
                        placeholder="Agenda item title"
                        className="glass-input"
                      />
                      <div className="flex items-center gap-2">
                        <Clock className="h-4 w-4 text-muted-gray" />
                        <Input
                          type="number"
                          value={item.duration}
                          onChange={(e) => updateAgendaItem(item.id, 'duration', parseInt(e.target.value))}
                          className="glass-input w-20"
                          min="1"
                          max="180"
                        />
                        <span className="text-xs text-muted-gray">minutes</span>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeAgendaItem(item.id)}
                      className="text-red-400 hover:text-red-300 hover:bg-red-400/10"
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}

              {agenda.length === 0 && (
                <div className="text-center py-8 text-muted-gray">
                  <Clock className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No agenda items yet</p>
                  <p className="text-xs">Add items to structure your meeting</p>
                </div>
              )}
            </div>

            {agenda.length > 0 && (
              <div className="p-3 rounded-lg bg-electric-blue/10 border border-electric-blue/20">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-electric-blue font-medium">Total Duration:</span>
                  <span className="text-electric-blue">
                    {agenda.reduce((total, item) => total + item.duration, 0)} minutes
                  </span>
                </div>
              </div>
            )}
          </TabsContent>
        </Tabs>

        <div className="flex gap-2 pt-4 border-t border-white/10">
          <Button variant="outline" onClick={onClose} className="flex-1">
            Cancel
          </Button>
          <Button 
            onClick={handleCreateMeeting}
            disabled={!title.trim() || !selectedDate}
            className="flex-1 bg-electric-blue hover:bg-electric-blue/90 text-black"
          >
            Create Meeting
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default MeetingCreator;
