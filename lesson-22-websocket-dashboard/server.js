/**
 * WebSocket Dashboard Server
 *
 * This server implements a real-time metrics dashboard using WebSockets.
 * It generates fake system metrics and broadcasts them to all connected clients
 * at regular intervals (every 1-2 seconds).
 *
 * The server provides:
 * - HTTP server for serving static dashboard files
 * - WebSocket server for real-time metric broadcasting
 * - Metrics generation and management
 * - Full state synchronization for new clients
 * - Graceful connection handling
 *
 * Architecture Overview:
 * 1. HTTP server serves static files (HTML, CSS, JS)
 * 2. WebSocket server handles real-time connections
 * 3. Metrics are generated at regular intervals
 * 4. All connected clients receive metric broadcasts
 * 5. New clients receive full state snapshot
 *
 * Performance Considerations:
 * - High-frequency updates (1-2 seconds)
 * - Efficient message parsing (JSON)
 * - Minimal message size (only changed metrics)
 * - Client-side throttling for DOM updates
 */

// Import required modules
const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');

// Import our custom utility modules
const metricsGenerator = require('./utils/metricsGenerator');
const dataManager = require('./utils/dataManager');

// Constants for the server configuration
const PORT = 3000;
const METRICS_BROADCAST_INTERVAL = 1500; // Broadcast metrics every 1.5 seconds

// Create Express app instance
const app = express();

// Create HTTP server from Express app
const server = http.createServer(app);

/**
 * Create WebSocket server instance
 *
 * The WebSocket server is attached to the HTTP server and will handle
 * real-time bidirectional communication with clients.
 *
 * clientTracking: true - Server tracks all connected clients
 * perMessageDeflate: false - Disable compression for lower latency
 */
const wss = new WebSocket.Server({
  server: server,
  clientTracking: true,
  perMessageDeflate: false
});

// ============================================================================
// HTTP Server Configuration - Serve static dashboard files
// ============================================================================

/**
 * Serve static files from the 'public' directory
 * This middleware makes our HTML, CSS, and client-side JavaScript available
 */
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Root route - serves the main dashboard
 * When user navigates to http://localhost:3000/, they get index.html
 */
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

/**
 * API endpoint to get current metrics (useful for initial state)
 * Returns the complete state including current values, min, and max
 */
app.get('/api/metrics', (req, res) => {
  res.json(dataManager.getCompleteState());
});

// ============================================================================
// WebSocket Server Configuration - Handle real-time connections
// ============================================================================

/**
 * Handle new WebSocket connections
 *
 * When a client connects via WebSocket:
 * 1. Send them the complete current state
 * 2. Keep them connected for future broadcasts
 * 3. Handle any incoming messages from the client
 * 4. Clean up when they disconnect
 */
wss.on('connection', (ws, req) => {
  // Log connection for debugging
  const clientIP = req.socket.remoteAddress;
  const clientPort = req.socket.remotePort;
  console.log(`[${new Date().toISOString()}] Client connected from ${clientIP}:${clientPort}`);
  console.log(`[${new Date().toISOString()}] Total connected clients: ${wss.clients.size}`);

  /**
   * Send complete state to new client
   *
   * New clients need to know the current state, including:
   * - Current metric values
   * - Historical min values
   * - Historical max values
   * - Last update timestamp
   *
   * This ensures the dashboard doesn't start with empty values
   */
  const initialState = dataManager.getCompleteState();
  ws.send(JSON.stringify({
    type: 'state_update',
    data: initialState
  }));

  /**
   * Handle messages from the client
   *
   * Clients may send various types of messages:
   * - ping/pong for keep-alive
   * - reset requests to clear data
   * - configuration changes
   */
  ws.on('message', (message) => {
    try {
      const parsedMessage = JSON.parse(message);

      // Handle ping messages from client (for connection keep-alive)
      if (parsedMessage.type === 'ping') {
        ws.send(JSON.stringify({ type: 'pong' }));
      }

      // Handle reset request from client
      if (parsedMessage.type === 'reset') {
        metricsGenerator.resetMetrics();
        dataManager.resetAll();
        console.log(`[${new Date().toISOString()}] Metrics reset by client`);
      }

      // Handle subscribe requests (for future feature - topic-based updates)
      if (parsedMessage.type === 'subscribe') {
        // Could implement topic-based subscriptions here in the future
        console.log(`[${new Date().toISOString()}] Client subscribed to: ${parsedMessage.topic}`);
      }

    } catch (error) {
      // Log message parsing errors but don't crash
      console.error('Error parsing client message:', error.message);
    }
  });

  /**
   * Handle client disconnection
   *
   * When a client disconnecting, we clean up and log the event.
   * The 'close' event is automatically fired when the connection ends.
   */
  ws.on('close', () => {
    console.log(`[${new Date().toISOString()}] Client disconnected from ${clientIP}:${clientPort}`);
    console.log(`[${new Date().toISOString()}] Total connected clients: ${wss.clients.size}`);
  });

  /**
   * Handle connection errors
   *
   * WebSocket errors are logged for debugging purposes.
   * The connection will automatically be closed after an error.
   */
  ws.on('error', (error) => {
    console.error(`[${new Date().toISOString()}] WebSocket error from ${clientIP}:${clientPort}:`, error.message);
  });
});

