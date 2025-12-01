/**
 * React Query Hooks for Chat
 * 
 * Custom hooks that combine React Query with Zustand store
 * for seamless chat state management.
 */

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useChatStore } from '../store/chatStore';
import { chatService } from '../services/chatService';
import type {
  CreateRoomPayload,
  UpdateRoomPayload,
} from '../types';

/**
 * Hook to get chat state from store
 */
export function useChat() {
  const {
    rooms,
    currentRoom,
    messages,
    typingUsers,
    onlineUsers,
    connectionStatus,
    error,
  } = useChatStore();

  const currentRoomMessages = currentRoom
    ? messages[currentRoom.id] || []
    : [];

  const currentRoomTyping = currentRoom
    ? typingUsers[currentRoom.id] || []
    : [];

  return {
    rooms,
    currentRoom,
    messages: currentRoomMessages,
    allMessages: messages,
    typingUsers: currentRoomTyping,
    onlineUsers,
    connectionStatus,
    error,
    isConnected: connectionStatus === 'connected',
  };
}

/**
 * Hook to fetch chat rooms
 */
export function useChatRooms() {
  const { setRooms, addRoom, updateRoom, removeRoom } = useChatStore();
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['chat', 'rooms'],
    queryFn: () => chatService.getRooms(),
    refetchInterval: 30000, // Refetch every 30 seconds
    onSuccess: (data) => {
      setRooms(data);
    },
  });

  const createRoomMutation = useMutation({
    mutationFn: (payload: CreateRoomPayload) =>
      chatService.createRoom(payload),
    onSuccess: (newRoom) => {
      addRoom(newRoom);
      queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
    },
  });

  const updateRoomMutation = useMutation({
    mutationFn: ({ roomId, payload }: { roomId: string; payload: UpdateRoomPayload }) =>
      chatService.updateRoom(roomId, payload),
    onSuccess: (updatedRoom) => {
      updateRoom(updatedRoom.id, updatedRoom);
      queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
    },
  });

  const deleteRoomMutation = useMutation({
    mutationFn: (roomId: string) => chatService.deleteRoom(roomId),
    onSuccess: (_, roomId) => {
      removeRoom(roomId);
      queryClient.invalidateQueries({ queryKey: ['chat', 'rooms'] });
    },
  });

  return {
    rooms: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    createRoom: createRoomMutation.mutateAsync,
    updateRoom: updateRoomMutation.mutateAsync,
    deleteRoom: deleteRoomMutation.mutateAsync,
    isCreating: createRoomMutation.isPending,
    isUpdating: updateRoomMutation.isPending,
    isDeleting: deleteRoomMutation.isPending,
  };
}

/**
 * Hook to fetch messages for a room
 */
export function useRoomMessages(roomId: string | null, enabled = true) {
  const { setMessages, prependMessages } = useChatStore();

  const query = useQuery({
    queryKey: ['chat', 'messages', roomId],
    queryFn: () => {
      if (!roomId) throw new Error('Room ID is required');
      return chatService.getMessages(roomId);
    },
    enabled: enabled && !!roomId,
    onSuccess: (data) => {
      if (roomId) {
        setMessages(roomId, data);
      }
    },
  });

  const loadMoreMutation = useMutation({
    mutationFn: ({ before }: { before: string }) => {
      if (!roomId) throw new Error('Room ID is required');
      return chatService.getMessages(roomId, 50, before);
    },
    onSuccess: (data) => {
      if (roomId && data.length > 0) {
        prependMessages(roomId, data);
      }
    },
  });

  return {
    messages: query.data || [],
    isLoading: query.isLoading,
    error: query.error,
    refetch: query.refetch,
    loadMore: (before: string) => loadMoreMutation.mutateAsync({ before }),
    hasMore: loadMoreMutation.data && loadMoreMutation.data.length === 50,
    isLoadingMore: loadMoreMutation.isPending,
  };
}

/**
 * Hook to search messages
 */
export function useSearchMessages() {
  return useMutation({
    mutationFn: ({
      query,
      roomId,
      limit = 20,
    }: {
      query: string;
      roomId?: string;
      limit?: number;
    }) => chatService.searchMessages(query, roomId, limit),
  });
}

/**
 * Hook to upload file attachment
 */
export function useUploadAttachment() {
  return useMutation({
    mutationFn: (file: File) => chatService.uploadAttachment(file),
  });
}

