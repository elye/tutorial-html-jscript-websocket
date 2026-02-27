/**
 * WebSocket Rooms & Channels Server
 *
 * This server demonstrates how to organize WebSocket connections into rooms/channels
 * and broadcast messages only to users in a specific room.
 *
 * Key Concepts:
 * - Rooms are logical groupings of connected clients
 * - Messages sent to a room are broadcast only to room members
 * - Users can join/leave rooms dynamically
 * - A user can be in multiple rooms simultaneously
 * - Rooms are created dynamically when first user joins
 * - Rooms are deleted when the last user leaves
 *
 * This allows for building features like:
 * - Team chat channels
 * - Discussion rooms
 * - Support ticket conversations
 * - Game lobbies
 * - Live event broadcasts
 *
 * Message Protocol:
 * {
 *   type: 'join' | 'leave' | 'msg' | 'list_rooms' | 'create_room' | 'list_members',
 *   room: 'room-name',
 *   user: 'username',
 *   text: 'message or room creation request'
 * }
 */

const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');

// Import our custom managers
const roomManager = require('./utils/roomManager');
const connectionManager = require('./utils/connectionManager');

// ============================================================================
// SETUP & CONFIGURATION
// ============================================================================

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

// Serve static files (HTML, CSS, JS)
app.use(express.static(path.join(__dirname, 'public')));

const PORT = process.env.PORT || 3000;

// Default rooms that exist from the start
const DEFAULT_ROOMS = ['general', 'announcements', 'off-topic'];

// ============================================================================
// INITIALIZE DEFAULT ROOMS
// ============================================================================

console.log('\n=== WebSocket Rooms Server Starting ===\n');

DEFAULT_ROOMS.forEach(roomName => {
  roomManager.createRoom(roomName);
});

console.log(`Created ${DEFAULT_ROOMS.length} default rooms\n`);

// ============================================================================
// WEBSOCKET CONNECTION HANDLER
// ============================================================================

/**
 * Handle new WebSocket connections
 */
