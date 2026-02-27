# Collaborative Whiteboard - Exercises

Progressive hands-on exercises to master WebSocket collaboration concepts. Each exercise builds on previous knowledge and includes complete, working solutions.

## Before You Start

1. Make sure the server is running: `npm start`
2. Open http://localhost:3000 in your browser
3. Have a code editor open
4. Have the browser console open: F12 → Console tab

## Exercise 1: Easy - Display Shared User List

### Objective

Create a real-time user list showing all currently connected users with their assigned colors.

### What You'll Learn

- Handling `user-joined` and `user-left` messages
- Maintaining client-side user state
- DOM manipulation with dynamic content

### Requirements

1. Create a user list display in the UI
2. Show user ID and their color
3. Update list when users join/leave
4. Display count of active users

### Getting Started

#### Step 1: Update the HTML (public/index.html)

Add a user list section to the sidebar. Find the "Your Info" section and add after it:

```html
<!-- User List Section (Add after "Your Info" div) -->
<div class="tool-group">
    <h3>Active Users</h3>
    <div id="userList" class="user-list">
        <p class="no-users">No other users online</p>
    </div>
    <p id="userCount" class="user-count">Users: 0</p>
</div>
```

#### Step 2: Add CSS Styling (public/styles.css)

Add at the end of the file:

```css
/* User List */
.user-list {
    background: #f9f9f9;
    padding: 12px;
    border-radius: 4px;
    font-size: 0.85em;
    max-height: 200px;
    overflow-y: auto;
}

.user-item {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px;
    margin-bottom: 6px;
    background: white;
    border-radius: 3px;
    border-left: 3px solid;
}

.user-item::before {
    content: '';
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: inherit;
}

.user-item-id {
    flex: 1;
    font-family: 'Courier New', monospace;
    font-size: 0.8em;
}

.user-count {
    font-size: 0.8em;
    color: #667eea;
    font-weight: 600;
    margin-top: 8px;
}

.no-users {
    color: #999;
    font-style: italic;
    padding: 8px;
}
```

#### Step 3: Create client-side JavaScript logic

Create a new file `public/whiteboard.js`:

```javascript
/**
 * Collaborative Whiteboard Client
 */

// WebSocket connection
let ws;
let clientId;
let userColor;

// Track connected users
const connectedUsers = new Map();  // userId → { color }

// DOM elements
const userList = document.getElementById('userList');
const userCount = document.getElementById('userCount');
const userId = document.getElementById('userId');
const userColorDisplay = document.getElementById('userColor');
const status = document.getElementById('status');
const connectionIndicator = document.getElementById('connectionIndicator');

/**
 * Initialize WebSocket connection
 */
function initWebSocket() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${protocol}//${window.location.host}`);

    ws.addEventListener('open', () => {
        console.log('Connected to server');
        updateConnectionStatus('connected');
    });

    ws.addEventListener('message', (event) => {
        const message = JSON.parse(event.data);
        handleMessage(message);
    });

    ws.addEventListener('close', () => {
        console.log('Disconnected from server');
        updateConnectionStatus('disconnected');
    });

    ws.addEventListener('error', (error) => {
        console.error('WebSocket error:', error);
        updateConnectionStatus('disconnected');
    });
}

/**
 * Handle incoming messages from server
 */
function handleMessage(message) {
    console.log('Received:', message.type);

    if (message.type === 'welcome') {
        handleWelcome(message);
    } else if (message.type === 'user-joined') {
        handleUserJoined(message);
    } else if (message.type === 'user-left') {
        handleUserLeft(message);
    } else if (message.type === 'draw') {
        handleDraw(message);
    } else if (message.type === 'clear') {
        handleClear(message);
    }
}

/**
 * Handle welcome message from server
 */
function handleWelcome(message) {
    clientId = message.clientId;
    userColor = message.color;

    // Update UI with client info
    userId.textContent = clientId;
    userColorDisplay.style.backgroundColor = userColor;
    status.textContent = 'Connected';

    // Replay any existing drawings
    if (message.currentState && message.currentState.length > 0) {
        console.log(`Replaying ${message.currentState.length} operations...`);
        message.currentState.forEach((operation) => {
            if (operation.type === 'draw') {
                handleDraw(operation);
            } else if (operation.type === 'clear') {
                handleClear(operation);
            }
        });
    }

    console.log(`You are ${clientId} with color ${userColor}`);
}

