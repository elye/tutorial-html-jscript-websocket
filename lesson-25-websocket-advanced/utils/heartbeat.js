/**
 * Heartbeat Utility Module
 *
 * Implements the ping/pong WebSocket heartbeat mechanism to detect dead connections.
 * This is crucial in production because network transitions (WiFi to mobile, etc.)
 * may leave connections in a "zombie" state where they appear open but aren't functional.
 *
 * Heartbeat Flow:
 * 1. Server sends PING at regular intervals (every 30 seconds in this example)
 * 2. WebSocket protocol automatically responds with PONG
 * 3. Server monitors if PONG is received within timeout window (1 minute)
 * 4. If PONG not received, connection is terminated (dead connection)
 * 5. Client can detect connection loss and trigger reconnection
 */

/**
 * Initialize heartbeat for a WebSocket connection
 *
 * @param {WebSocket} ws - The WebSocket connection
 * @param {Object} options - Configuration options
 * @param {number} options.interval - Ping interval in milliseconds (default: 30000)
 * @param {number} options.timeout - Pong timeout in milliseconds (default: 60000)
 * @param {Function} options.onDeath - Callback when connection dies
 * @returns {Function} Cleanup function to stop heartbeat
 */
function setupHeartbeat(ws, options = {}) {
  const {
    interval = 30000,      // Send ping every 30 seconds
    timeout = 60000,       // Expect pong within 60 seconds
    onDeath = () => {}     // Called when connection is dead
  } = options;

  // Track if we're waiting for a pong response
  let isAlive = true;

  // Set up the ping interval
  const pingInterval = setInterval(() => {
    // If we haven't received a pong from the last ping, connection is dead
    if (!isAlive) {
      console.log('[Heartbeat] No pong received, terminating connection');
      clearInterval(pingInterval);
      clearTimeout(pongTimeout);
      ws.terminate();
      onDeath(ws);
      return;
    }

    // Reset the alive flag - we'll set it to true if pong is received
    isAlive = false;

    // Send ping to the client
    // The WebSocket protocol automatically handles the pong response
    try {
      ws.ping();
      console.log('[Heartbeat] Sent ping');
    } catch (error) {
      console.error('[Heartbeat] Error sending ping:', error.message);
      clearInterval(pingInterval);
      clearTimeout(pongTimeout);
      onDeath(ws);
    }

    // Set a timeout for the pong response
    // If pong doesn't arrive within this time, we'll consider the connection dead
    const pongTimeout = setTimeout(() => {
      if (!isAlive) {
        console.log('[Heartbeat] Pong timeout, connection is dead');
        ws.terminate();
        onDeath(ws);
      }
    }, timeout);

    // Clear previous timeout to avoid memory leak
    if (ws.pongTimeout) {
      clearTimeout(ws.pongTimeout);
    }
    ws.pongTimeout = pongTimeout;
  }, interval);

  // Handle pong responses (WebSocket automatically responds to ping with pong)
  // But we can explicitly handle pong messages in custom implementations
  const handlePong = () => {
    isAlive = true;
    console.log('[Heartbeat] Received pong');

    // Clear the pong timeout since we received the pong
    if (ws.pongTimeout) {
      clearTimeout(ws.pongTimeout);
    }
  };

  // Attach pong handler to the WebSocket
  ws.on('pong', handlePong);

  // Return cleanup function
  return () => {
    clearInterval(pingInterval);
    if (ws.pongTimeout) {
      clearTimeout(ws.pongTimeout);
    }
    ws.removeListener('pong', handlePong);
  };
}

/**
 * Get heartbeat status
 * Returns true if the connection is healthy (last pong received recently)
 *
 * @param {WebSocket} ws - The WebSocket connection
 * @returns {boolean} True if connection is healthy
 */
function isHeartbeatHealthy(ws) {
  return ws.isAlive === true;
}

module.exports = {
  setupHeartbeat,
  isHeartbeatHealthy
};
