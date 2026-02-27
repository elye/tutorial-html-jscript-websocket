# Exercises: WebSocket Rooms & Channels

This file contains hands-on exercises to deepen your understanding of room-based messaging. Start with Easy exercises and progress to Hard ones.

**Legend:**
- 🟢 Easy - 5-10 minutes
- 🟡 Medium - 15-30 minutes
- 🔴 Hard - 30-60 minutes
- 🚀 Bonus - Complex real-world features

---

## 🟢 Exercise 1: Join and Message a Room

**Objective**: Learn the basic flow of joining a room and sending messages.

**Instructions**:

1. Start the server: `npm start`
2. Open http://localhost:3000 in your browser
3. Enter a username (e.g., "Alice")
4. From the room list, join the **#general** room
5. You should see "You joined #general" message
6. Type a message: "Hello from the general room!"
7. Click Send

**What to observe**:

- Your message appears in the chat area
- The message is sent only to room members, not all users
- The room header shows the room name

**Questions to answer**:

1. Where does your message appear immediately? (Hint: Look at `handleRoomMessage` and `broadcastToRoomAll`)
2. If you open another browser tab and join as "Bob", will Bob see Alice's message sent before he joined? (Yes/No and why)
3. Find the code that prevents sending empty messages. What line number is it?

**Expected Output**:

```
Chat area shows:
[10:30:42] Alice
Hello from the general room!
```

---

## 🟢 Exercise 2: View Room Members

**Objective**: Understand how to get and display room members.

**Instructions**:

1. With Alice logged in and in #general, open another browser tab
2. Join as "Bob"
3. Having Bob join #general
4. Click the "Members" button in Alice's first tab
5. Observe the members panel on the right

**What to observe**:

- Members panel shows: Alice (you), Bob
- Members are updated in real-time when new users join
- Panel shows who you are with "(you)" indicator

**Hands-on Exploration**:

1. **In browser console**, get the current members:
```javascript
// What does this return?
state.currentRoomMembers
```

2. **Look at the UI code** (public/rooms.js):
   - Find `updateMembersList()` function
   - See how it displays each member's avatar initials
   - Notice how it marks current user

3. **Check room stats**:
   - Look at room header - what does "3 members" tell you?
   - Check the sidebar - how does member count update in real-time?

**Questions to answer**:

1. In `updateMembersList()`, what data structure creates each member item?
2. How does the client know to update members list? (Hint: Look for 'member_joined')
3. Why does the server send `members: [...]` array with every member event?

**Challenge**:

Add a "member status" feature:
- Show `(online)` or `(typing)` next to each member
- Hint: You'll need to send a new message type

---

## 🟢 Exercise 3: Create and Join Custom Room

**Objective**: Learn dynamic room creation.

**Instructions**:

1. Open the app with Alice logged in
2. Scroll down to "Create Room" section
3. Enter room name: `mychat` (lowercase, no spaces)
4. Click "Create"
5. You should see success message
6. New room should appear in "Available Rooms" list
7. Click the **#mychat** room to join

**What to observe**:

- New room appears in list for all users
- Member count shows as 1 after you join
- Room persists in list (with 0 members) until someone joins

**Hands-on Exploration**:

1. **Test room naming rules**:
```
Try creating:
✓ "my-chat"     (hyphens OK)
✓ "my_chat"     (underscores OK)
✗ "my chat"     (spaces not allowed)
✗ "MyChat"      (uppercase not allowed)
```

2. **Find the validation code**:
   - In `server.js`, find `handleCreateRoom`
   - What regex checks the room name?
   - Try to understand why those rules exist

3. **Toggle members panel** and see room update in real-time:
```
Chair: "How many rooms total?"
Look at sidebar stat: "Total Rooms: X"
```

**Questions to answer**:

1. When you create a room, do you join it automatically? (Look at `handleCreateRoom`)
2. If you leave the room you created, what happens to the room? Why?
3. What happens if two people try to create the same room name simultaneously?

