
/**
 * Typing Indicator Hook
 * 
 * Purpose: Manages typing status for real-time chat
 * Features:
 * - Typing status broadcasting
 * - Debounced typing detection
 * - Multiple user typing display
 */

import { useState, useEffect, useCallback, useRef } from 'react';
import { useWebSocket } from './useWebSocket';
import { useUser } from '@/context/UserContext';

interface TypingUser {
  id: string;
  name: string;
  timestamp: number;
}

export const useTypingIndicator = (conversationId: string) => {
  const { currentUser } = useUser();
  const { sendMessage } = useWebSocket();
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  
  const typingTimeout = useRef<NodeJS.Timeout>();
  const typingDebounceDelay = 3000; // Stop typing after 3 seconds of inactivity

  const startTyping = useCallback(() => {
    if (!currentUser || isTyping) return;
    
    setIsTyping(true);
    sendMessage({
      type: 'typing',
      payload: {
        conversationId,
        userId: currentUser.id,
        userName: currentUser.fullName,
        status: 'start'
      },
      timestamp: Date.now()
    });
  }, [currentUser, conversationId, sendMessage, isTyping]);

  const stopTyping = useCallback(() => {
    if (!currentUser || !isTyping) return;
    
    setIsTyping(false);
    sendMessage({
      type: 'typing',
      payload: {
        conversationId,
        userId: currentUser.id,
        userName: currentUser.fullName,
        status: 'stop'
      },
      timestamp: Date.now()
    });
  }, [currentUser, conversationId, sendMessage, isTyping]);

  const handleTyping = useCallback(() => {
    startTyping();
    
    // Clear previous timeout
    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }
    
    // Set new timeout to stop typing
    typingTimeout.current = setTimeout(() => {
      stopTyping();
    }, typingDebounceDelay);
  }, [startTyping, stopTyping]);

  const addTypingUser = useCallback((user: TypingUser) => {
    setTypingUsers(prev => {
      const existing = prev.find(u => u.id === user.id);
      if (existing) {
        return prev.map(u => u.id === user.id ? user : u);
      }
      return [...prev, user];
    });
  }, []);

  const removeTypingUser = useCallback((userId: string) => {
    setTypingUsers(prev => prev.filter(u => u.id !== userId));
  }, []);

  const getTypingText = useCallback(() => {
    if (typingUsers.length === 0) return '';
    if (typingUsers.length === 1) return `${typingUsers[0].name} is typing...`;
    if (typingUsers.length === 2) return `${typingUsers[0].name} and ${typingUsers[1].name} are typing...`;
    return `${typingUsers[0].name} and ${typingUsers.length - 1} others are typing...`;
  }, [typingUsers]);

  useEffect(() => {
    return () => {
      if (typingTimeout.current) {
        clearTimeout(typingTimeout.current);
      }
      stopTyping();
    };
  }, [stopTyping]);

  return {
    typingUsers,
    isTyping,
    handleTyping,
    stopTyping,
    addTypingUser,
    removeTypingUser,
    getTypingText
  };
};
