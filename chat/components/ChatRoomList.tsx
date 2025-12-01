/**
 * Chat Room List Component
 * 
 * Displays a list of chat rooms with unread indicators.
 */

import type { ChatRoom } from '../types';
// Optional: Install date-fns for better date formatting
// npm install date-fns
// import { formatDistanceToNow } from 'date-fns';

interface ChatRoomListProps {
  rooms: ChatRoom[];
  currentRoomId?: string | null;
  onSelectRoom: (room: ChatRoom) => void;
  className?: string;
}

export function ChatRoomList({
  rooms,
  currentRoomId,
  onSelectRoom,
  className = '',
}: ChatRoomListProps) {
  const formatTime = (timestamp?: string) => {
    if (!timestamp) return '';
    try {
      // Simple relative time formatter (replace with date-fns if preferred)
      const now = new Date().getTime();
      const time = new Date(timestamp).getTime();
      const diff = now - time;
      const seconds = Math.floor(diff / 1000);
      const minutes = Math.floor(seconds / 60);
      const hours = Math.floor(minutes / 60);
      const days = Math.floor(hours / 24);

      if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`;
      if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
      if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
      return 'just now';
    } catch {
      return timestamp;
    }
  };

  const getRoomDisplayName = (room: ChatRoom) => {
    return room.name || `Room ${room.id.slice(0, 8)}`;
  };

  const getRoomPreview = (room: ChatRoom) => {
    if (room.lastMessage) {
      return room.lastMessage.content.slice(0, 50) + (room.lastMessage.content.length > 50 ? '...' : '');
    }
    return 'No messages yet';
  };

  return (
    <div className={`flex flex-col ${className}`}>
      {rooms.length === 0 && (
        <div className="p-4 text-center text-gray-500">
          No chat rooms yet. Create one to get started!
        </div>
      )}

      {rooms.map((room) => {
        const isActive = room.id === currentRoomId;
        const hasUnread = (room.unreadCount || 0) > 0;

        return (
          <button
            key={room.id}
            onClick={() => onSelectRoom(room)}
            className={`text-left p-4 border-b border-gray-200 hover:bg-gray-50 transition-colors ${
              isActive ? 'bg-blue-50 border-l-4 border-l-blue-600' : ''
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-gray-900 truncate">
                    {getRoomDisplayName(room)}
                  </h3>
                  {room.type === 'direct' && (
                    <span className="text-xs text-gray-500">DM</span>
                  )}
                  {hasUnread && (
                    <span className="ml-auto flex-shrink-0 bg-blue-600 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      {room.unreadCount}
                    </span>
                  )}
                </div>

                {room.lastMessage && (
                  <p className="text-sm text-gray-600 truncate mb-1">
                    {getRoomPreview(room)}
                  </p>
                )}

                <div className="flex items-center gap-2 text-xs text-gray-500">
                  {room.lastMessage && (
                    <span>{formatTime(room.lastMessage.timestamp)}</span>
                  )}
                  {room.participants && room.participants.length > 0 && (
                    <span>
                      {room.participants.length}{' '}
                      {room.participants.length === 1 ? 'member' : 'members'}
                    </span>
                  )}
                </div>
              </div>

              {room.avatar && (
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-full bg-gray-300 overflow-hidden">
                    <img
                      src={room.avatar}
                      alt={getRoomDisplayName(room)}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </button>
        );
      })}
    </div>
  );
}

