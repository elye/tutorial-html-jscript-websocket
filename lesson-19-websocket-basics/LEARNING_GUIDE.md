# WebSocket Learning Guide - Deep Dive

This comprehensive guide walks you through WebSocket concepts step-by-step, from fundamentals to advanced patterns.

## Table of Contents

1. [Step 1: HTTP vs WebSocket - Understanding the Difference](#step-1-http-vs-websocket)
2. [Step 2: WebSocket Protocol Basics](#step-2-websocket-protocol-basics)
3. [Step 3: Server-Side WebSocket - Connection Handling](#step-3-server-side-websocket)
4. [Step 4: Client-Side WebSocket - Browser API](#step-4-client-side-websocket)
5. [Step 5: Sending and Receiving Messages](#step-5-messages)
6. [Step 6: Broadcasting to All Clients](#step-6-broadcasting)
7. [Step 7: Client Disconnect Handling](#step-7-disconnects)
8. [Step 8: Error Handling and Recovery](#step-8-error-handling)
9. [Common Mistakes](#common-mistakes)
10. [Debugging Tips](#debugging-tips)

---

## Step 1: HTTP vs WebSocket - Understanding the Difference

### The Traditional HTTP Model

HTTP is a **stateless, request-response protocol**. Every communication follows this pattern:

```
CLIENT                                    SERVER

  │                                         │
  ├─────── HTTP Request #1 ────────────────>
  │ GET /data                               │
  │                                         │
  │<────── HTTP Response #1 ────────────────┤
  │ [Data]                                  │
  │                                    [Connection closes]
  │
  [Must create NEW connection]
  │
  ├─────── HTTP Request #2 ────────────────>
  │ GET /data                               │
  │                                         │
  │<────── HTTP Response #2 ────────────────┤
  │ [Data]                                  │
  │                                    [Connection closes]
```

**Problems with HTTP for real-time:**
- New connection per request (overhead)
- Server cannot initiate communication
- Polling wastes bandwidth on empty responses
- High latency between updates

### The WebSocket Model

WebSocket is **persistent, bidirectional**. After initial handshake, the connection stays open:

```
CLIENT                                    SERVER

  │                                         │
  ├─────── HTTP Upgrade Request ───────────>
  │ (Handshake)                             │
  │                                         │
  │<──────────── 101 Switching ─────────────┤
  │             Protocols                   │
  │                                         │
  │ <=== WebSocket Connection (Stays Open) ===>
  │ <=== Both can send anytime =============>
  │
  ├──── WebSocket Message #1 ─────────────>
  │                                         │
  │<──── WebSocket Message #2 ─────────────┤
  │ (Server pushes, no request needed!)     │
  │                                         │
  ├──── WebSocket Message #3 ─────────────>
  │                               [Connection stays open]
```

**Advantages of WebSocket:**
- Single persistent connection
- No handshake overhead per message
- Server can push anytime
- Bidirectional communication
- Low latency
- Bandwidth efficient

### Real-World Impact: Chat Application

**HTTP Polling (Bad):**
- User types message → POST to /api/messages
- Server stores and broadcasts
- Other clients poll every 2 seconds: GET /api/messages
- Lots of empty responses
- 2 second delay minimum
- **Total requests per cycle: Many**

**WebSocket (Good):**
- User types message → Send via WebSocket
- Server receives and broadcasts immediately
- Other clients receive instantly via WebSocket
- No polling, no empty responses
- Instant delivery
- **Total messages per cycle: 1 (very efficient)**

---

## Step 2: WebSocket Protocol Basics

### The Handshake Process

WebSocket starts with an HTTP upgrade request:

#### Client Initiates Upgrade

```http
GET /chat HTTP/1.1
Host: localhost:3000
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Key: dGhlIHNhbXBsZSBub25jZQ==
Sec-WebSocket-Version: 13
```

**What each header means:**
- `Upgrade: websocket` - "I want to upgrade to WebSocket"
- `Connection: Upgrade` - "This is a connection upgrade"
- `Sec-WebSocket-Key` - Security handshake key
- `Sec-WebSocket-Version: 13` - WebSocket version (always 13)

#### Server Accepts Upgrade

```http
HTTP/1.1 101 Switching Protocols
Upgrade: websocket
Connection: Upgrade
Sec-WebSocket-Accept: s3pPLMBiTxaQ9kYGzzhZRbK+xOo=
```

**Response codes:**
- `101 Switching Protocols` - "I'm upgrading to WebSocket"
- `Sec-WebSocket-Accept` - Server's security response

**After this, the HTTP connection becomes a WebSocket connection!**

### Frame Format

In Node.js/ws library, you rarely deal with frames directly, but it's good to understand:

```
0                   1                   2                   3
0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1 2 3 4 5 6 7 8 9 0 1
+-+-+-+-+-------+-+-------------+-------------------------------+
|F|R|R|R| opcode|M| Payload len |    Extended payload length    |
|I|S|S|S|(4)    |A|     (7)     |          (0/16/64)            |
|N|V|V|V|       |S|             |   (if payload len==126/127)   |
| |1|2|3|       |K|             |                               |
+-+-+-+-+-------+-+-------------+ - - - - - - - - - - - - - - - +
|     Extended payload length continued, if payload len == 127  |
+ - - - - - - - - - - - - - - - +-------------------------------+
|                          Payload Data continued ...           |
+---------------------------------------------------------------+
```

**For our purposes:** The `ws` library handles all frame parsing automatically. You work with message data, not frames.

### Message Types / Opcodes

```
0x0 - Continuation Frame
0x1 - Text Frame     ← We use this
0x2 - Binary Frame   ← Or this
0x8 - Close Frame
0x9 - Ping Frame
0xA - Pong Frame
```

### Data Types You Can Send

WebSocket can transmit:

```javascript
// Text (most common)
ws.send('Hello World');
ws.send(JSON.stringify({message: 'Hello'}));

// Binary (ArrayBuffer, Blob, etc.)
ws.send(new ArrayBuffer(2));

// Streams and more complex types via Buffer in Node.js
```

---

## Step 3: Server-Side WebSocket - Connection Handling

### Creating a WebSocket Server

#### Option 1: Dedicated WebSocket Server

```javascript
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Client connected');
});
```

#### Option 2: Attached to HTTP Server (Recommended)

```javascript
const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Now both HTTP and WebSocket use same port
server.listen(3000);
```

**Why attach to HTTP server?**
- Single port (easier deployment)
- Same domain (no CORS)
- Express can serve static files
- Better resource usage

### The Connection Object

When a client connects, you receive a `ws` object:

```javascript
wss.on('connection', (ws, request) => {
  // ws = WebSocket object for this specific client
  // request = HTTP upgrade request (headers, IP, etc.)

  const clientIp = request.socket.remoteAddress;
  const clientHeaders = request.headers;
});
```

**The `ws` object provides:**

```javascript
// Properties
ws.readyState      // 0-CONNECTING, 1-OPEN, 2-CLOSING, 3-CLOSED
ws.url             // The WebSocket URL
ws.extensions      // Server extensions (compression, etc.)

// Methods
ws.send(data)      // Send message to this client
ws.close(code, reason)  // Close connection
ws.ping(data)      // Send ping
ws.terminate()      // Force disconnect

// Events
ws.on('message', handler)
ws.on('close', handler)
ws.on('error', handler)
ws.on('pong', handler)
```

### Managing Multiple Connections

The WebSocket server (`wss`) maintains a Set of all connected clients:

```javascript
// Get all connections
const allClients = wss.clients;  // Set of ws objects

// Iterate through them
wss.clients.forEach((ws) => {
  ws.send('Broadcast message');
});

// Count connected clients
const count = wss.clients.size;  // Number of connected clients
```

### Storing Client Data

Associate data with each connection:

```javascript
wss.on('connection', (ws) => {
  // Method 1: Attach to ws object
  ws.userId = 123;
  ws.username = 'Alice';

  // Method 2: Use a WeakMap
  clientData.set(ws, {
    userId: 123,
    username: 'Alice',
    joinTime: Date.now()
  });

  // Access later
  console.log(ws.userId);
  const data = clientData.get(ws);
});

ws.on('message', () => {
  console.log('Message from', ws.username);
});
```

---

## Step 4: Client-Side WebSocket - Browser API

### Creating a WebSocket Connection

```javascript
const ws = new WebSocket('ws://localhost:3000');

// That's it! Connection starts immediately.
// The browser automatically handles:
// - HTTP upgrade handshake
// - Protocol negotiation
// - Connection maintenance
```

### URL Format

```javascript
// Development (unencrypted)
const ws = new WebSocket('ws://localhost:3000');

// Production (encrypted)
const ws = new WebSocket('wss://example.com');

// Can include paths and query strings
const ws = new WebSocket('ws://api.example.com/socket?token=abc123');

// Especially useful for authentication:
ws = new WebSocket(`ws://localhost:3000?token=${getAuthToken()}`);
```

### Connection Ready States

Check the connection status anytime:

```javascript
const readyStateMap = {
  0: 'CONNECTING',
  1: 'OPEN',
  2: 'CLOSING',
  3: 'CLOSED'
};

console.log(readyStateMap[ws.readyState]);

// Use in conditions
if (ws.readyState === WebSocket.OPEN) {
  ws.send('Message');
}

// Constants available
WebSocket.CONNECTING // 0
WebSocket.OPEN       // 1
WebSocket.CLOSING    // 2
WebSocket.CLOSED     // 3
```

---

## Step 5: Sending and Receiving Messages

### Receiving Messages (onmessage)

The `onmessage` event fires whenever the server sends data:

```javascript
ws.onmessage = (event) => {
  const data = event.data;  // Received data (string by default)
  console.log('Received:', data);
};
```

### Sending Messages (send)

```javascript
// Send text
ws.send('Hello Server');

// Send JSON (most common)
ws.send(JSON.stringify({
  type: 'message',
  text: 'Hello',
  timestamp: Date.now()
}));

// Send binary data
const buffer = new ArrayBuffer(8);
ws.send(buffer);

// Send blob
const blob = new Blob(['Hello']);
ws.send(blob);
```

**Important:** Always check connection state before sending:

```javascript
function sendMessage(text) {
  if (ws.readyState !== WebSocket.OPEN) {
    console.error('Connection not open');
    return;
  }

  ws.send(JSON.stringify({ text }));
}
```

### Message Serialization

Both client and server should use consistent format:

#### Client sends:
```javascript
ws.send(JSON.stringify({
  type: 'message',
  text: message,
  timestamp: new Date().toISOString()
}));
```

#### Server parses:
```javascript
ws.on('message', (data) => {
  const message = JSON.parse(data.toString());
  console.log(message.type, message.text);
});
```

**Key point:** Data received is always a string. You must `JSON.parse()` if you sent JSON.

### Message Format Best Practices

```javascript
// Good: Typed messages
{
  type: 'message',        // What kind of message?
  data: { text: '...' },  // The actual data
  timestamp: '...,        // When sent?
  id: 'uuid'              // For tracking
}

// Bad: Unstructured
"Just a string"           // What is this?
{ text: 'Hello' }         // What type of message?
```

---

## Step 6: Broadcasting to All Clients

### Pattern: Server Broadcasts

This is the core of real-time communication:

```javascript
// Client 1 sends message
ws1.send(JSON.stringify({text: 'Hello everyone'}));

// Server receives
ws1.on('message', (data) => {
  const message = JSON.parse(data);

  // Server broadcasts to ALL clients
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        from: ws1.clientId,
        text: message.text
      }));
    }
  });
});

// All clients receive
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  console.log('From client', message.from, ':', message.text);
  // Update UI
};
```

### Broadcast Strategies

#### Strategy 1: Broadcast to All

```javascript
wss.clients.forEach((client) => {
  if (client.readyState === WebSocket.OPEN) {
    client.send(data);
  }
});
```

#### Strategy 2: Broadcast to All Except Sender

```javascript
wss.clients.forEach((client) => {
  if (client !== ws && client.readyState === WebSocket.OPEN) {
    client.send(data);
  }
});
```

#### Strategy 3: Broadcast to Specific Clients

```javascript
// Send to specific client
targetClient.send(data);

// Send based on criteria
wss.clients.forEach((client) => {
  if (client.userId === targetUserId) {
    client.send(data);
  }
});

// Send to clients in a room
clients.filter(c => c.room === 'room1').forEach(c => {
  c.send(data);
});
```

### Why Check readyState?

Clients might be disconnecting while you're iterating:

```javascript
// WRONG: Might throw error
wss.clients.forEach((client) => {
  client.send(message);  // Could be closed
});

// RIGHT: Check state first
wss.clients.forEach((client) => {
  if (client.readyState === WebSocket.OPEN) {
    client.send(message);
  }
});
```

---

## Step 7: Client Disconnect Handling

### Server Side: onclose Event

When a client disconnects, the server's `ws` object fires `close`:

```javascript
wss.on('connection', (ws) => {
  console.log('Client connected');

  ws.on('close', (code, reason) => {
    console.log('Client disconnected');
    console.log('Code:', code);
    console.log('Reason:', reason);
    // Clean up resources
    // Notify other clients
  });
});
```

### Close Codes

WebSocket defines standard close codes:

```javascript
1000 // Normal closure
1001 // Going away
1002 // Protocol error
1003 // Unsupported data
1008 // Policy violation
1009 // Message too big
1011 // Server error
```

### Cleanup on Disconnect

```javascript
ws.on('close', () => {
  // Remove from rooms
  removeFromRoom(ws.room, ws.userId);

  // Notify other users
  wss.clients.forEach((client) => {
    client.send(JSON.stringify({
      type: 'user_left',
      userId: ws.userId
    }));
  });

  // Database cleanup if needed
  updateUserStatus(ws.userId, 'offline');

  // Memory cleanup
  clientData.delete(ws);
});
```

### Client Side: onclose Event

When the browser disconnects:

```javascript
ws.onclose = (event) => {
  console.log('Disconnected from server');
  console.log('Code:', event.code);
  console.log('Clean?', event.wasClean);

  // Update UI
  updateUI('offline');

  // Maybe attempt reconnection
  attemptReconnect();
};
```

### Graceful Shutdown (Server)

When stopping the server, notify clients:

```javascript
process.on('SIGINT', () => {
  console.log('Shutting down...');

  // Notify all clients
  wss.clients.forEach((client) => {
    client.send(JSON.stringify({
      type: 'system',
      message: 'Server shutting down'
    }));
  });

  // Close all connections
  wss.clients.forEach((client) => {
    client.close(1001, 'Server shutdown');
  });

  // Close server
  server.close();
  process.exit(0);
});
```

---

## Step 8: Error Handling and Recovery

### Server Side Errors

```javascript
ws.on('error', (error) => {
  console.error('WebSocket error:', error.message);

  // Different error types
  if (error.code === 'EADDRINUSE') {
    console.error('Port already in use');
  } else if (error instanceof SyntaxError) {
    console.error('Invalid JSON received');
  }

  // Send error to client if possible
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify({
      type: 'error',
      message: 'Server error'
    }));
  }
});
```

### Client Side Errors

```javascript
ws.onerror = (error) => {
  console.error('Connection error:', error);

  // Determine error type
  if (ws.readyState === WebSocket.CLOSED) {
    console.error('Connection was closed');
  } else if (ws.readyState === WebSocket.CONNECTING) {
    console.error('Connection attempt failed');
  }

  // Update UI
  showError('Connection failed. Attempting to reconnect...');

  // Attempt reconnection
  setTimeout(reconnect, 3000);
};
```

### Validation and Error Checking

```javascript
ws.on('message', (data) => {
  try {
    // Validate it's valid JSON
    const message = JSON.parse(data.toString());

    // Validate message has required fields
    if (!message.type || !message.text) {
      throw new Error('Missing required fields');
    }

    // Validate message content
    if (message.text.length === 0 || message.text.length > 500) {
      throw new Error('Invalid message length');
    }

    // Process valid message
    processMessage(message);

  } catch (error) {
    console.error('Invalid message:', error.message);

    ws.send(JSON.stringify({
      type: 'error',
      message: 'Invalid message format'
    }));
  }
});
```

### Automatic Reconnection

```javascript
let reconnectAttempts = 0;
const MAX_ATTEMPTS = 5;
const BASE_DELAY = 2000;

function connect() {
  ws = new WebSocket('ws://localhost:3000');

  ws.onopen = () => {
    reconnectAttempts = 0;
    console.log('Connected');
  };

  ws.onclose = () => {
    attemptReconnect();
  };

  ws.onerror = () => {
    attemptReconnect();
  };
}

function attemptReconnect() {
  if (reconnectAttempts >= MAX_ATTEMPTS) {
    showError('Connection lost. Please refresh the page.');
    return;
  }

  reconnectAttempts++;

  // Exponential backoff: 2s, 4s, 8s, 16s, 32s
  const delay = BASE_DELAY * Math.pow(2, reconnectAttempts - 1);

  console.log(`Reconnecting in ${delay}ms...`);
  setTimeout(connect, delay);
}

connect();
```

---

## Common Mistakes

### Mistake 1: Not Checking Connection State

```javascript
// WRONG: Crashes if not connected
function send(data) {
  ws.send(JSON.stringify(data));
}

// RIGHT: Check state first
function send(data) {
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(data));
  }
}
```

**Impact:** Unhandled errors, silent failures

### Mistake 2: Forgetting to Parse JSON

```javascript
// WRONG: event.data is a string
ws.onmessage = (event) => {
  console.log(event.data.text);  // undefined!
};

