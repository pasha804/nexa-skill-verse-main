
import React from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { MessageSquare, Users, Phone, Video, Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

/**
 * Chat Page Component
 * 
 * Purpose: Main chat interface for real-time messaging
 * Features:
 * - Chat list with recent conversations
 * - Search functionality for finding chats
 * - New chat creation
 * - Gaming-themed design with neon accents
 * - Responsive layout for all screen sizes
 */
const Chat = () => {
  // Mock chat data for demonstration
  const recentChats = [
    { id: 1, name: 'Gaming Squad', lastMessage: 'Ready for tonight\'s raid?', time: '2m ago', unread: 3, online: true },
    { id: 2, name: 'Alex Turner', lastMessage: 'That was an epic match!', time: '15m ago', unread: 0, online: true },
    { id: 3, name: 'React Developers', lastMessage: 'Check out this new component', time: '1h ago', unread: 1, online: false },
    { id: 4, name: 'Sarah Chen', lastMessage: 'Thanks for the tutorial!', time: '3h ago', unread: 0, online: false },
  ];

  return (
    <AppLayout isAuthenticated={true}>
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">
              Messages
            </h1>
            <p className="text-muted-gray">Connect with your gaming community</p>
          </div>
          
          {/* Action Buttons */}
          <div className="flex gap-2">
            <Button className="bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm">
              <Plus className="h-4 w-4 mr-2" />
              New Chat
            </Button>
            <Button variant="outline" className="border-electric-blue text-electric-blue hover:bg-electric-blue/10">
              <Video className="h-4 w-4 mr-2" />
              Start Call
            </Button>
          </div>
        </div>

        {/* Search Bar */}
        <Card className="glassmorphism border-white/10">
          <CardContent className="p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-gray h-4 w-4" />
              <Input 
                placeholder="Search conversations..."
                className="pl-10 bg-charcoal/50 border-white/20 text-white placeholder:text-muted-gray focus:border-electric-blue"
              />
            </div>
          </CardContent>
        </Card>

        {/* Chat List */}
        <div className="grid gap-4">
          {recentChats.map((chat) => (
            <Card key={chat.id} className="glassmorphism border-white/10 hover:border-electric-blue/50 transition-all duration-300 cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  {/* Avatar */}
                  <div className="relative">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-blue to-neon-green flex items-center justify-center text-black font-bold">
                      {chat.name.charAt(0)}
                    </div>
                    {chat.online && (
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-neon-green rounded-full border-2 border-charcoal"></div>
                    )}
                  </div>

                  {/* Chat Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-semibold text-white truncate">{chat.name}</h3>
                      <span className="text-xs text-muted-gray">{chat.time}</span>
                    </div>
                    <p className="text-sm text-muted-gray truncate">{chat.lastMessage}</p>
                  </div>

                  {/* Unread Badge */}
                  {chat.unread > 0 && (
                    <div className="bg-neon-green text-black rounded-full min-w-[20px] h-5 flex items-center justify-center text-xs font-bold">
                      {chat.unread}
                    </div>
                  )}

                  {/* Action Icons */}
                  <div className="flex gap-2">
                    <Button size="sm" variant="ghost" className="text-muted-gray hover:text-white">
                      <Phone className="h-4 w-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-muted-gray hover:text-white">
                      <Video className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Empty State Message */}
        <Card className="glassmorphism border-white/10 text-center py-8">
          <CardContent>
            <MessageSquare className="h-12 w-12 text-muted-gray mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-white mb-2">Start Your First Conversation</h3>
            <p className="text-muted-gray mb-4">Connect with other gamers and start building your network</p>
            <Button className="bg-electric-blue hover:bg-electric-blue/90 text-black shadow-glow-sm">
              <Plus className="h-4 w-4 mr-2" />
              Start Chatting
            </Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Chat;
