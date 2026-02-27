/**
 * WebSocket Server - Lesson 19: WebSocket Fundamentals
 *
 * This file demonstrates how to build a real-time communication server using WebSockets.
 * Unlike HTTP which is request-response based, WebSockets provide persistent, bidirectional
 * communication channels between clients and the server.
 *
 * Key concepts demonstrated:
 * - Creating a WebSocket server
 * - Handling client connections
 * - Broadcasting messages to all clients
 * - Handling client disconnections
 * - Managing multiple concurrent connections
 */

// ============================================================================
// IMPORTS AND SETUP
// ============================================================================

const express = require('express');               // Express for serving static files
const http = require('http');                     // Native Node.js HTTP module
const path = require('path');                     // Path utilities for file handling
const WebSocket = require('ws');                  // WebSocket library - npm install ws

// Create an Express application
const app = express();
const PORT = process.env.PORT || 3000;

// ============================================================================
// STATIC FILE SERVING
// ============================================================================

/**
 * Express middleware to serve static files from the 'public' directory
 * This allows the browser to load index.html, styles.css, and client.js
 *
 * When you visit http://localhost:3000, Express will serve public/index.html
 */
app.use(express.static(path.join(__dirname, 'public')));

// ============================================================================
// HTTP SERVER CREATION
// ============================================================================

/**
 * Create an HTTP server using Express app
 *
 * WHY DO WE NEED AN HTTP SERVER FOR WEBSOCKETS?
 * WebSockets start with an HTTP upgrade request. Clients must first establish
 * an HTTP connection, which then gets "upgraded" to a WebSocket connection.
 * This is why we create an HTTP server first, then attach WebSocket to it.
 */
const server = http.createServer(app);

// ============================================================================
// WEBSOCKET SERVER CREATION
// ============================================================================

/**
 * Create a WebSocket server attached to the HTTP server
 * The 'server' parameter tells ws to listen for WebSocket upgrade requests
 * on the same port as the HTTP server (no need for separate ports)
 *
 * IMPORTANT: WebSocket server and HTTP server run on the SAME PORT
 * The server detects if a request is:
 * - Regular HTTP request -> Express handles it
 * - WebSocket upgrade request -> WebSocket server handles it
 */
const wss = new WebSocket.Server({ server });

/**
 * CONNECTION COUNTER
 * This variable tracks how many clients are currently connected
 * We use this to assign unique client numbers and display connection info
 */
let connectionCounter = 0;

// ============================================================================
// WEBSOCKET EVENT HANDLERS
// ============================================================================

/**
 * 'connection' EVENT
 *
 * Triggered when a new WebSocket client successfully connects to the server.
 * The 'ws' parameter is the WebSocket object representing that specific client connection.
 * Each client connection gets its own 'ws' object with individual event handlers.
 *
 * IMPORTANT DISTINCTION:
 * - wss = WebSocket Server (manages all connections)
 * - ws = Individual WebSocket connection (one per client)
 *
 * WHY THIS MATTERS:
 * When you do wss.clients (later), you can iterate all connected clients
 * When you do ws.send(), you send to ONLY that specific client
 * When you do wss.clients.forEach(client => client.send()), you broadcast to ALL
 */
