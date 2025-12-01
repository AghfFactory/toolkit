/**
 * Message Input Component
 * 
 * Input field for typing and sending messages with typing indicators.
 */

import { useState, useRef, useEffect, KeyboardEvent } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { sendMessageSchema, type SendMessageFormData } from '../schemas';
import { useChatStore } from '../store/chatStore';

interface MessageInputProps {
  roomId: string;
  onSubmit?: (message: SendMessageFormData) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

export function MessageInput({
  roomId,
  onSubmit,
  placeholder = 'Type a message...',
  disabled = false,
  className = '',
}: MessageInputProps) {
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const { sendMessage, startTyping, stopTyping } = useChatStore((state) => ({
    sendMessage: state.sendMessage,
    startTyping: state.startTyping,
    stopTyping: state.stopTyping,
  }));

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<SendMessageFormData>({
    resolver: zodResolver(sendMessageSchema),
    defaultValues: {
      content: '',
      type: 'text',
    },
  });

  const content = watch('content');

  // Auto-resize textarea
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [content]);

  // Handle typing indicator
  useEffect(() => {
    if (content && content.trim().length > 0) {
      if (!isTyping) {
        setIsTyping(true);
        startTyping?.(roomId);
      }

      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set new timeout to stop typing
      typingTimeoutRef.current = setTimeout(() => {
        setIsTyping(false);
        stopTyping?.(roomId);
      }, 3000);
    } else {
      if (isTyping) {
        setIsTyping(false);
        stopTyping?.(roomId);
      }
    }

    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, [content, roomId, isTyping, startTyping, stopTyping]);

  const onFormSubmit = async (data: SendMessageFormData) => {
    try {
      // Stop typing indicator
      if (isTyping) {
        setIsTyping(false);
        stopTyping?.(roomId);
      }

      // Send via WebSocket
      if (sendMessage) {
        sendMessage({
          roomId,
          content: data.content,
          replyTo: data.replyTo,
          type: data.type || 'text',
        });
      }

      // Call custom onSubmit if provided
      if (onSubmit) {
        await onSubmit(data);
      }

      reset();
      textareaRef.current?.focus();
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(onFormSubmit)();
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className={`flex gap-2 items-end ${className}`}
    >
      <div className="flex-1">
        <textarea
          {...register('content')}
          ref={textareaRef}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          style={{ minHeight: '40px', maxHeight: '120px' }}
        />
        {errors.content && (
          <p className="mt-1 text-sm text-red-600">{errors.content.message}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={disabled || !content?.trim() || !!errors.content}
        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed flex-shrink-0"
      >
        Send
      </button>
    </form>
  );
}

