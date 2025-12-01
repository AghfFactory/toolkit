# Configuration Guide

## WebSocket URL Configuration

The chat module needs to know your WebSocket server URL. Configure it when creating the `ChatProvider`:

### Option 1: Direct Configuration (Recommended)

```tsx
import { ChatProvider } from './chat';

function App() {
  return (
    <ChatProvider wsUrl="wss://your-domain.com/chat" autoConnect={true}>
      <YourApp />
    </ChatProvider>
  );
}
```

### Option 2: Environment Variables

#### For Vite Projects:
1. Create a `.env` file:
   ```
   VITE_WS_URL=wss://your-domain.com/chat
   ```

2. Use in your code:
   ```tsx
   const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/chat';
   <ChatProvider wsUrl={wsUrl} />
   ```

#### For Create React App:
1. Create a `.env` file:
   ```
   REACT_APP_WS_URL=wss://your-domain.com/chat
   ```

2. Use in your code:
   ```tsx
   const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:8080/chat';
   <ChatProvider wsUrl={wsUrl} />
   ```

#### For Next.js:
1. Create a `.env.local` file:
   ```
   NEXT_PUBLIC_WS_URL=wss://your-domain.com/chat
   ```

2. Use in your code:
   ```tsx
   const wsUrl = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:8080/chat';
   <ChatProvider wsUrl={wsUrl} />
   ```

## API Base URL Configuration

Update the API base URL in `chat/services/chatService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

Or use the exported setter function:

```tsx
import { setChatApiBaseUrl } from './chat';

setChatApiBaseUrl('https://your-api.com');
```

## WebSocket Authentication

The chat module automatically sends the auth token from localStorage (same storage key as the auth module: `auth-storage`).

The token is sent in the WebSocket connection URL:
```
ws://your-domain.com/chat?token=YOUR_AUTH_TOKEN
```

Make sure your WebSocket server:
1. Accepts the token in the query string
2. Validates the token
3. Associates the connection with a user

## WebSocket Protocol

### Connection URL Format
- Development: `ws://localhost:8080/chat`
- Production: `wss://your-domain.com/chat` (secure WebSocket)

### Expected Events

The WebSocket service expects events in this format:

**From Server:**
```json
{
  "event": "message:new",
  "payload": {
    "id": "msg-123",
    "roomId": "room-456",
    "userId": "user-789",
    "content": "Hello!",
    "timestamp": "2024-01-01T00:00:00Z"
  }
}
```

**To Server:**
```json
{
  "event": "message:send",
  "data": {
    "roomId": "room-456",
    "content": "Hello!",
    "replyTo": "msg-123",
    "type": "text"
  }
}
```

## Reconnection Behavior

The WebSocket service automatically reconnects with exponential backoff:
- Max 5 reconnection attempts
- Delay increases: 1s, 2s, 4s, 8s, 16s
- Messages are queued and sent when reconnected

## Customization

### Disable Auto-Connect

```tsx
<ChatProvider wsUrl={wsUrl} autoConnect={false} />
```

Then connect manually (advanced usage):
```tsx
// Access WebSocket service directly if needed
// This requires importing and managing the service instance
```

### Custom Connection Status Handling

The connection status is available in the store:

```tsx
import { useChatStore } from './chat';

const { connectionStatus } = useChatStore();
// 'disconnected' | 'connecting' | 'connected' | 'error'
```

## Troubleshooting

### Connection Fails

1. Check WebSocket URL is correct
2. Verify CORS settings on server
3. Check authentication token is valid
4. Ensure WebSocket server is running

### Messages Not Sending

1. Check connection status: `useChat().connectionStatus`
2. Verify WebSocket is connected: `useChat().isConnected`
3. Check browser console for errors
4. Verify message format matches server expectations

### Events Not Received

1. Check server is emitting events in correct format
2. Verify event names match expected values
3. Check WebSocket connection is active
4. Review browser console for parsing errors

