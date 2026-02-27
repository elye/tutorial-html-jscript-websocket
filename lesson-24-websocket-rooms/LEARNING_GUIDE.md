# Learning Guide: WebSocket Rooms & Channels

This guide walks you through understanding and implementing room-based messaging, one concept at a time.

## Table of Contents

1. [Step 1: Room Concept Basics](#step-1-room-concept-basics)
2. [Step 2: Finding and Joining Rooms](#step-2-finding-and-joining-rooms)
3. [Step 3: Managing Room Membership](#step-3-managing-room-membership)
4. [Step 4: Broadcasting to Specific Rooms](#step-4-broadcasting-to-specific-rooms)
5. [Step 5: Room-Aware Messaging](#step-5-room-aware-messaging)
6. [Step 6: Room List Updates](#step-6-room-list-updates)
7. [Step 7: Leaving Rooms](#step-7-leaving-rooms)
8. [Step 8: Scaling with Many Rooms/Users](#step-8-scaling-with-many-roomsusers)
9. [Common Mistakes](#common-mistakes)

---

## Step 1: Room Concept Basics

### What is a Room?

A **room** is a logical grouping of connected users. Think of it like:

- **Slack channel** - #announcements, #engineering, #random
- **Discord server** - Each server is divided into channels
- **Telegram group** - Separate conversations per group
- **Support system** - Each support ticket is a room

### The Core Idea

In simple WebSocket apps, you have two options:
1. **Broadcast** - Send to everyone
2. **Direct Message** - Send to one person

With rooms, you add:
3. **Room Message** - Send to everyone in a specific group

### Room Properties

Each room has:

```javascript
{
  name: "general",              // Unique room identifier
  members: Set(["alice", "bob"]), // Who's in this room
  createdAt: timestamp,         // When room was created
  messageCount: 42              // How many messages sent
}
```

### User-to-Room Relationship

Users can be in multiple rooms simultaneously:

```
Alice:    [general, support]
Bob:      [general, announcements, support]
Charlie:  [announcements]
```

This is different from direct messages where you have a 1-to-1 relationship.

### Room Isolation

The most important concept: **Rooms are isolated**

```
Message sent in #general:
  → Delivered to: alice, bob, (carl) ✓
  → NOT delivered to: charlie (he's in #announcements) ✗

Message sent in #announcements:
  → Delivered to: bob, charlie ✓
  → NOT delivered to: alice (she's not in it) ✗
```

---

## Step 2: Finding and Joining Rooms

### Room Discovery

When you connect to a server with rooms, you need to:

1. **Get the list of rooms**
```javascript
client.send(JSON.stringify({
  type: 'list_rooms'
}));

// Server responds with
{
  type: 'room_list_update',
  rooms: [
    { name: 'general', memberCount: 12 },
    { name: 'announcements', memberCount: 45 },
    { name: 'support', memberCount: 3 }
  ]
}
```

2. **Display room list to user**
```
Available Rooms:
├─ #general (12 members)
├─ #announcements (45 members)
└─ #support (3 members)
```

3. **Let user choose which room to join**

### Joining a Room

To join a room, send a join request:

```javascript
client.send(JSON.stringify({
  type: 'join',
  room: 'general',
  user: 'alice'
}));
```

Server processes this by:
1. Checking if user exists (they've authenticated)
2. Checking if user isn't already in that room
3. Adding user to room's member list
4. Creating room if it doesn't exist yet
5. Notifying other room members

### Server Response

When you successfully join:

```javascript
{
  type: 'joined_room',
  room: 'general',
  members: ['alice', 'bob', 'carol'],
  message: 'Joined room "general"'
}
```

Now you can send/receive messages in this room!

### Why Dynamic Room Creation?

Notice the server doesn't require rooms to exist beforehand. Instead:

**First user joins** → Room is created
**Last user leaves** → Room is deleted (automatic cleanup)

This is memory efficient - you don't need to pre-create thousands of empty rooms.

---

## Step 3: Managing Room Membership

### The RoomManager Class

This class is responsible for all room operations:

```javascript
class RoomManager {
  addUserToRoom(roomName, username)      // Add user
  removeUserFromRoom(roomName, username) // Remove user
  getRoomMembers(roomName)               // Get all members
  getUserRooms(username)                 // Get user's rooms
  isUserInRoom(roomName, username)       // Check membership
  createRoom(roomName)                   // Create room
  deleteRoom(roomName)                   // Delete room
  // ... and more
}
```

### Internal Data Structure

```javascript
// Rooms map
rooms: {
  'general': {
    name: 'general',
    members: Set(['alice', 'bob']),
    createdAt: timestamp,
    messageCount: 0
  },
  'support': {
    name: 'support',
    members: Set(['bob', 'carol']),
    createdAt: timestamp,
    messageCount: 15
  }
}

// User-to-rooms reverse index
userRooms: {
  'alice': Set(['general']),
  'bob': Set(['general', 'support']),
  'carol': Set(['support'])
}
```

### Why Two Mappings?

The two-way mapping enables:

**Forward lookup**: "Get all members of #general"
- Find room in `rooms` map
- Iterate over its members

**Reverse lookup**: "Get all rooms alice is in"
- Find alice in `userRooms` map
- Return her room set

This is much faster than searching through all rooms!

### Adding Users to Rooms

```javascript
addUserToRoom(roomName, username) {
  // Auto-create room if needed
  if (!this.rooms.has(roomName)) {
    this.createRoom(roomName);
  }

  const room = this.rooms.get(roomName);

  // Add to room
  room.members.add(username);

  // Add reverse mapping
  if (!this.userRooms.has(username)) {
    this.userRooms.set(username, new Set());
  }
  this.userRooms.get(username).add(roomName);

  return true;
}
```

### Removing Users from Rooms

```javascript
removeUserFromRoom(roomName, username) {
  const room = this.rooms.get(roomName);

  // Remove from room
  room.members.delete(username);

  // Remove reverse mapping
  this.userRooms.get(username).delete(roomName);

  // Auto-delete empty room
  if (room.members.size === 0) {
    this.deleteRoom(roomName);
  }

  return true;
}
```

### Membership Checks

```javascript
// Is alice in #general?
const inRoom = roomManager.isUserInRoom('general', 'alice');

// Get bob's rooms
const bobsRooms = roomManager.getUserRooms('bob');
// Returns: ['general', 'support']

// Get all members of #general
const members = roomManager.getRoomMembers('general');
// Returns: ['alice', 'bob', 'carol']
```

---

## Step 4: Broadcasting to Specific Rooms

### The Broadcast Problem

When alice sends a message in #general:
- *Send to:* alice, bob, carol (in #general)
- *Don't send to:* dave (in #announcements)

This is different from server-wide broadcast which sends to everyone.

### Selective Broadcasting

```javascript
broadcastToRoom(roomName, message, exceptUser = null) {
  if (!this.rooms.has(roomName)) {
    return;
  }

  const room = this.rooms.get(roomName);

  // Send to each member
  for (const member of room.members) {
    // Skip sender if specified
    if (exceptUser && member === exceptUser) {
      continue;
    }

    // Get that user's WebSocket connection
    const ws = connectionManager.getConnection(member);

    // Send message if connected
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(message));
    }
  }
}
```

### How It Works

1. **Get room's member list** - Find all users in #general
2. **For each member** - Look up their WebSocket connection
3. **Send the message** - If their connection is still open

### Example Flow

```
User Alice sends: "Hello everyone!"

Server receives:
{ type: 'msg', room: 'general', text: 'Hello everyone!', user: 'alice' }

Server processes:
1. Get members of #general → ['alice', 'bob', 'carol']
2. For alice: Skip (she's sender)
3. For bob: Get his ws → Send message
4. For carol: Get her ws → Send message

Result: Only bob and carol receive "Hello everyone!"
```

### Broadcasting to All (Including Sender)

Sometimes you want everyone, including sender, to receive:

```javascript
broadcastToRoomAll(roomName, message) {
  // Same as above, but DON'T skip sender
  return this.broadcastToRoom(roomName, message, null);
}
```

Use cases:
- System messages ("alice joined the room")
- Message delivery confirmation
- Typing indicators (inform all including sender)

---

## Step 5: Room-Aware Messaging

### Message Handler

When a user sends a message, server must:

1. **Validate user is in the room**
2. **Validate message content**
3. **Broadcast only to room members**
4. **Track message statistics**

```javascript
function handleRoomMessage(message) {
  const roomName = message.room;
  const text = message.text;
  const username = currentUser;

  // Verify user is in this room
  if (!roomManager.isUserInRoom(roomName, username)) {
    sendError('Cannot send message - not in room');
    return;
  }

  // Validate message
  if (!text || text.length === 0) {
    sendError('Message cannot be empty');
    return;
  }

  if (text.length > 500) {
    sendError('Message too long');
    return;
  }

  // Track statistics
  roomManager.incrementMessageCount(roomName);

  // Create message with metadata
  const roomMessage = {
    type: 'room_message',
    room: roomName,
    user: username,
    text: text,
    timestamp: new Date().toISOString()
  };

  // Broadcast to all room members (including sender)
  roomManager.broadcastToRoomAll(roomName, roomMessage, connectionManager);
}
```

### Client-Side Handling

The client receives messages:

```javascript
// Message received from server
{
  type: 'room_message',
  room: 'general',
  user: 'alice',
  text: 'Hello everyone!',
  timestamp: '2024-02-20T10:30:00Z'
}

// Only display if we're in that room
if (message.room === state.currentRoom) {
  addMessageToChat(message.user, message.text, message.timestamp);
}
```

### Message Types in a Room

Different types of messages you might have:

```javascript
// Regular user message
{ type: 'room_message', room: '...', user: '...', text: '...' }

// Member joined notification
{ type: 'member_joined', room: '...', user: '...', members: [...] }

// Member left notification
{ type: 'member_left', room: '...', user: '...', members: [...] }

// System announcement
{ type: 'system_message', text: '...' }
```

---

## Step 6: Room List Updates

### Why Update Room Lists?

The room list changes when:
- New room is created
- User joins room (member count changes)
- User leaves room
- Room is deleted (becomes empty)

### Sending Updated List to Users

Whenever room list changes, notify all users:

```javascript
function sendRoomListToAll() {
  const rooms = roomManager.getAllRooms();

  const message = {
    type: 'room_list_update',
    rooms: rooms,
    totalRooms: rooms.length
  };

  // Send to all connected clients
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}
```

### What's Included in Room List

```javascript
{
  type: 'room_list_update',
  rooms: [
    {
      name: 'general',
      memberCount: 12,
      createdAt: '2024-02-20T09:00:00Z',
      messageCount: 342
    },
    {
      name: 'support',
      memberCount: 3,
      createdAt: '2024-02-20T10:15:00Z',
      messageCount: 18
    }
  ],
  totalRooms: 2
}
```

### Client Updates UI with New List

```javascript
function handleRoomListUpdate(message) {
  state.rooms = message.rooms;

  // Redraw room list
  updateRoomsList();

  // Update statistics
  document.getElementById('totalRooms').textContent = message.totalRooms;
}
```

### Why Send to Everyone?

Users need to see updated room lists to:
- Know what new rooms are available
- See when member counts change
- Join newly created rooms
- Know if their room was deleted

It keeps the UI in sync with server state.

---

## Step 7: Leaving Rooms

### The Leave Process

When user leaves a room:

1. **Remove from room**
2. **Notify remaining members**
3. **Delete room if empty**
4. **Update room list for all users**

```javascript
function handleLeaveRoom(message) {
  const roomName = message.room;
  const username = currentUser;

  // Validate user is in room
  if (!roomManager.isUserInRoom(roomName, username)) {
    sendError('Not in room');
    return;
  }

  // Remove user from room
  roomManager.removeUserFromRoom(roomName, username);

  // Send confirmation to user
  ws.send(JSON.stringify({
    type: 'left_room',
    room: roomName,
    message: `Left room "${roomName}"`
  }));

  // Get remaining members
  const members = roomManager.getRoomMembers(roomName);

  if (members.length > 0) {
    // Notify remaining members
    roomManager.broadcastToRoomAll(
      roomName,
      {
        type: 'member_left',
        room: roomName,
        user: username,
        members: members
      },
      connectionManager
    );
  }
  // If no members, room is auto-deleted by removeUserFromRoom

  // Update room list for all users
  sendRoomListToAll();
}
```

### Automatic Cleanup

Notice: When last user leaves, room is automatically deleted:

```javascript
removeUserFromRoom(roomName, username) {
  // ... remove user ...

  // Check if room is now empty
  if (room.members.size === 0) {
    this.deleteRoom(roomName); // Auto-delete!
  }

  return true;
}
```

This prevents memory leaks - old empty rooms don't pile up.

### Client-Side Leave

```javascript
function leaveCurrentRoom() {
  const roomName = state.currentRoom;

  sendToServer({
    type: 'leave',
    room: roomName
  });

  // Server will respond with 'left_room' message
  // UI updates when handler processes response
}
```

### UI Updates When Leaving

```javascript
function handleLeftRoom(message) {
  const room = message.room;

  if (state.currentRoom === room) {
    // Clear current room
    state.currentRoom = null;
    state.currentRoomMembers = [];

    // Hide chat, show "no room selected"
    document.getElementById('roomChat').style.display = 'none';
    document.getElementById('noRoomSelected').style.display = 'flex';
  }

  // Update sidebar to remove from "your rooms"
  updateRoomListHighlight();
}
```

---

## Step 8: Scaling with Many Rooms/Users

### Performance Considerations

As you add more users and rooms:

**Small scale** (10 users, 5 rooms): Everything is fast
**Medium scale** (1000 users, 100 rooms): Start thinking about efficiency
**Large scale** (100K users, 10K rooms): Must optimize

### Why RoomManager is Efficient

Using Maps and Sets instead of arrays:

```javascript
// ❌ SLOW: Array search - O(n)
const isMember = room.members.includes(username); // Linear search

// ✅ FAST: Set lookup - O(1)
const isMember = room.members.has(username); // Instant lookup
```

For 100K users, this makes a huge difference!

### Lookup Efficiency

```
Operation: "Get all members of #general"
With Array: Search through array → O(n)
With Map:   Direct lookup → O(1)

Speed improvement: 100,000x faster!
```

### Memory Usage

For 10,000 users in 100 rooms:

```
RoomManager:
- rooms map: ~2KB per room × 100 = 200KB
- userRooms map: ~1KB per user × 10K = 10MB
- Total: ~10MB
- Per user: ~1KB (very efficient!)

WebSocket connections: 10K × 1MB buffer = 10MB
Total memory: ~20MB for 10,000 users
```

Compare to alternatives:
- Storing all messages: 100GB+
- Full user profiles: 5MB+
- Our approach: 20MB (very lean!)

### Broadcasting Efficiency

When broadcasting message in #general (1000 members):

```javascript
// ✅ Efficient: Only send to room members
roomManager.broadcastToRoom('general', message);
// Sends to ~1,000 connections

// ❌ Wasteful: Send to all users
wss.clients.forEach(client => client.send(message));
// Sends to ~10,000 connections (10x overhead!)
```

### Connection Manager

Keeps track of user-to-WebSocket mapping:

```javascript
// Quick lookup: O(1)
const ws = connectionManager.getConnection('alice');

// Instead of searching:
for (const client of wss.clients) {
  if (getUsername(client) === 'alice') {
    return client; // O(n)
  }
}
```

### Scaling Don'ts ❌

Don't do these as you scale:

1. **Search all clients for a username**
   - Use connectionManager instead

2. **Store full message history in memory**
   - Use a database instead

3. **Broadcast to all users**
   - Broadcast only to room members instead

4. **Pre-create rooms** for potential users
   - Create rooms dynamically

5. **Never delete empty rooms**
   - Use automatic cleanup

### Scaling Dos ✅

Do these to scale well:

1. **Use Maps/Sets for lookups** (O(1) performance)
2. **Keep only active state** in memory
3. **Archive old messages** to database
4. **Use reverse indices** for quick lookups both ways
5. **Clean up automatically** when resources become unused

---

## Common Mistakes

### Mistake 1: Broadcasting to All Instead of Room

```javascript
// ❌ WRONG: Sends to everyone
wss.clients.forEach(client => {
  client.send(JSON.stringify(message));
});

// ✅ CORRECT: Sends only to room members
roomManager.broadcastToRoom(roomName, message, connectionManager);
```

**Why this matters:**
- Leaks messages between rooms (privacy issue!)
- Wastes bandwidth (10x overhead)
- Confuses users (receiving messages from other rooms)

### Mistake 2: Not Validating Room Membership

```javascript
// ❌ WRONG: Accept message without checking
function handleMessage(message) {
  roomManager.broadcastToRoom(message.room, message);
}

// ✅ CORRECT: Verify user is in the room
function handleMessage(message) {
  if (!roomManager.isUserInRoom(message.room, currentUser)) {
    sendError('Not in that room');
    return;
  }
  roomManager.broadcastToRoom(message.room, message);
}
```

**Why this matters:**
- Prevents fake/spoofed messages
- Enforces access control
- Prevents injection attacks

### Mistake 3: Searching Arrays for Lookups

```javascript
// ❌ SLOW: O(n) for every message
const members = roomManager.getRoomMembers('general');
if (members.includes(username)) { // Linear search!
  // ...
}

// ✅ FAST: O(1) lookup
if (roomManager.isUserInRoom('general', username)) {
  // ...
}
```

**Performance impact:**
- 1,000 members: ~500 comparisons per check
- 100 messages/sec: 50,000 comparisons/sec
- Kills server at scale!

### Mistake 4: No Automatic Room Deletion

```javascript
// ❌ WRONG: Rooms pile up forever
function removeUserFromRoom(room, user) {
  room.members.delete(user);
  // Leaks memory: empty room stays in system
}

// ✅ CORRECT: Clean up empty rooms
function removeUserFromRoom(room, user) {
  room.members.delete(user);
  if (room.members.size === 0) {
    deleteRoom(room.name); // Clean up!
  }
}
```

**Impact with 1000 users:**
- Users join/leave #support ticket 30 times
- Wrong approach: 30 empty rooms pile up
- Right approach: 0 empty rooms (always clean)
- Over a year: 10,000+ dead rooms consuming memory!

### Mistake 5: Sending Room List Only Once

```javascript
// ❌ WRONG: User won't see new rooms
user.on('connect', () => {
  sendRoomListToUser(user); // Only sent once!
});

// ✅ CORRECT: Send whenever list changes
function handleJoinRoom(room, user) {
  roomManager.addUserToRoom(room, user);
  sendRoomListToAll(); // All users see update
}
```

**Why this matters:**
- User opens app, sees 5 rooms
- Another user creates #new-team-room
- Original user still sees 5 rooms (doesn't know about #new-team-room)
- Can't join rooms they don't know exist!

---

## Practice Questions

To test your understanding:

1. **Concept**: What's the difference between broadcasting and room messaging?
2. **Implementation**: How would you prevent a user from joining a room twice?
3. **Efficiency**: Why is `Set` better than `Array` for room membership?
4. **Real-world**: How would you implement a "private room" feature?
5. **Scale**: How would you handle 1 million users in 100K rooms?

---

## Next Steps

1. **Read the code** - Open `server.js` and trace through a message
2. **Run the app** - `npm start` and test with multiple browsers
3. **Do the exercises** - Complete EXERCISE.md for hands-on learning
4. **Extend it** - Add features like room permissions, message history, etc.

Good luck learning! 🚀