/**
 * Handle user joined notification
 */
function handleUserJoined(message) {
    const userId = message.clientId;
    const color = message.color;

    // Add to connected users
    connectedUsers.set(userId, { color });

    console.log(`User joined: ${userId} (${color})`);
    updateUserList();

    // Visual notification
    showNotification(`${userId} joined!`);
}

/**
 * Handle user left notification
 */
function handleUserLeft(message) {
    const userId = message.clientId;

    // Remove from connected users
    connectedUsers.delete(userId);

    console.log(`User left: ${userId}`);
    updateUserList();

    // Visual notification
    showNotification(`${userId} left`);
}

/**
 * Update the user list UI
 */
function updateUserList() {
    const users = Array.from(connectedUsers.entries());
    const userCount = users.length;

    // Update count display
    document.getElementById('userCount').textContent = `Users: ${userCount}`;

    // Clear and rebuild list
    userList.innerHTML = '';

    if (userCount === 0) {
        userList.innerHTML = '<p class="no-users">No other users online</p>';
        return;
    }

    // Add each user
    users.forEach(([id, data]) => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        userItem.style.borderLeftColor = data.color;
        userItem.innerHTML = `
            <span class="user-item-id">${id}</span>
        `;
        userList.appendChild(userItem);
    });
}

/**
 * Display notification to user
 */
function showNotification(message) {
    // Simple console notification (enhance with toast later)
    console.log(`📢 ${message}`);
}

/**
 * Update connection status indicator
 */
function updateConnectionStatus(status) {
    const indicator = connectionIndicator;

    indicator.classList.remove('connected', 'disconnected', 'connecting');

    switch (status) {
        case 'connected':
            indicator.classList.add('connected');
            indicator.querySelector('.indicator-text').textContent = 'Connected';
            break;
        case 'disconnected':
            indicator.classList.add('disconnected');
            indicator.querySelector('.indicator-text').textContent = 'Disconnected';
            break;
        default:
            indicator.classList.add('connecting');
            indicator.querySelector('.indicator-text').textContent = 'Connecting...';
    }
}

/**
 * Handle drawing operation
 * (Placeholder - implement in next exercise)
 */
function handleDraw(message) {
    console.log('Draw operation:', message);
    // Will implement actual canvas drawing in Exercise 2
}

/**
 * Handle clear canvas operation
 */
function handleClear(message) {
    console.log('Canvas cleared by', message.userId);
    // Will implement actual clearing in Exercise 2
}

/**
 * Initialize the application
 */
document.addEventListener('DOMContentLoaded', () => {
    initWebSocket();
});
```

#### Step 4: Test the solution

1. Save the files
2. Refresh the browser
3. Open a second tab with http://localhost:3000
4. In the first tab, you should see the second user in the "Active Users" list
5. Close the second tab - the list should update

### Solution Explanation

**Key concepts:**
- `user-joined` message tells us when someone connects
- `user-left` message tells us when someone disconnects
- We maintain a `Map` of connected users
- We rebuild the user list whenever it changes
- Color-coded items for visual identification

**Message flow:**
```
Server sends "user-joined" →
Client adds to connectedUsers Map →
updateUserList() →
DOM elements created
```

### Testing Checklist

- [ ] User list appears when second user connects
- [ ] User count updates correctly
- [ ] User color matches their drawing color
- [ ] User removed from list when they disconnect
- [ ] No errors in console

---

## Exercise 2: Medium - Sync Simple State Values

### Objective

Implement state synchronization for a shared counter that all users can increment/decrement.

### What You'll Learn

- Handling state updates from server
- Sending state changes to server
- Updating UI based on received state
- Conflict-free operations (counter increments)

### Requirements

1. Add a "Shared Counter" in the UI
2. Add increment/decrement buttons
3. All users see the same counter value
4. When one user increments, all users see it

### Getting Started

#### Step 1: Update HTML (public/index.html)

Add a new section in the sidebar after the user list:

```html
<!-- Shared Counter Section -->
<div class="tool-group">
    <h3>Shared Counter</h3>
    <div class="counter-display">
        <p id="counterValue" class="counter-value">0</p>
        <div class="counter-buttons">
            <button id="decrementBtn" class="btn btn-small">-</button>
            <button id="incrementBtn" class="btn btn-small">+</button>
        </div>
    </div>
    <p id="lastModified" class="last-modified">Modified by: -</p>
