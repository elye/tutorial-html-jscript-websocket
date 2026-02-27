/**
 * LESSON 25: Advanced WebSocket Server - Production Patterns
 *
 * This server demonstrates production-ready WebSocket patterns for reliability:
 *
 * 1. HEARTBEAT/PING-PONG
 *    - Prevents "zombie" connections (appears open but actually dead)
 *    - Detects network failures faster than TCP timeout
 *    - Allows graceful cleanup of dead connections
 *
 * 2. MESSAGE QUEUING
 *    - Queues messages when clients temporarily disconnect
 *    - Delivers queued messages on reconnection
 *    - Prevents message loss during brief outages
 *
 * 3. MESSAGE ACKNOWLEDGMENT
 *    - Server sends ACK when message is received
 *    - Client can track which messages were delivered
 *    - Enables reliable message delivery patterns
 *
 * 4. CONNECTION MANAGEMENT
 *    - Track all active connections
 *    - Monitor health of each connection
 *    - Gracefully cleanup dead connections (prevent memory leaks)
 *
 * 5. ERROR HANDLING & RECOVERY
 *    - Graceful handling of disconnections
 *    - Proper error messages for debugging
 *    - Recovery from transient failures
 *
 * Common Production Issues This Solves:
 *
 * ISSUE #1: Zombie Connections
 *   Problem: Network failures or client crashes leave connections in OPEN state
 *   Impact: Server accumulates thousands of dead connections, consuming resources
 *   Solution: Heartbeat with pong timeout detects and terminates dead connections
 *
 * ISSUE #2: Lost Messages
 *   Problem: Messages sent while client is temporarily disconnected are lost
 *   Impact: Critical data loss, poor user experience
 *   Solution: Queue messages during disconnect, deliver on reconnection
 *
 * ISSUE #3: No Delivery Confirmation
 *   Problem: Server has no way to know if client received the message
 *   Impact: App can't distinguish between delivered and undelivered messages
 *   Solution: ACK system confirms delivery, enables retransmission
 *
 * ISSUE #4: Uncontrolled Resource Growth
 *   Problem: Without active management, connections accumulate indefinitely
 *   Impact: Server runs out of memory or file descriptors
 *   Solution: Active connection tracking and periodic cleanup
 *
 * ISSUE #5: Debugging Nightmare
 *   Problem: Without visibility, hard to understand what's happening
 *   Impact: Takes hours to diagnose connection issues
 *   Solution: Detailed logging and statistics tracking
 */

const express = require('express');
const WebSocket = require('ws');
const http = require('http');

// Import utility modules
const ConnectionManager = require('./utils/connectionManager');
const MessageQueue = require('./utils/messageQueue');
const { setupHeartbeat } = require('./utils/heartbeat');

// ========================================
// CONFIGURATION
// ========================================

const PORT = process.env.PORT || 3000;
const HEARTBEAT_INTERVAL = 30000;    // Send ping every 30 seconds
const HEARTBEAT_TIMEOUT = 60000;     // Expect pong within 60 seconds
const CLEANUP_INTERVAL = 60000;      // Run cleanup every 60 seconds
const STATS_INTERVAL = 30000;        // Log stats every 30 seconds

// ========================================
// INITIALIZE EXPRESS & WEBSOCKET SERVER
// ========================================

const app = express();
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocket.Server({ server });

// Serve static files from public folder
app.use(express.static('public'));

// Initialize managers
const connectionManager = new ConnectionManager();
const messageQueue = new MessageQueue({
  maxMessagesPerClient: 100,   // Keep up to 100 messages per client
  maxMessageAge: 5 * 60 * 1000 // Keep up to 5 minutes old
});

// ========================================
// WEBSOCKET EVENT HANDLERS
// ========================================

/**
 * Handle new WebSocket connections
 *
 * PRODUCTION PATTERN:
 * 1. Register connection in manager (track it)
 * 2. Setup heartbeat (detect dead connections)
 * 3. Deliver any queued messages from previous session
 * 4. Send welcome message with client ID
 */
