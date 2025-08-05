
/**
 * Chat Type Definitions
 * 
 * Purpose: Centralized type definitions for chat functionality
 */

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: number;
  status: MessageStatus;
  reactions?: MessageReaction[];
  replyTo?: string;
  edited?: boolean;
  editedAt?: number;
}

export interface MessageReaction {
  emoji: string;
  userId: string;
  userName: string;
  timestamp: number;
}

export interface Conversation {
  id: string;
  type: 'direct' | 'group';
  name?: string;
  avatar?: string;
  participants: Participant[];
  lastMessage?: ChatMessage;
  unreadCount: number;
  pinned: boolean;
  archived: boolean;
  muted: boolean;
  lastActive: number;
  // Group-specific properties
  description?: string;
  purpose?: string;
  skillTags?: string[];
  isPrivate?: boolean;
  adminIds?: string[];
}

export interface Participant {
  id: string;
  name: string;
  avatar?: string;
  role?: 'admin' | 'moderator' | 'member';
  joinedAt: number;
  lastSeen: number;
  isOnline: boolean;
  permissions?: ParticipantPermissions;
}

export interface ParticipantPermissions {
  canSendMessages: boolean;
  canAddMembers: boolean;
  canRemoveMembers: boolean;
  canEditGroup: boolean;
  canPinMessages: boolean;
  canDeleteMessages: boolean;
}

export interface GroupChatSettings {
  allowMemberInvites: boolean;
  requireAdminApproval: boolean;
  allowFileSharing: boolean;
  allowPolls: boolean;
  maxMembers: number;
  autoArchiveDays?: number;
}

export interface PinnedMessage {
  messageId: string;
  pinnedBy: string;
  pinnedAt: number;
  reason?: string;
}

export interface ChatPoll {
  id: string;
  question: string;
  options: PollOption[];
  createdBy: string;
  createdAt: number;
  expiresAt?: number;
  allowMultiple: boolean;
  isAnonymous: boolean;
  closed: boolean;
}

export interface PollOption {
  id: string;
  text: string;
  votes: PollVote[];
}

export interface PollVote {
  userId: string;
  userName: string;
  timestamp: number;
}

export interface ThreadMessage extends ChatMessage {
  threadId: string;
  parentMessageId: string;
}

export interface ChatFolder {
  id: string;
  name: string;
  color: string;
  conversationIds: string[];
  createdAt: number;
  updatedAt: number;
}

export interface ChatLabel {
  id: string;
  name: string;
  color: string;
  description?: string;
}

export interface BookmarkedMessage {
  messageId: string;
  conversationId: string;
  bookmarkedBy: string;
  bookmarkedAt: number;
  note?: string;
  labels?: string[];
}
