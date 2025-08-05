
import React, { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { 
  Calendar as CalendarIcon, 
  Clock,
  Save,
  X
} from 'lucide-react';
import { format } from 'date-fns';
import { Meeting, MeetingType } from '@/types/meeting';

interface EditMeetingDialogProps {
  isOpen: boolean;
  onClose: () => void;
  meeting: Meeting | null;
  onUpdateMeeting: (meetingId: string, updates: Partial<Meeting>) => void;
}

const EditMeetingDialog: React.FC<EditMeetingDialogProps> = ({
  isOpen,
  onClose,
  meeting,
  onUpdateMeeting
}) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [meetingType, setMeetingType] = useState<MeetingType>('collaboration');
  const [selectedDate, setSelectedDate] = useState<Date>();
  const [startTime, setStartTime] = useState('09:00');
  const [duration, setDuration] = useState(60);

  useEffect(() => {
    if (meeting) {
      setTitle(meeting.title);
      setDescription(meeting.description);
      setMeetingType(meeting.type);
      setSelectedDate(new Date(meeting.startTime));
      
      const startDate = new Date(meeting.startTime);
      const hours = startDate.getHours().toString().padStart(2, '0');
      const minutes = startDate.getMinutes().toString().padStart(2, '0');
      setStartTime(`${hours}:${minutes}`);
      
      setDuration(meeting.duration);
    }
  }, [meeting]);

  const handleSave = () => {
    if (!meeting || !title.trim() || !selectedDate) return;

    const startDateTime = new Date(selectedDate);
    const [hours, minutes] = startTime.split(':');
    startDateTime.setHours(parseInt(hours), parseInt(minutes));

    const updates: Partial<Meeting> = {
      title,
      description,
      type: meetingType,
      startTime: startDateTime.getTime(),
      endTime: startDateTime.getTime() + (duration * 60 * 1000),
      duration,
      updatedAt: Date.now()
    };

    onUpdateMeeting(meeting.id, updates);
    onClose();
  };

  const durationTemplates = [
    { value: 15, label: '15 minutes' },
    { value: 30, label: '30 minutes' },
    { value: 60, label: '1 hour' },
    { value: 90, label: '1.5 hours' },
    { value: 120, label: '2 hours' },
    { value: 180, label: '3 hours' },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl bg-charcoal border-white/10">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <CalendarIcon className="h-5 w-5 text-electric-blue" />
            Edit Meeting
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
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
              className="glass-input min-h-[80px]"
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
        </div>

        <div className="flex gap-2 pt-4 border-t border-white/10">
          <Button variant="outline" onClick={onClose} className="flex-1">
            <X className="h-4 w-4 mr-2" />
            Cancel
          </Button>
          <Button 
            onClick={handleSave}
            disabled={!title.trim() || !selectedDate}
            className="flex-1 bg-electric-blue hover:bg-electric-blue/90 text-black"
          >
            <Save className="h-4 w-4 mr-2" />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default EditMeetingDialog;
