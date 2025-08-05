
import React, { useState } from 'react';
import AppLayout from '@/components/layout/AppLayout';
import { useUser } from '@/context/UserContext';
import { useNotifications } from '@/context/NotificationContext';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { 
  Bell,
  Search,
  Filter,
  Archive,
  Trash2,
  MoreVertical,
  Settings,
  Users,
  MessageSquare,
  Video,
  Heart,
  CheckCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Notification } from '@/types/notification';
import NotificationPreferences from '@/components/notifications/NotificationPreferences';

const Notifications = () => {
  const { isAuthenticated } = useUser();
  const { 
    notifications, 
    unreadCount, 
    activeFilter, 
    searchQuery,
    markAsRead, 
    markAllAsRead, 
    archiveNotification,
    deleteNotification,
    setActiveFilter,
    setSearchQuery
  } = useNotifications();
  
  const [showPreferences, setShowPreferences] = useState(false);

  const filteredNotifications = notifications.filter(notification => {
    const matchesFilter = activeFilter === 'all' || 
      (activeFilter === 'unread' && notification.status === 'unread') ||
      (activeFilter === 'archived' && notification.status === 'archived') ||
      notification.type === activeFilter;
    
    const matchesSearch = !searchQuery || 
      notification.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notification.content.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesFilter && matchesSearch && notification.status !== 'archived';
  });

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'connection':
        return <Users className="h-4 w-4" />;
      case 'content':
        return <Heart className="h-4 w-4" />;
      case 'meeting':
        return <Video className="h-4 w-4" />;
      case 'chat':
        return <MessageSquare className="h-4 w-4" />;
      default:
        return <Bell className="h-4 w-4" />;
    }
  };

  const formatTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (showPreferences) {
    return (
      <AppLayout isAuthenticated={isAuthenticated}>
        <div className="container mx-auto max-w-4xl">
          <div className="flex items-center gap-4 mb-6">
            <Button
              variant="ghost"
              onClick={() => setShowPreferences(false)}
              className="text-muted-gray hover:text-white"
            >
              ← Back to Notifications
            </Button>
            <h1 className="text-2xl font-bold">Notification Preferences</h1>
          </div>
          <NotificationPreferences />
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout isAuthenticated={isAuthenticated}>
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              Notifications
              {unreadCount > 0 && (
                <Badge variant="destructive" className="ml-2">
                  {unreadCount}
                </Badge>
              )}
            </h1>
            <p className="text-light-gray">Stay updated with your network activity</p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              className="border-white/10 hover:bg-white/5 text-sm"
              onClick={markAllAsRead}
              disabled={unreadCount === 0}
            >
              <CheckCheck className="h-4 w-4 mr-2" />
              Mark all read
            </Button>
            <Button 
              variant="ghost" 
              className="text-muted-gray hover:text-white" 
              size="icon"
              onClick={() => setShowPreferences(true)}
            >
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-gray" />
            <Input
              placeholder="Search notifications..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 glass-input"
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>
        </div>

        <Tabs value={activeFilter} onValueChange={setActiveFilter} className="w-full">
          <TabsList className="bg-deep-gray/30 mb-4">
            <TabsTrigger value="all" className="data-[state=active]:bg-electric-blue/10">
              All
            </TabsTrigger>
            <TabsTrigger value="unread" className="data-[state=active]:bg-electric-blue/10">
              Unread ({unreadCount})
            </TabsTrigger>
            <TabsTrigger value="connection" className="data-[state=active]:bg-electric-blue/10">
              Connections
            </TabsTrigger>
            <TabsTrigger value="meeting" className="data-[state=active]:bg-electric-blue/10">
              Meetings
            </TabsTrigger>
            <TabsTrigger value="content" className="data-[state=active]:bg-electric-blue/10">
              Content
            </TabsTrigger>
          </TabsList>
          
          <TabsContent value={activeFilter} className="mt-0 space-y-3">
            {filteredNotifications.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-48 text-center">
                <Bell className="h-10 w-10 text-muted-gray mb-4" />
                <h3 className="text-lg font-medium mb-2">No notifications</h3>
                <p className="text-sm text-muted-gray max-w-md">
                  {searchQuery ? 'No notifications match your search' : 'You\'re all caught up! New notifications will appear here.'}
                </p>
              </div>
            ) : (
              filteredNotifications.map(notification => (
                <NotificationItem 
                  key={notification.id}
                  notification={notification}
                  onRead={() => markAsRead(notification.id)}
                  onArchive={() => archiveNotification(notification.id)}
                  onDelete={() => deleteNotification(notification.id)}
                  getIcon={getNotificationIcon}
                  formatTime={formatTimeAgo}
                />
              ))
            )}
          </TabsContent>
        </Tabs>
      </div>
    </AppLayout>
  );
};

