/**
 * WebSocket Chat Server
 *
 * This is a real-time chat application server that:
 * - Accepts WebSocket connections from multiple clients
 * - Manages connected users and their information
 * - Broadcasts messages to all connected clients or specific users
 * - Handles user join/leave notifications
 * - Maintains a list of active users
 * - Provides real-time updates to all participants
 *
 * Key Features:
 * - Multiple simultaneous client connections
 * - User management with join/leave notifications
 * - Message broadcasting with usernames and timestamps
 * - Real-time user list updates
 * - Graceful error handling
 */

const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');
const UserManager = require('./utils/userManager');

// ============================================================================
// CONFIGURATION
// ============================================================================

// Port configuration - can be changed via environment variable
const PORT = process.env.PORT || 3000;

// Message types - standardized format for client-server communication
const MESSAGE_TYPES = {
  USER_JOINED: 'user_joined',
  USER_LEFT: 'user_left',
  CHAT_MESSAGE: 'chat_message',
  USER_LIST: 'user_list',
  SYSTEM: 'system'
};

// ============================================================================
// INITIALIZATION
// ============================================================================

// Create Express application for serving static files
const app = express();

// Serve static files from the public directory
// This includes HTML, CSS, and client-side JavaScript
app.use(express.static(path.join(__dirname, 'public')));

// Create HTTP server needed for WebSocket upgrade
const server = http.createServer(app);

// Create WebSocket server
// The server property points to our HTTP server
// The path property specifies the WebSocket endpoint
const wss = new WebSocket.Server({
  server: server,
  path: '/ws'
});

// Initialize user manager to track connected users
const userManager = new UserManager();

// ============================================================================
// UTILITY FUNCTIONS
// ============================================================================

/**
 * Broadcast a message to all connected clients
 *
 * @param {Object} message - The message object to broadcast
 * @param {WebSocket} excludeWs - Optional: exclude a specific client (e.g., sender)
 */
function broadcastToAll(message, excludeWs = null) {
  // Convert message to JSON string for transmission
  const messageJson = JSON.stringify(message);

  // Iterate through all connected clients
  wss.clients.forEach(client => {
    // Skip the excluded client (usually the message sender)
    if (excludeWs && client === excludeWs) {
      return;
    }

    // Only send if client is in OPEN state
    if (client.readyState === WebSocket.OPEN) {
      client.send(messageJson);
    }
  });
}

/**
 * Send a message to a specific client
 *
 * @param {WebSocket} ws - The client WebSocket connection
 * @param {Object} message - The message object to send
 */
function sendToClient(ws, message) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(message));
  }
}

/**
 * Send the current user list to all connected clients
 * This ensures everyone sees an accurate view of who's connected
 */
function broadcastUserList() {
  const userList = userManager.getAllUsers();
  const userCount = userManager.getUserCount();

  const message = {
    type: MESSAGE_TYPES.USER_LIST,
    users: userList,
    count: userCount,
    timestamp: new Date().toISOString()
  };

  // Send to ALL clients including the sender
  broadcastToAll(message);
}

/**
 * Create a formatted message object with metadata
 *
 * @param {string} text - The message text
 * @param {string} username - The sender's username
 * @param {string} type - The message type
 * @returns {Object} Formatted message object
 */
function createMessage(text, username, type = MESSAGE_TYPES.CHAT_MESSAGE) {
  return {
    type: type,
    username: username,
    text: text,
    timestamp: new Date().toISOString(),
    timestamp_display: new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true
    })
  };
}

/**
 * Generate a unique ID for each WebSocket connection
 * Used to identify users in the system
 */
