# Lesson 24: WebSocket Rooms & Channels

Learn how to organize WebSocket connections into **rooms** or **channels** and broadcast messages only to users in a specific room.

## Learning Objectives

By the end of this lesson, you'll understand:

1. **Room/Channel Concept** - How to logically group connected clients
2. **Room Management** - Creating, joining, and leaving rooms dynamically
3. **Selective Broadcasting** - Sending messages only to specific room members
4. **Many-to-Many Communication** - Managing multiple users in multiple rooms
5. **Scalable Architecture** - Handling growth from hundreds to thousands of connections
6. **Real-World Patterns** - Building features users expect (team chat, support channels)

## What This Demonstrates

### Rooms vs Direct Messages

In earlier lessons, we learned:
- **Broadcast**: Send message to ALL connected users
- **Direct Message**: Send message to ONE specific user

Rooms add a powerful third pattern:
- **Room/Channel Message**: Send message to a GROUP of users

### Room Isolation

Messages in Room A never reach Room B:

```
┌─────────────────────────────────────────┐
│          WebSocket Rooms                │
├─────────────────────────────────────────┤
│                                         │
│  #general          #announcements       │
│  ├─ Alice          ├─ Bob               │
│  ├─ Bob            └─ Charlie           │
│  └─ Charlie                             │
│                                         │
│  Alice sends "Hi!" only Alice and       │
│  Bob receive it. Charlie doesn't.       │
│                                         │
│  #announcements members don't see       │
│  #general messages.                     │
└─────────────────────────────────────────┘
```

## How It Works

### Architecture Overview

```
Client                 Server                 Storage
┌──────┐             ┌──────────┐          ┌─────────┐
│User A├─────────────┤          │          │ Rooms   │
│(Alice)             │ WebSocket├─────────►│{        │
└──────┘             │ Server   │          │ general:│
                     │          │          │  [Alice │
┌──────┐             │          │          │   Bob   │
│User B├─────────────┤          │          │  Carol] │
│(Bob) │             │ Router   │          │ support:│
└──────┘             │ Logic    │          │  [Bob   │
                     │          │          │   Carol]│
┌──────┐             │          │          │}        │
│User C├─────────────┤          │          └─────────┘
│(Carol)             │          │
└──────┘             │          │
                     │ Managers │
                     │ - Room   │
                     │ - Connec │
                     │   tion   │
                     └──────────┘
```

### The Room Manager

The **RoomManager** maintains:
- All existing rooms and their members
- Which users are in which rooms
- Quick lookup capabilities

```javascript
rooms = {
  'general': {
    members: Set(['Alice', 'Bob', 'Carol']),
    createdAt: timestamp,
    messageCount: 42
  },
  'support': {
    members: Set(['Bob', 'Carol']),
    createdAt: timestamp,
    messageCount: 5
  }
}

userRooms = {
  'Alice': Set(['general']),
  'Bob': Set(['general', 'support']),
  'Carol': Set(['general', 'support'])
}
```

### Message Flow

When Alice sends a message to #general:

1. Client sends: `{ type: 'msg', room: 'general', text: 'Hi!', user: 'Alice' }`
2. Server validates Alice is in 'general'
3. Server calls: `roomManager.broadcastToRoom('general', message)`
4. RoomManager gets all members: `['Alice', 'Bob', 'Carol']`
5. Server sends message to each member's WebSocket
6. Only Alice, Bob, and Carol receive it

## Use Cases

### Real-World Applications

1. **Team Chat Applications**
   - Slack channels, Discord servers
   - Organize conversation by topic/team
   - Archives and searchability per channel

2. **Support Ticket Systems**
   - Each ticket is a room
   - Customer + support agents in same room
   - Isolated conversations per ticket

3. **Gaming Lobbies**
   - Multiple games happening simultaneously
   - Players in one game don't receive updates from others
   - Efficient resource usage

4. **Live Events**
   - Different regions watch different streams
   - Live chat per event/region
   - Broadcast only to interested viewers

5. **Multiplayer Collaboration**
   - Google Docs-style collaborative editing
   - Shared whiteboards
   - Only document participants need updates

## Project Structure

```
lesson-24-websocket-rooms/
├── package.json                 # Dependencies (ws, express)
├── server.js                    # Main WebSocket server (300+ lines)
├── utils/
│   ├── roomManager.js          # Room & member management
│   └── connectionManager.js    # User connection tracking
├── public/
│   ├── index.html              # Professional room chat UI
│   ├── styles.css              # Responsive styling
│   └── rooms.js                # Client-side room logic
├── README.md                   # This file
├── LEARNING_GUIDE.md           # Step-by-step learning
└── EXERCISE.md                 # Hands-on exercises
```

## Getting Started

### Installation

```bash
cd lesson-24-websocket-rooms
npm install
```

### Running the Server

```bash
npm start
# OR
node server.js
```

You should see:
```
=== Server Running ===
WebSocket Server: ws://localhost:3000
HTTP Server: http://localhost:3000

Default rooms: general, announcements, off-topic

Ready to accept connections...
```

### Using the Application

1. **Open in Browser**: http://localhost:3000
2. **Enter Username**: Type your name (max 20 characters)
3. **Join a Room**: Click on any room in the sidebar
4. **Send Message**: Type message and press Enter or click Send
5. **See Members**: Click "Members" button to view room members
6. **Leave Room**: Click "Leave Room" button
7. **Create Room**: Use the "Create Room" form with lowercase name

## Testing Multiple Rooms

### Test Scenario 1: Basic Message Isolation

