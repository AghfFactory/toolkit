/**
 * Example: Simple Single Room Chat
 * 
 * Minimal example showing just one chat room.
 */

import { useState, useEffect } from 'react';
import { ChatProvider, ChatRoom, useChatRooms } from '../index';

function SimpleChatContent({ roomId }: { roomId: string }) {
  const { rooms } = useChatRooms();
  const room = rooms.find((r) => r.id === roomId);

  if (!room) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500">Room not found</div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col">
      <ChatRoom room={room} />
    </div>
  );
}

export function SimpleChatExample({ roomId, wsUrl = 'ws://localhost:8080/chat' }: { roomId: string; wsUrl?: string }) {
  return (
    <ChatProvider wsUrl={wsUrl} autoConnect={true}>
      <SimpleChatContent roomId={roomId} />
    </ChatProvider>
  );
}