// RIGHT: Parse first
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  console.log(message.text);  // Works!
};
```

**Impact:** Can't access message properties

### Mistake 3: Not Handling Disconnections

```javascript
// WRONG: Only listens for messages
ws.onmessage = handleMessage;
// What if client disconnects?

// RIGHT: Handle all events
ws.onopen = onConnect;
ws.onmessage = handleMessage;
ws.onclose = onDisconnect;
ws.onerror = onError;
```

**Impact:** Stale UI, leaked connections

### Mistake 4: Broadcasting to All Including Sender

```javascript
// WRONG: Sender gets their own message twice
ws.on('message', (data) => {
  wss.clients.forEach((client) => {
    client.send(data);  // Includes ws itself!
  });
});

// RIGHT: Exclude sender or track separately
ws.on('message', (data) => {
  wss.clients.forEach((client) => {
    if (client !== ws && client.readyState === WebSocket.OPEN) {
      client.send(data);
    }
  });
});

// Or send confirmation back to sender plus broadcast to others
ws.send(JSON.stringify({type: 'sent', id: messageId}));
wss.clients.forEach((client) => {
  if (client !== ws && client.readyState === WebSocket.OPEN) {
    client.send(data);
  }
});
```

**Impact:** Duplicate messages, confusion

---

## Debugging Tips

### Enable Logging

```javascript
// Client side
const originalSend = ws.send.bind(ws);
ws.send = (data) => {
  console.log('➤ Sending:', data);
  originalSend(data);
};

