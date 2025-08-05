
/**
 * Meeting Type Definitions
 * 
 * Purpose: Centralized type definitions for meeting functionality
 */

export type MeetingType = 'mentoring' | 'collaboration' | 'presentation' | 'workshop' | 'one-on-one';
export type ParticipantRole = 'host' | 'presenter' | 'attendee' | 'moderator';
export type MeetingStatus = 'scheduled' | 'in-progress' | 'completed' | 'cancelled';
export type RSVPStatus = 'pending' | 'accepted' | 'declined' | 'maybe';
export type RecurrenceType = 'none' | 'daily' | 'weekly' | 'monthly';

export interface MeetingParticipant {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: ParticipantRole;
  rsvpStatus: RSVPStatus;
  joinedAt?: number;
  leftAt?: number;
  isOnPlatform: boolean;
  skills?: string[];
}

export interface Meeting {
  id: string;
  title: string;
  description: string;
  type: MeetingType;
  hostId: string;
  startTime: number;
  endTime: number;
  timezone: string;
  duration: number; // in minutes
  status: MeetingStatus;
  participants: MeetingParticipant[];
  maxParticipants?: number;
  waitlist: string[];
  agenda: AgendaItem[];
  materials: MeetingMaterial[];
  outcomes: string[];
  actionItems: ActionItem[];
  recurrence?: RecurrenceSettings;
  roomSettings: MeetingRoomSettings;
  permissions: MeetingPermissions;
  analytics: MeetingAnalytics;
  recordingUrl?: string;
  transcriptUrl?: string;
  notes?: string;
  createdAt: number;
  updatedAt: number;
}

export interface AgendaItem {
  id: string;
  title: string;
  description?: string;
  duration: number; // in minutes
  order: number;
  completed: boolean;
}

export interface MeetingMaterial {
  id: string;
  name: string;
  url: string;
  type: 'document' | 'presentation' | 'video' | 'link';
  uploadedBy: string;
  uploadedAt: number;
}

export interface ActionItem {
  id: string;
  title: string;
  description?: string;
  assigneeId: string;
  dueDate?: number;
  completed: boolean;
  createdAt: number;
}

export interface RecurrenceSettings {
  type: RecurrenceType;
  interval: number;
  endDate?: number;
  occurrences?: number;
}

export interface MeetingRoomSettings {
  allowRecording: boolean;
  autoMute: boolean;
  waitingRoom: boolean;
  backgroundsEnabled: boolean;
  screenSharingEnabled: boolean;
  whiteboardEnabled: boolean;
  breakoutRoomsEnabled: boolean;
  pollsEnabled: boolean;
  chatEnabled: boolean;
}

export interface MeetingPermissions {
  requireApproval: boolean;
  sameSkillAutoAccept: boolean;
  verificationThreshold: number;
  allowGuests: boolean;
  skillBasedAccess: string[];
}

export interface MeetingAnalytics {
  attendanceRate: number;
  averageDuration: number;
  participationScore: number;
  satisfactionRating?: number;
  skillsUtilized: string[];
  connectionsFormed: number;
}

export interface MeetingInvite {
  id: string;
  meetingId: string;
  inviteeEmail: string;
  inviteeName: string;
  invitedBy: string;
  sentAt: number;
  respondedAt?: number;
  rsvpStatus: RSVPStatus;
  message?: string;
}

export interface BreakoutRoom {
  id: string;
  name: string;
  participants: string[];
  duration: number;
  topic?: string;
  createdAt: number;
}

export interface MeetingFeedback {
  id: string;
  meetingId: string;
  participantId: string;
  rating: number; // 1-5
  feedback: string;
  categories: {
    content: number;
    facilitation: number;
    technical: number;
    engagement: number;
  };
  submittedAt: number;
}

export interface AvailabilitySlot {
  id: string;
  userId: string;
  dayOfWeek: number; // 0-6
  startTime: string; // HH:mm format
  endTime: string;
  skillCategories: string[];
  meetingTypes: MeetingType[];
  timezone: string;
}
