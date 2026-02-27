# WebSocket Exercises - Practice and Challenges

This file contains 4 exercises progressing from easy to hard. Each includes the problem statement and a complete solution.

## Exercise 1: Connect and Send Messages (Easy)

### Challenge

Modify the existing client to:
1. Display an error message in the chat UI if the WebSocket connection fails
2. Show in the console when each message is successfully sent to the server

### What You Need to Do

1. In `public/client.js`, find the `ws.onerror` handler
2. Make sure it calls a function to display an error in the message area
3. In the `sendMessage()` function, add a console log when the message is sent

### Modifications to Make

**In ws.onerror handler:**
```javascript
ws.onerror = (error) => {
  console.error('WebSocket error:', error);
  logMessageToUI('Connection error! Trying to reconnect...', 'error');
};
```

**In sendMessage function:**
```javascript
ws.send(JSON.stringify(message));
console.log('✓ Message sent successfully:', message);
```

### Expected Behavior

- When the server is down, you see "Connection error!" in the chat
- Console shows "✓ Message sent successfully" for each message
- Messages appear only when fully delivered and broadcast back

### Solution Code

```javascript
// In public/client.js - Update ws.onerror
ws.onerror = (error) => {
  console.error('WebSocket error:', error);

  // Display error in UI
  logMessageToUI(
    'Connection error occurred. Attempting to reconnect...',
    'error'
  );

  updateConnectionStatus(false);
};

// In sendMessage function - Add logging
function sendMessage(text) {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    console.error('WebSocket not connected. Cannot send message.');
    logMessageToUI('Error: Not connected to server', 'error');
    return;
  }

  if (!text || text.trim().length === 0) {
    console.warn('Empty message not sent');
    return;
  }

  try {
    const message = {
      text: text.trim(),
      timestamp: new Date().toISOString()
    };

    ws.send(JSON.stringify(message));

    // Add this logging
    console.log('✓ Message sent successfully:', message);

  } catch (error) {
    console.error('Error sending message:', error);
    logMessageToUI('Failed to send message', 'error');
  }
}
```

---

## Exercise 2: Display Messages from Multiple Clients (Easy)

### Challenge

Modify the existing code to:
1. Track which client sent each message
2. Show the client ID or number with each message
3. Use different colors for messages from different clients

### What You Need to Do

1. In `public/client.js`, ensure the `clientId` from the welcome message is extracted
2. In the message display functions, show the sender's client ID
3. In `public/styles.css`, add styling to differentiate client messages

### Your Task

Currently, all user messages show the same styling. Make them visually distinct by:
- Showing client ID with each message (already done in code)
- Perhaps adding a visual indicator per client (color, avatar, etc.)

### Solution Code

The solution is already partially implemented in the provided code. Here's what makes it work:

**In public/client.js - Extract client ID from welcome message:**

```javascript
// In handleIncomingMessage function
case 'system':
  displaySystemMessage(message.message || text, timestamp);

  // Extract client ID from welcome message
  if (message.message && message.message.includes('Client #')) {
    const match = message.message.match(/Client #(\d+)/);
    if (match) {
      clientId = match[1];
      updateClientIdDisplay();
      console.log('Assigned Client ID:', clientId);
    }
  }
  break;
```

**In public/client.js - Display user messages with client ID:**

```javascript
function displayUserMessage(clientId, text, timestamp) {
  const messageEl = createMessageElement(
    `Client #${clientId}`,  // Shows client ID
    text,
    timestamp,
    'user-message'
  );
  messagesDisplay.appendChild(messageEl);
  scrollToBottom();
}
```

**Enhanced CSS in public/styles.css - Differentiate by client:**

```css
/* Add CSS variables for different clients */
.message.user-message {
  background-color: #e3f2fd;
  border-left: 4px solid #3498db;
  margin-right: 40px;
}

.message.user-message:nth-child(4n+1) {
  background-color: #e3f2fd;
  border-left-color: #3498db;
}

.message.user-message:nth-child(4n+2) {
  background-color: #f0f4e3;
  border-left-color: #2ecc71;
}

