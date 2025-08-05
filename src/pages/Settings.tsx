
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { Settings as SettingsIcon, User, Bell, Shield, Gamepad2, Palette, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';

/**
 * Settings Page Component
 * 
 * Purpose: User settings and preferences management
 * Features:
 * - Profile settings
 * - Notification preferences
 * - Gaming preferences
 * - Privacy controls
 * - Theme customization
 * - Gaming-themed design with neon accents
 */
const Settings = () => {
  // State for various settings
  const [notifications, setNotifications] = useState({
    gameInvites: true,
    messages: true,
    friendRequests: true,
    achievements: false,
  });

  const [privacy, setPrivacy] = useState({
    profileVisible: true,
    showOnlineStatus: true,
    allowGameInvites: true,
  });

  return (
    <AppLayout isAuthenticated={true}>
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex items-center gap-4 mb-8">
          <div className="p-3 rounded-lg bg-electric-blue/20 border border-electric-blue/30">
            <SettingsIcon className="h-6 w-6 text-electric-blue" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white">Settings</h1>
            <p className="text-muted-gray">Customize your gaming experience</p>
          </div>
        </div>

        {/* Profile Settings */}
        <Card className="glassmorphism border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <User className="h-5 w-5 text-electric-blue" />
              Profile Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="username" className="text-white">Username</Label>
                <Input 
                  id="username" 
                  placeholder="Enter your gaming username"
                  className="bg-charcoal/50 border-white/20 text-white placeholder:text-muted-gray focus:border-electric-blue"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email</Label>
                <Input 
                  id="email" 
                  type="email"
                  placeholder="your.email@example.com"
                  className="bg-charcoal/50 border-white/20 text-white placeholder:text-muted-gray focus:border-electric-blue"
                />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="bio" className="text-white">Gaming Bio</Label>
              <Input 
                id="bio" 
                placeholder="Tell other gamers about yourself..."
                className="bg-charcoal/50 border-white/20 text-white placeholder:text-muted-gray focus:border-electric-blue"
              />
            </div>
          </CardContent>
        </Card>

        {/* Gaming Preferences */}
        <Card className="glassmorphism border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Gamepad2 className="h-5 w-5 text-neon-green" />
              Gaming Preferences
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Show Gaming Status</Label>
                <p className="text-sm text-muted-gray">Display what game you're currently playing</p>
              </div>
              <Switch checked={privacy.showOnlineStatus} onCheckedChange={(checked) => 
                setPrivacy(prev => ({...prev, showOnlineStatus: checked}))
              } />
            </div>
            <Separator className="bg-white/10" />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Accept Game Invites</Label>
                <p className="text-sm text-muted-gray">Allow friends to invite you to games</p>
              </div>
              <Switch checked={privacy.allowGameInvites} onCheckedChange={(checked) => 
                setPrivacy(prev => ({...prev, allowGameInvites: checked}))
              } />
            </div>
          </CardContent>
        </Card>

        {/* Notification Settings */}
        <Card className="glassmorphism border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Bell className="h-5 w-5 text-electric-blue" />
              Notification Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Game Invites</Label>
                <p className="text-sm text-muted-gray">Get notified when friends invite you to play</p>
              </div>
              <Switch checked={notifications.gameInvites} onCheckedChange={(checked) => 
                setNotifications(prev => ({...prev, gameInvites: checked}))
              } />
            </div>
            <Separator className="bg-white/10" />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Messages</Label>
                <p className="text-sm text-muted-gray">Get notified for new chat messages</p>
              </div>
              <Switch checked={notifications.messages} onCheckedChange={(checked) => 
                setNotifications(prev => ({...prev, messages: checked}))
              } />
            </div>
            <Separator className="bg-white/10" />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Friend Requests</Label>
                <p className="text-sm text-muted-gray">Get notified for new friend requests</p>
              </div>
              <Switch checked={notifications.friendRequests} onCheckedChange={(checked) => 
                setNotifications(prev => ({...prev, friendRequests: checked}))
              } />
            </div>
            <Separator className="bg-white/10" />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Achievements</Label>
                <p className="text-sm text-muted-gray">Get notified for gaming achievements</p>
              </div>
              <Switch checked={notifications.achievements} onCheckedChange={(checked) => 
                setNotifications(prev => ({...prev, achievements: checked}))
              } />
            </div>
          </CardContent>
        </Card>

        {/* Privacy Settings */}
        <Card className="glassmorphism border-white/10">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-white">
              <Shield className="h-5 w-5 text-metallic-gold" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <Label className="text-white">Public Profile</Label>
                <p className="text-sm text-muted-gray">Make your profile visible to other gamers</p>
              </div>
              <Switch checked={privacy.profileVisible} onCheckedChange={(checked) => 
                setPrivacy(prev => ({...prev, profileVisible: checked}))
              } />
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <div className="flex justify-end">
          <Button className="bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm px-8">
            Save Changes
          </Button>
        </div>
      </div>
    </AppLayout>
  );
};

export default Settings;
