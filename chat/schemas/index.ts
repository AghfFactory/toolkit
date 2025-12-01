/**
 * Zod Validation Schemas
 * 
 * Reusable validation schemas for chat forms and messages.
 */

import { z } from 'zod';

// Message content validation
export const messageContentSchema = z
  .string()
  .min(1, 'Message cannot be empty')
  .max(5000, 'Message is too long (max 5000 characters)')
  .trim();

// Room name validation
export const roomNameSchema = z
  .string()
  .min(1, 'Room name is required')
  .min(2, 'Room name must be at least 2 characters')
  .max(100, 'Room name must be less than 100 characters')
  .trim();

// Room description validation
export const roomDescriptionSchema = z
  .string()
  .max(500, 'Description must be less than 500 characters')
  .optional();

// Send message schema
export const sendMessageSchema = z.object({
  content: messageContentSchema,
  replyTo: z.string().uuid().optional(),
  type: z.enum(['text', 'image', 'file']).optional().default('text'),
});

// Create room schema
export const createRoomSchema = z.object({
  name: roomNameSchema,
  description: roomDescriptionSchema,
  type: z.enum(['direct', 'group', 'channel']),
  participantIds: z.array(z.string().uuid()).min(1, 'At least one participant is required'),
  isPrivate: z.boolean().optional().default(false),
});

// Update room schema
export const updateRoomSchema = z.object({
  name: roomNameSchema.optional(),
  description: roomDescriptionSchema,
  avatar: z.string().url().optional(),
  settings: z.object({
    allowInvites: z.boolean().optional(),
    muteNotifications: z.boolean().optional(),
    pinned: z.boolean().optional(),
    archived: z.boolean().optional(),
  }).optional(),
});

// Search messages schema
export const searchMessagesSchema = z.object({
  query: z.string().min(1, 'Search query is required'),
  roomId: z.string().uuid().optional(),
  limit: z.number().min(1).max(100).optional().default(20),
  offset: z.number().min(0).optional().default(0),
});

// Type exports from schemas
export type SendMessageFormData = z.infer<typeof sendMessageSchema>;
export type CreateRoomFormData = z.infer<typeof createRoomSchema>;
export type UpdateRoomFormData = z.infer<typeof updateRoomSchema>;
export type SearchMessagesFormData = z.infer<typeof searchMessagesSchema>;