wss.on('connection', (ws, req) => {
  // Each new connection is initially not associated with any user
  // The client must send an authentication/setup message first
  let currentUser = null;

  console.log('[Server] New WebSocket connection');

  // ========================================================================
  // MESSAGE HANDLER - Process all incoming messages from client
  // ========================================================================

  /**
   * Main message handler for all WebSocket messages
   * Dispatches to appropriate handler based on message type
   */
  ws.on('message', (rawData) => {
    try {
      const message = JSON.parse(rawData);
      console.log(`[Message] Received from ${currentUser || 'unknown'}: type="${message.type}"`);

      // Dispatch to appropriate handler based on message type
      switch (message.type) {
        case 'set_user':
          handleSetUser(message);
          break;

        case 'join':
          handleJoinRoom(message);
          break;

        case 'leave':
          handleLeaveRoom(message);
          break;

        case 'msg':
          handleRoomMessage(message);
          break;

        case 'list_rooms':
          handleListRooms(message);
          break;

        case 'list_members':
          handleListMembers(message);
          break;

        case 'create_room':
          handleCreateRoom(message);
          break;

        default:
          console.warn(`[Message] Unknown message type: ${message.type}`);
          sendError('Unknown message type');
      }
    } catch (err) {
      console.error('[Message] Error processing message:', err.message);
      sendError('Invalid message format');
    }
  });

  // ========================================================================
  // HANDLER: Set User/Authentication
  // ========================================================================

  /**
   * Handle user setup/authentication
   * The client sends their username when connecting
   * We track this connection and send them the room list
   */
  function handleSetUser(message) {
    const username = message.user?.trim();

    // Validate username
    if (!username || username.length === 0) {
      sendError('Username cannot be empty');
      return;
    }

    if (username.length > 20) {
      sendError('Username must be 20 characters or less');
      return;
    }

    // Try to register this connection
    const added = connectionManager.addConnection(username, ws);

    if (!added) {
      sendError('Username already in use');
      return;
    }

    // Successfully registered
    currentUser = username;

    // Send confirmation to client
    ws.send(JSON.stringify({
      type: 'user_set',
      user: username,
      message: `Welcome ${username}!`
    }));

    // Send current room list to new user
    sendRoomListUpdate();

    // Notify everyone about new user
    broadcastSystemMessage(`${username} joined the server`, null);
  }

  // ========================================================================
  // HANDLER: Join Room
  // ========================================================================

  /**
   * Handle room join requests
   * - User joins the specified room
   * - If room doesn't exist, it's created
   * - Send room member list to joiner and others in room
   * - Broadcast room update to all connected users
   */
  function handleJoinRoom(message) {
    if (!currentUser) {
      sendError('Must set user first');
      return;
    }

    const roomName = message.room?.trim();

    // Validate room name
    if (!roomName || roomName.length === 0) {
      sendError('Room name cannot be empty');
      return;
    }

    if (roomName.length > 30) {
      sendError('Room name must be 30 characters or less');
      return;
    }

    // Check if already in room
    if (roomManager.isUserInRoom(roomName, currentUser)) {
      sendError(`Already in room "${roomName}"`);
      return;
    }

    // Add user to room (auto-creates room if needed)
    roomManager.addUserToRoom(roomName, currentUser);

    // Get updated member list
    const members = roomManager.getRoomMembers(roomName);

    // Send confirmation to the user who just joined
    ws.send(JSON.stringify({
      type: 'joined_room',
      room: roomName,
      members: members,
      message: `Joined room "${roomName}"`
    }));

    // Notify all members in this room about the new member
    roomManager.broadcastToRoomAll(
      roomName,
      {
        type: 'member_joined',
        room: roomName,
        user: currentUser,
        members: members
      },
      connectionManager
    );

    // Update room list for all connected users
    broadcastSystemMessage(`${currentUser} joined #${roomName}`, null);
    sendRoomListToAll();
  }

  // ========================================================================
  // HANDLER: Leave Room
  // ========================================================================

  /**
   * Handle room leave requests
   * - User leaves the specified room
   * - If room becomes empty, it's automatically deleted
   * - Send updated member lists
   * - Broadcast room update to all
   */
  function handleLeaveRoom(message) {
    if (!currentUser) {
      sendError('Must set user first');
      return;
    }

    const roomName = message.room?.trim();

    // Validate room name
    if (!roomName || roomName.length === 0) {
      sendError('Room name cannot be empty');
      return;
    }

    // Check if user is in this room
    if (!roomManager.isUserInRoom(roomName, currentUser)) {
      sendError(`Not in room "${roomName}"`);
      return;
    }

    // Remove user from room (may delete empty room)
    roomManager.removeUserFromRoom(roomName, currentUser);

    // Send confirmation to user
    ws.send(JSON.stringify({
      type: 'left_room',
      room: roomName,
      message: `Left room "${roomName}"`
    }));

    // Get updated member list (if room still exists)
    const members = roomManager.getRoomMembers(roomName);

    if (members.length > 0) {
      // Room still has members, notify them
      roomManager.broadcastToRoomAll(
        roomName,
        {
          type: 'member_left',
          room: roomName,
          user: currentUser,
          members: members
        },
        connectionManager
      );
    } else {
      // Room is now empty and deleted
      console.log(`[Room] Room "${roomName}" is now empty and has been deleted`);
    }

    // Update room list for everyone
    broadcastSystemMessage(`${currentUser} left #${roomName}`, null);
    sendRoomListToAll();
  }

  // ========================================================================
  // HANDLER: Room Message
  // ========================================================================

  /**
   * Handle messages sent to a room
   * - Only sent to room members (not to sender)
   * - Includes sender username and timestamp
   * - Increment room's message counter
   * - Validates user is in the room
   */
  function handleRoomMessage(message) {
    if (!currentUser) {
      sendError('Must set user first');
      return;
    }

    const roomName = message.room?.trim();
    const text = message.text?.trim();

    // Validate inputs
    if (!roomName || roomName.length === 0) {
      sendError('Room name cannot be empty');
      return;
    }

    if (!text || text.length === 0) {
      sendError('Message text cannot be empty');
      return;
    }

    if (text.length > 500) {
      sendError('Message must be 500 characters or less');
      return;
    }

    // Verify user is in the room
    if (!roomManager.isUserInRoom(roomName, currentUser)) {
      sendError(`Cannot send message - not in room "${roomName}"`);
      return;
    }

    // Increment room's message counter
    roomManager.incrementMessageCount(roomName);

    // Create message object with metadata
    const roomMessage = {
      type: 'room_message',
      room: roomName,
      user: currentUser,
      text: text,
      timestamp: new Date().toISOString()
    };

    // Broadcast to all members in the room (including sender)
    roomManager.broadcastToRoomAll(roomName, roomMessage, connectionManager);

    console.log(`[Message] "${text}" sent to #${roomName} by ${currentUser}`);
  }

  // ========================================================================
  // HANDLER: List Rooms
  // ========================================================================

  /**
   * Handle request to list all available rooms
   * Sends current room list with member counts
   */
  function handleListRooms(message) {
    if (!currentUser) {
      sendError('Must set user first');
      return;
    }

    const rooms = roomManager.getAllRooms();
    const userRooms = roomManager.getUserRooms(currentUser);

    ws.send(JSON.stringify({
      type: 'room_list',
      rooms: rooms,
      userRooms: userRooms,
      totalRooms: rooms.length
    }));

    console.log(`[List] Sent room list to ${currentUser}`);
  }

  // ========================================================================
  // HANDLER: List Room Members
  // ========================================================================

  /**
   * Handle request to list members of a specific room
   * Only works if user is in that room
   */
  function handleListMembers(message) {
    if (!currentUser) {
      sendError('Must set user first');
      return;
    }

    const roomName = message.room?.trim();

    if (!roomName) {
      sendError('Room name required');
      return;
    }

    // Verify user is in the room
    if (!roomManager.isUserInRoom(roomName, currentUser)) {
      sendError(`Cannot list members - not in room "${roomName}"`);
      return;
    }

    const members = roomManager.getRoomMembers(roomName);

    ws.send(JSON.stringify({
      type: 'member_list',
      room: roomName,
      members: members,
      memberCount: members.length
    }));

    console.log(`[List] Sent member list for #${roomName} to ${currentUser}`);
  }

  // ========================================================================
  // HANDLER: Create Room
  // ========================================================================

  /**
   * Handle explicit room creation request
   * Most of the time rooms are created automatically when first user joins,
   * but this allows pre-creating empty rooms
   */
  function handleCreateRoom(message) {
    if (!currentUser) {
      sendError('Must set user first');
      return;
    }

    const roomName = message.room?.trim();

    if (!roomName || roomName.length === 0) {
      sendError('Room name cannot be empty');
      return;
    }

    if (roomName.length > 30) {
      sendError('Room name must be 30 characters or less');
      return;
    }

    // Prevent creating rooms with special characters
    if (!/^[a-z0-9\-_]+$/.test(roomName)) {
      sendError('Room name can only contain lowercase letters, numbers, hyphens, and underscores');
      return;
    }

    // Try to create room
    const created = roomManager.createRoom(roomName);

    if (!created) {
      ws.send(JSON.stringify({
        type: 'room_created',
        room: roomName,
        message: `Room "${roomName}" already exists`
      }));
    } else {
      ws.send(JSON.stringify({
        type: 'room_created',
        room: roomName,
        message: `Room "${roomName}" created successfully`
      }));

      // Update room list for everyone
      sendRoomListToAll();
    }
  }

  // ========================================================================
  // HELPER FUNCTIONS
  // ========================================================================

  /**
   * Send a room list update to this client
   * Called when room list changes
   */
  function sendRoomListUpdate() {
    const rooms = roomManager.getAllRooms();

    ws.send(JSON.stringify({
      type: 'room_list_update',
      rooms: rooms,
      totalRooms: rooms.length
    }));
  }

  /**
   * Send an error message to this client
   */
  function sendError(errorMessage) {
    ws.send(JSON.stringify({
      type: 'error',
      message: errorMessage
    }));
  }

  // ========================================================================
  // BROADCAST FUNCTIONS
  // ========================================================================

  /**
   * Broadcast a system message to everyone except a specific user
   * Used for "user joined/left" notifications
   */
  function broadcastSystemMessage(text, exceptUser = null) {
    const message = {
      type: 'system_message',
      text: text,
      timestamp: new Date().toISOString()
    };

    // Send to all connections
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        // Get the username for this connection
        const username = connectionManager.getUsernameByWs(client);

        // Skip the specified user if provided
        if (exceptUser && username === exceptUser) {
          return;
        }

        client.send(JSON.stringify(message));
      }
    });
  }

  /**
   * Send updated room list to all connected users
   * Called whenever room list changes
   */
  function sendRoomListToAll() {
    const rooms = roomManager.getAllRooms();

    const message = {
      type: 'room_list_update',
      rooms: rooms,
      totalRooms: rooms.length
    };

    // Send to all connected clients
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify(message));
      }
    });
  }

  // ========================================================================
  // DISCONNECTION HANDLER
  // ========================================================================

  /**
   * Handle client disconnection
   * - Remove user from all their rooms
   * - Remove user from connection registry
   * - Notify remaining users of the disconnection
   */
  ws.on('close', () => {
    if (currentUser) {
      // Get list of rooms user was in
      const userRooms = roomManager.getUserRooms(currentUser);

      // Remove user from each room
      userRooms.forEach(roomName => {
        const members = roomManager.getRoomMembers(roomName);

        // Notify remaining members
        roomManager.broadcastToRoomAll(
          roomName,
          {
            type: 'member_left',
            room: roomName,
            user: currentUser,
            members: members
          },
          connectionManager
        );

        // Actually remove from room (may delete room if empty)
        roomManager.removeUserFromRoom(roomName, currentUser);
      });

      // Remove from connection registry
      connectionManager.removeConnection(currentUser);

      // Update room list for all remaining users
      sendRoomListToAll();

      // Notify others of disconnection
      broadcastSystemMessage(`${currentUser} disconnected from the server`);

      console.log(`[Connection] User "${currentUser}" disconnected`);
    } else {
      console.log('[Connection] Unknown user disconnected');
    }
  });

  // ========================================================================
  // ERROR HANDLER
  // ========================================================================

  /**
   * Handle WebSocket errors
   */
  ws.on('error', (err) => {
    console.error('[Error] WebSocket error:', err.message);
    if (currentUser) {
      console.error(`  - User: ${currentUser}`);
    }
  });
});

// ============================================================================
// HTTP SERVER STARTUP
// ============================================================================

server.listen(PORT, () => {
  console.log(`\n=== Server Running ===`);
  console.log(`WebSocket Server: ws://localhost:${PORT}`);
  console.log(`HTTP Server: http://localhost:${PORT}`);
  console.log(`\nDefault rooms: ${DEFAULT_ROOMS.join(', ')}`);
  console.log('\nReady to accept connections...\n');
});

// ============================================================================
// GRACEFUL SHUTDOWN
// ============================================================================

process.on('SIGINT', () => {
  console.log('\n[Server] Shutting down gracefully...');

  // Close all WebSocket connections
  wss.clients.forEach(client => {
    client.close();
  });

  // Clear managers
  connectionManager.clearAllConnections();
  roomManager.clearAllRooms();

  // Close HTTP server
  server.close(() => {
    console.log('[Server] Server closed');
    process.exit(0);
  });
});