.message.user-message:nth-child(4n+3) {
  background-color: #fef3e3;
  border-left-color: #f39c12;
}

.message.user-message:nth-child(4n+4) {
  background-color: #fce4ec;
  border-left-color: #e74c3c;
}
```

### Expected Behavior

- Each message shows "Client #1", "Client #2", etc.
- Messages from different clients have slightly different background colors
- Easy to see which client sent which message
- Open multiple tabs and verify messages show correct client IDs

---

## Exercise 3: Add Usernames/Identification (Medium)

### Challenge

Extend the application to:
1. Allow users to set a username when they connect
2. Send the username with each message
3. Display username instead of (or in addition to) client ID
4. Prevent using the server without a username

### What You Need to Do

1. Add a username input field to the HTML
2. Require username before allowing messages
3. Send username with each message
4. Display username in messages instead of client ID

### Implementation Steps

**Step 1: Modify public/index.html**

Add a username section after the status section:

```html
<!-- Add after <div class="connection-info"> -->
<div class="username-section" id="usernameSection">
  <input
      type="text"
      id="usernameInput"
      class="username-input"
      placeholder="Enter your username..."
      maxlength="20">
  <button
      type="button"
      id="setUsernameBtn"
      class="set-username-btn">
      SET USERNAME
  </button>
</div>
```

**Step 2: Add CSS in public/styles.css**

```css
.username-section {
  display: flex;
  gap: 10px;
  padding: 12px 20px;
  background-color: var(--background-light);
  border-bottom: 1px solid var(--border-color);
}

.username-input {
  flex: 1;
  padding: 10px 12px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 13px;
}

.username-input:focus {
  outline: none;
  border-color: var(--primary-color);
}

.set-username-btn {
  padding: 10px 16px;
  background-color: var(--secondary-color);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
  font-weight: 600;
  transition: background-color 0.3s;
}

.set-username-btn:hover {
  background-color: #27ae60;
}

.username-section.hidden {
  display: none;
}
```

**Step 3: Modify public/client.js**

```javascript
// Add these variables at top
let username = null;
let usernameSet = false;

// Add event listener in setupEventListeners()
function setupEventListeners() {
  messageForm.addEventListener('submit', handleFormSubmit);
  messageInput.addEventListener('input', updateCharCount);

  // Add username handler
  document.getElementById('setUsernameBtn').addEventListener('click', setUsername);

  document.getElementById('usernameInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      setUsername();
    }
  });
}

// Add the setUsername function
function setUsername() {
  const input = document.getElementById('usernameInput');
  const name = input.value.trim();

  if (!name) {
    logMessageToUI('Please enter a username!', 'error');
    return;
  }

  if (name.length > 20) {
    logMessageToUI('Username is too long!', 'error');
    return;
  }

  username = name;
  usernameSet = true;

  // Hide username section
  document.getElementById('usernameSection').classList.add('hidden');

  // Send username to server
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({
      type: 'set_username',
      username: username
    }));
  }

  logMessageToUI(`Username set to: ${username}`, 'system');

  // Disable input and button
  input.disabled = true;
  document.getElementById('setUsernameBtn').disabled = true;
}

// Modify sendMessage to include username
function sendMessage(text) {
  if (!usernameSet) {
    logMessageToUI('Please set a username first!', 'error');
    return;
  }

  if (!ws || ws.readyState !== WebSocket.OPEN) {
    logMessageToUI('Error: Not connected to server', 'error');
    return;
  }

  if (!text || text.trim().length === 0) {
    return;
  }

  try {
    const message = {
      type: 'message',
      username: username,
      text: text.trim(),
      timestamp: new Date().toISOString()
    };

    ws.send(JSON.stringify(message));

  } catch (error) {
    console.error('Error sending message:', error);
    logMessageToUI('Failed to send message', 'error');
  }
}

// Update message display to show username
function displayUserMessage(clientId, text, timestamp, username) {
  const sender = username || `Client #${clientId}`;
  const messageEl = createMessageElement(
    sender,
    text,
    timestamp,
    'user-message'
  );
  messagesDisplay.appendChild(messageEl);
  scrollToBottom();
}