</div>
```

#### Step 2: Add CSS (public/styles.css)

Add at the end:

```css
/* Counter Display */
.counter-display {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px;
    border-radius: 4px;
    text-align: center;
    color: white;
}

.counter-value {
    font-size: 3em;
    font-weight: bold;
    margin: 10px 0;
    font-variant-numeric: tabular-nums;
}

.counter-buttons {
    display: flex;
    gap: 10px;
    margin-top: 15px;
}

.btn-small {
    flex: 1;
    padding: 8px;
    font-size: 1.2em;
    font-weight: bold;
    background: rgba(255, 255, 255, 0.3);
    color: white;
    border: 1px solid rgba(255, 255, 255, 0.5);
}

.btn-small:hover {
    background: rgba(255, 255, 255, 0.5);
}

.last-modified {
    font-size: 0.8em;
    color: #999;
    margin-top: 8px;
    text-align: center;
}
```

#### Step 3: Update JavaScript (public/whiteboard.js)

Add to the top with other variables:

```javascript
// State
let counterValue = 0;
```

Add new DOM references:

```javascript
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const counterDisplay = document.getElementById('counterValue');
const lastModified = document.getElementById('lastModified');
```

Add to `handleWelcome()` function to initialize counter from server state:

```javascript
// Initialize counter from server state
if (message.counter !== undefined) {
    counterValue = message.counter;
    updateCounterDisplay();
}
```

Add to `handleMessage()` function:

```javascript
} else if (message.type === 'counter-update') {
    handleCounterUpdate(message);
}
```

Add new functions:

```javascript
/**
 * Handle counter update from other users
 */
function handleCounterUpdate(message) {
    counterValue = message.value;
    updateCounterDisplay();

    // Show who changed it
    lastModified.textContent = `Modified by: ${message.userId}`;
    console.log(`Counter updated to ${counterValue} by ${message.userId}`);
}

/**
 * Send counter change to server
 */
function sendCounterUpdate(newValue) {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
            type: 'counter-update',
            value: newValue,
            userId: clientId
        }));
    }
}

/**
 * Update counter display in UI
 */
function updateCounterDisplay() {
    counterDisplay.textContent = counterValue;
}

/**
 * Increment counter
 */
function incrementCounter() {
    counterValue++;
    updateCounterDisplay();
    sendCounterUpdate(counterValue);
    console.log('Incremented counter to:', counterValue);
}

/**
 * Decrement counter
 */
