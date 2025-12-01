/**
 * Chat Provider Component
 * 
 * Provides WebSocket connection and real-time chat functionality.
 * Wrap your app with this component to enable chat features.
 */

import { ReactNode, useEffect, useRef, useCallback } from 'react';
import { useChatStore } from '../store/chatStore';
import { WebSocketService } from '../services/websocketService';
import type { Message, ChatRoom, TypingIndicator } from '../types';

interface ChatProviderProps {
  children: ReactNode;
  wsUrl: string;
  autoConnect?: boolean;
}

// WebSocket URL - customize this for your backend
// For development: 'ws://localhost:8080/chat'
// For production: 'wss://your-domain.com/chat'
const DEFAULT_WS_URL = 'ws://localhost:8080/chat';

export function ChatProvider({
  children,
  wsUrl = DEFAULT_WS_URL,
  autoConnect = true,
}: ChatProviderProps) {
  const wsServiceRef = useRef<WebSocketService | null>(null);
  const {
    addMessage,
    updateMessage,
    removeMessage,
    addRoom,
    updateRoom,
    removeRoom,
    addTypingUser,
    removeTypingUser,
    setUserOnline,
    setUserOffline,
    setConnectionStatus,
    setError,
    incrementUnreadCount,
    setCurrentRoom,
  } = useChatStore();

  // Initialize WebSocket service
  useEffect(() => {
    if (!wsServiceRef.current) {
      wsServiceRef.current = new WebSocketService(wsUrl);
    }

    const wsService = wsServiceRef.current;

    // Get auth token
    const getAuthToken = (): string | undefined => {
      try {
        const authStorage = localStorage.getItem('auth-storage');
        if (authStorage) {
          const parsed = JSON.parse(authStorage);
          return parsed.state?.token;
        }
      } catch {
        // Ignore
      }
      return undefined;
    };

    // Event handlers
    const handleConnected = () => {
      setConnectionStatus('connected');
      setError(null);
    };

    const handleDisconnected = () => {
      setConnectionStatus('disconnected');
    };

    const handleError = ({ error }: { error: any }) => {
      setConnectionStatus('error');
      setError(error?.message || 'Connection error');
    };

    const handleNewMessage = (message: Message) => {
      addMessage(message);
      // Increment unread count if not in current room
      const currentRoom = useChatStore.getState().currentRoom;
      if (currentRoom?.id !== message.roomId) {
        incrementUnreadCount(message.roomId);
      }
    };

    const handleUpdateMessage = (message: Message) => {
      updateMessage(message.id, message);
    };

    const handleDeleteMessage = ({ messageId }: { messageId: string }) => {
      removeMessage(messageId);
    };

    const handleNewRoom = (room: ChatRoom) => {
      addRoom(room);
    };

    const handleUpdateRoom = (room: ChatRoom) => {
      updateRoom(room.id, room);
    };

    const handleDeleteRoom = ({ roomId }: { roomId: string }) => {
      removeRoom(roomId);
      // Clear current room if it was deleted
      const currentRoom = useChatStore.getState().currentRoom;
      if (currentRoom?.id === roomId) {
        setCurrentRoom(null);
      }
    };

    const handleTypingStart = (typing: TypingIndicator) => {
      addTypingUser(typing.roomId, typing);
      // Auto-remove after 3 seconds
      setTimeout(() => {
        removeTypingUser(typing.roomId, typing.userId);
      }, 3000);
    };

    const handleTypingStop = ({ userId, roomId }: { userId: string; roomId: string }) => {
      removeTypingUser(roomId, userId);
    };

    const handleUserOnline = ({ userId }: { userId: string }) => {
      setUserOnline(userId);
    };

    const handleUserOffline = ({ userId }: { userId: string }) => {
      setUserOffline(userId);
    };

    // Subscribe to events
    const unsubConnected = wsService.on('connected', handleConnected);
    const unsubDisconnected = wsService.on('disconnected', handleDisconnected);
    const unsubError = wsService.on('error', handleError);
    const unsubNewMessage = wsService.on('message:new', handleNewMessage);
    const unsubUpdateMessage = wsService.on('message:update', handleUpdateMessage);
    const unsubDeleteMessage = wsService.on('message:delete', handleDeleteMessage);
    const unsubNewRoom = wsService.on('room:new', handleNewRoom);
    const unsubUpdateRoom = wsService.on('room:update', handleUpdateRoom);
    const unsubDeleteRoom = wsService.on('room:delete', handleDeleteRoom);
    const unsubTypingStart = wsService.on('typing:start', handleTypingStart);
    const unsubTypingStop = wsService.on('typing:stop', handleTypingStop);
    const unsubUserOnline = wsService.on('user:online', handleUserOnline);
    const unsubUserOffline = wsService.on('user:offline', handleUserOffline);

    // Connect if auto-connect is enabled
    if (autoConnect) {
      setConnectionStatus('connecting');
      const token = getAuthToken();
      wsService.connect(token).catch((error) => {
        console.error('Failed to connect to WebSocket:', error);
        setConnectionStatus('error');
        setError('Failed to connect to chat server');
      });
    }

    // Cleanup
    return () => {
      unsubConnected();
      unsubDisconnected();
      unsubError();
      unsubNewMessage();
      unsubUpdateMessage();
      unsubDeleteMessage();
      unsubNewRoom();
      unsubUpdateRoom();
      unsubDeleteRoom();
      unsubTypingStart();
      unsubTypingStop();
      unsubUserOnline();
      unsubUserOffline();
      wsService.disconnect();
    };
  }, [wsUrl, autoConnect, addMessage, updateMessage, removeMessage, addRoom, updateRoom, removeRoom, addTypingUser, removeTypingUser, setUserOnline, setUserOffline, setConnectionStatus, setError, incrementUnreadCount, setCurrentRoom]);

  // Expose WebSocket service methods
  const sendMessage = useCallback((payload: { roomId: string; content: string; replyTo?: string; type?: string }) => {
    if (wsServiceRef.current?.isConnected()) {
      wsServiceRef.current.send('message:send', payload);
    } else {
      setError('Not connected to chat server');
    }
  }, [setError]);

  const startTyping = useCallback((roomId: string) => {
    if (wsServiceRef.current?.isConnected()) {
      wsServiceRef.current.send('typing:start', { roomId });
    }
  }, []);

  const stopTyping = useCallback((roomId: string) => {
    if (wsServiceRef.current?.isConnected()) {
      wsServiceRef.current.send('typing:stop', { roomId });
    }
  }, []);

  // Store send functions in the store for global access
  useEffect(() => {
    useChatStore.setState({
      sendMessage,
      startTyping,
      stopTyping,
    });
  }, [sendMessage, startTyping, stopTyping]);

  return <>{children}</>;
}

// Export WebSocket service getter for advanced usage
export function useChatWebSocket() {
  return useChatStore((state) => ({
    isConnected: state.connectionStatus === 'connected',
    connectionStatus: state.connectionStatus,
  }));
}

