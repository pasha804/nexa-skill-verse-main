
import React from 'react';
import { Card } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Bell, 
  Mail, 
  Smartphone, 
  MessageSquare, 
  Users, 
  Video, 
  Settings,
  Heart,
  Clock
} from 'lucide-react';
import { useNotifications } from '@/context/NotificationContext';
import { NotificationPreferences as NotificationPreferencesType } from '@/types/notification';

const NotificationPreferences: React.FC = () => {
  const { preferences, updatePreferences } = useNotifications();

  const updateChannelPreference = (channel: keyof NotificationPreferencesType['channels'], value: boolean) => {
    updatePreferences({
      channels: {
        ...preferences.channels,
        [channel]: value
      }
    });
  };

  const updateCategoryPreference = (
    category: keyof NotificationPreferencesType['categories'],
    subcategory: string,
    value: boolean
  ) => {
    updatePreferences({
      categories: {
        ...preferences.categories,
        [category]: {
          ...preferences.categories[category],
          subcategories: {
            ...preferences.categories[category].subcategories,
            [subcategory]: value
          }
        }
      }
    });
  };

  const updateTimingPreference = (field: string, value: any) => {
    updatePreferences({
      timing: {
        ...preferences.timing,
        [field]: value
      }
    });
  };

  return (
    <div className="space-y-6">
      {/* Channel Settings */}
      <Card className="glassmorphism border-white/10 p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Bell className="h-5 w-5 text-electric-blue" />
          Notification Channels
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="h-4 w-4 text-muted-gray" />
              <Label>In-App Notifications</Label>
            </div>
            <Switch
              checked={preferences.channels.inApp}
              onCheckedChange={(checked) => updateChannelPreference('inApp', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-muted-gray" />
              <Label>Email Notifications</Label>
            </div>
            <Switch
              checked={preferences.channels.email}
              onCheckedChange={(checked) => updateChannelPreference('email', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Smartphone className="h-4 w-4 text-muted-gray" />
              <Label>Push Notifications</Label>
            </div>
            <Switch
              checked={preferences.channels.push}
              onCheckedChange={(checked) => updateChannelPreference('push', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare className="h-4 w-4 text-muted-gray" />
              <Label>SMS Alerts (Critical Only)</Label>
            </div>
            <Switch
              checked={preferences.channels.sms}
              onCheckedChange={(checked) => updateChannelPreference('sms', checked)}
            />
          </div>
        </div>
      </Card>

      {/* Category Settings */}
      <Card className="glassmorphism border-white/10 p-6">
        <h3 className="text-lg font-semibold mb-4">Notification Categories</h3>
        
        <div className="space-y-6">
          {/* Connection Notifications */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Users className="h-4 w-4 text-electric-blue" />
              Connection Activity
            </h4>
            <div className="space-y-2 ml-6">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Friend requests</Label>
                <Switch
                  checked={preferences.categories.connection.subcategories.friendRequests}
                  onCheckedChange={(checked) => updateCategoryPreference('connection', 'friendRequests', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">New followers</Label>
                <Switch
                  checked={preferences.categories.connection.subcategories.newFollowers}
                  onCheckedChange={(checked) => updateCategoryPreference('connection', 'newFollowers', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Connection milestones</Label>
                <Switch
                  checked={preferences.categories.connection.subcategories.milestones}
                  onCheckedChange={(checked) => updateCategoryPreference('connection', 'milestones', checked)}
                />
              </div>
            </div>
          </div>

          <Separator className="bg-white/10" />

          {/* Content Notifications */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Heart className="h-4 w-4 text-electric-blue" />
              Content Interactions
            </h4>
            <div className="space-y-2 ml-6">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Likes on posts</Label>
                <Switch
                  checked={preferences.categories.content.subcategories.likes}
                  onCheckedChange={(checked) => updateCategoryPreference('content', 'likes', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Comments</Label>
                <Switch
                  checked={preferences.categories.content.subcategories.comments}
                  onCheckedChange={(checked) => updateCategoryPreference('content', 'comments', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Mentions</Label>
                <Switch
                  checked={preferences.categories.content.subcategories.mentions}
                  onCheckedChange={(checked) => updateCategoryPreference('content', 'mentions', checked)}
                />
              </div>
            </div>
          </div>

          <Separator className="bg-white/10" />

          {/* Meeting Notifications */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Video className="h-4 w-4 text-electric-blue" />
              Meetings & Communication
            </h4>
            <div className="space-y-2 ml-6">
              <div className="flex items-center justify-between">
                <Label className="text-sm">Meeting invitations</Label>
                <Switch
                  checked={preferences.categories.meeting.subcategories.invitations}
                  onCheckedChange={(checked) => updateCategoryPreference('meeting', 'invitations', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Meeting reminders</Label>
                <Switch
                  checked={preferences.categories.meeting.subcategories.reminders}
                  onCheckedChange={(checked) => updateCategoryPreference('meeting', 'reminders', checked)}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label className="text-sm">Live meeting alerts</Label>
                <Switch
                  checked={preferences.categories.meeting.subcategories.liveAlerts}
                  onCheckedChange={(checked) => updateCategoryPreference('meeting', 'liveAlerts', checked)}
                />
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Timing Settings */}
      <Card className="glassmorphism border-white/10 p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Clock className="h-5 w-5 text-electric-blue" />
          Timing & Frequency
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <Label>Quiet Hours</Label>
            <Switch
              checked={preferences.timing.quietHours.enabled}
              onCheckedChange={(checked) => updateTimingPreference('quietHours', {
                ...preferences.timing.quietHours,
                enabled: checked
              })}
            />
          </div>
          
          {preferences.timing.quietHours.enabled && (
            <div className="grid grid-cols-2 gap-4 ml-4">
              <div>
                <Label className="text-sm text-muted-gray">Start Time</Label>
                <Input
                  type="time"
                  value={preferences.timing.quietHours.startTime}
                  onChange={(e) => updateTimingPreference('quietHours', {
                    ...preferences.timing.quietHours,
                    startTime: e.target.value
                  })}
                  className="glass-input"
                />
              </div>
              <div>
                <Label className="text-sm text-muted-gray">End Time</Label>
                <Input
                  type="time"
                  value={preferences.timing.quietHours.endTime}
                  onChange={(e) => updateTimingPreference('quietHours', {
                    ...preferences.timing.quietHours,
                    endTime: e.target.value
                  })}
                  className="glass-input"
                />
              </div>
            </div>
          )}
          
          <div className="flex items-center justify-between">
            <Label>Digest Mode</Label>
            <Switch
              checked={preferences.timing.digestMode}
              onCheckedChange={(checked) => updateTimingPreference('digestMode', checked)}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <Label>Smart Batching</Label>
            <Switch
              checked={preferences.timing.batchingEnabled}
              onCheckedChange={(checked) => updateTimingPreference('batchingEnabled', checked)}
            />
          </div>
          
          <div>
            <Label className="text-sm text-muted-gray">Maximum notifications per hour</Label>
            <Select
              value={preferences.timing.maxFrequency.toString()}
              onValueChange={(value) => updateTimingPreference('maxFrequency', parseInt(value))}
            >
              <SelectTrigger className="glass-input mt-1">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="5">5 notifications</SelectItem>
                <SelectItem value="10">10 notifications</SelectItem>
                <SelectItem value="20">20 notifications</SelectItem>
                <SelectItem value="0">No limit</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      <div className="flex justify-end">
        <Button className="bg-electric-blue hover:bg-electric-blue/90 text-black">
          Save Preferences
        </Button>
      </div>
    </div>
  );
};

export default NotificationPreferences;