wss.on('connection', (ws, request) => {
  // Increment counter and assign this connection an ID
  connectionCounter++;
  const clientId = connectionCounter;
  const clientIp = request.socket.remoteAddress;

  console.log(`
┌─────────────────────────────────────┐
│ NEW CLIENT CONNECTED                │
├─────────────────────────────────────┤
│ Client ID: ${clientId}
│ IP Address: ${clientIp}
│ Total Clients: ${wss.clients.size}
└─────────────────────────────────────┘
  `);

  /**
   * Store clientId on the ws object for later reference
   * This allows us to identify which client sent a message
   */
  ws.clientId = clientId;

  /**
   * SEND WELCOME MESSAGE
   *
   * Send an initial message to the newly connected client
   * This happens BEFORE the client receives messages from other clients
   * The client will receive this in their ws.onmessage handler
   */
  ws.send(JSON.stringify({
    type: 'system',
    message: `Welcome! You are Client #${clientId}. Your connection is ready for real-time communication.`,
    timestamp: new Date().toLocaleTimeString()
  }));

  /**
   * BROADCAST CONNECTION NOTIFICATION
   *
   * Send a message to ALL OTHER clients notifying them of the new connection
   * We iterate through wss.clients (a Set of all connected clients)
   * and send to clients that aren't the one we just welcomed
   */
  wss.clients.forEach((client) => {
    if (client !== ws && client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        type: 'system',
        message: `Client #${clientId} has joined the chat. Total clients: ${wss.clients.size}`,
        timestamp: new Date().toLocaleTimeString()
      }));
    }
  });

  // =========================================================================
  // MESSAGE EVENT HANDLER
  // =========================================================================

  /**
   * 'message' EVENT
   *
   * Triggered when this specific client sends a message to the server
   * The 'data' parameter contains the message content (could be string or binary)
   *
   * MESSAGE FLOW:
   * 1. Client sends data via ws.send() in their browser
   * 2. Server receives it here in the 'message' event
   * 3. Server broadcasts it to all clients
   * 4. All clients receive it in their ws.onmessage handler
   *
   * CLIENT -> SERVER -> ALL CLIENTS (broadcast)
   */
  ws.on('message', (data) => {
    try {
      // Parse the incoming data (client should send JSON)
      // If it's not valid JSON, this will throw an error
      const message = JSON.parse(data.toString());

      console.log(`Message from Client #${clientId}: ${message.text}`);

      /**
       * CREATE BROADCAST MESSAGE
       *
       * Add server metadata to the message:
       * - clientId: identifies which client sent it
       * - timestamp: when the server received it
       * - type: 'message' (distinguish from system messages)
       */
      const broadcastMessage = {
        type: 'message',
        clientId: ws.clientId,
        text: message.text,
        timestamp: new Date().toLocaleTimeString()
      };

      /**
       * BROADCAST TO ALL CLIENTS
       *
       * This is the key WebSocket feature: pushing data from server to clients
       * We iterate through wss.clients (all connected clients) and send the message
       *
       * WHY ITERATE AND SEND?
       * We check each client's readyState to ensure we only send to open connections
       * A client might be disconnecting (readyState !== OPEN), so we skip them
       *
       * wss.clients.forEach() is a common pattern for broadcasting
       */
      wss.clients.forEach((client) => {
        // READY STATE CHECK
        // WebSocket.OPEN = 1 (connection is active and ready for communication)
        // WebSocket.CLOSED = 3 (connection is closed)
        // We only send to OPEN connections
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify(broadcastMessage));
        }
      });

    } catch (error) {
      console.error(`Error processing message from Client #${clientId}:`, error.message);
      // Send error notification to the client
      ws.send(JSON.stringify({
        type: 'error',
        message: 'Server error processing your message',
        timestamp: new Date().toLocaleTimeString()
      }));
    }
  });

  // =========================================================================
  // CLOSE (DISCONNECT) EVENT HANDLER
  // =========================================================================

  /**
   * 'close' EVENT
   *
   * Triggered when a client disconnects from the WebSocket server
   * This can happen because:
   * 1. Client closes the browser tab/window
   * 2. Client navigates away from the page
   * 3. Network connection drops
   * 4. Server closes the connection (ws.close())
   * 5. Client explicitly calls ws.close() in their code
   *
   * IMPORTANT: After this event fires, the ws object should not be used
   * Attempting to send to a closed ws will throw an error
   */
  ws.on('close', () => {
    console.log(`
┌─────────────────────────────────────┐
│ CLIENT DISCONNECTED                 │
├─────────────────────────────────────┤
│ Client ID: ${clientId}
│ Remaining Clients: ${wss.clients.size - 1}
└─────────────────────────────────────┘
    `);

    /**
     * BROADCAST DISCONNECTION NOTIFICATION
     *
     * Notify remaining clients that this client has left
     * This keeps all clients synchronized with the current state
     */
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: 'system',
          message: `Client #${clientId} has left the chat. Total clients: ${wss.clients.size - 1}`,
          timestamp: new Date().toLocaleTimeString()
        }));
      }
    });
  });

  // =========================================================================
  // ERROR EVENT HANDLER
  // =========================================================================

  /**
   * 'error' EVENT
   *
   * Triggered when an error occurs on this WebSocket connection
   * Common errors:
   * - Network errors
   * - Protocol violations
   * - Other WebSocket-specific issues
   */
  ws.on('error', (error) => {
    console.error(`Error on Client #${clientId}:`, error.message);
  });
});

// ============================================================================
// PERIODIC STATUS BROADCAST (OPTIONAL)
// ============================================================================

/**
 * DEMONSTRATION: Broadcasting periodic status updates
 *
 * This shows how the server can initiate messages (push) rather than
 * waiting for clients to send messages first. This is a key WebSocket feature!
 *
 * HTTP LIMITATION: Server cannot initiate requests to clients
 * WEBSOCKET ADVANTAGE: Server can push messages anytime
 */
setInterval(() => {
  // Only broadcast if we have at least one client
  if (wss.clients.size > 0) {
    wss.clients.forEach((client) => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          type: 'system',
          message: `[Server Status] ${wss.clients.size} client(s) connected`,
          timestamp: new Date().toLocaleTimeString()
        }));
      }
    });
  }
}, 30000); // Every 30 seconds

// ============================================================================
// HTTP SERVER START
// ============================================================================

/**
 * Start listening for connections on the specified PORT
 * This starts BOTH:
 * 1. HTTP server for static file serving
 * 2. WebSocket server for real-time communication (on the same port)
 */
server.listen(PORT, () => {
  console.log(`
╔═════════════════════════════════════════════════════════╗
║        WebSocket Server Running Successfully           ║
╠═════════════════════════════════════════════════════════╣
║ HTTP Server:      http://localhost:${PORT}
║ WebSocket Server: ws://localhost:${PORT}
║                                                         ║
║ Open http://localhost:${PORT} in your browser      ║
║ Open multiple tabs to see real-time communication       ║
╚═════════════════════════════════════════════════════════╝
  `);
});

// ============================================================================
// GRACEFUL SHUTDOWN (BONUS)
// ============================================================================

/**
 * DEMONSTRATION: Graceful shutdown
 *
 * When the server is shutting down (Ctrl+C), we:
 * 1. Stop accepting new connections
 * 2. Send goodbye message to existing clients
 * 3. Close all WebSocket connections
 * 4. Close the HTTP server
 *
 * This ensures clients receive a clean disconnect rather than a sudden drop
 */
process.on('SIGINT', () => {
  console.log('\nShutting down server gracefully...');

  // Notify all connected clients
  wss.clients.forEach((client) => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify({
        type: 'system',
        message: 'Server is shutting down. Your connection will close.',
        timestamp: new Date().toLocaleTimeString()
      }));
    }
  });

  // Close all WebSocket connections
  wss.clients.forEach((client) => {
    client.close(1000, 'Server shutting down');
  });

  // Close the HTTP server
  server.close(() => {
    console.log('Server closed. Goodbye!');
    process.exit(0);
  });
});