interface NotificationItemProps {
  notification: Notification;
  onRead: () => void;
  onArchive: () => void;
  onDelete: () => void;
  getIcon: (type: string) => JSX.Element;
  formatTime: (timestamp: number) => string;
}

const NotificationItem = ({ 
  notification, 
  onRead, 
  onArchive, 
  onDelete, 
  getIcon, 
  formatTime 
}: NotificationItemProps) => {
  const [showActions, setShowActions] = useState(false);

  const getPriorityBorder = () => {
    switch (notification.priority) {
      case 'critical':
        return 'border-l-red-500';
      case 'high':
        return 'border-l-orange-500';
      case 'medium':
        return 'border-l-electric-blue';
      default:
        return 'border-l-transparent';
    }
  };

  return (
    <Card 
      className={cn(
        "glassmorphism p-4 border-white/10 transition-all hover:border-white/20",
        notification.status === 'unread' && "border-l-2 shadow-glow-sm",
        getPriorityBorder()
      )}
    >
      <div className="flex items-start gap-3">
        {notification.senderAvatar ? (
          <div className={cn(
            "w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-semibold",
            notification.status === 'unread' ? 'bg-electric-blue/30' : 'bg-deep-gray/70'
          )}>
            {notification.senderAvatar}
          </div>
        ) : (
          <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-electric-blue">
            {getIcon(notification.type)}
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <h4 className={cn(
                "text-sm truncate",
                notification.status === 'unread' ? 'font-medium' : 'font-normal'
              )}>
                {notification.title}
              </h4>
              <p className="text-sm text-muted-gray line-clamp-2 mt-1">
                {notification.content}
              </p>
              <div className="flex items-center gap-3 mt-2">
                <span className="text-xs text-muted-gray">
                  {formatTime(notification.timestamp)}
                </span>
                <div className="flex items-center gap-1 text-xs text-electric-blue">
                  {getIcon(notification.type)}
                  <span className="capitalize">{notification.type}</span>
                </div>
                {notification.priority !== 'low' && (
                  <Badge variant="outline" className="text-xs">
                    {notification.priority}
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              {notification.actionText && (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs text-electric-blue hover:text-white"
                >
                  {notification.actionText}
                </Button>
              )}
              
              <div className="relative">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 text-muted-gray hover:text-white"
                  onClick={() => setShowActions(!showActions)}
                >
                  <MoreVertical className="h-4 w-4" />
                </Button>
                
                {showActions && (
                  <div className="absolute right-0 top-8 z-10 bg-charcoal border border-white/10 rounded-md shadow-lg py-1 min-w-[120px]">
                    {notification.status === 'unread' && (
                      <button
                        onClick={() => { onRead(); setShowActions(false); }}
                        className="w-full px-3 py-1 text-left text-sm hover:bg-white/5 flex items-center gap-2"
                      >
                        <CheckCheck className="h-3 w-3" />
                        Mark read
                      </button>
                    )}
                    <button
                      onClick={() => { onArchive(); setShowActions(false); }}
                      className="w-full px-3 py-1 text-left text-sm hover:bg-white/5 flex items-center gap-2"
                    >
                      <Archive className="h-3 w-3" />
                      Archive
                    </button>
                    <button
                      onClick={() => { onDelete(); setShowActions(false); }}
                      className="w-full px-3 py-1 text-left text-sm hover:bg-white/5 text-red-400 flex items-center gap-2"
                    >
                      <Trash2 className="h-3 w-3" />
                      Delete
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default Notifications;