wss.on('connection', (ws) => {
  // STEP 1: Register this connection
  const clientId = connectionManager.addConnection(ws);
  let heartbeatCleanup = null;

  console.log(`[SERVER] New client connected: ${clientId}`);

  try {
    // STEP 2: Setup heartbeat for dead connection detection
    heartbeatCleanup = setupHeartbeat(ws, {
      interval: HEARTBEAT_INTERVAL,
      timeout: HEARTBEAT_TIMEOUT,
      onDeath: (deadWs) => {
        connectionManager.markUnhealthy(clientId);
        console.log(`[SERVER] Heartbeat failed for ${clientId}`);
      }
    });

    // STEP 3: Send any queued messages from previous session
    const queuedMessages = messageQueue.getQueuedMessages(clientId);
    if (queuedMessages.length > 0) {
      console.log(`[SERVER] Delivering ${queuedMessages.length} queued messages to ${clientId}`);

      queuedMessages.forEach(msg => {
        try {
          ws.send(JSON.stringify(msg));
        } catch (error) {
          console.error(`[SERVER] Failed to deliver queued message to ${clientId}:`, error.message);
        }
      });

      // Clear the queue after delivery
      messageQueue.clearQueue(clientId);
    }

    // STEP 4: Send welcome message with client ID
    // This allows the client to know its ID for tracking
    ws.send(JSON.stringify({
      type: 'welcome',
      clientId,
      timestamp: Date.now(),
      message: 'Connected to server'
    }));

  } catch (error) {
    console.error(`[SERVER] Error during connection setup for ${clientId}:`, error);
    ws.close();
    return;
  }

  // ========================================
  // MESSAGE HANDLER
  // ========================================

  /**
   * Handle incoming messages from client
   *
   * PRODUCTION PATTERNS:
   * 1. Parse and validate message format
   * 2. Check message ID for acknowledgment
   * 3. Send ACK to confirm receipt
   * 4. Process the message
   * 5. Broadcast to other clients if needed
   * 6. Log for debugging/monitoring
   */
  ws.on('message', (data) => {
    try {
      // STEP 1: Parse the message
      const message = JSON.parse(data);

      // Increment message counter for this connection
      connectionManager.incrementMessageCount(clientId);

      // STEP 2 & 3: If message has an ID, send acknowledgment
      // ACK tells client that server received the message
      if (message.id) {
        const ack = {
          type: 'ack',
          id: message.id,
          timestamp: Date.now()
        };

        try {
          ws.send(JSON.stringify(ack));
          console.log(`[SERVER] Sent ACK for message ${message.id} to ${clientId}`);
        } catch (error) {
          console.error(`[SERVER] Failed to send ACK to ${clientId}:`, error.message);
        }
      }

      // STEP 4: Process the message based on type
      if (message.type === 'message' || message.type === 'chat') {
        // Handle regular chat message
        handleChatMessage(clientId, message);
      } else if (message.type === 'ping') {
        // Client is checking if server is responsive
        handlePing(clientId, message);
      } else if (message.type === 'request-status') {
        // Client requesting connection status
        handleStatusRequest(clientId);
      } else {
        console.log(`[SERVER] Unknown message type from ${clientId}: ${message.type}`);
      }

    } catch (error) {
      console.error(`[SERVER] Error processing message from ${clientId}:`, error.message);

      // Send error response to client
      try {
        ws.send(JSON.stringify({
          type: 'error',
          message: 'Server error processing message',
          timestamp: Date.now()
        }));
      } catch (sendError) {
        console.error(`[SERVER] Failed to send error to ${clientId}:`, sendError.message);
      }
    }
  });

  // ========================================
  // ERROR HANDLER
  // ========================================

  ws.on('error', (error) => {
    // In production, different error types need different handling
    console.error(`[SERVER] WebSocket error for ${clientId}:`, error.message);

    // Some errors require cleanup
    connectionManager.markUnhealthy(clientId);
  });

  // ========================================
  // CLOSE HANDLER
  // ========================================

  /**
   * Handle connection close
   *
   * IMPORTANT: When client closes connection, don't immediately remove it
   * Client might reconnect and we want to deliver queued messages
   * Instead, mark as disconnected but keep in manager for a while
   */
  ws.on('close', () => {
    console.log(`[SERVER] Client disconnected: ${clientId}`);

    // Cleanup heartbeat interval
    if (heartbeatCleanup) {
      heartbeatCleanup();
    }

    // Mark connection as unhealthy (but don't remove yet)
    connectionManager.markUnhealthy(clientId);

    // Schedule cleanup after delay (allow time for reconnection)
    // In production, this delay should be configurable
    setTimeout(() => {
      if (connectionManager.isHealthy(clientId) === false) {
        console.log(`[SERVER] Removing disconnected client: ${clientId}`);
        connectionManager.removeConnection(clientId);
      }
    }, 30000); // Wait 30 seconds before cleanup
  });
});

