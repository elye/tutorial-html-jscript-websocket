/**
 * LESSON 21: Real-Time Notifications System
 * WebSocket Server with Targeted Notifications
 *
 * This server demonstrates how to:
 * 1. Maintain a WebSocket connection with multiple clients
 * 2. Track connected users and their socket connections
 * 3. Send notifications to specific users or broadcast to all
 * 4. Handle different types of notifications
 * 5. Integrate WebSocket with Express HTTP server
 */

// Import required modules
const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');

// Import route handlers
const adminRoutes = require('./routes/admin');

// Import notification manager
const NotificationManager = require('./utils/notificationManager');

// Initialize Express app
const app = express();

// Middleware setup
// =====================================
// Parse JSON request bodies
app.use(express.json());

// Serve static files from the public directory
// This serves our HTML, CSS, and client-side JavaScript
app.use(express.static(path.join(__dirname, 'public')));

// Initialize the notification manager
// This utility handles storing and retrieving notification history
const notificationManager = new NotificationManager();

// Create an HTTP server from our Express app
// We need this to attach the WebSocket server to the same port
const server = http.createServer(app);

/**
 * WEBSOCKET SERVER SETUP
 * ========================
 * Create a WebSocket server attached to our HTTP server
 * This allows clients to establish persistent bidirectional connections
 *
 * Why use a separate server instance?
 * - The 'ws' library can operate independently of specific HTTP servers
 * - By attaching to our HTTP server, both HTTP and WebSocket traffic
 *   can be served from the same port (3000 in our case)
 * - This simplifies deployment and port management
 */
const wss = new WebSocket.Server({ server });

/**
 * CLIENT CONNECTION TRACKING
 * ===========================
 * We maintain a Map to track all connected clients
 *
 * Structure:
 * {
 *   userId1: { ws: WebSocketConnection, connectedAt: timestamp },
 *   userId2: { ws: WebSocketConnection, connectedAt: timestamp },
 *   ...
 * }
 *
 * This allows us to:
 * - Send targeted messages to specific users
 * - Track who is currently connected
 * - Identify when users disconnect
 * - Manage multiple connections per user (if needed)
 */
const connectedClients = new Map();

/**
 * WEBSOCKET CONNECTION HANDLER
 * =============================
 * This fires when a new WebSocket client connects
 *
 * Event flow:
 * 1. Client opens WebSocket connection
 * 2. 'connection' event fires with the WebSocket object
 * 3. We wait for the client to send an 'authenticate' message
 * 4. Only after authentication do we track them in connectedClients
 *
 * Why require authentication?
 * - We need to know which user is sending messages
 * - This prevents spoofing or impersonation
 * - It allows us to send targeted notifications
 */
wss.on('connection', (ws) => {
  console.log('New WebSocket client connected');

  /**
   * MESSAGE EVENT HANDLER
   * =====================
   * Fired when the client sends a message via WebSocket
   *
   * We expect JSON messages with different types:
   * - 'authenticate': Client identifies itself
   * - 'mark-read': User marks notifications as read
   */
  ws.on('message', (message) => {
    try {
      const data = JSON.parse(message);

      /**
       * AUTHENTICATION MESSAGE
       * ======================
       * Client sends: { type: 'authenticate', userId: 'user123' }
       *
       * We:
       * 1. Extract the userId
       * 2. Store the WebSocket connection associated with this user
       * 3. Send a welcome message confirming connection
       *
       * This allows us to send notifications to 'user123' in the future
       */
      if (data.type === 'authenticate') {
        const userId = data.userId;

        // Store this client's connection
        connectedClients.set(userId, {
          ws: ws,
          connectedAt: new Date()
        });

        console.log(`User ${userId} authenticated via WebSocket`);

        // Send welcome message to the client
        ws.send(JSON.stringify({
          type: 'connection-confirmed',
          userId: userId,
          message: 'Connected to notification server'
        }));
      }

      /**
       * MARK AS READ MESSAGE
       * ====================
       * Client sends: { type: 'mark-read', notificationId: 'id123' }
       *
       * This is for handling user interactions
       * In a real app, you might want to store this in a database
       */
      if (data.type === 'mark-read') {
        console.log(`Notification marked as read: ${data.notificationId}`);
      }
    } catch (error) {
      console.error('Error processing message:', error);
    }
  });

  /**
   * DISCONNECT EVENT HANDLER
   * ========================
   * Fired when a WebSocket client disconnects
   *
   * This can happen due to:
   * - User closing the website/tab
   * - Browser tab crashes
   * - Network interruption
   * - Server closing the connection
   * - Network timeout
   *
   * We search for and remove this connection from our tracking
   * This prevents us from trying to send messages to dead connections
   */
  ws.on('close', () => {
    console.log('Client disconnected');

    // Find and remove this client from our tracking
    for (const [userId, clientData] of connectedClients.entries()) {
      if (clientData.ws === ws) {
        connectedClients.delete(userId);
        console.log(`User ${userId} removed from connected clients`);
        break;
      }
    }
  });

  /**
   * ERROR EVENT HANDLER
   * ===================
   * Fired if there's an error with the WebSocket connection
   * We log it for debugging purposes
   */
  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
  });
});

