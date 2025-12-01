/**
 * Example: Complete Chat Application
 * 
 * This is an example showing a complete chat interface
 * with room list and message view.
 */

import { useState } from 'react';
import { ChatProvider, ChatRoom, ChatRoomList, useChat, useChatRooms } from '../index';
import { useChatStore } from '../store/chatStore';

function ChatAppContent() {
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(null);
  const { rooms, isLoading } = useChatRooms();
  const { currentUserId } = useChatStore((state) => ({
    currentUserId: state.currentRoom?.participants?.[0]?.id || 'current-user-id',
  }));
  const currentRoom = rooms.find((r) => r.id === selectedRoomId) || null;

  const handleSelectRoom = (room: any) => {
    setSelectedRoomId(room.id);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar - Room List */}
      <div className="w-80 bg-white border-r border-gray-200 flex flex-col">
        <div className="p-4 border-b border-gray-200">
          <h1 className="text-xl font-bold text-gray-900">Chat</h1>
        </div>
        <div className="flex-1 overflow-y-auto">
          {isLoading ? (
            <div className="p-4 text-center text-gray-500">Loading rooms...</div>
          ) : (
            <ChatRoomList
              rooms={rooms}
              currentRoomId={selectedRoomId}
              onSelectRoom={handleSelectRoom}
            />
          )}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {currentRoom ? (
          <ChatRoom room={currentRoom} currentUserId={currentUserId} />
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center text-gray-500">
              <p className="text-lg mb-2">Welcome to Chat</p>
              <p className="text-sm">Select a room from the sidebar to start chatting</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function ChatAppExample() {
  // Get WebSocket URL from environment or use default
  const wsUrl = 
    (typeof window !== 'undefined' && (window as any).__WS_URL__) ||
    'ws://localhost:8080/chat';

  return (
    <ChatProvider wsUrl={wsUrl} autoConnect={true}>
      <ChatAppContent />
    </ChatProvider>
  );
}

