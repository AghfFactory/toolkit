/**
 * Chat Types
 * 
 * Core type definitions for the chat module.
 * Extend these types based on your backend API structure.
 */

export interface User {
  id: string;
  email: string;
  name?: string;
  avatar?: string;
  online?: boolean;
  lastSeen?: string;
}

export interface Message {
  id: string;
  roomId: string;
  userId: string;
  user?: User;
  content: string;
  timestamp: string;
  edited?: boolean;
  editedAt?: string;
  replyTo?: string;
  replyToMessage?: Message;
  type?: 'text' | 'image' | 'file' | 'system';
  attachments?: Attachment[];
  reactions?: MessageReaction[];
  readBy?: string[]; // User IDs who read the message
  status?: 'sending' | 'sent' | 'delivered' | 'read' | 'failed';
}

export interface Attachment {
  id: string;
  url: string;
  type: 'image' | 'file' | 'video' | 'audio';
  name: string;
  size?: number;
  mimeType?: string;
  thumbnailUrl?: string;
}

export interface MessageReaction {
  emoji: string;
  userIds: string[];
}

export interface ChatRoom {
  id: string;
  name: string;
  description?: string;
  type: 'direct' | 'group' | 'channel';
  avatar?: string;
  participants: User[];
  lastMessage?: Message;
  unreadCount?: number;
  createdAt: string;
  updatedAt: string;
  createdBy?: string;
  isPrivate?: boolean;
  settings?: RoomSettings;
}

export interface RoomSettings {
  allowInvites?: boolean;
  muteNotifications?: boolean;
  pinned?: boolean;
  archived?: boolean;
}

export interface TypingIndicator {
  userId: string;
  userName: string;
  roomId: string;
  timestamp: string;
}

export interface ChatState {
  rooms: ChatRoom[];
  currentRoom: ChatRoom | null;
  messages: Record<string, Message[]>; // roomId -> messages
  typingUsers: Record<string, TypingIndicator[]>; // roomId -> typing users
  onlineUsers: Set<string>; // User IDs
  connectionStatus: 'disconnected' | 'connecting' | 'connected' | 'error';
  error: string | null;
}

export interface SendMessagePayload {
  roomId: string;
  content: string;
  type?: 'text' | 'image' | 'file';
  replyTo?: string;
  attachments?: Omit<Attachment, 'id'>[];
}

export interface CreateRoomPayload {
  name: string;
  description?: string;
  type: 'direct' | 'group' | 'channel';
  participantIds: string[];
  isPrivate?: boolean;
  avatar?: string;
}

export interface UpdateRoomPayload {
  name?: string;
  description?: string;
  avatar?: string;
  settings?: Partial<RoomSettings>;
}

export interface ChatContextType {
  rooms: ChatRoom[];
  currentRoom: ChatRoom | null;
  messages: Message[];
  typingUsers: TypingIndicator[];
  onlineUsers: Set<string>;
  connectionStatus: ChatState['connectionStatus'];
  sendMessage: (payload: SendMessagePayload) => void;
  createRoom: (payload: CreateRoomPayload) => Promise<ChatRoom>;
  updateRoom: (roomId: string, payload: UpdateRoomPayload) => Promise<void>;
  joinRoom: (roomId: string) => Promise<void>;
  leaveRoom: (roomId: string) => Promise<void>;
  setCurrentRoom: (room: ChatRoom | null) => void;
  markAsRead: (roomId: string) => void;
  startTyping: (roomId: string) => void;
  stopTyping: (roomId: string) => void;
}

