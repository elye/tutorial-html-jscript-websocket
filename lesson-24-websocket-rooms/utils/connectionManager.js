/**
 * Connection Manager
 *
 * Tracks all active WebSocket connections and associates them with user information.
 * This allows us to:
 * - Map usernames to their WebSocket connections
 * - Retrieve user information from a connection
 * - Safely remove disconnected users
 * - Avoid duplicate usernames
 *
 * Data Structure:
 * {
 *   'username': { ws: WebSocket, joinedAt: timestamp },
 *   'user2': { ws: WebSocket, joinedAt: timestamp }
 * }
 */

class ConnectionManager {
  constructor() {
    // Map of username -> { ws, joinedAt }
    this.connections = new Map();
  }

  /**
   * Add a new connection
   * @param {string} username - The username for this connection
   * @param {WebSocket} ws - The WebSocket connection
   * @returns {boolean} - true if added, false if username already exists
   */
  addConnection(username, ws) {
    // Prevent duplicate usernames from connecting
    if (this.connections.has(username)) {
      return false;
    }

    this.connections.set(username, {
      ws: ws,
      joinedAt: new Date()
    });

    console.log(`[Connection] User "${username}" connected`);
    return true;
  }

  /**
   * Remove a connection by username
   * @param {string} username - The username to remove
   * @returns {boolean} - true if removed, false if not found
   */
  removeConnection(username) {
    const existed = this.connections.has(username);
    if (existed) {
      this.connections.delete(username);
      console.log(`[Connection] User "${username}" disconnected`);
    }
    return existed;
  }

  /**
   * Get a connection by username
   * @param {string} username - The username to look up
   * @returns {WebSocket|null} - The WebSocket or null if not found
   */
  getConnection(username) {
    const connection = this.connections.get(username);
    return connection ? connection.ws : null;
  }

  /**
   * Get user info by username
   * @param {string} username - The username to look up
   * @returns {object|null} - { ws, joinedAt } or null if not found
   */
  getUserInfo(username) {
    return this.connections.get(username) || null;
  }

  /**
   * Find username by WebSocket connection
   * @param {WebSocket} ws - The WebSocket to find
   * @returns {string|null} - The username or null if not found
   */
  getUsernameByWs(ws) {
    for (const [username, info] of this.connections.entries()) {
      if (info.ws === ws) {
        return username;
      }
    }
    return null;
  }

  /**
   * Check if a username is connected
   * @param {string} username - The username to check
   * @returns {boolean}
   */
  isConnected(username) {
    return this.connections.has(username);
  }

  /**
   * Get all connected usernames
   * @returns {string[]} - Array of all connected usernames
   */
  getAllUsernames() {
    return Array.from(this.connections.keys());
  }

  /**
   * Get total number of connections
   * @returns {number}
   */
  getConnectionCount() {
    return this.connections.size;
  }

  /**
   * Clear all connections (useful for server shutdown)
   */
  clearAllConnections() {
    this.connections.clear();
    console.log('[Connection] All connections cleared');
  }
}

// Export a single instance so it's shared across the entire app
module.exports = new ConnectionManager();