// Update handleIncomingMessage to pass username
case 'message':
  displayUserMessage(
    senderClientId,
    text,
    timestamp,
    message.username
  );
  break;
```

**Step 4: Modify server.js**

```javascript
// In 'connection' event handler
ws.on('connection', (ws, request) => {
  connectionCounter++;
  const clientId = connectionCounter;

  ws.clientId = clientId;
  ws.username = null;  // Will be set by client

  // ... rest of connection code

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());

      // Handle username setting
      if (message.type === 'set_username') {
        ws.username = message.username;
        console.log(`Client #${clientId} set username: ${ws.username}`);
        return;
      }

      // Handle regular messages
      if (message.type === 'message') {
        const broadcastMessage = {
          type: 'message',
          clientId: ws.clientId,
          username: ws.username || `Guest${clientId}`,
          text: message.text,
          timestamp: new Date().toLocaleTimeString()
        };

        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(broadcastMessage));
          }
        });
      }
    } catch (error) {
      console.error(`Error processing message from Client #${clientId}:`, error.message);
    }
  });
});
```

### Expected Behavior

- When you connect, a username section appears at the top
- You can't send messages until you set a username
- Username is stored and sent with each message
- Messages display "Alice" instead of "Client #1"
- Open multiple tabs, set different usernames, verify they appear in messages

---

## Exercise 4: Build a Multi-Room Chat System (Hard)

### Challenge

Build a complete channel/room system where:
1. Users can create or join different chat rooms
2. Messages are only broadcast to users in the same room
3. Room list shows available rooms and user counts
4. Users can switch between rooms
5. System shows join/leave notifications per room

### What You Need to Do

This is a significant extension. Here's the complete solution:

### Solution Code

**Step 1: Modify public/index.html**

Add a room section before the messages display:

```html
<!-- Add before .messages-section -->
<section class="rooms-section">
  <h2>Chat Rooms</h2>
  <div class="rooms-controls">
    <input
        type="text"
        id="roomInput"
        class="room-input"
        placeholder="Room name..."
        maxlength="20">
    <button id="joinRoomBtn" class="join-room-btn">Join Room</button>
  </div>
  <div class="rooms-list" id="roomsList">
    <div class="room-item default-room">
      <span class="room-name">General</span>
      <span class="room-count">0</span>
    </div>
  </div>
  <div class="current-room-display">
    Current Room: <strong id="currentRoomDisplay">Connecting...</strong>
  </div>
</section>
```

**Step 2: Add CSS in public/styles.css**

```css
.rooms-section {
  padding: 12px 20px;
  background-color: var(--background-light);
  border-bottom: 1px solid var(--border-color);
  max-height: 180px;
  overflow-y: auto;
}

.rooms-section h2 {
  font-size: 14px;
  margin-bottom: 8px;
}

.rooms-controls {
  display: flex;
  gap: 8px;
  margin-bottom: 8px;
}

.room-input {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-size: 12px;
}

.join-room-btn {
  padding: 8px 12px;
  background-color: var(--primary-color);
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
  font-weight: 600;
}

.join-room-btn:hover {
  background-color: #2980b9;
}

.rooms-list {
  display: flex;
  gap: 6px;
  margin-bottom: 8px;
  flex-wrap: wrap;
}

.room-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 10px;
  background-color: white;
  border: 1px solid var(--border-color);
  border-radius: 12px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.3s;
}

.room-item:hover {
  background-color: #f0f0f0;
}

.room-item.active {
  background-color: var(--primary-color);
  color: white;
  border-color: var(--primary-color);
}

.room-count {
  background-color: rgba(0,0,0,0.1);
  padding: 2px 6px;
  border-radius: 10px;
  font-size: 11px;
}

.current-room-display {
  font-size: 12px;
  color: var(--message-system);
}
```

**Step 3: Complete public/client.js implementation**

```javascript
// Add these variables at top
let currentRoom = 'general';
const roomUsers = new Map(); // Track users per room

