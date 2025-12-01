/**
 * Chat Room Component
 * 
 * Main chat room container that combines MessageList and MessageInput.
 */

import { useEffect } from 'react';
import { useChat } from '../hooks/useChat';
import { useRoomMessages } from '../hooks/useChat';
import { useChatStore } from '../store/chatStore';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import type { ChatRoom } from '../types';

interface ChatRoomProps {
  room: ChatRoom | null;
  currentUserId?: string;
  className?: string;
}

export function ChatRoom({ room, currentUserId, className = '' }: ChatRoomProps) {
  const { setCurrentRoom, markRoomAsRead } = useChatStore();
  const { messages, isLoading, loadMore, hasMore, isLoadingMore } = useRoomMessages(
    room?.id || null,
    !!room
  );

  // Set current room when room changes
  useEffect(() => {
    if (room) {
      setCurrentRoom(room);
      markRoomAsRead(room.id);
    }
  }, [room, setCurrentRoom, markRoomAsRead]);

  if (!room) {
    return (
      <div className={`flex items-center justify-center h-full ${className}`}>
        <div className="text-center text-gray-500">
          <p className="text-lg mb-2">No room selected</p>
          <p className="text-sm">Select a room from the sidebar to start chatting</p>
        </div>
      </div>
    );
  }

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* Room Header */}
      <div className="flex-shrink-0 border-b border-gray-200 p-4 bg-white">
        <div className="flex items-center gap-3">
          {room.avatar && (
            <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden flex-shrink-0">
              <img
                src={room.avatar}
                alt={room.name}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-semibold text-gray-900 truncate">
              {room.name || `Room ${room.id.slice(0, 8)}`}
            </h2>
            {room.description && (
              <p className="text-sm text-gray-600 truncate">{room.description}</p>
            )}
            {room.participants && room.participants.length > 0 && (
              <p className="text-xs text-gray-500">
                {room.participants.length}{' '}
                {room.participants.length === 1 ? 'participant' : 'participants'}
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden">
        {isLoading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-500">Loading messages...</div>
          </div>
        ) : (
          <MessageList
            messages={messages}
            currentUserId={currentUserId}
            onLoadMore={hasMore ? () => loadMore(messages[0]?.id || '') : undefined}
            hasMore={hasMore || false}
            isLoadingMore={isLoadingMore}
            className="h-full"
          />
        )}
      </div>

      {/* Message Input */}
      <div className="flex-shrink-0 border-t border-gray-200 p-4 bg-white">
        <MessageInput roomId={room.id} />
      </div>
    </div>
  );
}

