
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Notification, NotificationPreferences, NotificationGroup } from '@/types/notification';
import { useUser } from './UserContext';
import { useWebSocket } from '@/hooks/useWebSocket';

interface NotificationContextType {
  notifications: Notification[];
  unreadCount: number;
  preferences: NotificationPreferences;
  groups: NotificationGroup[];
  activeFilter: string;
  searchQuery: string;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'userId'>) => void;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
  archiveNotification: (notificationId: string) => void;
  deleteNotification: (notificationId: string) => void;
  updatePreferences: (preferences: Partial<NotificationPreferences>) => void;
  setActiveFilter: (filter: string) => void;
  setSearchQuery: (query: string) => void;
  clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

const defaultPreferences: NotificationPreferences = {
  channels: {
    inApp: true,
    email: true,
    push: false,
    sms: false
  },
  categories: {
    connection: {
      enabled: true,
      subcategories: {
        friendRequests: true,
        newFollowers: true,
        milestones: true,
        mutualConnections: true,
        activityDigests: false
      }
    },
    content: {
      enabled: true,
      subcategories: {
        likes: false,
        comments: true,
        mentions: true,
        shares: true,
        milestones: true
      }
    },
    meeting: {
      enabled: true,
      subcategories: {
        invitations: true,
        reminders: true,
        liveAlerts: true,
        recordings: true,
        followUps: true
      }
    },
    chat: {
      enabled: true,
      subcategories: {
        directMessages: true,
        groupMessages: true,
        mentions: true
      }
    },
    system: {
      enabled: true,
      subcategories: {
        features: true,
        security: true,
        maintenance: true,
        verification: true
      }
    }
  },
  timing: {
    quietHours: {
      enabled: false,
      startTime: '22:00',
      endTime: '08:00'
    },
    digestMode: false,
    maxFrequency: 10,
    batchingEnabled: true
  }
};

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { currentUser } = useUser();
  const { connectionStatus } = useWebSocket();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [preferences, setPreferences] = useState<NotificationPreferences>(defaultPreferences);
  const [activeFilter, setActiveFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Generate sample notifications
  useEffect(() => {
    if (currentUser) {
      const sampleNotifications: Notification[] = [
        {
          id: '1',
          type: 'connection',
          subtype: 'friend_request',
          title: 'New Connection Request',
          content: 'Jane Doe wants to connect with you',
          priority: 'medium',
          status: 'unread',
          timestamp: Date.now() - 5 * 60 * 1000,
          userId: currentUser.id,
          senderId: '2',
          senderName: 'Jane Doe',
          senderAvatar: 'JD',
          actionUrl: '/friends',
          actionText: 'View Request'
        },
        {
          id: '2',
          type: 'content',
          subtype: 'like',
          title: 'Post Liked',
          content: 'Mark Smith liked your post about React best practices',
          priority: 'low',
          status: 'unread',
          timestamp: Date.now() - 15 * 60 * 1000,
          userId: currentUser.id,
          senderId: '3',
          senderName: 'Mark Smith',
          senderAvatar: 'MS'
        },
        {
          id: '3',
          type: 'meeting',
          subtype: 'reminder',
          title: 'Meeting Reminder',
          content: 'Team standup starts in 30 minutes',
          priority: 'high',
          status: 'read',
          timestamp: Date.now() - 1 * 60 * 60 * 1000,
          userId: currentUser.id,
          actionUrl: '/meetings',
          actionText: 'Join Meeting',
          readAt: Date.now() - 30 * 60 * 1000
        }
      ];
      setNotifications(sampleNotifications);
    }
  }, [currentUser]);

  const unreadCount = notifications.filter(n => n.status === 'unread').length;

  const groups: NotificationGroup[] = React.useMemo(() => {
    const groupMap = new Map<string, NotificationGroup>();
    
    notifications.forEach(notification => {
      const key = `${notification.type}-${notification.subtype}`;
      if (!groupMap.has(key)) {
        groupMap.set(key, {
          id: key,
          type: notification.type,
          subtype: notification.subtype,
          notifications: [],
          lastUpdated: notification.timestamp,
          collapsed: false
        });
      }
      groupMap.get(key)!.notifications.push(notification);
      groupMap.get(key)!.lastUpdated = Math.max(groupMap.get(key)!.lastUpdated, notification.timestamp);
    });

    return Array.from(groupMap.values()).sort((a, b) => b.lastUpdated - a.lastUpdated);
  }, [notifications]);

  const addNotification = (notificationData: Omit<Notification, 'id' | 'timestamp' | 'userId'>) => {
    if (!currentUser) return;

    const notification: Notification = {
      ...notificationData,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now(),
      userId: currentUser.id
    };

    setNotifications(prev => [notification, ...prev]);
  };

  const markAsRead = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId 
          ? { ...n, status: 'read' as const, readAt: Date.now() }
          : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => 
      prev.map(n => ({ ...n, status: 'read' as const, readAt: Date.now() }))
    );
  };

  const archiveNotification = (notificationId: string) => {
    setNotifications(prev => 
      prev.map(n => 
        n.id === notificationId 
          ? { ...n, status: 'archived' as const, archivedAt: Date.now() }
          : n
      )
    );
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(n => n.id !== notificationId));
  };

  const updatePreferences = (newPreferences: Partial<NotificationPreferences>) => {
    setPreferences(prev => ({ ...prev, ...newPreferences }));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <NotificationContext.Provider value={{
      notifications,
      unreadCount,
      preferences,
      groups,
      activeFilter,
      searchQuery,
      addNotification,
      markAsRead,
      markAllAsRead,
      archiveNotification,
      deleteNotification,
      updatePreferences,
      setActiveFilter,
      setSearchQuery,
      clearAll
    }}>
      {children}
    </NotificationContext.Provider>
  );
};

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotifications must be used within a NotificationProvider');
  }
  return context;
};
