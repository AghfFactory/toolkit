/**
 * Zustand Chat Store
 * 
 * Centralized state management for chat.
 * Manages rooms, messages, typing indicators, and connection status.
 */

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { ChatRoom, Message, TypingIndicator, ChatState } from '../types';

interface ChatStore extends ChatState {
  // Room actions
  setRooms: (rooms: ChatRoom[]) => void;
  addRoom: (room: ChatRoom) => void;
  updateRoom: (roomId: string, updates: Partial<ChatRoom>) => void;
  removeRoom: (roomId: string) => void;
  setCurrentRoom: (room: ChatRoom | null) => void;
  
  // Message actions
  setMessages: (roomId: string, messages: Message[]) => void;
  addMessage: (message: Message) => void;
  updateMessage: (messageId: string, updates: Partial<Message>) => void;
  removeMessage: (messageId: string) => void;
  prependMessages: (roomId: string, messages: Message[]) => void;
  appendMessages: (roomId: string, messages: Message[]) => void;
  
  // Typing indicator actions
  addTypingUser: (roomId: string, typing: TypingIndicator) => void;
  removeTypingUser: (roomId: string, userId: string) => void;
  clearTypingUsers: (roomId: string) => void;
  
  // User status actions
  setUserOnline: (userId: string) => void;
  setUserOffline: (userId: string) => void;
  setOnlineUsers: (userIds: string[]) => void;
  
  // Connection actions
  setConnectionStatus: (status: ChatState['connectionStatus']) => void;
  setError: (error: string | null) => void;
  
  // Utility actions
  markRoomAsRead: (roomId: string) => void;
  incrementUnreadCount: (roomId: string) => void;
  clearAll: () => void;
  
  // WebSocket actions (set by ChatProvider)
  sendMessage?: (payload: { roomId: string; content: string; replyTo?: string; type?: string }) => void;
  startTyping?: (roomId: string) => void;
  stopTyping?: (roomId: string) => void;
}

const initialState: ChatState = {
  rooms: [],
  currentRoom: null,
  messages: {},
  typingUsers: {},
  onlineUsers: new Set(),
  connectionStatus: 'disconnected',
  error: null,
};

