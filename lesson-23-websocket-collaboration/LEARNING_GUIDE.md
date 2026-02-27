# Collaborative Whiteboard - Learning Guide

A comprehensive step-by-step guide to understanding real-time collaborative applications built with WebSockets.

## Table of Contents

1. [What is a Collaborative App?](#1-what-is-a-collaborative-app)
2. [State Synchronization](#2-state-synchronization)
3. [Broadcasting Changes](#3-broadcasting-changes)
4. [User Presence Indicators](#4-user-presence-indicators)
5. [Conflict Resolution Basics](#5-conflict-resolution-basics)
6. [Connection Recovery](#6-connection-recovery)
7. [Performance Considerations](#7-performance-considerations)
8. [Testing Multi-User Scenarios](#8-testing-multi-user-scenarios)

---

## 1. What is a Collaborative App?

### Definition

A **collaborative application** is software where multiple users can work together simultaneously on shared content, with changes being visible to all participants in real-time (or near-real-time).

### Examples

- **Google Docs**: Multiple users editing the same document
- **Figma**: Designers collaborating on visual designs
- **Miro/Mural**: Shared digital whiteboards
- **VS Code Live Share**: Programmers coding together
- **This Project**: Collaborative drawing whiteboard

### Key Characteristics

1. **Shared State**: All users see the same content
2. **Real-time Updates**: Changes appear within milliseconds
3. **User Awareness**: You know who else is working
4. **Persistent State**: Content doesn't disappear when users leave
5. **Consistent Views**: All clients eventually show the same state

### The Whiteboard Example

```
User A (Browser Tab 1)     User B (Browser Tab 2)
        ↓                            ↓
     [Draw Line]                [Draw Circle]
        ↓                            ↓
   Send to Server ←────────→ Send to Server
        ↑                            ↑
 Receive Updates      Receive Updates
        ↓                            ↓
  Canvas shows:         Canvas shows:
  - User A's line       - User A's line
  - User B's circle     - User B's circle
```

### Why is Real-time Important?

**Without real-time collaboration:**
- User A draws, takes a screenshot to share
- User B downloads screenshot, imports it, edits it
- User A gets version 2, imports it again
- Chaos! Multiple versions, lost changes

**With real-time collaboration:**
- User A draws → appears on User B's screen instantly
- User B draws → appears on User A's screen instantly
- Single source of truth on the server
- No version conflicts

---

## 2. State Synchronization

### What is State?

**State** is the current condition of your application. For the whiteboard:

```javascript
State = [
  { type: 'draw', userId: 'user-1', x0: 10, y0: 20, x1: 50, y1: 60, color: '#FF0000' },
  { type: 'draw', userId: 'user-2', x0: 100, y0: 150, x1: 120, y1: 170, color: '#00FF00' },
  { type: 'draw', userId: 'user-1', x0: 50, y0: 60, x1: 80, y1: 100, color: '#FF0000' },
  // ... more operations
]
```

### Server-Side State Storage

The server maintains the **authoritative state** - the single source of truth:

```javascript
// In server.js
const drawingState = new DrawingState();

// DrawingState internally stores all operations
class DrawingState {
  operations = [];  // This is the state

  addOperation(operation) {
    this.operations.push(operation);  // State grows
  }

  getAllOperations() {
    return [...this.operations];  // Give copy of current state
  }
}
```

### Why Store Operations, Not the Final Image?

**Wrong approach: Store the final image**
```javascript
state = { image: <canvas bitmap> }
```
Problems:
- Can't tell user A drew that line
- Can't replay history
- Large file sizes

**Right approach: Store operations**
```javascript
state = [
  { type: 'draw', userId: 'A', x0: 10, y0: 20, ... },
  { type: 'draw', userId: 'B', x0: 50, y0: 60, ... },
]
```
Benefits:
- Compact representation
- Can replay history
- Can identify contributions
- Can implement undo/redo

### Synchronization Flow Diagram

```
[New Client Joins]
        ↓
[Server receives connection]
        ↓
[Server gets state: getAllOperations()]
  ↓
  State: [
    { type: 'draw', userId: 'user-1', ... },
    { type: 'draw', userId: 'user-2', ... }
  ]
        ↓
[Server sends "welcome" message with state]
        ↓
[Client receives state]
        ↓
[Client replays all operations]
   Loops through each operation:
   - If type='draw': draw a line
   - If type='clear': clear canvas
        ↓
[Client canvas now matches everyone else]
        ↓
[Client ready to accept new operations]
```

### Code Example: Synchronizing New Clients

```javascript
// Server code (server.js)
wss.on('connection', (ws) => {
  const clientId = `user-${++clientCounter}`;

  // Send complete state to the new client
  ws.send(JSON.stringify({
    type: 'welcome',
    clientId: clientId,
    color: userColor,
    currentState: drawingState.getAllOperations()  // ← All operations sent here
  }));
});
```

```javascript
// Client code (pseudo-code)
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);

  if (message.type === 'welcome') {
    // Replay all operations
    message.currentState.forEach(operation => {
      if (operation.type === 'draw') {
        drawLineOnCanvas(operation);
      } else if (operation.type === 'clear') {
        clearCanvas();
      }
    });
  }
};
```

### Key Principle: Eventual Consistency

All clients will eventually show the same state because:
1. They all receive the same initial state
2. They all receive the same operations in the same order
3. Drawing operations are deterministic (same input = same output)

---

## 3. Broadcasting Changes

### What is Broadcasting?

**Broadcasting** means sending a message from one client to many other clients through the server:

```
Client A (User 1)
  ↓ sends "I drew a line"
  ↓
Server
  ↓ relays to all except Client A
  ├→ Client B (User 2) receives message
  ├→ Client C (User 3) receives message
  └→ Client D (User 4) receives message
```

### Why Exclude the Sender?

When User A draws a line:

1. Client A draws on their canvas **immediately** (local feedback)
2. Client A sends operation to server
3. Server should NOT send it back to Client A (they already have it)
4. Server sends to Client B, C, D

```javascript
// Server code
ws.on('message', (data) => {
  const message = JSON.parse(data);

  if (message.type === 'draw') {
    drawingState.addOperation(message);

    // Broadcast to all EXCEPT this client (ws)
    broadcast(message, ws);  // ← ws is excluded
  }
});

function broadcast(message, exclude) {
  clients.forEach((client) => {
    if (exclude && client === exclude) {
      return;  // Skip the excluded client
    }

    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}
```

### Broadcasting Flow with Multiple Clients

```
┌─────────────────────────────────────────────────────────────┐
│  Initial State (All canvases empty)                         │
│  User A, User B, User C connected to server                │
└─────────────────────────────────────────────────────────────┘

Step 1: User A draws a red line
┌──────────────────┐
│ User A Canvas    │ → Draws line locally + sends to server
│ [Red line]       │
└──────────────────┘

Step 2: Server receives operation from User A
┌─────────────────────────────────────┐
│ Server State                        │
│ [operation: red line from user A]   │ ← Stored for future clients
└─────────────────────────────────────┘

Step 3: Server broadcasts to User B and C (NOT back to A)
         ↙                     ↘
┌──────────────────┐    ┌──────────────────┐
│ User B Canvas    │    │ User C Canvas    │
│ [Red line]       │    │ [Red line]       │
└──────────────────┘    └──────────────────┘

Step 4: User B draws a blue circle
┌──────────────────┐
│ User B Canvas    │ → Draws circle locally + sends to server
│ [Red line]       │
│ [Blue circle]    │   (Blue circle not received from server yet)
└──────────────────┘

Step 5: Server receives operation from User B, broadcasts to A & C
         ↙                     ↘
┌──────────────────┐    ┌──────────────────┐
│ User A Canvas    │    │ User C Canvas    │
│ [Red line]       │    │ [Red line]       │
│ [Blue circle]    │    │ [Blue circle]    │
└──────────────────┘    └──────────────────┘

Final State: All users see the same canvas
```

### Message Flow Diagram

```
┌──────────────┐
│  User A      │ sends draw operation
└──────┬───────┘
       │
       ├─→ Draw locally (instant visual feedback)
       │
       ├─→ Send to server
       │
       ▼
┌──────────────────────────────┐
│      Server                  │
│  1. Receive message          │
│  2. Add to state             │
│  3. Broadcast to:            │
│     ├─ User B ✓              │
│     ├─ User C ✓              │
│     └─ User A ✗ (excluded)   │
└──────────────────────────────┘
       │
       ├─→ to User B
       │
       └─→ to User C

Users B & C receive operation and draw it on their canvas
```

### Real Bandwidth Comparison

**Without smart broadcasting (send to all including sender):**
```
Operation: 150 bytes
Clients: 100 connected
Wasted bandwidth: 150 bytes × 1 unnecessary send = 150 bytes per draw
At 10 draws/second: 1.5 KB/sec wasted
```

**With smart broadcasting (exclude sender):**
```
Operation: 150 bytes
Clients: 100 connected
Saved bandwidth: 150 bytes
```

Not huge in this example, but significant with thousands of clients!

### Network Connection States

When broadcasting, the server checks if the client is ready:

```javascript
if (client.readyState === WebSocket.OPEN) {
  client.send(JSON.stringify(message));
}
```

WebSocket states:
- `CONNECTING (0)`: Connection being established
- `OPEN (1)`: Connection is open
- `CLOSING (2)`: Connection being closed
- `CLOSED (3)`: Connection is closed

**Why check?** Try to send to a closed connection = error

---

## 4. User Presence Indicators

### What is Presence?

**Presence** means knowing who is currently using the application. In the whiteboard:

- User 1 (user-1) is drawing with red color
- User 2 (user-2) is drawing with blue color
- User 3 just left

### Assigning Unique Identities

```javascript
// Server code
let clientCounter = 0;

wss.on('connection', (ws) => {
  const clientId = `user-${++clientCounter}`;
  const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', ...];
  const userColor = colors[clientCounter % colors.length];

  console.log(`${clientId} connected with color ${userColor}`);
});
```

### User Join Notification

When a new user connects:

```
New User Connects
        ↓
Server creates welcome message:
{
  type: 'welcome',
  clientId: 'user-5',
  color: '#FF00FF',
  currentState: [...]
}
        ↓
Server sends welcome to new user (Client 5)
Server broadcasts to other users:
{
  type: 'user-joined',
  clientId: 'user-5',
  color: '#FF00FF'
}
```

### What Clients Do With This Info

**New user (Client 5) receives welcome:**
```javascript
// Initialize UI
document.getElementById('userId').textContent = 'user-5';
document.getElementById('userColor').style.backgroundColor = '#FF00FF';
document.getElementById('status').textContent = 'Connected';
```

**Other users (B, C, D) receive user-joined:**
```javascript
// Update user list (if they're displaying one)
userList.push({
  id: 'user-5',
  color: '#FF00FF'
});

// Visual notification
showNotification('User 5 joined!');
```

### User Disconnect Notification

When a user leaves:

```
User Disconnects
        ↓
ws.on('close') event fires on server
        ↓
Server broadcasts:
{
  type: 'user-left',
  clientId: 'user-5'
}
        ↓
Other users update UI
```

### Presence Flow Diagram

```
Timeline of events:

Time 0:
┌─────────────────────────────────────────┐
│ Server has connections: [User 1]        │
│ User 1 is drawing with red              │
└─────────────────────────────────────────┘

Time 2 seconds:
User 2 connects
        ↓
        Server receives connection
        ↓
        Server creates clientId 'user-2'
        ↓
        Server sends to User 2:
        {
          type: 'welcome',
          clientId: 'user-2',
          color: '#00FF00'
          currentState: [User 1's red line]
        }
        ↓
        Server broadcasts to User 1:
        {
          type: 'user-joined',
          clientId: 'user-2',
          color: '#00FF00'
        }
        ↓
┌─────────────────────────────────────────┐
│ Now we have:                            │
│ - Server connections: [User 1, User 2] │
│ - Both see red line (from User 1)       │
│ - User 1 knows User 2 is here           │
└─────────────────────────────────────────┘

Time 5 seconds:
User 2 closes browser tab
        ↓
        WebSocket close event fires
        ↓
        Server broadcasts:
        {
          type: 'user-left',
          clientId: 'user-2'
        }
        ↓
        User 1 receives notification
        ↓
┌─────────────────────────────────────────┐
│ Now we have:                            │
│ - Server connections: [User 1]          │
│ - User 1 sees red line (persisted)      │
│ - User 1 knows User 2 left              │
└─────────────────────────────────────────┘
```

### Color Cycling Algorithm

```javascript
const colors = [
  '#FF0000',  // Red
  '#00FF00',  // Green
  '#0000FF',  // Blue
  '#FFFF00',  // Yellow
  '#FF00FF',  // Magenta
  '#00FFFF',  // Cyan
];

const userColor = colors[clientCounter % colors.length];
```

Why `%` (modulo)?
- clientCounter keeps growing: 1, 2, 3, 4, 5, 6, 7, 8, ...
- colors.length = 6
- Results: 1%6=1, 2%6=2, 3%6=3, 4%6=4, 5%6=5, 6%6=0, 7%6=1, ...
- Cycles through: Red, Green, Blue, Yellow, Magenta, Cyan, Red, Green, ...
- User 7 gets the same color as User 1 (red) - acceptable for demonstration

---

## 5. Conflict Resolution Basics

### What is a Conflict?

A **conflict** occurs when two users make changes that affect the same part of the document at nearly the same time:

```
User A: "I want to add a red line here"
User B: "I want to add a blue line at the same spot"

What should happen?
- Show both lines?
- Show only one?
- Which one?
```

### In the Whiteboard App

The whiteboard actually doesn't have real conflicts because:
- Drawing operations don't overwrite each other
- Each stroke is additive (drawing doesn't remove other drawings)
- Multiple users can draw overlapping lines without issue

```
User A draws red line (10,20) to (50,60)
User B draws blue line (40,50) to (80,100)

Result: Both lines appear
- Lines might overlap or cross
- Both are visible
- No conflict!
```

### Where Conflicts COULD Occur

**Clear Canvas:**
```
Almost simultaneously:
- User A clicks "Clear All"
- User B sends a new drawing operation

Which happens first?
- If clear wins: User B's drawing disappears
- If drawing wins: User B's drawing persists after clear

Solution: Timestamps!
Server processes by: if (A.timestamp < B.timestamp) process A first
```

### Conflict Resolution Strategies

#### 1. **Last Write Wins** (Simple)
```javascript
if (operationA.timestamp > operationB.timestamp) {
  // Operation A happened later, keep it
  applyOperation(operationA);
} else {
  // Operation B happened first, apply it
  applyOperation(operationB);
}
```
Problems: Could lose data

#### 2. **Operational Transformation** (Advanced)
```javascript
// Adjust operations based on other concurrent operations
// Used by Google Docs
// Complex: requires mathematical models
```

#### 3. **Server Authority** (This project's approach)
```javascript
// Server processes in order received
// Server adds timestamp
// This is the order everyone sees
```

### Timestamp-Based Ordering

```javascript
// Server adds server-time timestamp
ws.on('message', (data) => {
  const message = JSON.parse(data);

  // If client provided timestamp, keep it for reference
  if (!message.timestamp) {
    message.timestamp = Date.now();  // ← Server time
  }

  drawingState.addOperation(message);  // ← Stored in order received
});
```

Why server time?
- Server is the source of truth
- All operations ordered by server's clock
- Clients might have clock drift
- Server ordering prevents ambiguity

### Practical Example

```
Scenario: Clear Canvas Conflict

12:00:00.100 - User A sends Clear
12:00:00.110 - User B sends Draw Line (concurrent, ~10ms apart)

Server receives Clear at 12:00:00.150 (T1)
Server adds timestamp: 12:00:00.150

Server receives Draw at 12:00:00.160 (T2)
Server adds timestamp: 12:00:00.160

Server state:
[
  { type: 'clear', timestamp: 12:00:00.150 },
  { type: 'draw', timestamp: 12:00:00.160 }
]

Client applies operations in order:
1. Clear canvas
2. Draw line

Result: User B's new line appears (because it arrived after clear)
This is fair and deterministic!
```

### Key Takeaway

The whiteboard avoids most conflicts by:
1. Having additive-only operations (drawing)
2. Using server's ordering
3. Accepting overlapping drawings
4. Using timestamps for clear operations

For more complex apps (documents, spreadsheets), use Operational Transformation or CRDT (Conflict-Free Replicated Data Types).

---

## 6. Connection Recovery

### Network Interruptions Happen

```
User has WiFi, connection drops...
        ↓
WebSocket connection closes
        ↓
What to do?
- Retry connection?
- Notify user?
- Wait for user action?
```

### Current Implementation

The basic whiteboard doesn't implement automatic reconnection:

```javascript
// Current: Client just shows "Disconnected"
ws.addEventListener('close', () => {
  connectionStatus.textContent = 'Disconnected';
  connectionIndicator.classList.add('disconnected');
});
```

User must refresh page to reconnect.

### How to Implement Recovery

#### 1. **Simple Reconnect with Backoff**

```javascript
let reconnectAttempts = 0;
const maxReconnectAttempts = 5;
const baseDelay = 1000; // 1 second

function reconnect() {
  if (reconnectAttempts >= maxReconnectAttempts) {
    console.error('Max reconnection attempts reached');
    return;
  }

  reconnectAttempts++;

  // Exponential backoff: 1s, 2s, 4s, 8s, 16s
  const delay = baseDelay * Math.pow(2, reconnectAttempts - 1);

  console.log(`Reconnecting in ${delay}ms...`);

  setTimeout(() => {
    ws = new WebSocket('ws://localhost:3000');
    ws.onopen = () => {
      reconnectAttempts = 0; // Reset counter
      console.log('Reconnected!');
    };
    ws.onclose = reconnect; // Try again if disconnected
  }, delay);
}

ws.addEventListener('close', reconnect);
```

#### 2. **Buffering Outgoing Operations**

While disconnected, queue operations:

```javascript
const operationQueue = [];
let isConnected = false;

function drawLine(operation) {
  if (isConnected) {
    ws.send(JSON.stringify(operation));
  } else {
    // Buffer the operation
    operationQueue.push(operation);
    console.log('Queued operation (waiting for connection)');
  }
}

ws.addEventListener('open', () => {
  isConnected = true;

  // Flush queued operations
  while (operationQueue.length > 0) {
    const op = operationQueue.shift();
    ws.send(JSON.stringify(op));
  }
});
```

#### 3. **Catching Up on Missed Updates**

When reconnecting, client might have missed updates:

```javascript
// Client keeps track of last received operation
let lastReceivedOperationId = 0;

ws.addEventListener('message', (event) => {
  const message = JSON.parse(event.data);

  if (message.type === 'welcome') {
    // Process operations we might have missed
    const missedOps = message.currentState.filter(
      op => op.id > lastReceivedOperationId
    );

    missedOps.forEach(applyOperation);
    lastReceivedOperationId = message.currentState[message.currentState.length - 1]?.id;
  }
});
```

#### 4. **User Notification**

```javascript
ws.addEventListener('close', () => {
  connectionStatus.textContent = 'Reconnecting...';
  connectionIndicator.classList.add('reconnecting');
});

ws.addEventListener('open', () => {
  connectionStatus.textContent = 'Connected';
  connectionIndicator.classList.add('connected');
  showNotification('Connection restored!');
});
```

### Recovery Flow Diagram

```
Normal Operation
┌──────────────────────────────────────┐
│ User drawing in browser              │
│ Connected: YES                       │
│ [See red line appear immediately]    │
└──────────────────────────────────────┘

Network Interruption
        ↓
┌──────────────────────────────────────┐
│ WiFi drops!                          │
│ WebSocket closes                     │
│ Connected: NO                        │
│ Status shows: "Disconnected"         │
└──────────────────────────────────────┘

User continues drawing (queued)
        ↓
┌──────────────────────────────────────┐
│ User keeps drawing                   │
│ Operations stored in queue           │
│ [Drawing shows locally but not sent] │
└──────────────────────────────────────┘

Connection Restored
        ↓
┌──────────────────────────────────────┐
│ WebSocket reconnects to server       │
│ Connected: YES                       │
│ Flush queued operations to server    │
│ Receive missed updates from others   │
│ Status shows: "Connected"            │
└──────────────────────────────────────┘

Synchronization Complete
        ↓
┌──────────────────────────────────────┐
│ Canvas shows everything from:        │
│ - User's queued operations (now sent)│
│ - Other users' operations            │
└──────────────────────────────────────┘
```

### Implementation Checklist

- [ ] Detect connection loss (close event)
- [ ] Implement exponential backoff retry
- [ ] Queue operations while disconnected
- [ ] Flush queue when reconnected
- [ ] Request full state when reconnecting
- [ ] Update UI to show connection status
- [ ] Notify user when connection restored

---

## 7. Performance Considerations

### Bandwidth Usage

Each drawing operation message:
```javascript
{
  type: 'draw',
  userId: 'user-1',
  x0: 100,
  y0: 150,
  x1: 120,
  y1: 170,
  color: '#FF0000',
  size: 3,
  timestamp: Date.now()
}
```

Approximate size: ~150-200 bytes per operation

With 4 connected users, each drawing 5 operations/second:
```
4 users × 5 ops/sec × 200 bytes = 4,000 bytes/sec per user
= 32 kilobits/sec (manageable on most internet connections)
```

### Strategies to Reduce Bandwidth

#### 1. **Delta Compression**
Send only what changed, not entire state

#### 2. **Operation Batching**
Group multiple operations into one message

```javascript
// Without batching: Send every line segment
[draw x0=10, y0=20, x1=12, y1=22]
[draw x0=12, y0=22, x1=14, y1=24]
[draw x0=14, y0=24, x1=16, y1=26]

// With batching: Send grouped polyline
[draw multiple points: [(10,20), (12,22), (14,24), (16,26)]]
```

#### 3. **Sampling/Throttling**
Only send updates every N milliseconds

```javascript
let lastSentTime = 0;
const SEND_INTERVAL = 50; // Send max 20 times/sec

document.addEventListener('mousemove', (event) => {
  if (Date.now() - lastSentTime > SEND_INTERVAL) {
    sendToServer(currentLine);
    lastSentTime = Date.now();
  }
});
```

### Server Performance

**Storage:**
```
1 hour of drawing × 5 ops/sec × 3600 sec = 18,000 operations
18,000 operations × 200 bytes = 3.6 MB
```

Not bad! Can store hours of drawings in memory.

**Broadcasting:**
Each operation sent to (N-1) clients:
```
Send to 99 clients
Per-client JSON serialization: 10 microseconds × 99 = 990 microseconds
With 5 ops/sec: 990 microseconds × 5 = 4.95 milliseconds
```

Acceptable for reasonable client counts.

### Client Performance

**Rendering:**

```javascript
// Current approach: replay ALL operations on join
if (message.type === 'welcome') {
  message.currentState.forEach(op => {
    if (op.type === 'draw') {
      // Draw on canvas (expensive!)
      drawLine(op.x0, op.y0, op.x1, op.y1, op.color, op.size);
    }
  });
}
```

Problem: If someone has been drawing for 1 hour (18,000 operations):
- New client receives 18,000 operations
- Browser must redraw 18,000 lines
- Might take 1-2 seconds for new client

**Solutions:**

1. **Pagination:** Send operations in chunks
2. **Snapshots:** Periodically save canvas image + operations since snapshot
3. **Limits:** Keep only recent 1000 operations server-side

### Scaling to Many Users

| Users | Considerations |
|-------|---|
| 2-5 | No optimization needed |
| 5-20 | Monitor server CPU, consider operation batching |
| 20-100 | Implement sampling/throttling, pagination |
| 100+ | Use message queuing (RabbitMQ), horizontal scaling |

### Performance Checklist

- [ ] Monitor message size and frequency
- [ ] Implement sampling if needed
- [ ] Add operation limits
- [ ] Test with multiple tabs/devices
- [ ] Profile network and CPU usage
- [ ] Use browser DevTools Network tab

---

## 8. Testing Multi-User Scenarios

### Manual Testing Setup

#### Setup 1: Multiple Browser Tabs
```
1. Open http://localhost:3000 in Tab 1
2. Open http://localhost:3000 in Tab 2
3. Draw in Tab 1, see it appear in Tab 2
```

#### Setup 2: Multiple Browsers
```
1. Open http://localhost:3000 in Chrome
2. Open http://localhost:3000 in Firefox
3. Different computers can connect to http://<server-ip>:3000
```

#### Setup 3: Mobile + Desktop
```
1. Get server IP: ifconfig | grep inet
2. Open http://<server-ip>:3000 on mobile
3. Open http://localhost:3000 on desktop
4. Test drawing from both
```

### Test Scenarios

#### Scenario 1: Basic Synchronization
```
1. User 1 draws red line
2. User 2 draws blue line
Expected: Both see both lines
Success Criteria:
✓ Red line appears on both screens
✓ Blue line appears on both screens
✓ No lag/delay
```

#### Scenario 2: User Join
```
1. User 1 has drawn something
2. User 2 opens a new tab
Expected: User 2 sees what User 1 drew
Success Criteria:
✓ Same canvas on both users
✓ "User joined" message in console (optional)
```

#### Scenario 3: Concurrent Drawing
```
1. User 1 starts drawing
2. User 2 starts drawing (at the same time)
Expected: Both operations appear on both screens
Success Criteria:
✓ No operations lost
✓ Both users see both drawings
```

#### Scenario 4: Clear Canvas
```
1. Users draw various things
2. Any user clicks "Clear All"
Expected: All users' canvases clear
Success Criteria:
✓ Canvas is blank for all users
```

#### Scenario 5: Disconnect and Reconnect
```
1. User 1 draws something
2. User 2 closes browser tab completely
3. User 2 reopens http://localhost:3000
Expected: User 2 sees what User 1 drew
Success Criteria:
✓ Drawing is still there (persisted on server)
✓ User 2 sees the same canvas as before
```

### Debugging Tips

#### Check Server Logs
```
Client connected: user-1, assigned color: #FF0000
Added operation: type=draw, userId=user-1
Client disconnected: user-1
```

#### Check Browser Console
```javascript
// See WebSocket messages
ws = new WebSocket('ws://localhost:3000');
ws.onmessage = (e) => console.log('Received:', e.data);
```

#### Test Message Flow
```
1. Open Tab 1, draw something
2. Check Tab 1 output: Canvas updated locally
3. Open Tab 2
4. Tab 2 should show Tab 1's drawing
5. Draw in Tab 2, check Tab 1
```

### Automated Testing (Advanced)

```javascript
// Example: Programmatic test
async function test() {
  const ws1 = new WebSocket('ws://localhost:3000');
  const ws2 = new WebSocket('ws://localhost:3000');

  await new Promise(r => ws1.onopen = r);
  await new Promise(r => ws2.onopen = r);

  // Send from ws1
  ws1.send(JSON.stringify({
    type: 'draw',
    x0: 10, y0: 20, x1: 50, y1: 60,
    color: '#FF0000'
  }));

  // Expect ws2 to receive it
  const received = await new Promise(r => ws2.onmessage = e => r(e.data));
  console.log('Test passed:', received.includes('draw'));
}
```

### Performance Testing

#### Check Bandwidth
1. Open DevTools → Network tab
2. Start drawing
3. Watch WebSocket messages
4. Right-click → Copy as cURL to see message size

#### Check Latency
1. Open DevTools → Console
2. Add timestamps to messages
3. Calculate round-trip time:
   - Send time: `Date.now()`
   - Receive time: `Date.now()`
   - Latency = receive - send

#### Check CPU Usage
1. Open DevTools → Performance tab
2. Record while drawing
3. Look for performance bottlenecks

### Troubleshooting Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| Changes don't sync | Connection not established | Check console, restart server |
| Delay when drawing | Network latency | Normal, check latency |
| Canvas blank on join | State not sent | Check server logs |
| Can't connect | Port in use | Kill old process, restart |
| Memory leaks | Operations list grows | Implement operation limit |

---

## Summary

You now understand:

1. **What collaborative apps are** - Multiple users, shared state, real-time
2. **State synchronization** - Server authority, operation logs, replay
3. **Broadcasting** - Sending to all except sender, bandwidth savings
4. **Presence indicators** - User IDs, colors, join/leave notifications
5. **Conflict resolution** - Server ordering, timestamps, deterministic order
6. **Connection recovery** - Reconnection, queuing, state catch-up
7. **Performance** - Bandwidth, message size, scaling considerations
8. **Testing** - Multi-user scenarios, debugging, validation

Next, work through [EXERCISE.md](./EXERCISE.md) to build your practical skills!
