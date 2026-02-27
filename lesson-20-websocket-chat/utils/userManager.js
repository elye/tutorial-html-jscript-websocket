/**
 * User Manager Module
 *
 * This module manages connected users in the chat application.
 * It maintains a collection of users and provides methods to:
 * - Add new users when they connect
 * - Remove users when they disconnect
 * - Retrieve user information
 * - Track all connected users
 */

class UserManager {
  /**
   * Initialize the UserManager
   * Users are stored in a Map with WebSocket connection as key
   */
  constructor() {
    // Map to store users: Map<ws, userObject>
    // This allows O(1) lookup time for user operations
    this.users = new Map();
  }

  /**
   * Add a new user to the chat
   *
   * @param {WebSocket} ws - The WebSocket connection object
   * @param {string} username - The username/nickname of the user
   * @returns {Object} The user object that was added
   */
  addUser(ws, username) {
    // Create a user object with unique ID, username, and join time
    const user = {
      id: ws.id || this.generateUserId(),
      username: username || 'Anonymous',
      joinedAt: new Date().toISOString(),
      ws: ws // Store reference to WebSocket for later use
    };

    // Store the user in our Map for quick access
    this.users.set(ws, user);

    // Log the new user for debugging purposes
    console.log(`[UserManager] User added: ${user.username} (ID: ${user.id})`);

    return user;
  }

  /**
   * Remove a user from the chat
   *
   * @param {WebSocket} ws - The WebSocket connection object of user to remove
   * @returns {Object|null} The user object that was removed, or null if not found
   */
  removeUser(ws) {
    // Retrieve the user before deleting
    const user = this.users.get(ws);

    if (!user) {
      console.log('[UserManager] Attempted to remove non-existent user');
      return null;
    }

    // Remove the user from our Map
    this.users.delete(ws);

    // Log the removal for debugging
    console.log(`[UserManager] User removed: ${user.username} (ID: ${user.id})`);

    return user;
  }

  /**
   * Get a user by their WebSocket connection
   *
   * @param {WebSocket} ws - The WebSocket connection object
   * @returns {Object|null} The user object, or null if not found
   */
  getUser(ws) {
    return this.users.get(ws) || null;
  }

  /**
   * Get all connected users
   *
   * @returns {Array} Array of all user objects (excluding WebSocket reference)
   */
  getAllUsers() {
    // Convert Map values to array and exclude ws reference (circular)
    return Array.from(this.users.values()).map(user => ({
      id: user.id,
      username: user.username,
      joinedAt: user.joinedAt
    }));
  }

  /**
   * Get count of connected users
   *
   * @returns {number} Number of users currently connected
   */
  getUserCount() {
    return this.users.size;
  }

  /**
   * Check if a user exists by WebSocket connection
   *
   * @param {WebSocket} ws - The WebSocket connection object
   * @returns {boolean} True if user exists, false otherwise
   */
  userExists(ws) {
    return this.users.has(ws);
  }

  /**
   * Generate a unique user ID
   * Uses timestamp and random number for uniqueness
   *
   * @returns {string} A unique user ID
   */
  generateUserId() {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  /**
   * Clear all users (useful for server restart)
   *
   * @returns {number} Number of users cleared
   */
  clearAllUsers() {
    const count = this.users.size;
    this.users.clear();
    console.log(`[UserManager] Cleared ${count} users`);
    return count;
  }

  /**
   * Get user by username
   * Useful for searching or validating unique usernames
   *
   * @param {string} username - The username to search for
   * @returns {Object|null} The user object, or null if not found
   */
  getUserByUsername(username) {
    for (const user of this.users.values()) {
      if (user.username === username) {
        return user;
      }
    }
    return null;
  }

  /**
   * Update user's username
   *
   * @param {WebSocket} ws - The WebSocket connection object
   * @param {string} newUsername - The new username
   * @returns {boolean} True if update was successful, false if user not found
   */
  updateUsername(ws, newUsername) {
    const user = this.users.get(ws);
    if (!user) {
      return false;
    }

    const oldUsername = user.username;
    user.username = newUsername;
    console.log(`[UserManager] Username updated: ${oldUsername} -> ${newUsername}`);
    return true;
  }
}

// Export the UserManager class for use in server.js
module.exports = UserManager;