**Challenge**:

Create a feature to "star" or favorite rooms:
1. Store favorite rooms in `state.favorites`
2. Show starred rooms at the top of the list
3. Add star/unstar button for each room

---

## 🟡 Exercise 4: Multi-Room Client (Member of Multiple Rooms)

**Objective**: Understand managing multiple room memberships simultaneously.

**Instructions**:

1. Open app as "Alice"
2. Join #general, #announcements, and #off-topic
3. Look at "Your Rooms" section - should show all 3
4. Click each room and send a test message
5. Back in #general, send: "Hello from general"
6. Switch to #announcements
7. Send: "Hello from announcements"
8. Note how messages stay separate by room

**What to observe**:

- Message input shows which room is active
- When you switch rooms, chat history changes
- Each room maintains its own message list
- "Your Rooms" section shows all rooms you're in

**Hands-on Exploration**:

1. **Trace message routing**:
```
Open Developer Tools → Network tab → WS (WebSocket)
Send a message in #general
- What data is sent?
- What response comes back?
- Who receives it?
```

2. **Follow the code path**:
```javascript
// In rooms.js, find sendMessage()
// It sends: { type: 'msg', room: '...', text: '...' }
//
// In server.js, find handleRoomMessage()
// It broadcasts to: roomManager.broadcastToRoom(roomName, ...)
//
// What does broadcastToRoom actually do?
```

3. **Test message isolation**:
```
Open second browser (as "Bob")
Bob joins #general only
Alice: In #announcements, send "Secret message"
Bob: Should NOT see it

Alice: In #general, send "Public message"
Bob: Should see it
```

**Questions to answer**:

1. Can two rooms have overlapping content? (What prevents it?)
2. When Alice switches from #announcements to #general, are old messages deleted? (Check code)
3. How does client know which messages belong to current room? (Hint: message.room field)

**Challenge**:

Implement **message history**:
1. When joining a room, request last 5 messages
2. Store messages by room: `state.messageHistory = { 'general': [...], ... }`
3. Display old messages when entering a room
4. Note: Server currently doesn't store messages, so implement in-memory storage

**Bonus Question**:

If 10,000 users each join 5 rooms, how much memory does RoomManager use?
- Users: 10,000
- Average rooms per user: 5
- Room assignments to store: `10,000 × 5 = 50,000`
- Memory per assignment: ~100 bytes
- Total: ~5MB

Can you verify this estimate by adding logging to RoomManager?

---

## 🔴 Exercise 5: Admin Features - Kick User from Room

**Objective**: Implement access control and moderation features.

**Instructions**:

1. **Extend the protocol**: Add a new message type:
```javascript
{ type: 'kick', room: 'general', targetUser: 'bob' }
```

2. **In server.js**, add handler:
```javascript
case 'kick':
  handleKickUser(message);
  break;
```

3. **Implement `handleKickUser`**:
   - Only room creator/admin can kick
   - Can't kick yourself
   - Must be in same room
   - Kicked user leaves room automatically
   - Notify other members: "bob was kicked from #general"

4. **Update client UI**:
   - Add "Kick" button next to each member (only for admin)
   - Handle server kick notification

5. **Test**:
   - Alice creates #private
   - Alice kicks Bob
   - Bob receives notification and leaves room

**Questions to answer**:

1. How would you track who created the room? (Hint: Add to room object)
2. What happens if kicked user is the last member? Does room get deleted?
3. How do you prevent users from kicking others from rooms they don't manage?

**Challenge Extensions**:

- **Ban list**: Once kicked, user can't rejoin for 10 minutes
- **Silent kick**: Kick without notifying the room (security feature)
- **Kick log**: Track who kicked whom and when

---

## 🔴 Exercise 6: Room Permissions - Read-Only Channels

**Objective**: Implement different room access levels.

**Instructions**:

1. **Extend room object** with permissions:
```javascript
{
  name: 'announcements',
  members: Set([...]),
  readOnly: true,  // New field!
  creator: 'admin'  // New field!
}
```

