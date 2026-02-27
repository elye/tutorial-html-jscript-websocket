/**
 * Connection Manager Module
 *
 * Manages WebSocket connections with health monitoring and tracking.
 * This enables the server to:
 * 1. Know which connections are active and healthy
 * 2. Track metadata about each connection (client ID, health status, etc.)
 * 3. Cleanup dead connections to prevent memory leaks
 * 4. Broadcast notifications to all/specific connected clients
 *
 * Why This Matters in Production:
 * - Connections aren't always properly closed (client crashes, network failures)
 * - Without active tracking, you could accumulate zombie connections
 * - This consumes memory and file descriptors (which are limited OS resources)
 * - Eventually, the server runs out of file descriptors and can't accept new connections
 */

class ConnectionManager {
  constructor() {
    // Map of client ID -> { ws, lastHeartbeat, messageCount, createdAt }
    this.connections = new Map();

    // Monotonically increasing ID for each connection
    this.nextClientId = 1;
  }

  /**
   * Register a new WebSocket connection
   * Called when a new client connects
   *
   * @param {WebSocket} ws - The WebSocket connection
   * @returns {string} Unique client ID for this connection
   */
  addConnection(ws) {
    const clientId = String(this.nextClientId++);

    const connectionMetadata = {
      ws,
      clientId,
      createdAt: Date.now(),
      lastHeartbeatAck: Date.now(),  // Track last successful heartbeat
      messageCount: 0,                // Track messages sent/received
      lastMessageTime: Date.now(),
      isHealthy: true
    };

    this.connections.set(clientId, connectionMetadata);

    console.log(`[ConnectionManager] New connection: ${clientId} (Total: ${this.connections.size})`);
    return clientId;
  }

  /**
   * Remove a connection from tracking
   * Called when a client disconnects or connection dies
   *
   * @param {string} clientId - The client ID
   */
  removeConnection(clientId) {
    const connection = this.connections.get(clientId);

    if (connection) {
      // Close the WebSocket if it's still open
      if (connection.ws.readyState === connection.ws.OPEN) {
        try {
          connection.ws.close();
        } catch (error) {
          // Already closed, ignore
        }
      }

      this.connections.delete(clientId);
      console.log(`[ConnectionManager] Connection removed: ${clientId} (Total: ${this.connections.size})`);
    }
  }

  /**
   * Update heartbeat acknowledgment time
   * Called when a pong is received or ping is acknowledged
   *
   * @param {string} clientId - The client ID
   */
  updateHeartbeat(clientId) {
    const connection = this.connections.get(clientId);

    if (connection) {
      connection.lastHeartbeatAck = Date.now();
      connection.isHealthy = true;
    }
  }

  /**
   * Mark connection as unhealthy
   * Called when heartbeat fails or timeout occurs
   *
   * @param {string} clientId - The client ID
   */
  markUnhealthy(clientId) {
    const connection = this.connections.get(clientId);

    if (connection) {
      connection.isHealthy = false;
      console.log(`[ConnectionManager] Connection marked unhealthy: ${clientId}`);
    }
  }

  /**
   * Increment message counter for a connection
   *
   * @param {string} clientId - The client ID
   */
  incrementMessageCount(clientId) {
    const connection = this.connections.get(clientId);

    if (connection) {
      connection.messageCount++;
      connection.lastMessageTime = Date.now();
    }
  }

  /**
   * Get metadata for a specific connection
   *
   * @param {string} clientId - The client ID
   * @returns {Object|null} Connection metadata or null if not found
   */
  getConnection(clientId) {
    return this.connections.get(clientId) || null;
  }

  /**
   * Get all active connections
   *
   * @returns {Array} Array of connection metadata objects
   */
  getAllConnections() {
    return Array.from(this.connections.values());
  }

  /**
   * Get count of active connections
   *
   * @returns {number} Number of active connections
   */
  getConnectionCount() {
    return this.connections.size;
  }

  /**
   * Get healthy connections only
   * Useful for broadcasting messages only to healthy clients
   *
   * @returns {Array} Array of healthy connections
   */
  getHealthyConnections() {
    return Array.from(this.connections.values())
      .filter(conn => conn.isHealthy && conn.ws.readyState === conn.ws.OPEN);
  }

  /**
   * Check if connection is healthy and open
   *
   * @param {string} clientId - The client ID
   * @returns {boolean} True if connection is healthy and open
   */
  isHealthy(clientId) {
    const connection = this.connections.get(clientId);

    if (!connection) return false;

    return connection.isHealthy &&
           connection.ws.readyState === connection.ws.OPEN;
  }

  /**
   * Get connection statistics
   * Useful for monitoring and debugging
   *
   * @returns {Object} Statistics about all connections
   */
  getStats() {
    const allConnections = Array.from(this.connections.values());

    const stats = {
      total: allConnections.length,
      healthy: allConnections.filter(c => c.isHealthy).length,
      totalMessages: allConnections.reduce((sum, c) => sum + c.messageCount, 0),
      oldestConnectionAge: allConnections.length > 0
        ? Math.round((Date.now() - allConnections[0].createdAt) / 1000)
        : 0
    };

    return stats;
  }

  /**
   * Cleanup dead connections
   * Should be called periodically to clean up connections that are no longer valid
   * This prevents zombie connections from consuming resources
   *
   * @param {number} maxIdleTime - Max idle time in milliseconds (default: 5 minutes)
   * @returns {number} Number of connections removed
   */
  cleanup(maxIdleTime = 5 * 60 * 1000) {
    const now = Date.now();
    let removed = 0;

    for (const [clientId, connection] of this.connections.entries()) {
      // Remove if:
      // 1. WebSocket is in CLOSED state
      // 2. Connection is marked as unhealthy
      // 3. No heartbeat ack received for too long
      const isDeadConnection =
        connection.ws.readyState === connection.ws.CLOSED ||
        (now - connection.lastHeartbeatAck > maxIdleTime);

      if (isDeadConnection) {
        this.removeConnection(clientId);
        removed++;
      }
    }

    if (removed > 0) {
      console.log(`[ConnectionManager] Cleaned up ${removed} dead connections`);
    }

    return removed;
  }

  /**
   * Reset all connections (useful for testing or emergency shutdown)
   */
  clear() {
    for (const [clientId] of this.connections.entries()) {
      this.removeConnection(clientId);
    }
  }

  /**
   * Get formatted connection report
   * Shows detailed information about each connection
   *
   * @returns {string} Formatted report
   */
  getReport() {
    const connections = Array.from(this.connections.values());

    let report = `\n=== CONNECTION REPORT (${connections.length} total) ===\n`;

    connections.forEach(conn => {
      const age = Math.round((Date.now() - conn.createdAt) / 1000);
      const readyState = ['CLOSED', 'CONNECTING', 'OPEN', 'CLOSING'][conn.ws.readyState];
      report += `Client ${conn.clientId}: ${readyState} (${age}s old, ${conn.messageCount} msgs, healthy=${conn.isHealthy})\n`;
    });

    report += `\n${this.getStats().total} total connections\n`;
    return report;
  }
}

module.exports = ConnectionManager;
