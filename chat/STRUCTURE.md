# Chat Module Structure

This document describes the structure of the reusable chat module.

## Folder Structure

```
chat/
├── components/              # React UI components
│   ├── ChatProvider.tsx    # WebSocket connection provider
│   ├── ChatRoom.tsx        # Main chat room container
│   ├── ChatRoomList.tsx    # List of chat rooms
│   ├── MessageList.tsx     # Scrollable message list
│   ├── MessageInput.tsx    # Message input component
│   └── index.ts            # Component exports
│
├── hooks/                  # React Query hooks
│   └── useChat.ts          # All chat-related hooks
│
├── schemas/                # Zod validation schemas
│   └── index.ts            # Form validation schemas
│
├── services/               # API and WebSocket services
│   ├── chatService.ts      # REST API calls
│   └── websocketService.ts # WebSocket connection
│
├── store/                  # Zustand state management
│   └── chatStore.ts        # Chat state store
│
├── types/                  # TypeScript type definitions
│   └── index.ts            # All chat types
│
├── examples/               # Usage examples
│   ├── ChatAppExample.tsx
│   └── SimpleChatExample.tsx
│
├── index.ts                # Main barrel export
├── README.md               # Main documentation
├── QUICKSTART.md           # Quick start guide
├── STRUCTURE.md            # This file
└── package.example.json    # Required dependencies
```

## Key Files

### Entry Point
- `index.ts` - Main export file, imports everything you need

### Components
All components are self-contained and reusable:
- ChatProvider handles WebSocket connection
- Components have built-in error handling
- Fully customizable via props

### Hooks
All hooks use React Query for data fetching:
- Automatic caching
- Loading states
- Error handling
- Real-time updates via WebSocket

### State Management
Zustand store handles:
- Chat rooms
- Messages (per room)
- Typing indicators
- Online/offline status
- Connection status

### WebSocket Service
Handles:
- Connection management
- Automatic reconnection
- Event emission
- Message queuing

### Validation
Zod schemas validate:
- Message content
- Room creation
- Search queries

## Usage Flow

1. **Setup**: Wrap app with `<ChatProvider>`
2. **Fetch Rooms**: Use `useChatRooms()` hook
3. **Select Room**: Set current room via store or component
4. **View Messages**: Messages load automatically
5. **Send Messages**: Type in MessageInput component
6. **Real-time**: WebSocket handles all real-time updates

## Dependencies

See `package.example.json` for required npm packages.

## WebSocket Events

The module expects specific WebSocket events from your server. See README.md for the complete list.

## Next Steps

1. Install dependencies from `package.example.json`
2. Configure WebSocket URL (in ChatProvider)
3. Configure API URL (in chatService.ts)
4. Customize types in `types/index.ts` to match your backend
5. Update API endpoints in `services/chatService.ts`
6. Start using components in your app!