function decrementCounter() {
    counterValue--;
    updateCounterDisplay();
    sendCounterUpdate(counterValue);
    console.log('Decremented counter to:', counterValue);
}
```

Add event listeners in `DOMContentLoaded`:

```javascript
document.addEventListener('DOMContentLoaded', () => {
    initWebSocket();

    // Counter button listeners
    incrementBtn.addEventListener('click', incrementCounter);
    decrementBtn.addEventListener('click', decrementCounter);
});
```

#### Step 4: Update Server (server.js)

Add a shared counter to the server state. Add after the initialization section:

```javascript
// Shared counter state
let sharedCounter = 0;
```

Add to the welcome message in the connection handler (find the `ws.send` with 'welcome' type):

```javascript
ws.send(JSON.stringify({
  type: 'welcome',
  clientId: clientId,
  color: userColor,
  currentState: drawingState.getAllOperations(),
  counter: sharedCounter  // ← Add this line
}));
```

Add to the `ws.on('message')` handler to process counter updates:

```javascript
} else if (message.type === 'counter-update') {
    /**
     * Handle counter update
     * Increment/decrement the counter and broadcast to all clients
     */
    sharedCounter = message.value;
    console.log(`Counter updated to ${sharedCounter} by ${message.userId}`);

    // Broadcast to all other clients
    broadcast(message, ws);

} else {
    // ... existing code ...
}
```

#### Step 5: Test the solution

1. Save all files
2. Restart the server: Press Ctrl+C, then `npm start`
3. Open http://localhost:3000 in Tab 1
4. Open http://localhost:3000 in Tab 2
5. Click INCREMENT in Tab 1
6. See the counter increase in Tab 2

### Solution Explanation

**How it works:**
1. Server maintains a `sharedCounter` variable
2. When a client increments, sends `{type: 'counter-update', value: newValue}`
3. Server updates `sharedCounter` and broadcasts to others
4. All clients receive the update and display the new value

**Key pattern:**
```
Client action → Local update (immediate) →
Send to server → Server broadcasts →
All clients receive and update
```

**Why broadcast?** Even the sender might want to confirm the value (server might have rejected it due to validation)

### Testing Checklist

- [ ] Counter displays initial value 0
- [ ] Increment button increases counter
- [ ] Decrement button decreases counter
- [ ] Second tab sees updates immediately
- [ ] "Modified by" shows who made the change
- [ ] New client sees current counter value

---

## Exercise 3: Medium-Hard - Add Presence Indicators (Who's Doing What)

### Objective

Show what each user is currently doing (idle, drawing, hovering).

### What You'll Learn

- Tracking user activity state
- Broadcasting presence updates
- Updating user list with activity status
- Throttling updates to avoid spam

### Requirements

1. Track when users are drawing vs. idle
2. Show activity status next to each user (~1-2 seconds visibility)
3. Visual indicator of active user (highlight current drawing user)
4. Auto-hide status after inactivity

### Key Implementation Points

#### Step 1: Track Drawing Activity

In `whiteboard.js`, modify the canvas event listeners:

```javascript
const canvas = document.getElementById('whiteboardCanvas');

// Track if currently drawing
let isDrawing = false;
let lastActivityBroadcast = 0;
const ACTIVITY_BROADCAST_INTERVAL = 500; // Throttle to every 500ms

canvas.addEventListener('mousedown', () => {
    isDrawing = true;
    broadcastPresence('drawing');
});

canvas.addEventListener('mouseup', () => {
    isDrawing = false;
    broadcastPresence('idle');
});

canvas.addEventListener('mousemove', () => {
    // Throttle presence updates
    const now = Date.now();
    if (isDrawing && (now - lastActivityBroadcast > ACTIVITY_BROADCAST_INTERVAL)) {
        broadcastPresence('drawing');
        lastActivityBroadcast = now;
    }
});

/**
 * Broadcast presence update to server
 */
function broadcastPresence(activity) {
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
            type: 'presence-update',
            userId: clientId,
            activity: activity,  // 'idle', 'drawing', etc.
            timestamp: Date.now()
        }));
    }
}
```

#### Step 2: Store User Activity in connectedUsers

Update the user data structure:

```javascript
// Track connected users with activity
const connectedUsers = new Map();  // userId → { color, activity, lastUpdate }

// Update handleUserJoined
function handleUserJoined(message) {
    const userId = message.clientId;
    const color = message.color;

    connectedUsers.set(userId, {
        color: color,
        activity: 'idle',
        lastUpdate: Date.now()
    });

    updateUserList();
    showNotification(`${userId} joined!`);
}
```

#### Step 3: Handle Presence Updates

Add to `handleMessage()`:

```javascript
} else if (message.type === 'presence-update') {
    handlePresenceUpdate(message);
}
```

Add the handler function:

```javascript
/**
 * Handle presence update from other users
 */
function handlePresenceUpdate(message) {
    const user = connectedUsers.get(message.userId);
    if (user) {
        user.activity = message.activity;
        user.lastUpdate = message.timestamp;
        updateUserList();

        console.log(`${message.userId} is now ${message.activity}`);

        // Auto-clear activity after 2 seconds
        setTimeout(() => {
            if (user.lastUpdate === message.timestamp) {  // Only if no newer update
                user.activity = 'idle';
                updateUserList();
            }
        }, 2000);
    }
}
```

#### Step 4: Update User List Display

Modify `updateUserList()` to show activity:

```javascript
/**
 * Update the user list UI with activity indicators
 */