/**
 * INTERNAL NOTIFICATION SENDING FUNCTION
 * =======================================
 * This function is called by admin routes to send notifications
 *
 * Parameters:
 * - notification: Object containing title, message, type, timestamp, id
 * - targetUserId: Optional - if specified, send only to that user
 *   If not specified, broadcast to all connected users
 *
 * Returns:
 * - { sent: number, failed: number } - how many messages succeeded/failed
 */
function sendNotificationToClients(notification, targetUserId = null) {
  let sent = 0;
  let failed = 0;

  // Convert notification to JSON string once (more efficient)
  const messageJson = JSON.stringify({
    type: 'notification',
    data: notification
  });

  if (targetUserId) {
    /**
     * TARGETED NOTIFICATION
     * =====================
     * Send to one specific user
     *
     * Use cases:
     * - Personal messages
     * - User-specific alerts
     * - Notifications about user's own account
     */
    const clientData = connectedClients.get(targetUserId);

    if (clientData && clientData.ws.readyState === WebSocket.OPEN) {
      try {
        clientData.ws.send(messageJson);
        sent++;
        console.log(`Notification sent to user: ${targetUserId}`);
      } catch (error) {
        console.error(`Failed to send notification to ${targetUserId}:`, error);
        failed++;
        // Remove the dead connection
        connectedClients.delete(targetUserId);
      }
    } else {
      console.log(`User ${targetUserId} not connected - notification queued`);
      // In a real app, you might queue this for when they reconnect
      failed++;
    }
  } else {
    /**
     * BROADCAST NOTIFICATION
     * ======================
     * Send to all connected users
     *
     * Use cases:
     * - System announcements
     * - Server maintenance notices
     * - Important updates for everyone
     * - Breaking news
     */
    console.log(`Broadcasting notification to ${connectedClients.size} connected users`);

    for (const [userId, clientData] of connectedClients.entries()) {
      if (clientData.ws.readyState === WebSocket.OPEN) {
        try {
          clientData.ws.send(messageJson);
          sent++;
        } catch (error) {
          console.error(`Failed to send to ${userId}:`, error);
          failed++;
          // Remove the dead connection
          connectedClients.delete(userId);
        }
      }
    }
  }

  return { sent, failed };
}

/**
 * EXPOSE NOTIFICATION FUNCTION TO ROUTES
 * =======================================
 * Pass our notification sending function to the admin routes
 * This allows them to send notifications when creating them
 * They'll have access to: sendNotificationToClients and notificationManager
 */

// Register admin routes with injected dependencies
app.use('/api', adminRoutes({
  sendNotificationToClients,
  notificationManager
}));

/**
 * ROOT ROUTE
 * ==========
 * Serves the main application page (index.html)
 * Express.static already handles this, but we can add a specific route if needed
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/**
 * DIAGNOSTIC ROUTE
 * ================
 * Returns information about currently connected clients
 * Useful for debugging and monitoring
 *
 * Response: { totalConnected: number, userIds: [...] }
 */
app.get('/api/status', (req, res) => {
  const userIds = Array.from(connectedClients.keys());
  res.json({
    totalConnected: connectedClients.size,
    userIds: userIds,
    timestamp: new Date()
  });
});

/**
 * SERVER STARTUP
 * ==============
 * Start the HTTP server, which also serves WebSocket connections
 *
 * The server listens on:
 * - Port 3000 (can be changed via PORT environment variable)
 * - All network interfaces by default (0.0.0.0)
 */
const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════╗
║   Notification Server Running              ║
├════════════════════════════════════════════┤
║                                            ║
║   HTTP:      http://localhost:${PORT}     ║
║   WebSocket: ws://localhost:${PORT}       ║
║                                            ║
║   Open a browser to http://localhost:${PORT} ║
║   and start receiving notifications!       ║
║                                            ║
╚════════════════════════════════════════════╝
  `);
});

/**
 * GRACEFUL SHUTDOWN
 * =================
 * Handle server shutdown gracefully
 * This allows connected clients to reconnect cleanly
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(() => {
    console.log('HTTP server closed');
    process.exit(0);
  });
});