const originalOnmessage = ws.onmessage.bind(ws);
ws.onmessage = (event) => {
  console.log('← Received:', event.data);
  originalOnmessage(event);
};
```

### Monitor Connection State

```javascript
// Client side
function monitorConnection() {
  setInterval(() => {
    console.log(`State: ${ws.readyState} (${['CONNECTING','OPEN','CLOSING','CLOSED'][ws.readyState]})`);
  }, 5000);
}

monitorConnection();
```

### Server-Side Message Inspection

```javascript
ws.on('message', (data) => {
  console.log('Raw data:', data.toString());

  try {
    const parsed = JSON.parse(data);
    console.log('Parsed:', JSON.stringify(parsed, null, 2));
  } catch (e) {
    console.error('Invalid JSON:', e.message);
  }
});
```

### Browser DevTools

1. **Console Tab:**
   - Watch for errors
   - Monitor connection state
   - Send test messages

2. **Network Tab:**
   - Filter by "WS"
   - Click WebSocket connection
   - View all messages in "Messages" tab
   - See frame-by-frame data

3. **Application Tab:**
   - WebSocket connections listed
   - Connection details

### Test with curl (if server setup allows)

```bash
# Can't easily use curl for WebSockets, but useful for HTTP:
curl -i http://localhost:3000