1. Open two browser windows side by side
2. Window A: Username "Alice", join #general
3. Window B: Username "Bob", join #announcements
4. Window A: Send message in #general
5. Window B: Should NOT see Alice's message
6. Window B: Join #general
7. Window B: Should now see messages from #general

### Test Scenario 2: Multiple Users in Room

1. Open 3 browser windows
2. All join #general with usernames: Alice, Bob, Carol
3. Alice sends a message
4. All 3 should see it (and see each other in Members list)
5. Bob joins #support
6. Bob sends a message in #support
7. Alice and Carol should NOT see Bob's #support message

### Test Scenario 3: Dynamic Room Creation

1. Use "Create Room" form to create "my-new-room"
2. Room appears in available rooms list
3. Join the new room
4. Room should be empty (0 members) until you join
5. Leave the room
6. If you were the only member, room is deleted

## Key Concepts Explained

### Rooms vs Broadcast

**Broadcast** (Lesson 23):
```javascript
// Send to ALL connected users
wss.clients.forEach(client => {
  client.send(message);
});
```

**Room Broadcast** (This Lesson):
```javascript
// Send only to room members
const members = roomManager.getRoomMembers('general');
members.forEach(username => {
  const ws = connectionManager.getConnection(username);
  ws.send(message);
});
```

### Dynamic Room Creation

Rooms are created automatically when the first user joins:

```javascript
addUserToRoom(roomName, username) {
  if (!this.rooms.has(roomName)) {
    this.createRoom(roomName); // Auto-create
  }
  // ... add user to room
}
```

This is memory efficient - no need to pre-create thousands of rooms.

### User State Management

Each connection must track:
- **Which user** am I? (set via `set_user` message)
- **Which rooms** am I in? (managed by RoomManager)
- **Current focus** - which room am I viewing? (client-side state)

## Message Protocol

All communication uses JSON:

```javascript
// Client → Server

// User authentication
{ type: 'set_user', user: 'alice' }

// Room operations
{ type: 'join', room: 'general', user: 'alice' }
{ type: 'leave', room: 'general' }

// Chat
{ type: 'msg', room: 'general', text: 'hello', user: 'alice' }

// Admin
{ type: 'create_room', room: 'new-room' }
{ type: 'list_rooms' }
{ type: 'list_members', room: 'general' }

// Server → Client

// Confirmations
{ type: 'joined_room', room: 'general', members: ['alice', 'bob'] }

// New messages
{ type: 'room_message', room: 'general', user: 'alice', text: 'hello' }

// Notifications
{ type: 'member_joined', room: 'general', user: 'bob', members: [...] }
```

## Common Patterns

### Broadcasting to All in Room

```javascript
// Send to everyone in room (including sender)
roomManager.broadcastToRoomAll(roomName, message, connectionManager);

// Send to everyone except sender
roomManager.broadcastToRoom(roomName, message, senderUsername, connectionManager);
```

### Getting Room Information

```javascript
// All members of a room
const members = roomManager.getRoomMembers('general');

// All rooms a user is in
const userRooms = roomManager.getUserRooms('alice');

// All available rooms with stats
const allRooms = roomManager.getAllRooms();
// Returns: [{ name, memberCount, createdAt, messageCount }, ...]
```

### Leaving and Cleanup

```javascript
// When user disconnects, remove from all their rooms
const userRooms = roomManager.getUserRooms(username);
userRooms.forEach(roomName => {
  roomManager.removeUserFromRoom(roomName, username);
  // If room now empty, it's automatically deleted
});
```

## Performance Considerations

### Scaling with 1000s of Users

1. **Efficient Lookup**: RoomManager uses Maps for O(1) lookups
2. **Selective Broadcasting**: Only send to room members, not all clients
3. **Smart Deletion**: Empty rooms are automatically cleaned up
4. **Connection Pooling**: ConnectionManager maintains one WebSocket per user

### Memory Usage

For 10,000 users across 100 rooms:
- RoomManager maps: ~10KB
- ConnectionManager map: ~100KB
- WebSocket buffers: ~10MB (worst case)
- Total: ~10-15MB (very efficient!)

## Troubleshooting

### Room Messages Not Received

Check:
1. Are you in the room you're sending to?
2. Is the room name exactly right (including case)?
3. Are other users in the same room?
4. Check console for error messages

### Room Not Appearing in List

Reasons:
1. You might be using wrong room name format (must match server rules)
2. Room is only added to list when first user joins
3. Room is deleted when last user leaves

### Members List Empty

Possible causes:
1. You might be the only one in the room
2. Check connection status (green indicator at top)
3. Try leaving and rejoining the room

## Next Steps

1. **Read LEARNING_GUIDE.md** - Deep dive into each concept
2. **Complete EXERCISE.md** - Build your understanding with hands-on tasks
3. **Extend the Project** - Add features like:
   - Room permissions (read-only channels)
   - Message history persistence
   - Room descriptions and avatars
   - Private rooms with invitations

## Additional Resources

- **WebSocket School**: https://www.websocketschool.com/
- **MDN WebSocket API**: https://developer.mozilla.org/en-US/docs/Web/API/WebSocket
- **Socket.io** (WebSocket library with built-in rooms): https://socket.io/
- **Slack API**: https://api.slack.com/ (real-world room example)

## Summary

In this lesson you learned:

✅ How to organize users into logical rooms/channels
✅ How to broadcast messages only to specific groups
✅ How to manage dynamic room creation and deletion
✅ How to implement efficient room lookup and member management
✅ Real-world patterns used by modern chat applications

You now have the foundation to build scalable, multi-room chat systems!