function updateUserList() {
    const users = Array.from(connectedUsers.entries());
    const userCount = users.length;

    document.getElementById('userCount').textContent = `Users: ${userCount}`;

    userList.innerHTML = '';

    if (userCount === 0) {
        userList.innerHTML = '<p class="no-users">No other users online</p>';
        return;
    }

    users.forEach(([id, data]) => {
        const userItem = document.createElement('div');
        userItem.className = 'user-item';
        if (data.activity === 'drawing') {
            userItem.classList.add('active');
        }
        userItem.style.borderLeftColor = data.color;

        const activityIcon = data.activity === 'drawing' ? '✏️' : '⏸️';
        const activityText = data.activity === 'drawing' ? 'Drawing' : 'Idle';

        userItem.innerHTML = `
            <span class="activity-indicator">${activityIcon}</span>
            <span class="user-item-id">${id}</span>
            <span class="activity-text">${activityText}</span>
        `;
        userList.appendChild(userItem);
    });
}
```

#### Step 5: Add CSS for Activity Indicators

Add to `styles.css`:

```css
.activity-indicator {
    font-size: 0.9em;
    min-width: 16px;
}

.activity-text {
    font-size: 0.75em;
    color: #999;
    margin-left: auto;
}

.user-item.active {
    background: #f0f4ff;
    font-weight: 600;
}

.user-item.active .activity-text {
    color: #667eea;
}
```

#### Step 6: Update Server (server.js)

Add to message handler:

```javascript
} else if (message.type === 'presence-update') {
    /**
     * Broadcast presence updates to all clients
     * This lets everyone know who's currently drawing
     */
    console.log(`${message.userId} is ${message.activity}`);

    // Broadcast to all except sender
    broadcast(message, ws);

} else {
    // ... existing code ...
}
```

### Solution Explanation

**How presence tracking works:**
1. User moves mouse/draws → Canvas event fires
2. Event sends `presence-update` to server
3. Server broadcasts to other clients
4. Other clients see activity indicator update
5. After 2 seconds of inactivity, status returns to "idle"

**Why throttle?**
- Without throttling: Every mousemove triggers broadcast = tons of messages
- With throttling: Only broadcast every 500ms = efficient
- Still responsive and shows real-time activity

**Presence states:**
- `idle` (⏸️): User not currently drawing
- `drawing` (✏️): User actively drawing

### Testing Checklist

- [ ] Drawing user shows ✏️ indicator
- [ ] Idle users show ⏸️ indicator
- [ ] Activity updates across all tabs in real-time
- [ ] Activity clears after 2 seconds of no drawing
- [ ] User list highlights when drawing

---

## Exercise 4: Hard - Build Collaborative Todo/Note App

### Objective

Create a full collaborative note-taking application with real-time state synchronization, conflict handling, and persistence.

### What You'll Learn

- Complex state management
- Operation replay and reconstruction
- Handling different operation types
- Building a realistic collaborative application

### Requirements

1. Users can add/edit/delete notes
2. All changes sync in real-time
3. New users see all existing notes
4. Support concurrent editing
5. Show who last edited each note

### Architecture Overview

```
Note = {
  id: unique identifier,
  title: string,
  content: string,
  createdBy: userId,
  lastEditedBy: userId,
  lastEditedAt: timestamp,
  deleted: boolean (soft delete)
}

Operations = [
  { type: 'create-note', noteId, title, userId, timestamp },
  { type: 'edit-note', noteId, content, userId, timestamp },
  { type: 'delete-note', noteId, userId, timestamp }
]
```

### Step 1: Update HTML (public/index.html)

Replace the canvas content with a notes app:

```html
<!-- Main Content: Notes App -->
<main class="notes-container">
    <div class="notes-header">
        <h2>Collaborative Notes</h2>
        <button id="newNoteBtn" class="btn btn-new-note">+ New Note</button>
    </div>

    <div class="notes-list">
        <div id="notesList" class="notes-grid">
            <!-- Notes will be added here -->
        </div>
    </div>

    <!-- Note Editor Modal -->
    <div id="noteEditor" class="note-editor hidden">
        <div class="note-editor-content">
            <div class="note-editor-header">
                <input
                    type="text"
                    id="noteTitle"
                    class="note-title-input"
                    placeholder="Note title..."
                />
                <button id="closeEditor" class="btn-close">✕</button>
            </div>

            <textarea
                id="noteContent"
                class="note-content-input"
                placeholder="Start typing..."
            ></textarea>

            <div class="note-editor-footer">
                <div id="noteInfo"></div>
                <button id="deleteNoteBtn" class="btn btn-delete">Delete</button>
            </div>
        </div>
    </div>
