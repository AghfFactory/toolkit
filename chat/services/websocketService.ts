/**
 * WebSocket Service
 * 
 * Handles WebSocket connection for real-time chat.
 * Supports reconnection, event handling, and message queuing.
 */

import type { Message, ChatRoom, TypingIndicator } from '../types';

export type WebSocketEvent =
  | 'message'
  | 'message:new'
  | 'message:update'
  | 'message:delete'
  | 'room:new'
  | 'room:update'
  | 'room:delete'
  | 'typing:start'
  | 'typing:stop'
  | 'user:online'
  | 'user:offline'
  | 'error'
  | 'connected'
  | 'disconnected';

export type WebSocketEventHandler = (data: any) => void;

class WebSocketService {
  private ws: WebSocket | null = null;
  private url: string;
  private reconnectAttempts = 0;
  private maxReconnectAttempts = 5;
  private reconnectDelay = 1000;
  private messageQueue: string[] = [];
  private eventHandlers: Map<WebSocketEvent, Set<WebSocketEventHandler>> =
    new Map();
  private isManualClose = false;
  private reconnectTimer: NodeJS.Timeout | null = null;

  constructor(url: string) {
    this.url = url;
  }

  connect(token?: string): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.ws?.readyState === WebSocket.OPEN) {
        resolve();
        return;
      }

      this.isManualClose = false;
      
      try {
        const wsUrl = token
          ? `${this.url}?token=${encodeURIComponent(token)}`
          : this.url;
        
        this.ws = new WebSocket(wsUrl);

        this.ws.onopen = () => {
          this.reconnectAttempts = 0;
          this.emit('connected', {});
          this.flushMessageQueue();
          resolve();
        };

        this.ws.onmessage = (event) => {
          try {
            const data = JSON.parse(event.data);
            this.handleMessage(data);
          } catch (error) {
            console.error('Failed to parse WebSocket message:', error);
          }
        };

        this.ws.onerror = (error) => {
          console.error('WebSocket error:', error);
          this.emit('error', { error });
          reject(error);
        };

        this.ws.onclose = () => {
          this.emit('disconnected', {});
          
          if (!this.isManualClose) {
            this.attemptReconnect(token);
          }
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  disconnect(): void {
    this.isManualClose = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }
  }

  send(event: string, data: any): void {
    const message = JSON.stringify({ event, data });

    if (this.ws?.readyState === WebSocket.OPEN) {
      this.ws.send(message);
    } else {
      // Queue message for when connection is established
      this.messageQueue.push(message);
    }
  }

  on(event: WebSocketEvent, handler: WebSocketEventHandler): () => void {
    if (!this.eventHandlers.has(event)) {
      this.eventHandlers.set(event, new Set());
    }
    this.eventHandlers.get(event)!.add(handler);

    // Return unsubscribe function
    return () => {
      this.off(event, handler);
    };
  }

  off(event: WebSocketEvent, handler: WebSocketEventHandler): void {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.delete(handler);
    }
  }

  private emit(event: WebSocketEvent, data: any): void {
    const handlers = this.eventHandlers.get(event);
    if (handlers) {
      handlers.forEach((handler) => {
        try {
          handler(data);
        } catch (error) {
          console.error(`Error in event handler for ${event}:`, error);
        }
      });
    }
  }

  private handleMessage(data: any): void {
    const { event, payload } = data;

    switch (event) {
      case 'message:new':
        this.emit('message:new', payload);
        break;
      case 'message:update':
        this.emit('message:update', payload);
        break;
      case 'message:delete':
        this.emit('message:delete', payload);
        break;
      case 'room:new':
        this.emit('room:new', payload);
        break;
      case 'room:update':
        this.emit('room:update', payload);
        break;
      case 'room:delete':
        this.emit('room:delete', payload);
        break;
      case 'typing:start':
        this.emit('typing:start', payload);
        break;
      case 'typing:stop':
        this.emit('typing:stop', payload);
        break;
      case 'user:online':
        this.emit('user:online', payload);
        break;
      case 'user:offline':
        this.emit('user:offline', payload);
        break;
      default:
        this.emit('message', data);
    }
  }

  private flushMessageQueue(): void {
    while (this.messageQueue.length > 0 && this.ws?.readyState === WebSocket.OPEN) {
      const message = this.messageQueue.shift();
      if (message) {
        this.ws.send(message);
      }
    }
  }

  private attemptReconnect(token?: string): void {
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      console.error('Max reconnection attempts reached');
      return;
    }

    this.reconnectAttempts++;
    const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

    this.reconnectTimer = setTimeout(() => {
      console.log(`Attempting to reconnect (${this.reconnectAttempts}/${this.maxReconnectAttempts})...`);
      this.connect(token).catch(() => {
        // Reconnection will be attempted again
      });
    }, delay);
  }

  getReadyState(): number {
    return this.ws?.readyState ?? WebSocket.CLOSED;
  }

  isConnected(): boolean {
    return this.ws?.readyState === WebSocket.OPEN;
  }
}

export { WebSocketService };

