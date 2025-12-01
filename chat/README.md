# Reusable Chat Module (Realtime)

A modular and reusable real-time chat feature built with React, TypeScript, Zod, React Query, Zustand, and WebSockets.

## Features

- ✅ Real-time messaging with WebSocket
- ✅ Multiple chat rooms (direct, group, channel)
- ✅ Typing indicators
- ✅ Online/offline status
- ✅ Message history with pagination
- ✅ Unread message counts
- ✅ Form validation with Zod
- ✅ State management with Zustand
- ✅ API integration with React Query
- ✅ TypeScript support
- ✅ Tailwind CSS styling
- ✅ Fully reusable and modular

## Installation

This module requires the following dependencies:

```bash
npm install @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

Or with yarn:

```bash
yarn add @tanstack/react-query zustand zod react-hook-form @hookform/resolvers
```

**Optional** (for better date formatting):

```bash
npm install date-fns
```

## Quick Start

### 1. Set up the Chat Provider

Wrap your app with the `ChatProvider` component:

```tsx
import { ChatProvider } from './chat';

function App() {
  const wsUrl = 'ws://localhost:8080/chat'; // Your WebSocket URL
  
  return (
    <ChatProvider wsUrl={wsUrl} autoConnect={true}>
      <YourApp />
    </ChatProvider>
  );
}
```

### 2. Create a Simple Chat Interface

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

### 3. Use Chat Hooks

```tsx
import { useChat, useChatRooms } from './chat';

function ChatSidebar() {
  const { rooms } = useChatRooms();
  const { connectionStatus, isConnected } = useChat();

  return (
    <div>
      <p>Status: {connectionStatus}</p>
      {isConnected ? 'Connected' : 'Disconnected'}
      {/* Render rooms */}
    </div>
  );
}
```

## Configuration

### WebSocket URL

Set your WebSocket URL when creating the provider:

```tsx
<ChatProvider wsUrl="wss://your-domain.com/chat" />
```

Or configure via environment variable and pass it:

```tsx
const wsUrl = import.meta.env.VITE_WS_URL || 'ws://localhost:8080/chat';
<ChatProvider wsUrl={wsUrl} />
```

### API Base URL

Update the API base URL in `chat/services/chatService.ts`:

```typescript
let API_BASE_URL = 'https://your-api.com';
```

Or use the exported setter:

```tsx
import { setChatApiBaseUrl } from './chat';

setChatApiBaseUrl('https://your-api.com');
```

## Expected Backend API

Your backend should implement these REST endpoints:

- `GET /chat/rooms` - Get all chat rooms
- `GET /chat/rooms/:id` - Get single room
- `POST /chat/rooms` - Create room
- `PATCH /chat/rooms/:id` - Update room
- `DELETE /chat/rooms/:id` - Delete room
- `POST /chat/rooms/:id/join` - Join room
- `POST /chat/rooms/:id/leave` - Leave room
- `GET /chat/rooms/:id/messages` - Get messages
- `GET /chat/messages/search` - Search messages
- `POST /chat/rooms/:id/read` - Mark as read
- `POST /chat/upload` - Upload file attachment

### WebSocket Events

Your WebSocket server should emit these events:

**Client → Server:**
- `message:send` - Send a new message
- `typing:start` - Start typing indicator
- `typing:stop` - Stop typing indicator

**Server → Client:**
- `message:new` - New message received
- `message:update` - Message updated
- `message:delete` - Message deleted
- `room:new` - New room created
- `room:update` - Room updated
- `room:delete` - Room deleted
- `typing:start` - User started typing
- `typing:stop` - User stopped typing
- `user:online` - User came online
- `user:offline` - User went offline

## Available Components

- `ChatProvider` - WebSocket connection provider
- `ChatRoom` - Main chat room container
- `ChatRoomList` - List of chat rooms
- `MessageList` - Scrollable message list
- `MessageInput` - Message input with typing indicators

## Available Hooks

- `useChat()` - Get current chat state
- `useChatRooms()` - Fetch and manage chat rooms
- `useRoomMessages(roomId)` - Fetch messages for a room
- `useSearchMessages()` - Search messages
- `useUploadAttachment()` - Upload file attachments

## State Management

Access the chat store directly:

```tsx
import { useChatStore } from './chat';

const { rooms, currentRoom, messages } = useChatStore();
```

## Customization

### Message Formatting

The components use a simple relative time formatter. To use `date-fns` for better formatting:

1. Install date-fns: `npm install date-fns`
2. Update `MessageList.tsx` and `ChatRoomList.tsx` to import and use `formatDistanceToNow`

### Styling

All components use Tailwind CSS. Customize by:
1. Overriding with custom classes via props
2. Modifying the components directly
3. Using Tailwind's configuration

## Examples

See the `examples/` folder for complete implementations:
- `ChatAppExample.tsx` - Full chat application
- `SimpleChatExample.tsx` - Single room chat

## Migration Guide

To use this chat module in a different project:

1. Copy the entire `chat` folder to your new project
2. Install required dependencies
3. Configure WebSocket URL and API endpoints
4. Customize types in `chat/types/index.ts` to match your backend
5. Update API endpoints in `chat/services/chatService.ts`
6. Wrap your app with `<ChatProvider>`
7. Start using the components and hooks!

## License

This module is provided as-is for reuse in your projects.