# Use wscat for WebSocket testing:
npm install -g wscat
wscat -c ws://localhost:3000
```

### Common Debug Patterns

```javascript
// Log message categories
function logMessage(type, message) {
  console.log(`[${type.toUpperCase()}] ${JSON.stringify(message)}`);
}

// Log with timestamps
function logWithTime(message) {
  const time = new Date().toLocaleTimeString();
  console.log(`[${time}] ${message}`);
}

// Track message counts
let sentCount = 0, receivedCount = 0;

ws.send = function(data) {
  sentCount++;
  console.log(`Sent #${sentCount}:`, data);
};

ws.onmessage = function(event) {
  receivedCount++;
  console.log(`Received #${receivedCount}:`, event.data);
};
```

---

## Summary

You've learned:

1. **Why WebSockets** - Real-time, bidirectional, persistent
2. **How they work** - HTTP upgrade, persistent connection
3. **Server implementation** - Handling connections, broadcasting
4. **Client implementation** - Connection, sending, receiving
5. **Message patterns** - Serialization, type handling
6. **Broadcasting** - Sending to multiple clients
7. **Disconnect handling** - Cleanup and recovery
8. **Error handling** - Validation, reconnection
9. **Common mistakes** - State checking, parsing, events
10. **Debugging** - Logging, DevTools, monitoring

**Next:** Check out EXERCISE.md for hands-on practice!