// Modify the onopen handler
ws.onopen = () => {
  console.log('WebSocket connection established!');
  reconnectAttempts = 0;
  isConnected = true;
  updateConnectionStatus(true);
  enableInputControls(true);
  logMessageToUI('Connected to server!', 'system');

  // Join default room
  joinRoom('general');
};

// Add these functions
function joinRoom(roomName) {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    logMessageToUI('Not connected to server', 'error');
    return;
  }

  roomName = roomName.toLowerCase().trim();

  if (!roomName) {
    logMessageToUI('Invalid room name', 'error');
    return;
  }

  currentRoom = roomName;

  ws.send(JSON.stringify({
    type: 'join_room',
    room: roomName
  }));

  // Clear messages when joining new room
  messagesDisplay.innerHTML = '';

  // Update current room display
  document.getElementById('currentRoomDisplay').textContent = roomName;

  // Update room list styling
  document.querySelectorAll('.room-item').forEach(item => {
    item.classList.remove('active');
    if (item.textContent.toLowerCase().includes(roomName)) {
      item.classList.add('active');
    }
  });

  // Disable room input
  document.getElementById('roomInput').value = '';
}

function handleRoomMessage(message) {
  const { type, room, users, username, text, clientId, timestamp } = message;

  if (type === 'room_users') {
    updateRoomList(message.rooms);
  } else if (type === 'room_notification') {
    logMessageToUI(message.message, 'system');
  }
}

function updateRoomList(rooms) {
  const roomsList = document.getElementById('roomsList');
  roomsList.innerHTML = '';

  rooms.forEach(room => {
    const roomEl = document.createElement('div');
    roomEl.className = 'room-item';
    if (room.name === currentRoom) {
      roomEl.classList.add('active');
    }

    roomEl.innerHTML = `
      <span class="room-name">${room.name}</span>
      <span class="room-count">${room.users}</span>
    `;

    roomEl.addEventListener('click', () => joinRoom(room.name));
    roomsList.appendChild(roomEl);
  });
}

// Update setupEventListeners
function setupEventListeners() {
  messageForm.addEventListener('submit', handleFormSubmit);
  messageInput.addEventListener('input', updateCharCount);

  document.getElementById('joinRoomBtn').addEventListener('click', () => {
    const roomName = document.getElementById('roomInput').value;
    joinRoom(roomName);
  });

  document.getElementById('roomInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const roomName = document.getElementById('roomInput').value;
      joinRoom(roomName);
    }
  });
}

// Update handleIncomingMessage
function handleIncomingMessage(message) {
  const { type, clientId: senderClientId, text, timestamp } = message;

  switch (type) {
    case 'message':
      if (message.room === currentRoom) {
        displayUserMessage(senderClientId, text, timestamp, message.username);
      }
      break;

    case 'room_users':
    case 'room_notification':
      handleRoomMessage(message);
      break;

    case 'system':
      displaySystemMessage(message.message || text, timestamp);
      if (message.message && message.message.includes('Client #')) {
        const match = message.message.match(/Client #(\d+)/);
        if (match) {
          clientId = match[1];
          updateClientIdDisplay();
        }
      }
      break;

    case 'error':
      displayErrorMessage(message.message || text, timestamp);
      break;
  }
}

// Update sendMessage
function sendMessage(text) {
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    logMessageToUI('Error: Not connected to server', 'error');
    return;
  }

  if (!text || text.trim().length === 0) {
    return;
  }

  try {
    const message = {
      type: 'message',
      room: currentRoom,
      username: username || `Guest${clientId}`,
      text: text.trim(),
      timestamp: new Date().toISOString()
    };

    ws.send(JSON.stringify(message));

  } catch (error) {
    console.error('Error sending message:', error);
    logMessageToUI('Failed to send message', 'error');
  }
}
```

**Step 4: Complete server.js modification**

```javascript
// Add at top with other state variables
const rooms = new Map();  // room name -> Set of client ids
const clientRooms = new Map();  // client -> room name

// Initialization
const defaultRoom = 'general';
rooms.set(defaultRoom, new Set());

