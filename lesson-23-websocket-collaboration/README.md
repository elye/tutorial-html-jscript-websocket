# Collaborative Whiteboard with WebSockets

A real-time collaborative drawing application that demonstrates core concepts of multi-user synchronization using WebSockets. Multiple users can connect simultaneously and see each other's drawings update in real-time.

## Learning Objectives

By completing this lesson, you will learn:

1. **WebSocket Event Handling** - Understand how to handle WebSocket connection, message, and disconnection events on both client and server sides
2. **State Synchronization** - Learn how to maintain a shared application state and keep all clients synchronized with the authoritative server state
3. **Broadcasting Changes** - Master the pattern of broadcasting events to connected clients, including selective broadcasting (excluding the sender)
4. **User Presence Indicators** - Implement systems to track active users and notify all clients when users join or leave
5. **Connection Management** - Handle user identification, unique IDs, visual indicators, and graceful disconnection handling
6. **Real-time Application Architecture** - Design applications where client-side local changes must be immediately reflected across all connected instances

## What You'll Learn

### Core Concepts Covered

**State Synchronization**
- Server-side storage of application state (drawing operations)
- Sending complete state to newly connected clients
- Broadcasting incremental changes to all users
- Replaying state history to reconstruct the current view

**Broadcasting Changes**
- Patterns for sending messages to all clients
- Selective broadcasting (excluding sender)
- Message formatting and serialization
- Handling multiple message types

**User Presence Indicators**
- Assigning unique user IDs to clients
- Color coding for visual identification
- Connection status tracking (connecting, connected, disconnected)
- User join/leave notifications
- Displaying active user information

**Real-time Updates**
- Immediate propagation of changes to all users
- Handling concurrent edits from multiple users
- Maintaining consistency across clients
- Performance considerations with multiple connections

**Connection Management**
- graceful shutdown and connection cleanup
- Error handling for malformed messages
- Connection state monitoring
- Client tracking and lifecycle management

## Project Structure

```
lesson-23-websocket-collaboration/
├── server.js              # Main WebSocket server
├── public/
│   ├── index.html         # Client HTML interface
│   ├── styles.css         # Styling for the UI
│   └── whiteboard.js      # Client-side drawing and WebSocket logic
├── utils/
│   └── drawingState.js    # Server-side state management
├── package.json           # Project dependencies
├── README.md              # This file
├── LEARNING_GUIDE.md      # Detailed step-by-step guide
└── EXERCISE.md            # Progressive exercises with solutions
```

## How to Run

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the server**
   ```bash
   npm start
   ```

3. **Open in browser**
   - Primary tab: http://localhost:3000
   - Create another tab/window with the same URL for collaboration testing

4. **Draw and test**
   - Use the toolbar to select tools, colors, and brush sizes
   - Click and drag on the canvas to draw
   - Open multiple tabs/windows to see real-time synchronization
   - Click "Clear All" to clear the canvas for all users

### Stopping the Server

Press `Ctrl+C` in your terminal to gracefully shut down the server and close all connections.

## Key Architecture Components

### Server (server.js)

**ExpressJS Server**: Serves the static HTML, CSS, and JavaScript files to clients.

**WebSocket Server**: Manages real-time connections and message routing.

**Connection Handler**: When a new user connects:
- Assigns a unique user ID
- Assigns a unique color for visual identification
- Sends the complete drawing history so they see the current state
- Notifies other users that a new person joined

**Broadcast Function**: Sends messages to all connected clients, with optional exclusion of the sender.

**Message Processing**: Handles different message types:
- `draw`: Record and broadcast drawing operations
- `clear`: Clear the canvas for all users
- `user-joined`/`user-left`: Track user presence

**Message Format**
```javascript
{
  type: 'draw',
  userId: 'user-1',
  x0: 100,      // Starting x coordinate
  y0: 150,      // Starting y coordinate
  x1: 120,      // Ending x coordinate
  y1: 170,      // Ending y coordinate
  color: '#FF0000',
  size: 3,
  timestamp: 1614556800000
}
```

### DrawingState (utils/drawingState.js)

Manages the authoritative drawing state on the server:
- Stores all drawing operations in an array
- Provides methods to add operations, clear canvas, and retrieve state
- Ensures data integrity through defensive copying

Key methods:
- `addOperation()`: Add a new drawing operation
- `clearCanvas()`: Record a clear-all event
- `getAllOperations()`: Get complete drawing history
- `reset()`: Reset the entire state

### Client Interface (public/index.html & styles.css)

**Toolbar**: Drawing tools, color picker, brush size, user info, and action buttons

**Canvas**: HTML5 Canvas element for drawing

**Connection Indicator**: Visual status of WebSocket connection

**User Information**: Display current user ID and assigned color

## Understanding the Flow

### When a user connects

1. Client establishes WebSocket connection
2. Server assigns unique ID and color
3. Server sends complete drawing history
4. Client replays all operations to show current canvas state
5. Server broadcasts "user-joined" to other clients

### When a user draws

1. Client detects mouse movement on canvas
2. Client draws locally for immediate visual feedback
3. Client sends drawing operation to server
4. Server adds operation to state and broadcasts to OTHER clients
5. Remote clients receive operation and draw it on their canvas

### When a user clears

1. Client sends "clear" message to server
2. Server records clear operation and broadcasts to other clients
3. All clients clear their canvas

### When a user disconnects

1. Client connection closes
2. Server removes client from tracking
3. Server notifies remaining clients with "user-left" message
4. Remaining clients can update user list

## Message Types

| Type | Direction | Purpose | Payload |
|------|-----------|---------|---------|
| `welcome` | Server → Client | Initial connection response | clientId, color, currentState |
| `draw` | Both | Drawing operation | userId, x0, y0, x1, y1, color, size, timestamp |
| `clear` | Both | Clear canvas | userId, timestamp |
| `user-joined` | Server → Client | New user connected | clientId, color |
| `user-left` | Server → Client | User disconnected | clientId |

## Common Patterns

### Broadcasting to All Except Sender
```javascript
broadcast(message, ws);  // ws is the sender to exclude
```

### State Reconstruction
When a client joins, receive all past operations and replay them:
```javascript
ws.send(JSON.stringify({
  type: 'welcome',
  currentState: drawingState.getAllOperations()
}));
```

### Unique Identification
```javascript
const clientId = `user-${++clientCounter}`;
const userColor = colors[clientCounter % colors.length];
```

## Next Steps

1. **Read the LEARNING_GUIDE.md** for detailed explanations of each concept
2. **Complete the EXERCISE.md** exercises to build your understanding progressively
3. **Experiment**: Try modifying the code to add features like:
   - User list display
   - Chat messages alongside drawings
   - Undo/redo functionality
   - Shape drawing tools
   - Collaborative text editing

## Troubleshooting

**Port already in use**
```bash
# Find process using port 3000
lsof -i :3000
# Kill the process
kill -9 <PID>
```

**WebSocket connection refused**
- Ensure server is running: `npm start`
- Check console for errors
- Verify URL is correct: `http://localhost:3000`

**Changes not syncing across tabs**
- Check browser console for JavaScript errors
- Ensure WebSocket connection is established (check connection indicator)
- Refresh the page to reconnect

## Resources

- [WebSocket Protocol](https://tools.ietf.org/html/rfc6455)
- [ws - WebSocket client & server for Node.js](https://github.com/websockets/ws)
- [Express Documentation](https://expressjs.com/)
- [HTML5 Canvas API](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)

## License

ISC

---

**Ready to dive deeper?** Continue to [LEARNING_GUIDE.md](./LEARNING_GUIDE.md) for comprehensive explanations and visual diagrams.