2. **Modify message handler** to check permissions:
```javascript
function handleRoomMessage(message) {
  const room = roomManager.getRoomInfo(message.room);

  if (room.readOnly && message.user !== room.creator) {
    sendError('This is a read-only channel');
    return;
  }

  // Continue normally
}
```

3. **Update client UI**:
   - Show "(Read-only)" indicator next to announcements room
   - Disable message input in read-only rooms
   - Show message: "Only room creator can post here"

4. **Test**:
   - Create #announcements with `readOnly: true`
   - Admin can send messages
   - Regular users cannot send (see error)
   - Regular users can still see messages

**Variations to try**:

1. **Whitelist permissions**:
   - Room has list of allowed posters
   - Others can view but not send

2. **Role-based access**:
   - Admin, Mod, Member roles
   - Different permissions per role

3. **Message moderation**:
   - Mod must approve messages before posting
   - Show "pending approval" status

---

## 🔴 Exercise 7: Performance Testing - 1000 Users Simulation

**Objective**: Test your room system at scale and identify bottlenecks.

**Instructions**:

1. **Create load testing script** - `test-load.js`:
```javascript
const WebSocket = require('ws');

async function createClients(count) {
  const clients = [];

  for (let i = 0; i < count; i++) {
    const ws = new WebSocket('ws://localhost:3000');

    ws.onopen = () => {
      ws.send(JSON.stringify({
        type: 'set_user',
        user: `user${i}`
      }));

      ws.send(JSON.stringify({
        type: 'join',
        room: 'general',
        user: `user${i}`
      }));
    };

    clients.push(ws);
  }

  return clients;
}

// Create 1000 users
createClients(1000);
```

2. **Run and monitor**:
```bash
node test-load.js
# In another terminal:
node server.js
```

3. **Observe**:
   - How long until all users connect?
   - What's memory usage? (Check with `ps`)
   - Send a message - how long until all get it?
   - When does performance degrade?

4. **Add logging to server**:
```javascript
function sendMessageBenchmark(roomName, message) {
  const start = Date.now();

  roomManager.broadcastToRoom(roomName, message);

  const elapsed = Date.now() - start;
  console.log(`Broadcast to ${roomName} took ${elapsed}ms`);
}
```

**Questions to answer**:

1. At what user count does broadcast time exceed 100ms?
2. What's the memory usage at 1000 users? 10,000?
3. What's the bottleneck - WebSocket send, user lookup, or iteration?

**Optimization Challenge**:

If benchmark shows slow broadcasts:
1. Identify the slow operation with console.time()
2. Optimize it (maybe batch sends, or async operations)
3. Re-run benchmark and compare

---

## 🚀 Bonus: Message Persistence with SQLite

**Objective**: Add message history that survives server restart.

**Instructions**:

1. **Install sqlite3**:
```bash
npm install sqlite3
```

2. **Create message storage**:
```javascript
// utils/messageStore.js
const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./messages.db');

class MessageStore {
  constructor() {
    db.run(`
      CREATE TABLE IF NOT EXISTS messages (
        id INTEGER PRIMARY KEY,
        room TEXT NOT NULL,
        user TEXT NOT NULL,
        text TEXT NOT NULL,
        timestamp DATETIME,
        FOREIGN KEY(room) REFERENCES rooms(name)
      )
    `);
  }

  saveMessage(room, user, text) {
    db.run(
      'INSERT INTO messages (room, user, text, timestamp) VALUES (?, ?, ?, ?)',
      [room, user, text, new Date().toISOString()]
    );
  }

  getMessages(room, limit = 50) {
    return new Promise((resolve, reject) => {
      db.all(
        'SELECT * FROM messages WHERE room = ? ORDER BY id DESC LIMIT ?',
        [room, limit],
        (err, rows) => {
          if (err) reject(err);
          else resolve(rows.reverse());
        }
      );
    });
  }
}

module.exports = new MessageStore();
```