// In connection handler
wss.on('connection', (ws, request) => {
  connectionCounter++;
  const clientId = connectionCounter;
  ws.clientId = clientId;
  ws.username = `Guest${clientId}`;

  // Assign to default room
  clientRooms.set(ws.clientId, defaultRoom);
  rooms.get(defaultRoom).add(ws.clientId);

  console.log(`Client #${clientId} joined room: ${defaultRoom}`);

  sendRoomListToAll();

  ws.on('message', (data) => {
    try {
      const message = JSON.parse(data.toString());

      if (message.type === 'set_username') {
        ws.username = message.username;
      }

      else if (message.type === 'join_room') {
        const newRoom = message.room.toLowerCase();
        const oldRoom = clientRooms.get(ws.clientId);

        // Create room if doesn't exist
        if (!rooms.has(newRoom)) {
          rooms.set(newRoom, new Set());
        }

        // Leave old room
        if (oldRoom && rooms.has(oldRoom)) {
          rooms.get(oldRoom).delete(ws.clientId);

          broadcastToRoom(oldRoom, {
            type: 'room_notification',
            room: oldRoom,
            message: `${ws.username} left the room`
          });
        }

        // Join new room
        clientRooms.set(ws.clientId, newRoom);
        rooms.get(newRoom).add(ws.clientId);

        broadcastToRoom(newRoom, {
          type: 'room_notification',
          room: newRoom,
          message: `${ws.username} joined the room`
        });

        sendRoomListToAll();
      }

      else if (message.type === 'message') {
        const room = clientRooms.get(ws.clientId);
        const broadcastMessage = {
          type: 'message',
          room: room,
          clientId: ws.clientId,
          username: ws.username,
          text: message.text,
          timestamp: new Date().toLocaleTimeString()
        };

        broadcastToRoom(room, broadcastMessage);
      }

    } catch (error) {
      console.error(`Error from Client #${clientId}:`, error.message);
    }
  });

  ws.on('close', () => {
    const room = clientRooms.get(ws.clientId);

    if (room && rooms.has(room)) {
      rooms.get(room).delete(ws.clientId);

      broadcastToRoom(room, {
        type: 'room_notification',
        room: room,
        message: `${ws.username} left the room`
      });
    }

    clientRooms.delete(ws.clientId);
    sendRoomListToAll();
  });
});

// Helper functions
function broadcastToRoom(roomName, message) {
  if (!rooms.has(roomName)) return;

  const roomClients = rooms.get(roomName);

  wss.clients.forEach((client) => {
    const clientRoom = clientRooms.get(client.clientId);
    if (clientRoom === roomName && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

function sendRoomListToAll() {
  const roomsList = Array.from(rooms.entries()).map(([name, clients]) => ({
    name: name,
    users: clients.size
  }));

  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        type: 'room_users',
        rooms: roomsList
      }));
    }
  });
}
```

### Expected Behavior

- When connecting, you're placed in "general" room
- Room list shows all active rooms with user counts
- Click a room to switch to it
- Create new rooms by typing a name and clicking "Join Room"
- Messages only appear for users in that room
- See notifications when users join/leave your room
- Switch between rooms and chat independently

### Testing

1. Open 3 browser tabs
2. In Tab 1 & 2: Join room "random"
3. In Tab 3: Stay in "general"
4. Tab 1 & 2 send messages - Tab 3 doesn't see them
5. Have Tab 3 join "random" - now Tab 3 sees all messages
6. Create new rooms: "gaming", "work", etc.
7. Watch room user counts update in real-time

---

## Summary of Exercises

| Exercise | Skills | Difficulty |
|----------|--------|-----------|
| 1 | Event handling, error display, logging | Easy |
| 2 | Client tracking, message metadata | Easy |
| 3 | State management, UI forms, protocol extension | Medium |
| 4 | Complex state, room management, broadcasting logic | Hard |

---

## What You've Learned

- Building WebSocket applications from scratch
- Handling connections and messages
- Managing multiple clients and state
- Broadcasting and targeted messaging
- Creating feature-rich real-time applications

Great job! You're now ready to build production WebSocket applications!