</main>
```

### Step 2: Add CSS (public/styles.css)

Add extensive styling:

```css
/* Notes Container */
.notes-container {
    flex: 1;
    display: flex;
    flex-direction: column;
    background: #f8f9fa;
    overflow: hidden;
}

.notes-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 20px;
    background: white;
    border-bottom: 1px solid #ddd;
}

.notes-header h2 {
    margin: 0;
    color: #333;
}

.btn-new-note {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border: none;
    padding: 10px 20px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
}

.notes-list {
    flex: 1;
    overflow-y: auto;
    padding: 20px;
}

.notes-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 15px;
}

.note-card {
    background: white;
    border: 1px solid #ddd;
    border-radius: 4px;
    padding: 15px;
    cursor: pointer;
    transition: all 0.2s;
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

.note-card:hover {
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    transform: translateY(-2px);
}

.note-card-title {
    font-weight: 600;
    color: #333;
    margin-bottom: 8px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
}

.note-card-preview {
    font-size: 0.9em;
    color: #666;
    overflow: hidden;
    text-overflow: ellipsis;
    display: -webkit-box;
    -webkit-line-clamp: 3;
    -webkit-box-orient: vertical;
}

.note-card-meta {
    font-size: 0.75em;
    color: #999;
    margin-top: 10px;
}

.note-card.deleted {
    opacity: 0.5;
}

/* Note Editor Modal */
.note-editor {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 1000;
}

.note-editor.hidden {
    display: none;
}

.note-editor-content {
    background: white;
    border-radius: 8px;
    width: 90%;
    max-width: 700px;
    height: 80vh;
    display: flex;
    flex-direction: column;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
}

.note-editor-header {
    display: flex;
    align-items: center;
    padding: 20px;
    border-bottom: 1px solid #ddd;
    gap: 10px;
}

.note-title-input {
    flex: 1;
    font-size: 1.5em;
    font-weight: 600;
    border: none;
    outline: none;
    padding: 5px;
}

.btn-close {
    background: none;
    border: none;
    font-size: 1.5em;
    cursor: pointer;
    color: #999;
    padding: 0;
    width: 30px;
    height: 30px;
}

.note-content-input {
    flex: 1;
    padding: 20px;
    border: none;
    outline: none;
    font-family: 'Segoe UI', sans-serif;
    font-size: 1em;
    resize: none;
}

.note-editor-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 15px 20px;
    border-top: 1px solid #ddd;
    background: #f9f9f9;
}

#noteInfo {
    font-size: 0.8em;
    color: #999;
}

.btn-delete {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 8px 15px;
    border-radius: 4px;
    cursor: pointer;
    font-weight: 600;
}
```

### Step 3: Create Notes Manager (public/whiteboard.js)

Add to the top:

```javascript
/**
 * Notes Management
 */
class NotesManager {
    constructor() {
        this.notes = new Map();  // noteId → note object
        this.nextNoteId = 1;
    }

    /**
     * Create a new note
     */
    createNote(title = 'Untitled Note', userId) {
        const noteId = `note-${this.nextNoteId++}`;
        const timestamp = Date.now();

        const note = {
            id: noteId,
            title: title,
            content: '',
            createdBy: userId,
            lastEditedBy: userId,
            lastEditedAt: timestamp,
            deleted: false
        };

        this.notes.set(noteId, note);

        return {
            type: 'create-note',
            noteId: noteId,
            title: title,
            userId: userId,
            timestamp: timestamp
        };
    }

    /**
     * Edit a note
     */
    editNote(noteId, content, userId) {
        const note = this.notes.get(noteId);
        if (!note) return null;

        const timestamp = Date.now();
        note.content = content;
        note.lastEditedBy = userId;
        note.lastEditedAt = timestamp;

        return {
            type: 'edit-note',
            noteId: noteId,
            content: content,
            userId: userId,
            timestamp: timestamp
        };
    }

