/**
 * Message List Component
 * 
 * Displays a scrollable list of messages with auto-scroll to bottom.
 */

import { useEffect, useRef, useState } from 'react';
import type { Message } from '../types';
// Optional: Install date-fns for better date formatting
// npm install date-fns
// import { formatDistanceToNow } from 'date-fns';

interface MessageListProps {
  messages: Message[];
  currentUserId?: string;
  onLoadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  className?: string;
}

export function MessageList({
  messages,
  currentUserId,
  onLoadMore,
  hasMore = false,
  isLoadingMore = false,
  className = '',
}: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const [isAtBottom, setIsAtBottom] = useState(true);
  const prevMessagesLength = useRef(messages.length);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (isAtBottom && messages.length > prevMessagesLength.current) {
      scrollToBottom();
    }
    prevMessagesLength.current = messages.length;
  }, [messages.length, isAtBottom]);

  // Check if user is at bottom
  const handleScroll = () => {
    if (!messagesContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current;
    const atBottom = scrollHeight - scrollTop - clientHeight < 100;
    setIsAtBottom(atBottom);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const formatTime = (timestamp: string) => {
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

  const isOwnMessage = (message: Message) => {
    return message.userId === currentUserId;
  };

  const shouldShowAvatar = (message: Message, index: number) => {
    if (isOwnMessage(message)) return false;
    if (index === 0) return true;
    const prevMessage = messages[index - 1];
    return prevMessage.userId !== message.userId;
  };

  const shouldShowTimestamp = (message: Message, index: number) => {
    if (index === 0) return true;
    const prevMessage = messages[index - 1];
    const timeDiff = new Date(message.timestamp).getTime() - new Date(prevMessage.timestamp).getTime();
    return timeDiff > 5 * 60 * 1000; // 5 minutes
  };

  return (
    <div
      ref={messagesContainerRef}
      onScroll={handleScroll}
      className={`flex flex-col overflow-y-auto space-y-4 p-4 ${className}`}
      style={{ maxHeight: '600px' }}
    >
      {hasMore && (
        <div className="flex justify-center">
          <button
            onClick={onLoadMore}
            disabled={isLoadingMore}
            className="px-4 py-2 text-sm text-blue-600 hover:text-blue-800 disabled:opacity-50"
          >
            {isLoadingMore ? 'Loading...' : 'Load older messages'}
          </button>
        </div>
      )}

      {messages.length === 0 && (
        <div className="flex items-center justify-center h-full text-gray-500">
          No messages yet. Start the conversation!
        </div>
      )}

      {messages.map((message, index) => {
        const own = isOwnMessage(message);
        const showAvatar = shouldShowAvatar(message, index);
        const showTimestamp = shouldShowTimestamp(message, index);

        return (
          <div key={message.id}>
            {showTimestamp && (
              <div className="flex justify-center my-4">
                <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                  {formatTime(message.timestamp)}
                </span>
              </div>
            )}

            <div
              className={`flex gap-2 ${own ? 'flex-row-reverse' : 'flex-row'}`}
            >
              {showAvatar && !own && (
                <div className="flex-shrink-0">
                  <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center text-sm font-medium">
                    {message.user?.name?.[0]?.toUpperCase() || message.user?.email?.[0]?.toUpperCase() || '?'}
                  </div>
                </div>
              )}

              <div
                className={`max-w-[70%] ${own ? 'items-end' : 'items-start'} flex flex-col`}
              >
                {!own && showAvatar && (
                  <span className="text-xs text-gray-600 mb-1">
                    {message.user?.name || message.user?.email || 'Unknown'}
                  </span>
                )}

                <div
                  className={`px-4 py-2 rounded-lg ${
                    own
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-900'
                  }`}
                >
                  {message.replyToMessage && (
                    <div
                      className={`mb-2 pl-2 border-l-2 ${
                        own ? 'border-white/50' : 'border-gray-400'
                      } text-sm opacity-75`}
                    >
                      <div className="font-medium">
                        {message.replyToMessage.user?.name || 'Unknown'}
                      </div>
                      <div className="truncate">
                        {message.replyToMessage.content}
                      </div>
                    </div>
                  )}

                  <p className="break-words whitespace-pre-wrap">
                    {message.content}
                  </p>

                  {message.edited && (
                    <span className="text-xs opacity-75 ml-2">(edited)</span>
                  )}
                </div>

                <span
                  className={`text-xs text-gray-500 mt-1 ${
                    own ? 'text-right' : 'text-left'
                  }`}
                >
                  {new Date(message.timestamp).toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                  })}
                  {message.status === 'read' && own && ' ✓✓'}
                  {message.status === 'delivered' && own && ' ✓'}
                </span>
              </div>
            </div>
          </div>
        );
      })}

      <div ref={messagesEndRef} />
    </div>
  );
}