export const useChatStore = create<ChatStore>()(
  persist(
    (set, get) => ({
      ...initialState,
      
      // Room actions
      setRooms: (rooms) => set({ rooms }),
      
      addRoom: (room) =>
        set((state) => ({
          rooms: [...state.rooms.filter((r) => r.id !== room.id), room],
        })),
      
      updateRoom: (roomId, updates) =>
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId ? { ...room, ...updates } : room
          ),
          currentRoom:
            state.currentRoom?.id === roomId
              ? { ...state.currentRoom, ...updates }
              : state.currentRoom,
        })),
      
      removeRoom: (roomId) =>
        set((state) => ({
          rooms: state.rooms.filter((room) => room.id !== roomId),
          currentRoom:
            state.currentRoom?.id === roomId ? null : state.currentRoom,
          messages: Object.fromEntries(
            Object.entries(state.messages).filter(([id]) => id !== roomId)
          ),
        })),
      
      setCurrentRoom: (room) => {
        set({ currentRoom: room });
        // Mark as read when switching to room
        if (room) {
          get().markRoomAsRead(room.id);
        }
      },
      
      // Message actions
      setMessages: (roomId, messages) =>
        set((state) => ({
          messages: { ...state.messages, [roomId]: messages },
        })),
      
      addMessage: (message) =>
        set((state) => {
          const roomMessages = state.messages[message.roomId] || [];
          // Avoid duplicates
          if (roomMessages.some((m) => m.id === message.id)) {
            return state;
          }
          return {
            messages: {
              ...state.messages,
              [message.roomId]: [...roomMessages, message],
            },
          };
        }),
      
      updateMessage: (messageId, updates) =>
        set((state) => {
          const newMessages = { ...state.messages };
          Object.keys(newMessages).forEach((roomId) => {
            newMessages[roomId] = newMessages[roomId].map((msg) =>
              msg.id === messageId ? { ...msg, ...updates } : msg
            );
          });
          return { messages: newMessages };
        }),
      
      removeMessage: (messageId) =>
        set((state) => {
          const newMessages = { ...state.messages };
          Object.keys(newMessages).forEach((roomId) => {
            newMessages[roomId] = newMessages[roomId].filter(
              (msg) => msg.id !== messageId
            );
          });
          return { messages: newMessages };
        }),
      
      prependMessages: (roomId, messages) =>
        set((state) => {
          const existing = state.messages[roomId] || [];
          // Remove duplicates
          const existingIds = new Set(existing.map((m) => m.id));
          const newMessages = messages.filter((m) => !existingIds.has(m.id));
          return {
            messages: {
              ...state.messages,
              [roomId]: [...newMessages, ...existing],
            },
          };
        }),
      
      appendMessages: (roomId, messages) =>
        set((state) => {
          const existing = state.messages[roomId] || [];
          // Remove duplicates
          const existingIds = new Set(existing.map((m) => m.id));
          const newMessages = messages.filter((m) => !existingIds.has(m.id));
          return {
            messages: {
              ...state.messages,
              [roomId]: [...existing, ...newMessages],
            },
          };
        }),
      
      // Typing indicator actions
      addTypingUser: (roomId, typing) =>
        set((state) => {
          const current = state.typingUsers[roomId] || [];
          // Remove if already typing
          const filtered = current.filter((t) => t.userId !== typing.userId);
          return {
            typingUsers: {
              ...state.typingUsers,
              [roomId]: [...filtered, typing],
            },
          };
        }),
      
      removeTypingUser: (roomId, userId) =>
        set((state) => ({
          typingUsers: {
            ...state.typingUsers,
            [roomId]: (state.typingUsers[roomId] || []).filter(
              (t) => t.userId !== userId
            ),
          },
        })),
      
      clearTypingUsers: (roomId) =>
        set((state) => ({
          typingUsers: { ...state.typingUsers, [roomId]: [] },
        })),
      
      // User status actions
      setUserOnline: (userId) =>
        set((state) => ({
          onlineUsers: new Set([...state.onlineUsers, userId]),
        })),
      
      setUserOffline: (userId) =>
        set((state) => {
          const newSet = new Set(state.onlineUsers);
          newSet.delete(userId);
          return { onlineUsers: newSet };
        }),
      
      setOnlineUsers: (userIds) =>
        set({ onlineUsers: new Set(userIds) }),
      
      // Connection actions
      setConnectionStatus: (status) => set({ connectionStatus: status }),
      
      setError: (error) => set({ error }),
      
      // Utility actions
      markRoomAsRead: (roomId) =>
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId ? { ...room, unreadCount: 0 } : room
          ),
        })),
      
      incrementUnreadCount: (roomId) =>
        set((state) => ({
          rooms: state.rooms.map((room) =>
            room.id === roomId
              ? { ...room, unreadCount: (room.unreadCount || 0) + 1 }
              : room
          ),
        })),
      
      clearAll: () => set({ ...initialState }),
    }),
    {
      name: 'chat-storage',
      partialize: (state) => ({
        rooms: state.rooms,
        currentRoom: state.currentRoom,
        // Don't persist messages, typing users, or connection status
      }),
      // Custom serialization for Set
      storage: {
        getItem: (name) => {
          const str = localStorage.getItem(name);
          if (!str) return null;
          const parsed = JSON.parse(str);
          // Convert onlineUsers array back to Set
          if (parsed.state?.onlineUsers) {
            parsed.state.onlineUsers = new Set(parsed.state.onlineUsers);
          }
          return parsed;
        },
        setItem: (name, value) => {
          const toStore = { ...value };
          // Convert Set to array for storage
          if (toStore.state?.onlineUsers) {
            toStore.state.onlineUsers = Array.from(toStore.state.onlineUsers);
          }
          localStorage.setItem(name, JSON.stringify(toStore));
        },
        removeItem: (name) => localStorage.removeItem(name),
      },
    }
  )
);