    /**
     * Delete a note (soft delete)
     */
    deleteNote(nodeId, userId) {
        const note = this.notes.get(noteId);
        if (!note) return null;

        const timestamp = Date.now();
        note.deleted = true;

        return {
            type: 'delete-note',
            noteId: noteId,
            userId: userId,
            timestamp: timestamp
        };
    }

    /**
     * Apply operation to local state
     */
    applyOperation(operation) {
        if (operation.type === 'create-note') {
            const note = {
                id: operation.noteId,
                title: operation.title,
                content: '',
                createdBy: operation.userId,
                lastEditedBy: operation.userId,
                lastEditedAt: operation.timestamp,
                deleted: false
            };
            this.notes.set(operation.noteId, note);

        } else if (operation.type === 'edit-note') {
            const note = this.notes.get(operation.noteId);
            if (note) {
                note.content = operation.content;
                note.lastEditedBy = operation.userId;
                note.lastEditedAt = operation.timestamp;
            }

        } else if (operation.type === 'delete-note') {
            const note = this.notes.get(operation.noteId);
            if (note) {
                note.deleted = true;
            }
        }
    }

    /**
     * Get all active notes (not deleted)
     */
    getActiveNotes() {
        return Array.from(this.notes.values()).filter(n => !n.deleted);
    }

    /**
     * Get a specific note
     */
    getNote(noteId) {
        return this.notes.get(noteId);
    }
}

const notesManager = new NotesManager();
let currentNoteId = null;
```

### Step 4: Update Message Handling

In `handleWelcome()`:

```javascript
// Replay notes operations
if (message.noteOperations) {
    message.noteOperations.forEach(op => {
        notesManager.applyOperation(op);
    });
}
renderNotes();
```

Add to `handleMessage()`:

```javascript
} else if (message.type === 'create-note' ||
           message.type === 'edit-note' ||
           message.type === 'delete-note') {
    handleNoteOperation(message);
}
```

Add handler:

```javascript
/**
 * Handle note operations from other users
 */
function handleNoteOperation(message) {
    notesManager.applyOperation(message);
    renderNotes();

    // If this note is currently open, update editor
    if (currentNoteId === message.noteId) {
        loadNoteToEditor(message.noteId);
    }

    console.log(`Note operation: ${message.type}`);
}
```

### Step 5: UI Functions

Add to `whiteboard.js`:

```javascript
// DOM elements for notes
const newNoteBtn = document.getElementById('newNoteBtn');
const notesList = document.getElementById('notesList');
const noteEditor = document.getElementById('noteEditor');
const noteTitle = document.getElementById('noteTitle');
const noteContent = document.getElementById('noteContent');
const closeEditor = document.getElementById('closeEditor');
const deleteNoteBtn = document.getElementById('deleteNoteBtn');
const noteInfo = document.getElementById('noteInfo');

/**
 * Render all notes
 */
function renderNotes() {
    const notes = notesManager.getActiveNotes();
    notesList.innerHTML = '';

    notes.forEach(note => {
        const noteCard = document.createElement('div');
        noteCard.className = 'note-card';
        if (note.deleted) noteCard.classList.add('deleted');

        const preview = note.content.substring(0, 100);
        const lastEditUser = note.lastEditedBy || note.createdBy;

        noteCard.innerHTML = `
            <div class="note-card-title">${note.title}</div>
            <div class="note-card-preview">${preview || '(empty)'}</div>
            <div class="note-card-meta">
                By: ${lastEditUser}
            </div>
        `;

        noteCard.addEventListener('click', () => {
            currentNoteId = note.id;
            loadNoteToEditor(note.id);
        });

        notesList.appendChild(noteCard);
    });
}

/**
 * Load note into editor
 */
function loadNoteToEditor(noteId) {
    const note = notesManager.getNote(noteId);
    if (!note) return;

    currentNoteId = noteId;
    noteTitle.value = note.title;
    noteContent.value = note.content;

    const lastEditUser = note.lastEditedBy || note.createdBy;
    noteInfo.textContent = `Edited by ${lastEditUser}`;

    noteEditor.classList.remove('hidden');

    // Focus content for immediate editing
    noteContent.focus();
}

/**
 * Create new note
 */
