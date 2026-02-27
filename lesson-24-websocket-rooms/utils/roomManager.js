/**
 * Room Manager
 *
 * Manages all chat rooms and their members. Rooms are dynamic - they are created
 * when the first user joins and can be deleted when the last user leaves.
 * This class provides centralized room management for broadcasting messages.
 *
 * Room Data Structure:
 * {
 *   'room-name': {
 *     name: 'room-name',
 *     members: Set(['user1', 'user2', 'user3']),
 *     createdAt: timestamp,
 *     messageCount: number
 *   }
 * }
 *
 * User-to-Rooms mapping:
 * {
 *   'user1': Set(['room1', 'room2']),
 *   'user2': Set(['room1', 'room3'])
 * }
 */

class RoomManager {
  constructor() {
    // Map of room names to room data
    this.rooms = new Map();

    // Map of username to Set of room names they're in
    this.userRooms = new Map();
  }

  /**
   * Create a new room
   * @param {string} roomName - Name of the room to create
   * @returns {boolean} - true if created, false if room already exists
   */
  createRoom(roomName) {
    if (this.rooms.has(roomName)) {
      return false;
    }

    this.rooms.set(roomName, {
      name: roomName,
      members: new Set(),
      createdAt: new Date(),
      messageCount: 0
    });

    console.log(`[Room] Room "${roomName}" created`);
    return true;
  }

  /**
   * Delete a room (typically when it's empty)
   * @param {string} roomName - Name of the room to delete
   * @returns {boolean} - true if deleted, false if room didn't exist
   */
  deleteRoom(roomName) {
    const existed = this.rooms.has(roomName);
    if (existed) {
      this.rooms.delete(roomName);
      console.log(`[Room] Room "${roomName}" deleted`);
    }
    return existed;
  }

  /**
   * Add a user to a room (creates room if it doesn't exist)
   * @param {string} roomName - Name of the room
   * @param {string} username - Username to add
   * @returns {boolean} - true if user was added, false if already a member
   */
  addUserToRoom(roomName, username) {
    // Auto-create room if it doesn't exist
    if (!this.rooms.has(roomName)) {
      this.createRoom(roomName);
    }

    const room = this.rooms.get(roomName);

    // Check if user is already in room
    if (room.members.has(username)) {
      return false;
    }

    // Add user to room's member set
    room.members.add(username);

    // Track which rooms this user is in
    if (!this.userRooms.has(username)) {
      this.userRooms.set(username, new Set());
    }
    this.userRooms.get(username).add(roomName);

    console.log(`[Room] User "${username}" joined room "${roomName}" (${room.members.size} members)`);
    return true;
  }

  /**
   * Remove a user from a room
   * @param {string} roomName - Name of the room
   * @param {string} username - Username to remove
   * @returns {boolean} - true if removed, false if user wasn't in room
   */
  removeUserFromRoom(roomName, username) {
    if (!this.rooms.has(roomName)) {
      return false;
    }

    const room = this.rooms.get(roomName);

    if (!room.members.has(username)) {
      return false;
    }

    // Remove user from room
    room.members.delete(username);

    // Remove room from user's room list
    if (this.userRooms.has(username)) {
      this.userRooms.get(username).delete(roomName);

      // Clean up empty user entry
      if (this.userRooms.get(username).size === 0) {
        this.userRooms.delete(username);
      }
    }

    console.log(`[Room] User "${username}" left room "${roomName}" (${room.members.size} members)`);

    // Delete room if now empty
    if (room.members.size === 0) {
      this.deleteRoom(roomName);
    }

    return true;
  }

  /**
   * Get all members of a room
   * @param {string} roomName - Name of the room
   * @returns {string[]} - Array of usernames in the room
   */
  getRoomMembers(roomName) {
    if (!this.rooms.has(roomName)) {
      return [];
    }
    return Array.from(this.rooms.get(roomName).members);
  }

  /**
   * Check if a user is in a room
   * @param {string} roomName - Name of the room
   * @param {string} username - Username to check
   * @returns {boolean}
   */
  isUserInRoom(roomName, username) {
    if (!this.rooms.has(roomName)) {
      return false;
    }
    return this.rooms.get(roomName).members.has(username);
  }

  /**
   * Get all rooms a user is in
   * @param {string} username - The username
   * @returns {string[]} - Array of room names
   */
  getUserRooms(username) {
    if (!this.userRooms.has(username)) {
      return [];
    }
    return Array.from(this.userRooms.get(username));
  }

  /**
   * Get all available rooms
   * @returns {object[]} - Array of room info objects
   */
  getAllRooms() {
    const roomList = [];
    for (const [name, room] of this.rooms.entries()) {
      roomList.push({
        name: name,
        memberCount: room.members.size,
        createdAt: room.createdAt,
        messageCount: room.messageCount
      });
    }
    return roomList;
  }

  /**
   * Get room info
   * @param {string} roomName - Name of the room
   * @returns {object|null} - Room info or null if not found
   */
  getRoomInfo(roomName) {
    if (!this.rooms.has(roomName)) {
      return null;
    }
    const room = this.rooms.get(roomName);
    return {
      name: roomName,
      memberCount: room.members.size,
      createdAt: room.createdAt,
      messageCount: room.messageCount
    };
  }

  /**
   * Broadcast a message to all members of a room
   * @param {string} roomName - Name of the room
   * @param {object} message - The message object to broadcast
   * @param {string} exceptUser - Optional: username to exclude from broadcast
   * @param {object} connectionManager - The connection manager for getting WebSockets
   */
  broadcastToRoom(roomName, message, exceptUser = null, connectionManager = null) {
    if (!this.rooms.has(roomName)) {
      return 0;
    }

    if (!connectionManager) {
      console.warn('[Room] broadcastToRoom called without connectionManager');
      return 0;
    }

    const room = this.rooms.get(roomName);
    let broadcastCount = 0;

    for (const member of room.members) {
      // Skip the sender if exceptUser is specified
      if (exceptUser && member === exceptUser) {
        continue;
      }

      const ws = connectionManager.getConnection(member);
      if (ws && ws.readyState === 1) { // WebSocket.OPEN = 1
        ws.send(JSON.stringify(message));
        broadcastCount++;
      }
    }

    return broadcastCount;
  }

  /**
   * Broadcast a message to all members of a room (including sender)
   * @param {string} roomName - Name of the room
   * @param {object} message - The message object to broadcast
   * @param {object} connectionManager - The connection manager for getting WebSockets
   */
  broadcastToRoomAll(roomName, message, connectionManager = null) {
    return this.broadcastToRoom(roomName, message, null, connectionManager);
  }

  /**
   * Increment message count for a room
   * @param {string} roomName - Name of the room
   */
  incrementMessageCount(roomName) {
    if (this.rooms.has(roomName)) {
      this.rooms.get(roomName).messageCount++;
    }
  }

  /**
   * Check if a room exists
   * @param {string} roomName - Name of the room
   * @returns {boolean}
   */
  roomExists(roomName) {
    return this.rooms.has(roomName);
  }

  /**
   * Get total number of rooms
   * @returns {number}
   */
  getRoomCount() {
    return this.rooms.size;
  }

  /**
   * Get total number of users across all rooms (may have duplicates if in multiple rooms)
   * @returns {number}
   */
  getTotalMembers() {
    return this.userRooms.size;
  }

  /**
   * Clear all data (useful for testing/shutdown)
   */
  clearAllRooms() {
    this.rooms.clear();
    this.userRooms.clear();
    console.log('[Room] All rooms cleared');
  }
}

// Export a single instance so it's shared across the entire app
module.exports = new RoomManager();
