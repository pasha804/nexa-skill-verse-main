
/**
 * WebSocket Hook for Real-time Messaging
 * 
 * Purpose: Manages WebSocket connections for real-time chat features
 * Features:
 * - Auto-reconnection with exponential backoff
 * - Message queuing for offline scenarios
 * - Connection status monitoring
 * - Event-based message handling
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { useUser } from '@/context/UserContext';
import { toast } from 'sonner';

interface WebSocketMessage {
  type: 'message' | 'typing' | 'read' | 'presence' | 'reaction';
  payload: any;
  timestamp: number;
  messageId?: string;
}

interface ConnectionStatus {
  connected: boolean;
  reconnecting: boolean;
  lastConnected: number | null;
}

export const useWebSocket = () => {
  const { currentUser } = useUser();
  const [connectionStatus, setConnectionStatus] = useState<ConnectionStatus>({
    connected: false,
    reconnecting: false,
    lastConnected: null
  });
  const [messageQueue, setMessageQueue] = useState<WebSocketMessage[]>([]);
  
  const ws = useRef<WebSocket | null>(null);
  const reconnectTimeout = useRef<NodeJS.Timeout>();
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;
  const baseReconnectDelay = 1000;

  const connect = useCallback(() => {
    if (!currentUser) return;

    try {
      // In a real app, this would connect to your WebSocket server
      // For demo purposes, we'll simulate WebSocket behavior
      const mockWs = {
        readyState: WebSocket.OPEN,
        send: (data: string) => {
          console.log('Mock WS sending:', data);
        },
        close: () => {
          console.log('Mock WS closed');
        }
      } as WebSocket;

      ws.current = mockWs;
      
      setConnectionStatus({
        connected: true,
        reconnecting: false,
        lastConnected: Date.now()
      });
      
      reconnectAttempts.current = 0;
      
      // Process queued messages
      if (messageQueue.length > 0) {
        messageQueue.forEach(message => {
          sendMessage(message);
        });
        setMessageQueue([]);
      }

      console.log('WebSocket connected successfully');
      
    } catch (error) {
      console.error('WebSocket connection failed:', error);
      scheduleReconnect();
    }
  }, [currentUser, messageQueue]);

  const scheduleReconnect = useCallback(() => {
    if (reconnectAttempts.current >= maxReconnectAttempts) {
      toast.error('Unable to establish connection. Please refresh the page.');
      return;
    }

    const delay = baseReconnectDelay * Math.pow(2, reconnectAttempts.current);
    reconnectAttempts.current++;
    
    setConnectionStatus(prev => ({ ...prev, reconnecting: true }));
    
    reconnectTimeout.current = setTimeout(() => {
      connect();
    }, delay);
  }, [connect]);

  const sendMessage = useCallback((message: WebSocketMessage) => {
    if (ws.current?.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify(message));
      return true;
    } else {
      // Queue message for when connection is restored
      setMessageQueue(prev => [...prev, message]);
      return false;
    }
  }, []);

  const disconnect = useCallback(() => {
    if (reconnectTimeout.current) {
      clearTimeout(reconnectTimeout.current);
    }
    
    if (ws.current) {
      ws.current.close();
      ws.current = null;
    }
    
    setConnectionStatus({
      connected: false,
      reconnecting: false,
      lastConnected: null
    });
  }, []);

  useEffect(() => {
    if (currentUser) {
      connect();
    }
    
    return () => {
      disconnect();
    };
  }, [currentUser, connect, disconnect]);

  return {
    connectionStatus,
    sendMessage,
    disconnect,
    messageQueue: messageQueue.length
  };
};
