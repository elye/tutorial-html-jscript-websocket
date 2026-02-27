/**
 * Collaborative Whiteboard Server
 *
 * This server implements a real-time collaborative drawing platform using WebSockets.
 * Multiple clients can connect and draw together on the same canvas in real-time.
 *
 * Key responsibilities:
 * 1. Serve the static HTML/CSS/JS files for the client
 * 2. Manage WebSocket connections from drawing clients
 * 3. Track drawing operations and broadcast them to all connected clients
 * 4. Maintain the complete drawing state
 * 5. Send the full drawing history to newly connected clients
 * 6. Handle client disconnections gracefully
 * 7. Implement basic cleanup and state management
 *
 * Architecture overview:
 * - Express server serves the web interface
 * - WebSocket server runs alongside to handle real-time communication
 * - DrawingState class maintains the authoritative drawing state
 * - Each client connection receives a unique userId
 * - All drawing events are broadcast to all other clients
 */

const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');
const DrawingState = require('./utils/drawingState');

// Create Express app
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from the public directory
// This allows clients to access index.html, styles.css, and whiteboard.js
app.use(express.static(path.join(__dirname, 'public')));

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server attached to the HTTP server
// This allows both HTTP and WebSocket connections on the same port
const wss = new WebSocket.Server({ server });

// Initialize drawing state
// This object will hold ALL drawing operations performed by ALL users
const drawingState = new DrawingState();

// Track all connected clients
// We use a Set to store all active WebSocket connections
// This allows us to broadcast to all clients efficiently
const clients = new Set();

// Client counter for assigning unique IDs
let clientCounter = 0;

/**
 * Connection Event Handler
 *
 * When a new client connects via WebSocket, this handler runs.
 * Responsibilities:
 * 1. Assign a unique ID to the client
 * 2. Assign a unique color for visual identification
 * 3. Tell the client who they are
 * 4. Send them the complete drawing history
 * 5. Add them to our tracking set
 * 6. Set up their message and disconnection handlers
 */
wss.on('connection', (ws) => {
  // Assign unique ID to this client
  const clientId = `user-${++clientCounter}`;

  // Assign a unique color from a palette for visual identification
  // This helps users see which lines were drawn by which person
  const colors = ['#FF0000', '#00FF00', '#0000FF', '#FFFF00', '#FF00FF', '#00FFFF', '#FFA500', '#800080'];
  const userColor = colors[clientCounter % colors.length];

  // Log the new connection
  console.log(`Client connected: ${clientId}, assigned color: ${userColor}`);

  // Add this client to our set of connected clients
  // This allows us to broadcast to them later
  clients.add(ws);

  /**
   * Send the welcome message to the new client
   *
   * The welcome message contains:
   * - clientId: Unique identifier for this client
   * - color: Color assigned to this client's drawings
   * - currentState: All drawing operations that have already been done
   *
   * Why send currentState?
   * When a client joins mid-session, they need to see what's already been drawn.
   * They will replay all these operations to reconstruct the full canvas.
   */
  ws.send(JSON.stringify({
    type: 'welcome',
    clientId: clientId,
    color: userColor,
    currentState: drawingState.getAllOperations()
  }));

  /**
   * Broadcast a 'user-joined' message to all OTHER clients
   *
   * This tells everyone else that a new user has joined.
   * Clients might use this to show a list of users or update a user count.
   *
   * Why call this helper function?
   * broadcast() is defined below. It sends a message to all connected clients
   * except the one we're passing in the second argument.
   */
  broadcast({
    type: 'user-joined',
    clientId: clientId,
    color: userColor
  }, ws);

  /**
   * Message Handler
   *
   * When a client sends a message (drawing operation), this handler processes it.
   * The message should be JSON with the drawing operation data.
   *
   * Expected message format:
   * {
   *   type: 'draw' | 'clear',
   *   ... (other fields depend on type)
   * }
   */
  ws.on('message', (data) => {
    try {
      // Parse the JSON message
      const message = JSON.parse(data);

      // Handle different message types
      if (message.type === 'draw') {
        /**
         * Handle drawing operation
         *
         * The client has sent drawing coordinates. We need to:
         * 1. Make sure the message has all required fields
         * 2. Add the operation to our drawing state
         * 3. Broadcast it to all OTHER clients (not back to sender)
         */

        // Add userId and timestamp if not already present
        if (!message.userId) {
          message.userId = clientId;
        }
        if (!message.timestamp) {
          message.timestamp = Date.now();
        }

        // Add this operation to our persistent state
        drawingState.addOperation(message);

        // Broadcast this draw operation to all OTHER clients
        // We exclude the sender (ws) because they already drew it locally
        broadcast(message, ws);

      } else if (message.type === 'clear') {
        /**
         * Handle clear canvas operation
         *
         * A client has clicked the "Clear All" button. We need to:
         * 1. Record the clear operation in the drawing state
         * 2. Broadcast it to all other clients
         */

        // Record the clear operation
        drawingState.clearCanvas(clientId, Date.now());

        // Create and broadcast a clear message to all other clients
        const clearMessage = {
          type: 'clear',
          userId: clientId,
          timestamp: Date.now()
        };

        broadcast(clearMessage, ws);

      } else {
        // Unknown message type
        console.warn(`Unknown message type: ${message.type}`);
      }

    } catch (error) {
      // Handle JSON parsing errors or other message processing errors
      console.error('Error processing message:', error.message);
    }
  });

  /**
   * Close Event Handler
   *
   * When a client disconnects, this handler runs.
   * Responsibilities:
   * 1. Remove them from our clients set
   * 2. Notify other clients that they've left
   * 3. Log the disconnection
   */
  ws.on('close', () => {
    // Remove this client from our tracking set
    clients.delete(ws);

    // Notify all remaining clients that this user left
    broadcast({
      type: 'user-left',
      clientId: clientId
    });

    console.log(`Client disconnected: ${clientId}. Active clients: ${clients.size}`);
  });

  /**
   * Error Event Handler
   *
   * If an error occurs on the WebSocket connection, log it.
   */
  ws.on('error', (error) => {
    console.error(`WebSocket error for ${clientId}:`, error.message);
  });
});