3. **Use in server**:
```javascript
function handleRoomMessage(message) {
  // ... validation ...

  roomManager.broadcastToRoomAll(roomName, message);

  // Save to database
  messageStore.saveMessage(
    roomName,
    message.user,
    message.text
  );
}
```

4. **Send history on join**:
```javascript
function handleJoinRoom(message) {
  // ... add to room ...

  // Send message history
  const history = await messageStore.getMessages(roomName, 50);

  ws.send(JSON.stringify({
    type: 'message_history',
    room: roomName,
    messages: history
  }));
}
```

---

## 🚀 Bonus: Private Rooms with Invitations

**Objective**: Implement private rooms that require invitations.

**Features to implement**:

1. **Room privacy levels**:
   - Public (anyone can join)
   - Private (need invitation)
   - Password-protected (need password)

2. **Invitation protocol**:
```javascript
// Send invitation
{ type: 'invite', room: 'private-room', targetUser: 'alice' }

// Invitation notification
{ type: 'room_invitation', room: 'private-room', from: 'bob' }

// Accept invitation
{ type: 'accept_invite', room: 'private-room' }
```

3. **Store pending invitations**:
```javascript
// In RoomManager or separate class
const invitations = new Map(); // user -> Set(rooms)
```

4. **Test**:
   - Alice creates private room
   - Alice invites Bob
   - Bob sees invitation
   - Bob accepts - now in room
   - Charlie tries to join without invitation - denied

---

## 🚀 Bonus: Typing Indicators

**Objective**: Show when users are typing in a room.

**Implementation**:

1. **Client sends typing state**:
```javascript
// While typing
{ type: 'user_typing', room: 'general' }

// After stopping (on blur or timer)
{ type: 'user_stopped_typing', room: 'general' }
```

2. **Server broadcasts**:
```javascript
case 'user_typing':
  roomManager.broadcastToRoom(roomName,
    { type: 'user_typing', user: currentUser, room: roomName },
    currentUser  // Don't send to self
  );
  break;
```

3. **Client displays**:
```
Chat area shows:
[10:30 Alice] Hello
[10:31 Bob] Hi there
                          ↳ Charlie is typing...
```

**Hint**: Use debounce to avoid spamming server - only send when user pauses typing.

---

## 🚀 Bonus: Room Search

**Objective**: Implement search to find specific rooms.

**Features**:

1. **Search by name**:
   - Type "eng" → find "engineering", "engagement"
   - Case-insensitive
   - Real-time results

2. **Search by description**:
   - Each room has optional description
   - Search across descriptions too

3. **Filter by member count**:
   - Show only active rooms (>5 members)
   - Show only new rooms (<1 hour old)

4. **Suggested rooms**:
   - Based on other members' rooms
   - "Popular this week"
   - "Your team is discussing..."

---

## Self-Check Questions

Before moving on, can you answer these?

1. **Conceptual**:
   - What's the difference between room broadcast and server broadcast?
   - Why do we use Sets instead of Arrays for room members?
   - How does message isolation work?

2. **Implementation**:
   - How would you get all users in a room?
   - How would you check if a user is in a room?
   - What happens when the last user leaves a room?

3. **Real-world**:
   - How would you implement @mentions in a room?
   - How would you do room search/discovery?
   - How would you archive old messages?

4. **Advanced**:
   - How would you scale to 1 million users?
   - How would you implement end-to-end encryption?
   - How would you handle server failures?

---

## Conclusion

You've now explored room-based messaging from basic concepts to advanced features!

**What you learned**:
✅ Organizing users into rooms
✅ Broadcasting to specific groups
✅ Real-time member tracking
✅ Scaling considerations
✅ Access control and permissions
✅ Performance optimization
✅ Data persistence

**Next challenges**:
- Implement all bonus features
- Optimize code for 100K users
- Add sophisticated UI (infinite scroll, search)
- Deploy to production

Great work! 🎉
