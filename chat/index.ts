/**
 * Chat Module Barrel Export
 * 
 * Main entry point for the chat module.
 * Export everything needed to use chat in your app.
 */

// Components
export * from './components';

// Hooks
export * from './hooks/useChat';

// Types
export * from './types';

// Schemas
export * from './schemas';

// Store
export { useChatStore } from './store/chatStore';

// Services (optional export, usually used internally)
export { chatService, setApiBaseUrl as setChatApiBaseUrl } from './services/chatService';
export { WebSocketService } from './services/websocketService';