function generateConnectionId() {
  return `ws_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ============================================================================
// WEBSOCKET EVENT HANDLERS
// ============================================================================

/**
 * Handle new WebSocket connections
 *
 * When a client connects, we:
 * 1. Assign them a unique ID
 * 2. Wait for them to provide their username
 * 3. Add them to the user list
 * 4. Notify other clients of the new user
 * 5. Send them the current user list
 */
wss.on('connection', (ws) => {
  // Assign unique ID to this connection
  ws.id = generateConnectionId();

  console.log(`\n[SERVER] New WebSocket connection: ${ws.id}`);
  console.log(`[SERVER] Total connections: ${wss.clients.size}`);

  // Flag to track if user has been added to the chat
  let userAdded = false;

  /**
   * Handle incoming messages from the client
   *
   * Messages are JSON objects with a 'type' property that indicates
   * what kind of message it is (join, chat, etc.)
   */
  ws.on('message', (data) => {
    try {
      // Parse the incoming message
      const message = JSON.parse(data);

      // Handle different message types
      switch (message.type) {
        // ===================================================================
        // USER_JOIN message: Client is ready to join the chat
        // This is the first message we expect from a new client
        // ===================================================================
        case 'user_join':
          if (!userAdded) {
            // Extract username from message (with fallback to Anonymous)
            const username = message.username || 'Anonymous';

            // Add user to the user manager
            const user = userManager.addUser(ws, username);

            // Mark this user as added
            userAdded = true;

            console.log(`[UserJoin] ${username} joined the chat`);

            // Create and broadcast user joined notification
            const joinMessage = createMessage(
              `${username} joined the chat`,
              'System',
              MESSAGE_TYPES.USER_JOINED
            );
            joinMessage.newUser = {
              id: user.id,
              username: user.username
            };

            // Tell everyone about the new user (but not the user themselves)
            broadcastToAll(joinMessage, ws);

            // Send the new user the current user list
            broadcastUserList();

            // Send a welcome message to the new user
            const welcomeMessage = createMessage(
              'Welcome to the chat! You can now send messages.',
              'System',
              MESSAGE_TYPES.SYSTEM
            );
            sendToClient(ws, welcomeMessage);

            // Log current server status
            console.log(`[SERVER] Users online: ${userManager.getUserCount()}`);
          }
          break;

        // ===================================================================
        // CHAT_MESSAGE message: Regular chat message from a user
        // Broadcast to all other users
        // ===================================================================
        case 'chat_message':
          if (userAdded) {
            // Get the user who sent this message
            const user = userManager.getUser(ws);

            if (user) {
              // Validate message text isn't empty
              const messageText = message.text ? message.text.trim() : '';

              if (messageText.length > 0) {
                console.log(`[Chat] ${user.username}: ${messageText}`);

                // Create formatted message with username and timestamp
                const chatMessage = createMessage(
                  messageText,
                  user.username,
                  MESSAGE_TYPES.CHAT_MESSAGE
                );
                chatMessage.userId = user.id;

                // Broadcast to ALL clients (including sender for confirmation)
                broadcastToAll(chatMessage);
              }
            }
          }
          break;

        // ===================================================================
        // PING message (optional): Keep-alive mechanism
        // Useful for detecting stale connections
        // ===================================================================
        case 'ping':
          sendToClient(ws, { type: 'pong' });
          break;

        // ===================================================================
        // Unknown message type
        // Log it for debugging but don't crash the server
        // ===================================================================
        default:
          console.log(`[SERVER] Unknown message type: ${message.type}`);
      }
    } catch (error) {
      // Handle JSON parsing errors gracefully
      console.error('[SERVER] Error parsing message:', error.message);
      console.log('[SERVER] Raw data received:', data);

      // Send error message to client
      sendToClient(ws, {
        type: MESSAGE_TYPES.SYSTEM,
        text: 'Server error processing your message',
        username: 'System'
      });
    }
  });

  /**
   * Handle client disconnections
   *
   * When a client disconnects:
   * 1. Remove them from user list
   * 2. Notify other clients
   * 3. Update the user list for remaining clients
   * 4. Log the disconnection
   */
  ws.on('close', () => {
    console.log(`\n[SERVER] WebSocket closed: ${ws.id}`);

    // Only handle disconnect if user was added to chat
    if (userAdded) {
      // Get user info before removal
      const user = userManager.getUser(ws);

      if (user) {
        const username = user.username;

        // Remove user from the system
        userManager.removeUser(ws);

        console.log(`[UserLeft] ${username} left the chat`);

        // Create and broadcast user left notification
        const leftMessage = createMessage(
          `${username} left the chat`,
          'System',
          MESSAGE_TYPES.USER_LEFT
        );
        leftMessage.leftUser = {
          id: user.id,
          username: user.username
        };

        // Tell all remaining users about the departed user
        broadcastToAll(leftMessage);

        // Update user list for remaining clients
        broadcastUserList();

        // Log current server status
        console.log(`[SERVER] Users online: ${userManager.getUserCount()}`);
      }
    }

    console.log(`[SERVER] Total connections: ${wss.clients.size}\n`);
  });

  /**
   * Handle WebSocket errors
   *
   * Logs errors without crashing the server
   */
  ws.on('error', (error) => {
    console.error(`[SERVER] WebSocket error on ${ws.id}:`, error.message);
  });
});

// ============================================================================
// HTTP ROUTES
// ============================================================================

/**
 * Health check endpoint
 * Useful for monitoring and load balancing
 */
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Chat server is running',
    users: userManager.getUserCount(),
    timestamp: new Date().toISOString()
  });
});

/**
 * Server stats endpoint
 * Provides information about the current state of the server
 */
app.get('/stats', (req, res) => {
  res.json({
    users: userManager.getAllUsers(),
    userCount: userManager.getUserCount(),
    connections: wss.clients.size,
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  });
});

// ============================================================================
// SERVER STARTUP
// ============================================================================

/**
 * Start the server
 *
 * Listen on all network interfaces (0.0.0.0) to accept connections
 * from any machine, not just localhost
 */
server.listen(PORT, '0.0.0.0', () => {
  console.log('\n========================================');
  console.log('   WebSocket Chat Server Started');
  console.log('========================================');
  console.log(`Server running on: http://localhost:${PORT}`);
  console.log(`WebSocket endpoint: ws://localhost:${PORT}/ws`);
  console.log('Open multiple browser windows to chat!');
  console.log('========================================\n');
});

/**
 * Graceful shutdown handler
 *
 * Cleanup connections when server shuts down
 */
process.on('SIGTERM', () => {
  console.log('\n[SERVER] SIGTERM signal received: closing HTTP server');

  // Close HTTP/WebSocket server
  server.close(() => {
    console.log('[SERVER] HTTP server closed');

    // Notify all connected clients about shutdown
    const shutdownMessage = createMessage(
      'Server is shutting down. Goodbye!',
      'System'
    );
    broadcastToAll(shutdownMessage);

    // Close all WebSocket connections
    wss.clients.forEach(ws => {
      ws.close();
    });

    console.log('[SERVER] All WebSocket connections closed');
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    console.error('[SERVER] Could not close connections in time, forcefully shutting down');
    process.exit(1);
  }, 10000);
});

// Log any uncaught exceptions
process.on('uncaughtException', (error) => {
  console.error('[SERVER] Uncaught Exception:', error);
  // In production, you might want to notify admins or log to external service
});