/**
 * Broadcast Helper Function
 *
 * Send a message to all connected clients except the one specified in 'exclude'.
 *
 * Why exclude a client?
 * When a client sends a drawing operation, we don't need to send it back to them
 * because they already drew it locally. Excluding them saves bandwidth and avoids
 * redundant drawing.
 *
 * How it works:
 * 1. Iterate through all connected clients
 * 2. Skip the excluded client (if provided)
 * 3. Send the message to each remaining client
 * 4. Handle errors for individual client sends
 *
 * @param {Object} message - The message to broadcast (will be JSON stringified)
 * @param {WebSocket} exclude - The client to exclude from the broadcast (optional)
 */
function broadcast(message, exclude) {
  // Convert the message object to JSON string
  const data = JSON.stringify(message);

  // Send to each connected client
  clients.forEach((client) => {
    // Skip the excluded client
    if (exclude && client === exclude) {
      return;
    }

    // Only send if the client is in an open state
    if (client.readyState === WebSocket.OPEN) {
      client.send(data, (error) => {
        // Handle any errors that occur during sending
        if (error) {
          console.error('Error sending message to client:', error.message);
        }
      });
    }
  });
}

/**
 * HTTP Route: Root
 *
 * When a client accesses the root URL, serve index.html
 * Express.static handles this automatically, but we could add custom logic here if needed.
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/**
 * Server Startup
 *
 * Start listening for both HTTP and WebSocket connections on the specified port.
 * This initializes both the Express server and the WebSocket server.
 */
server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════╗
║  Collaborative Whiteboard Server Started                   ║
╚════════════════════════════════════════════════════════════╝

Server Information:
  - HTTP Server: http://localhost:${PORT}
  - WebSocket: ws://localhost:${PORT}
  - Status: RUNNING

How to test:
  1. Open http://localhost:${PORT} in your browser
  2. Open another tab/window with the same URL
  3. Draw in one window, see it appear in the other!

To stop the server, press Ctrl+C
  `);
});

/**
 * Graceful Shutdown
 *
 * When the process receives a SIGINT signal (from Ctrl+C),
 * cleanly close all WebSocket connections before exiting.
 */
process.on('SIGINT', () => {
  console.log('\nShutting down gracefully...');

  // Close all client connections
  clients.forEach((client) => {
    client.close();
  });

  // Close the WebSocket server
  wss.close();

  // Close the HTTP server
  server.close(() => {
    console.log('Server closed');
    process.exit(0);
  });
});

/**
 * Export for testing purposes (optional)
 *
 * In a real application, you might export the server or drawing state
 * for unit testing.
 */
module.exports = { server, drawingState, broadcast };
