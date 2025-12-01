# Chat Module Quick Start Guide

Get up and running with real-time chat in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

Optional (for better date formatting):
```bash
npm install date-fns
```

## Step 2: Configure WebSocket URL

Set your WebSocket URL when using ChatProvider:

```tsx
import { ChatProvider } from './chat';

<ChatProvider wsUrl="ws://localhost:8080/chat" />
```

Or use environment variable:
```tsx
const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/chat';
```

## Step 3: Configure API URL

Edit `chat/services/chatService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

## Step 4: Wrap Your App

```tsx
import { ChatProvider } from './chat';

function App() {
  return (
    <ChatProvider wsUrl="ws://localhost:8080/chat">
      <YourApp />
    </ChatProvider>
  );
}
```

## Step 5: Use Chat Components

```tsx
import { ChatRoom, ChatRoomList, useChatRooms } from './chat';

function ChatPage() {
  const { rooms } = useChatRooms();
  const [selectedRoom, setSelectedRoom] = useState(null);

  return (
    <div className="flex h-screen">
      <div className="w-80 border-r">
        <ChatRoomList
          rooms={rooms}
          currentRoomId={selectedRoom?.id}
          onSelectRoom={setSelectedRoom}
        />
      </div>
      <div className="flex-1">
        {selectedRoom && <ChatRoom room={selectedRoom} />}
      </div>
    </div>
  );
}
```

## Step 6: Check Connection Status

```tsx
import { useChat } from './chat';

function StatusIndicator() {
  const { connectionStatus, isConnected } = useChat();
  
  return (
    <div>
      Status: {connectionStatus}
      {isConnected ? '✓' : '✗'}
    </div>
  );
}
```

## That's It! 🎉

Your chat system is ready to use. Check out the examples folder for more complete implementations.

## Need Help?

- See `README.md` for detailed documentation
- See `examples/` folder for complete examples
- Make sure your backend WebSocket server is running and matches the expected event format

## Backend Requirements

Your backend needs to:
1. Provide REST API endpoints for rooms and messages (see README)
2. Run a WebSocket server that handles the chat events (see README)
3. Authenticate WebSocket connections (token passed in query string)