// ========================================
// MESSAGE TYPE HANDLERS
// ========================================

/**
 * Handle chat messages
 * Broadcasts message to all connected clients
 */
function handleChatMessage(fromClientId, message) {
  // Log message for debugging
  console.log(`[SERVER] Chat message from ${fromClientId}: "${message.text}"`);

  // Create broadcast message
  const broadcastMessage = {
    type: 'message',
    from: fromClientId,
    text: message.text,
    timestamp: message.timestamp || Date.now(),
    messageId: message.id
  };

  // Send to all connected clients
  const healthyConnections = connectionManager.getHealthyConnections();

  broadcastMessage.serverReceivedAt = Date.now();
  const broadcastData = JSON.stringify(broadcastMessage);

  let sentCount = 0;
  let failedCount = 0;

  // Broadcast to all healthy connections
  healthyConnections.forEach(conn => {
    try {
      conn.ws.send(broadcastData);
      sentCount++;
    } catch (error) {
      console.error(`[SERVER] Failed to broadcast to ${conn.clientId}:`, error.message);
      failedCount++;
    }
  });

  // For disconnected clients, queue the message
  connectionManager.getAllConnections().forEach(conn => {
    if (!conn.isHealthy || conn.ws.readyState !== conn.ws.OPEN) {
      messageQueue.queueMessage(conn.clientId, broadcastMessage);
    }
  });

  console.log(`[SERVER] Broadcasted to ${sentCount} clients (${failedCount} failed)`);
}

/**
 * Handle ping messages (client connectivity check)
 */
function handlePing(fromClientId, message) {
  const connection = connectionManager.getConnection(fromClientId);

  if (!connection) {
    console.log(`[SERVER] Ping from unknown client: ${fromClientId}`);
    return;
  }

  // Send pong response
  const pong = {
    type: 'pong',
    timestamp: Date.now(),
    serverTime: Date.now(),
    latency: Date.now() - (message.timestamp || Date.now())
  };

  try {
    connection.ws.send(JSON.stringify(pong));
    console.log(`[SERVER] Sent pong to ${fromClientId}`);
  } catch (error) {
    console.error(`[SERVER] Failed to send pong to ${fromClientId}:`, error.message);
  }
}

/**
 * Handle status requests (client asking for server/connection status)
 */
function handleStatusRequest(fromClientId) {
  const connection = connectionManager.getConnection(fromClientId);

  if (!connection) {
    console.log(`[SERVER] Status request from unknown client: ${fromClientId}`);
    return;
  }

  const queueSize = messageQueue.getQueueSize(fromClientId);
  const stats = connectionManager.getStats();

  const statusMessage = {
    type: 'status',
    clientId: fromClientId,
    queuedMessages: queueSize,
    totalConnected: stats.total,
    healthyConnections: stats.healthy,
    timestamp: Date.now()
  };

  try {
    connection.ws.send(JSON.stringify(statusMessage));
  } catch (error) {
    console.error(`[SERVER] Failed to send status to ${fromClientId}:`, error.message);
  }
}

