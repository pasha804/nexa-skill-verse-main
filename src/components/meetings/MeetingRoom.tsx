
/**
 * Virtual Meeting Room Component
 * 
 * Purpose: Core meeting interface with all communication controls
 */

import React, { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Mic, 
  MicOff, 
  Video, 
  VideoOff, 
  Monitor,
  Users,
  MessageSquare,
  Settings,
  Hand,
  Phone,
  PhoneOff,
  Volume2,
  Wifi,
  Circle,
  Square,
  Palette,
  FileText,
  BarChart3,
  UserPlus
} from 'lucide-react';
import { Meeting, MeetingParticipant } from '@/types/meeting';

interface MeetingRoomProps {
  meeting: Meeting;
  currentUserId: string;
  onLeaveMeeting: () => void;
}

const MeetingRoom: React.FC<MeetingRoomProps> = ({
  meeting,
  currentUserId,
  onLeaveMeeting
}) => {
  const [isMuted, setIsMuted] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isScreenSharing, setIsScreenSharing] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [handRaised, setHandRaised] = useState(false);
  const [chatMessages, setChatMessages] = useState<any[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [activeTab, setActiveTab] = useState('participants');
  const [networkQuality, setNetworkQuality] = useState<'excellent' | 'good' | 'poor'>('good');

  const isHost = meeting.hostId === currentUserId;
  const activeSpeaker = meeting.participants.find(p => p.id === 'speaker-demo') || meeting.participants[0];

  const toggleMute = () => setIsMuted(!isMuted);
  const toggleVideo = () => setIsVideoOn(!isVideoOn);
  const toggleScreenShare = () => setIsScreenSharing(!isScreenSharing);
  const toggleRecording = () => setIsRecording(!isRecording);
  const toggleHandRaise = () => setHandRaised(!handRaised);

  const sendChatMessage = () => {
    if (chatInput.trim()) {
      const newMessage = {
        id: Date.now().toString(),
        senderId: currentUserId,
        senderName: meeting.participants.find(p => p.id === currentUserId)?.name || 'You',
        content: chatInput,
        timestamp: Date.now()
      };
      setChatMessages([...chatMessages, newMessage]);
      setChatInput('');
    }
  };

  const getNetworkQualityColor = () => {
    switch (networkQuality) {
      case 'excellent': return 'text-green-400';
      case 'good': return 'text-yellow-400';
      case 'poor': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-charcoal via-dark-gray to-charcoal">
      {/* Header */}
      <div className="p-4 border-b border-white/10 bg-charcoal/80 backdrop-blur-sm">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold">{meeting.title}</h1>
            <div className="flex items-center gap-4 mt-1">
              <Badge variant={isRecording ? "destructive" : "secondary"} className="flex items-center gap-1">
                {isRecording && <Circle className="h-2 w-2 fill-current animate-pulse" />}
                {isRecording ? 'Recording' : 'Not Recording'}
              </Badge>
              <div className={`flex items-center gap-1 text-xs ${getNetworkQualityColor()}`}>
                <Wifi className="h-3 w-3" />
                {networkQuality}
              </div>
              <span className="text-xs text-muted-gray">
                {meeting.participants.filter(p => p.joinedAt).length} participants
              </span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="border-white/10">
              <UserPlus className="h-4 w-4 mr-1" />
              Invite
            </Button>
            <Button variant="outline" size="sm" className="border-white/10">
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-88px)]">
        {/* Main Video Area */}
        <div className="flex-1 p-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4 h-full">
            {/* Active Speaker / Screen Share */}
            <div className="lg:col-span-2 xl:col-span-2">
              <Card className="h-full glassmorphism border-white/10 overflow-hidden relative">
                {isScreenSharing ? (
                  <div className="h-full flex items-center justify-center bg-deep-gray/60">
                    <div className="text-center">
                      <Monitor className="h-16 w-16 mx-auto mb-4 text-electric-blue" />
                      <p className="text-lg font-medium">Screen Sharing</p>
                      <p className="text-sm text-muted-gray">Alex's Screen</p>
                    </div>
                  </div>
                ) : (
                  <div className="h-full flex items-center justify-center bg-gradient-to-br from-electric-blue/20 to-purple-500/20">
                    <div className="text-center">
                      <div className="w-24 h-24 rounded-full bg-electric-blue/20 flex items-center justify-center mx-auto mb-4">
                        {isVideoOn ? (
                          <Video className="h-12 w-12 text-electric-blue" />
                        ) : (
                          <VideoOff className="h-12 w-12 text-muted-gray" />
                        )}
                      </div>
                      <p className="text-lg font-medium">{activeSpeaker.name}</p>
                      <div className="flex items-center justify-center gap-2 mt-2">
                        {!isMuted && <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />}
                        <span className="text-sm text-muted-gray">
                          {isMuted ? 'Muted' : 'Speaking'}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
                
                {/* Participant Info Overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="flex items-center justify-between bg-black/50 backdrop-blur-sm rounded-lg p-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">{activeSpeaker.name}</span>
                      {activeSpeaker.role === 'host' && (
                        <Badge variant="secondary" className="text-xs">Host</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1">
                      {isMuted ? (
                        <MicOff className="h-4 w-4 text-red-400" />
                      ) : (
                        <Mic className="h-4 w-4 text-green-400" />
                      )}
                      {isVideoOn ? (
                        <Video className="h-4 w-4 text-green-400" />
                      ) : (
                        <VideoOff className="h-4 w-4 text-red-400" />
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            {/* Participant Grid */}
            <div className="space-y-4 max-h-full overflow-y-auto">
              {meeting.participants.filter(p => p.id !== activeSpeaker.id).slice(0, 6).map((participant) => (
                <Card key={participant.id} className="glassmorphism border-white/10 p-3 relative">
                  <div className="aspect-video bg-gradient-to-br from-deep-gray/60 to-charcoal rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-12 h-12 rounded-full bg-electric-blue/20 flex items-center justify-center mx-auto mb-2">
                        <span className="text-lg font-medium text-electric-blue">
                          {participant.name.charAt(0)}
                        </span>
                      </div>
                      <p className="text-sm font-medium">{participant.name}</p>
                    </div>
                  </div>
                  
                  {/* Participant Controls */}
                  <div className="absolute top-2 right-2 flex gap-1">
                    {participant.rsvpStatus === 'accepted' && (
                      <div className="w-2 h-2 bg-green-400 rounded-full" />
                    )}
                  </div>
                  
                  <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between">
                    <span className="text-xs font-medium truncate">{participant.name}</span>
                    <div className="flex items-center gap-1">
                      <MicOff className="h-3 w-3 text-red-400" />
                      <Video className="h-3 w-3 text-green-400" />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="w-80 border-l border-white/10 bg-charcoal/50 backdrop-blur-sm">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-3 bg-deep-gray/30 m-2">
              <TabsTrigger value="participants" className="text-xs">
                <Users className="h-4 w-4 mr-1" />
                People
              </TabsTrigger>
              <TabsTrigger value="chat" className="text-xs">
                <MessageSquare className="h-4 w-4 mr-1" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="tools" className="text-xs">
                <Palette className="h-4 w-4 mr-1" />
                Tools
              </TabsTrigger>
            </TabsList>

            <TabsContent value="participants" className="flex-1 p-2 overflow-y-auto">
              <div className="space-y-2">
                {meeting.participants.map((participant) => (
                  <div key={participant.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5">
                    <div className="w-8 h-8 rounded-full bg-electric-blue/20 flex items-center justify-center">
                      <span className="text-sm font-medium text-electric-blue">
                        {participant.name.charAt(0)}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">{participant.name}</span>
                        {participant.role === 'host' && (
                          <Badge variant="secondary" className="text-xs">Host</Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1 mt-1">
                        <MicOff className="h-3 w-3 text-red-400" />
                        <Video className="h-3 w-3 text-green-400" />
                        {participant.id === currentUserId && handRaised && (
                          <Hand className="h-3 w-3 text-yellow-400" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="chat" className="flex-1 flex flex-col p-2">
              <div className="flex-1 overflow-y-auto space-y-2 mb-4">
                {chatMessages.map((message) => (
                  <div key={message.id} className="p-2 rounded-lg bg-deep-gray/40">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-xs font-medium text-electric-blue">
                        {message.senderName}
                      </span>
                      <span className="text-xs text-muted-gray">
                        {new Date(message.timestamp).toLocaleTimeString()}
                      </span>
                    </div>
                    <p className="text-sm">{message.content}</p>
                  </div>
                ))}
                
                {chatMessages.length === 0 && (
                  <div className="text-center py-8 text-muted-gray">
                    <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                    <p className="text-sm">No messages yet</p>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && sendChatMessage()}
                  placeholder="Type a message..."
                  className="flex-1 px-3 py-2 rounded-lg bg-deep-gray/60 border border-white/10 text-sm focus:outline-none focus:border-electric-blue"
                />
                <Button size="sm" onClick={sendChatMessage} className="bg-electric-blue hover:bg-electric-blue/90 text-black">
                  Send
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="tools" className="flex-1 p-2">
              <div className="space-y-3">
                <Button variant="outline" className="w-full justify-start border-white/10">
                  <Palette className="h-4 w-4 mr-2" />
                  Whiteboard
                </Button>
                <Button variant="outline" className="w-full justify-start border-white/10">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Create Poll
                </Button>
                <Button variant="outline" className="w-full justify-start border-white/10">
                  <FileText className="h-4 w-4 mr-2" />
                  Shared Notes
                </Button>
                <Button variant="outline" className="w-full justify-start border-white/10">
                  <Users className="h-4 w-4 mr-2" />
                  Breakout Rooms
                </Button>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      {/* Bottom Controls */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-charcoal/90 backdrop-blur-sm border-t border-white/10">
        <div className="flex items-center justify-center gap-4">
          <Button
            variant={isMuted ? "destructive" : "secondary"}
            size="lg"
            onClick={toggleMute}
            className="rounded-full w-12 h-12"
          >
            {isMuted ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
          </Button>
          
          <Button
            variant={isVideoOn ? "secondary" : "destructive"}
            size="lg"
            onClick={toggleVideo}
            className="rounded-full w-12 h-12"
          >
            {isVideoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
          </Button>
          
          <Button
            variant={isScreenSharing ? "default" : "secondary"}
            size="lg"
            onClick={toggleScreenShare}
            className="rounded-full w-12 h-12"
          >
            <Monitor className="h-5 w-5" />
          </Button>
          
          <Button
            variant={handRaised ? "default" : "secondary"}
            size="lg"
            onClick={toggleHandRaise}
            className="rounded-full w-12 h-12"
          >
            <Hand className={`h-5 w-5 ${handRaised ? 'text-yellow-400' : ''}`} />
          </Button>
          
          {isHost && (
            <Button
              variant={isRecording ? "destructive" : "secondary"}
              size="lg"
              onClick={toggleRecording}
              className="rounded-full w-12 h-12"
            >
              <Circle className={`h-5 w-5 ${isRecording ? 'fill-current' : ''}`} />
            </Button>
          )}
          
          <Button
            variant="destructive"
            size="lg"
            onClick={onLeaveMeeting}
            className="rounded-full w-12 h-12 ml-8"
          >
            <PhoneOff className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default MeetingRoom;
