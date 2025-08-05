
export type NotificationType = 
  | 'connection'
  | 'content'
  | 'meeting'
  | 'chat'
  | 'system';

export type NotificationPriority = 'low' | 'medium' | 'high' | 'critical';

export type NotificationStatus = 'unread' | 'read' | 'archived';

export interface Notification {
  id: string;
  type: NotificationType;
  subtype: string;
  title: string;
  content: string;
  priority: NotificationPriority;
  status: NotificationStatus;
  timestamp: number;
  userId: string;
  senderId?: string;
  senderName?: string;
  senderAvatar?: string;
  metadata?: Record<string, any>;
  actionUrl?: string;
  actionText?: string;
  groupId?: string;
  readAt?: number;
  archivedAt?: number;
}

export interface NotificationPreferences {
  channels: {
    inApp: boolean;
    email: boolean;
    push: boolean;
    sms: boolean;
  };
  categories: {
    connection: {
      enabled: boolean;
      subcategories: {
        friendRequests: boolean;
        newFollowers: boolean;
        milestones: boolean;
        mutualConnections: boolean;
        activityDigests: boolean;
      };
    };
    content: {
      enabled: boolean;
      subcategories: {
        likes: boolean;
        comments: boolean;
        mentions: boolean;
        shares: boolean;
        milestones: boolean;
      };
    };
    meeting: {
      enabled: boolean;
      subcategories: {
        invitations: boolean;
        reminders: boolean;
        liveAlerts: boolean;
        recordings: boolean;
        followUps: boolean;
      };
    };
    chat: {
      enabled: boolean;
      subcategories: {
        directMessages: boolean;
        groupMessages: boolean;
        mentions: boolean;
      };
    };
    system: {
      enabled: boolean;
      subcategories: {
        features: boolean;
        security: boolean;
        maintenance: boolean;
        verification: boolean;
      };
    };
  };
  timing: {
    quietHours: {
      enabled: boolean;
      startTime: string;
      endTime: string;
    };
    digestMode: boolean;
    maxFrequency: number;
    batchingEnabled: boolean;
  };
}

export interface NotificationGroup {
  id: string;
  type: NotificationType;
  subtype: string;
  notifications: Notification[];
  lastUpdated: number;
  collapsed: boolean;
}