// ============================================================================
// Metrics Broadcasting - Send updates to all connected clients
// ============================================================================

/**
 * Main metrics broadcast loop
 *
 * This setInterval function:
 * 1. Generates new metrics every 1.5 seconds
 * 2. Updates the server's data store
 * 3. Broadcasts the new metrics to all connected clients
 * 4. Only sends if there are connected clients (optimization)
 *
 * The broadcast happens at a fixed interval regardless of how many
 * clients are connected, ensuring consistent update frequency.
 */
const broadcastInterval = setInterval(() => {
  // Generate fresh metrics using our metrics generator
  const newMetrics = metricsGenerator.generateMetrics();

  // Update the server's data store with new values and track min/max
  dataManager.updateMetrics(newMetrics);

  // Only broadcast if there are connected clients
  // This is an optimization to avoid generating metrics when no one is listening
  if (wss.clients.size > 0) {
    // Create a message object to send to clients
    const message = JSON.stringify({
      type: 'metrics_update',
      data: {
        current: newMetrics,
        minValues: dataManager.getMinValues(),
        maxValues: dataManager.getMaxValues(),
        timestamp: Date.now()
      }
    });

    /**
     * Broadcast to all connected clients
     *
     * The forEach loop iterates through all connected WebSocket clients.
     * Messages are sent with SEND_QUEUED state handling:
     * - If client is ready, message is sent immediately
     * - If client has backlog, message is queued
     *
     * A try-catch wraps each send in case a client disconnects mid-broadcast
     */
    wss.clients.forEach((client) => {
      // Only send to clients in OPEN state
      if (client.readyState === WebSocket.OPEN) {
        try {
          client.send(message);
        } catch (error) {
          // If send fails, the client is likely disconnecting
          console.error('Error sending metrics to client:', error.message);
        }
      }
    });

    // Log broadcast info every 10 broadcasts (every 15 seconds)
    // to keep console clean while still showing server is working
    if (Math.random() < 0.1) {
      console.log(`[${new Date().toISOString()}] Broadcast to ${wss.clients.size} clients: CPU=${newMetrics.cpu.toFixed(1)}% Memory=${newMetrics.memory.toFixed(1)}%`);
    }
  }
}, METRICS_BROADCAST_INTERVAL);

// ============================================================================
// Server Startup and Shutdown Handling
// ============================================================================

/**
 * Start the HTTP server
 *
 * The server listens on all network interfaces (0.0.0.0) on port 3000.
 * Once started, it's ready to accept both HTTP and WebSocket connections.
 */
server.listen(PORT, () => {
  const timestamp = new Date().toISOString();
  console.log(`\n${'='.repeat(70)}`);
  console.log(`[${timestamp}] WebSocket Dashboard Server Started`);
  console.log(`${'='.repeat(70)}`);
  console.log(`HTTP Server: http://localhost:${PORT}`);
  console.log(`Dashboard: http://localhost:${PORT}/`);
  console.log(`API Status: http://localhost:${PORT}/api/metrics`);
  console.log(`WebSocket: ws://localhost:${PORT}`);
  console.log(`${'='.repeat(70)}\n`);
});

/**
 * Graceful shutdown handler
 *
 * When the process receives a SIGINT signal (Ctrl+C), this handler:
 * 1. Stops generating new metrics
 * 2. Closes the server (no new connections)
 * 3. Closes all WebSocket connections
 * 4. Exits the process cleanly
 */
process.on('SIGINT', () => {
  console.log('\n[Shutdown] Received SIGINT signal...');
  console.log('[Shutdown] Stopping metrics broadcast...');

  // Clear the metrics broadcast interval
  clearInterval(broadcastInterval);

  console.log('[Shutdown] Closing server...');

  // Close the HTTP/WebSocket server
  server.close(() => {
    console.log('[Shutdown] Server closed successfully');
    console.log('[Shutdown] Exiting process');
    process.exit(0);
  });

  // If server doesn't close within 5 seconds, force exit
  setTimeout(() => {
    console.error('[Shutdown] Server did not close in time, forcing exit');
    process.exit(1);
  }, 5000);
});

/**
 * Unhandled error handler
 *
 * Catches any unexpected errors in the server to prevent silent failures
 */
process.on('uncaughtException', (error) => {
  console.error('[Error] Uncaught Exception:', error);
  process.exit(1);
});

/**
 * Unhandled promise rejection handler
 *
 * Catches any unhandled promise rejections
 */
process.on('unhandledRejection', (reason, promise) => {
  console.error('[Error] Unhandled Rejection at:', promise, 'reason:', reason);
});