function createNewNote() {
    const operation = notesManager.createNote('Untitled Note', clientId);

    // Send to server
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(operation));
    }

    // Update UI
    renderNotes();

    // Open in editor
    loadNoteToEditor(operation.noteId);
}

/**
 * Send note edit to server
 */
function saveNote() {
    if (!currentNoteId) return;

    const content = noteContent.value;
    const operation = notesManager.editNote(currentNoteId, content, clientId);

    if (operation && ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify(operation));
    }

    renderNotes();
}

/**
 * Delete current note
 */
function deleteCurrentNote() {
    if (!currentNoteId) return;

    if (confirm('Delete this note?')) {
        const operation = notesManager.deleteNote(currentNoteId, clientId);

        if (operation && ws && ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify(operation));
        }

        closeNoteEditor();
        renderNotes();
    }
}

/**
 * Close the note editor
 */
function closeNoteEditor() {
    noteEditor.classList.add('hidden');
    currentNoteId = null;
}

/**
 * Update DOMContentLoaded
 */
document.addEventListener('DOMContentLoaded', () => {
    initWebSocket();

    // Notes app listeners
    newNoteBtn.addEventListener('click', createNewNote);
    closeEditor.addEventListener('click', closeNoteEditor);
    deleteNoteBtn.addEventListener('click', deleteCurrentNote);

    // Auto-save when content changes
    noteContent.addEventListener('input', saveNote);
    noteTitle.addEventListener('input', saveNote);

    // Counter listeners (if from Exercise 2)
    if (incrementBtn) {
        incrementBtn.addEventListener('click', incrementCounter);
        decrementBtn.addEventListener('click', decrementCounter);
    }
});
```

### Step 6: Update Server (server.js)

Add notes state:

```javascript
// Notes state
const notes Storage = new Map();
let noteOperations = [];
let nextNoteId = 1;
```

Update the welcome message to include notes:

```javascript
ws.send(JSON.stringify({
  type: 'welcome',
  clientId: clientId,
  color: userColor,
  currentState: drawingState.getAllOperations(),
  counter: sharedCounter,
  noteOperations: noteOperations  // ← Add this
}));
```

Add to message handler:

```javascript
} else if (['create-note', 'edit-note', 'delete-note'].includes(message.type)) {
    /**
     * Handle note operations
     * Store and broadcast to all clients
     */
    message.serverId = message.serverId || nextNoteId++;
    noteOperations.push(message);

    console.log(`Note operation: ${message.type} on ${message.noteId}`);

    // Broadcast to all except sender
    broadcast(message, ws);

} else {
    // ... existing code ...
}
```

### Solution Summary

This exercise demonstrates:
- **Complex state**: Multiple note objects with nested properties
- **Operation replay**: New clients rebuild full notes database
- **Concurrent editing**: Multiple users can edit different notes simultaneously
- **Soft deletes**: Deleted notes marked but operations preserved
- **Real-time sync**: Changes propagate immediately to all users

### Testing Checklist

- [ ] Create new note
- [ ] Edit note content
- [ ] See edits in second tab immediately
- [ ] New user sees all existing notes
- [ ] Delete note (soft delete works)
- [ ] Multiple users edit different notes concurrently
- [ ] Title shown in note cards
- [ ] Last editor info displayed

---

## Challenge Yourself

Try these enhancements:

1. **Collaborative editing**: Multiple users edit the same note
2. **Cursor positions**: Show where each user's cursor is
3. **Version history**: Keep edit history for undo/restore
4. **Search**: Search across all notes
5. **Tags**: Organize notes with collaborative tagging
6. **Notifications**: Show alerts for changes to your notes

---

## Success Tips

- **Start small**: Test each feature individually before combining
- **Use console.log**: Debug message flow and state changes
- **Test with multiple tabs**: Always verify multi-user behavior
- **Check network tab**: Inspect WebSocket messages in DevTools
- **Reference the LEARNING_GUIDE.md**: Review concepts as needed

---

## Now You're Ready!

You've learned:
1. Basic user presence tracking
2. Real-time state synchronization
3. Activity indicators and presence
4. Complex collaborative applications

**Next steps:**
- Experiment with your own features
- Read production WebSocket libraries
- Study Operational Transformation (OT)
- Explore CRDT (Conflict-Free Replicated Data Types)

Good luck!
