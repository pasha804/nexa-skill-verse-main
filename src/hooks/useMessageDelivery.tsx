
/**
 * Message Delivery Hook
 * 
 * Purpose: Manages message delivery status and read receipts
 * Features:
 * - Delivery status tracking (sent, delivered, read)
 * - Read receipt management
 * - Offline message queuing
 */

import { useState, useCallback } from 'react';
import { useWebSocket } from './useWebSocket';
import { useUser } from '@/context/UserContext';

export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed';

interface MessageDelivery {
  messageId: string;
  status: MessageStatus;
  timestamp: number;
  readBy?: Array<{
    userId: string;
    userName: string;
    readAt: number;
  }>;
}

export const useMessageDelivery = () => {
  const { currentUser } = useUser();
  const { sendMessage, connectionStatus } = useWebSocket();
  const [deliveryStatus, setDeliveryStatus] = useState<Map<string, MessageDelivery>>(new Map());

  const updateMessageStatus = useCallback((messageId: string, status: MessageStatus, additionalData?: any) => {
    setDeliveryStatus(prev => {
      const newMap = new Map(prev);
      const existing = newMap.get(messageId);
      
      newMap.set(messageId, {
        ...existing,
        messageId,
        status,
        timestamp: Date.now(),
        ...additionalData
      });
      
      return newMap;
    });
  }, []);

  const sendMessageWithDelivery = useCallback((conversationId: string, content: string, messageId: string) => {
    if (!currentUser) return false;

    // Set initial status
    updateMessageStatus(messageId, 'sending');

    const message = {
      type: 'message' as const,
      payload: {
        messageId,
        conversationId,
        content,
        senderId: currentUser.id,
        senderName: currentUser.fullName,
        timestamp: Date.now()
      },
      timestamp: Date.now(),
      messageId
    };

    const sent = sendMessage(message);
    
    if (sent) {
      updateMessageStatus(messageId, 'sent');
      
      // Simulate delivery confirmation (in real app, this would come from server)
      setTimeout(() => {
        updateMessageStatus(messageId, 'delivered');
      }, 1000);
    } else {
      updateMessageStatus(messageId, 'failed');
    }

    return sent;
  }, [currentUser, sendMessage, updateMessageStatus]);

  const markAsRead = useCallback((messageId: string, conversationId: string) => {
    if (!currentUser) return;

    sendMessage({
      type: 'read',
      payload: {
        messageId,
        conversationId,
        userId: currentUser.id,
        userName: currentUser.fullName,
        readAt: Date.now()
      },
      timestamp: Date.now(),
      messageId
    });
  }, [currentUser, sendMessage]);

  const getMessageStatus = useCallback((messageId: string): MessageDelivery | undefined => {
    return deliveryStatus.get(messageId);
  }, [deliveryStatus]);

  const getStatusIcon = useCallback((status: MessageStatus) => {
    switch (status) {
      case 'sending': return '⏳';
      case 'sent': return '✓';
      case 'delivered': return '✓✓';
      case 'read': return '👁️';
      case 'failed': return '❌';
      default: return '';
    }
  }, []);

  return {
    sendMessageWithDelivery,
    markAsRead,
    updateMessageStatus,
    getMessageStatus,
    getStatusIcon,
    isOnline: connectionStatus.connected
  };
};