// ========================================
// BACKGROUND TASKS
// ========================================

/**
 * Periodic cleanup task
 *
 * PRODUCTION PATTERN:
 * Run cleanup regularly to prevent resource accumulation
 * This removes:
 * 1. Dead connections (CLOSED state)
 * 2. Idle connections (no heartbeat in X seconds)
 * 3. Expired queued messages
 */
setInterval(() => {
  console.log(`[SERVER] Running cleanup...`);

  // Cleanup dead connections
  const removedConnections = connectionManager.cleanup(5 * 60 * 1000);

  // Cleanup expired messages
  const removedMessages = messageQueue.cleanup();

  console.log(`[SERVER] Cleanup complete: removed ${removedConnections} connections, ${removedMessages} messages`);
}, CLEANUP_INTERVAL);

/**
 * Periodic statistics logging
 *
 * PRODUCTION PATTERN:
 * Log statistics regularly to monitor system health
 * Useful for:
 * 1. Detecting memory leaks (connections growing unbounded)
 * 2. Identifying performance issues
 * 3. Capacity planning
 * 4. Alerting on anomalies
 */
setInterval(() => {
  const connStats = connectionManager.getStats();
  const queueStats = messageQueue.getStats();

  console.log(`
[SERVER STATS] ${new Date().toISOString()}
Connections: ${connStats.total} (${connStats.healthy} healthy)
Messages - Queued: ${queueStats.currentlyQueued}, Delivered: ${queueStats.totalDelivered}, Discarded: ${queueStats.totalDiscarded}
`);

  // In production, these stats would be sent to a monitoring system
  // Examples: Prometheus, DataDog, CloudWatch, New Relic, etc.
}, STATS_INTERVAL);

// ========================================
// HTTP ENDPOINTS
// ========================================

/**
 * Health check endpoint
 * Used by load balancers and monitoring systems
 */
app.get('/health', (req, res) => {
  const stats = connectionManager.getStats();

  res.json({
    status: 'healthy',
    timestamp: Date.now(),
    connections: stats.total,
    healthyConnections: stats.healthy
  });
});

/**
 * Statistics endpoint
 * Shows server statistics (useful for debugging)
 */
app.get('/stats', (req, res) => {
  const connStats = connectionManager.getStats();
  const queueStats = messageQueue.getStats();

  res.json({
    timestamp: Date.now(),
    connections: connStats,
    messageQueue: queueStats
  });
});

/**
 * Status report endpoint
 * Shows detailed server status (text format)
 */
app.get('/status', (req, res) => {
  const report = connectionManager.getReport() +
                messageQueue.getReport();

  res.type('text/plain').send(report);
});

// ========================================
// SERVER STARTUP
// ========================================

server.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════╗
║   LESSON 25: Advanced WebSocket Server ║
║   Production Patterns & Reliability    ║
╚════════════════════════════════════════╝

Server running on http://localhost:${PORT}

Features:
✓ Heartbeat/Ping-Pong detection
✓ Message queuing for disconnections
✓ Message acknowledgment system
✓ Connection health monitoring
✓ Periodic cleanup
✓ Statistics tracking

Endpoints:
- WS: ws://localhost:${PORT}
- HTTP: http://localhost:${PORT}
- Health: http://localhost:${PORT}/health
- Stats: http://localhost:${PORT}/stats
- Status: http://localhost:${PORT}/status

Learn more in the documentation files.
  `);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('[SERVER] SIGTERM received, shutting down gracefully...');

  // Close all connections
  connectionManager.clear();
  server.close(() => {
    console.log('[SERVER] Server closed');
    process.exit(0);
  });

  // Force close after 10 seconds
  setTimeout(() => {
    console.error('[SERVER] Forced shutdown');
    process.exit(1);
  }, 10000);
});

module.exports = app;
