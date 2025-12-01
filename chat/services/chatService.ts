/**
 * Chat Service
 * 
 * API service layer for chat operations (non-realtime).
 * WebSocket connection is handled separately in the ChatProvider.
 */

import type {
  ChatRoom,
  Message,
  CreateRoomPayload,
  UpdateRoomPayload,
} from '../types';

// Base API URL - customize this for your backend
let API_BASE_URL = '/api';

// Allow manual override
export function setApiBaseUrl(url: string) {
  API_BASE_URL = url;
}

// Helper function to handle API requests
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  // Get auth token from localStorage (same as auth module)
  const token = localStorage.getItem('auth-storage')
    ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token
    : null;

  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({
        message: response.statusText || 'An error occurred',
      }));
      throw new Error(error.message || 'Request failed');
    }

    return response.json();
  } catch (error) {
    if (error instanceof Error) {
      throw error;
    }
    throw new Error('Network error occurred');
  }
}

/**
 * Chat Service
 * 
 * All chat API calls should be implemented here.
 * Modify these functions to match your backend API structure.
 */
export const chatService = {
  /**
   * Get all chat rooms for the current user
   */
  getRooms: async (): Promise<ChatRoom[]> => {
    return apiRequest<ChatRoom[]>('/chat/rooms');
  },

  /**
   * Get a single room by ID
   */
  getRoom: async (roomId: string): Promise<ChatRoom> => {
    return apiRequest<ChatRoom>(`/chat/rooms/${roomId}`);
  },

  /**
   * Create a new chat room
   */
  createRoom: async (payload: CreateRoomPayload): Promise<ChatRoom> => {
    return apiRequest<ChatRoom>('/chat/rooms', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Update a chat room
   */
  updateRoom: async (
    roomId: string,
    payload: UpdateRoomPayload
  ): Promise<ChatRoom> => {
    return apiRequest<ChatRoom>(`/chat/rooms/${roomId}`, {
      method: 'PATCH',
      body: JSON.stringify(payload),
    });
  },

  /**
   * Delete a chat room
   */
  deleteRoom: async (roomId: string): Promise<void> => {
    return apiRequest<void>(`/chat/rooms/${roomId}`, {
      method: 'DELETE',
    });
  },

  /**
   * Join a room
   */
  joinRoom: async (roomId: string): Promise<void> => {
    return apiRequest<void>(`/chat/rooms/${roomId}/join`, {
      method: 'POST',
    });
  },

  /**
   * Leave a room
   */
  leaveRoom: async (roomId: string): Promise<void> => {
    return apiRequest<void>(`/chat/rooms/${roomId}/leave`, {
      method: 'POST',
    });
  },

  /**
   * Get messages for a room
   */
  getMessages: async (
    roomId: string,
    limit = 50,
    before?: string
  ): Promise<Message[]> => {
    const params = new URLSearchParams({
      limit: limit.toString(),
    });
    if (before) {
      params.append('before', before);
    }
    return apiRequest<Message[]>(`/chat/rooms/${roomId}/messages?${params}`);
  },

  /**
   * Search messages
   */
  searchMessages: async (
    query: string,
    roomId?: string,
    limit = 20
  ): Promise<Message[]> => {
    const params = new URLSearchParams({
      q: query,
      limit: limit.toString(),
    });
    if (roomId) {
      params.append('roomId', roomId);
    }
    return apiRequest<Message[]>(`/chat/messages/search?${params}`);
  },

  /**
   * Mark messages as read
   */
  markAsRead: async (roomId: string, messageIds: string[]): Promise<void> => {
    return apiRequest<void>(`/chat/rooms/${roomId}/read`, {
      method: 'POST',
      body: JSON.stringify({ messageIds }),
    });
  },

  /**
   * Upload file attachment
   */
  uploadAttachment: async (file: File): Promise<{ url: string; id: string }> => {
    const formData = new FormData();
    formData.append('file', file);

    const token = localStorage.getItem('auth-storage')
      ? JSON.parse(localStorage.getItem('auth-storage') || '{}')?.state?.token
      : null;

    const headers: HeadersInit = {};
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const response = await fetch(`${API_BASE_URL}/chat/upload`, {
      method: 'POST',
      headers,
      body: formData,
    });

    if (!response.ok) {
      throw new Error('File upload failed');
    }

    return response.json();
  },
};

