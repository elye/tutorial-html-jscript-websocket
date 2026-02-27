/**
 * WebSocket Rooms Client
 *
 * Handles all client-side functionality for room-based messaging:
 * - Connection to WebSocket server
 * - User authentication/setup
 * - Room management (join, leave, list)
 * - Message sending and receiving
 * - UI updates and event handling
 * - Room member list display
 *
 * The room management flow:
 * 1. User enters username and connects
 * 2. Client requests room list and displays in sidebar
 * 3. User clicks a room to join
 * 4. Server adds user to room and sends member list
 * 5. Messages are sent/received only for current room
 * 6. Member list updates when others join/leave
 */

// ============================================================================
// CLIENT STATE
// ============================================================================

const state = {
  // Connection
  ws: null,
  connected: false,
  username: null,

  // Current room
  currentRoom: null,
  currentRoomMembers: [],

  // Data
  rooms: [], // List of all available rooms
  userRooms: [], // Rooms current user is in

  // UI
  membersPanelOpen: false
};

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize the application when page loads
 */
document.addEventListener('DOMContentLoaded', () => {
  // Connect to WebSocket server
  connectToServer();

  // Wire up event listeners
  setupEventListeners();

  console.log('[Client] Application initialized');
});

// ============================================================================
// WEBSOCKET CONNECTION
// ============================================================================

/**
 * Connect to the WebSocket server
 */
function connectToServer() {
  // Determine WebSocket URL (works for both localhost and deployed)
  const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
  const wsUrl = `${protocol}//${window.location.host}`;

  console.log('[WebSocket] Connecting to', wsUrl);

  state.ws = new WebSocket(wsUrl);

  // Handle connection open
  state.ws.onopen = () => {
    console.log('[WebSocket] Connected');
    updateConnectionStatus(true);
  };

  // Handle incoming messages
  state.ws.onmessage = handleWebSocketMessage;

  // Handle connection close
  state.ws.onclose = () => {
    console.log('[WebSocket] Disconnected');
    updateConnectionStatus(false);
    state.username = null;
    showToast('Connection lost. Refresh page to reconnect.', 'error');
  };

  // Handle connection errors
  state.ws.onerror = (error) => {
    console.error('[WebSocket] Error:', error);
    showToast('Connection error occurred', 'error');
  };
}

/**
 * Send a message to the WebSocket server
 */
function sendToServer(message) {
  if (!state.ws || state.ws.readyState !== WebSocket.OPEN) {
    console.warn('[WebSocket] Connection not open');
    showToast('Not connected to server', 'error');
    return false;
  }

  state.ws.send(JSON.stringify(message));
  return true;
}

// ============================================================================
// MESSAGE HANDLERS
// ============================================================================

/**
 * Main handler for all WebSocket messages from server
 * Dispatches to specific handlers based on message type
 */
function handleWebSocketMessage(event) {
  try {
    const message = JSON.parse(event.data);
    console.log('[Message] Received:', message.type);

    // Dispatch to handler based on type
    switch (message.type) {
      case 'user_set':
        handleUserSet(message);
        break;

      case 'room_list_update':
        handleRoomListUpdate(message);
        break;

      case 'joined_room':
        handleJoinedRoom(message);
        break;

      case 'left_room':
        handleLeftRoom(message);
        break;

      case 'room_message':
        handleRoomMessage(message);
        break;

      case 'member_joined':
        handleMemberJoined(message);
        break;

      case 'member_left':
        handleMemberLeft(message);
        break;

      case 'member_list':
        handleMemberList(message);
        break;

      case 'system_message':
        handleSystemMessage(message);
        break;

      case 'room_created':
        handleRoomCreated(message);
        break;

      case 'error':
        handleError(message);
        break;

      default:
        console.warn('[Message] Unknown message type:', message.type);
    }
  } catch (err) {
    console.error('[Message] Error parsing message:', err);
  }
}

/**
 * Handle user authentication success
 */
function handleUserSet(message) {
  state.username = message.user;
  console.log('[Auth] User set:', state.username);

  // Show room management sections
  document.getElementById('createRoomSection').style.display = 'block';
  document.getElementById('roomsListWrapper').style.display = 'block';
  document.getElementById('yourRoomsWrapper').style.display = 'block';
  document.getElementById('statsSection').style.display = 'block';

  // Update UI
  document.getElementById('setUserBtn').disabled = true;
  document.getElementById('usernameInput').disabled = true;

  showToast(`Welcome ${message.user}!`, 'success');
}

/**
 * Handle room list updates
 * Called when room list changes on server
 */
function handleRoomListUpdate(message) {
  state.rooms = message.rooms || [];

  console.log('[Rooms] Updated room list:', state.rooms.length, 'rooms');

  // Update room list in UI
  updateRoomsList();

  // Update stats
  document.getElementById('totalRooms').textContent = message.totalRooms || 0;
}

/**
 * Handle successful room join
 */
function handleJoinedRoom(message) {
  const room = message.room;

  console.log('[Room] Joined room:', room, 'with', message.members.length, 'members');

  // Switch to this room
  state.currentRoom = room;
  state.currentRoomMembers = message.members;

  // Clear chat display
  const chatMessages = document.getElementById('chatMessages');
  chatMessages.innerHTML = '';

  // Add welcome message
  addSystemMessage(`You joined #${room}`, 'status');

  // Update UI
  updateCurrentRoomDisplay();
  updateMembersList();

  // Mark this room as active in sidebar
  updateRoomListHighlight();

  showToast(`Joined #${room}`, 'success');
}

/**
 * Handle successful room leave
 */
function handleLeftRoom(message) {
  const room = message.room;

  console.log('[Room] Left room:', room);

  if (state.currentRoom === room) {
    // Clear current room
    state.currentRoom = null;
    state.currentRoomMembers = [];

    // Hide chat area
    document.getElementById('roomChat').style.display = 'none';
    document.getElementById('noRoomSelected').style.display = 'flex';

    // Clear chat messages
    document.getElementById('chatMessages').innerHTML = '';
  }

  // Update room list highlight
  updateRoomListHighlight();

  showToast(`Left #${room}`, 'success');
}

/**
 * Handle incoming room message
 */
function handleRoomMessage(message) {
  // Only process if we're in this room
  if (message.room !== state.currentRoom) {
    return;
  }

  console.log('[Message] Received in #' + message.room + ' from ' + message.user);

  // Add message to display
  addMessage(message.user, message.text, message.timestamp);
}

/**
 * Handle member joining the current room
 */
function handleMemberJoined(message) {
  if (message.room !== state.currentRoom) {
    return;
  }

  console.log('[Room] Member joined:', message.user);

  // Update member list
  state.currentRoomMembers = message.members;
  updateMembersList();

  // Show status message
  if (message.user !== state.username) {
    addSystemMessage(`${message.user} joined the room`);
  }

  // Update member count in header
  updateMemberCount();
}

/**
 * Handle member leaving the current room
 */
function handleMemberLeft(message) {
  if (message.room !== state.currentRoom) {
    return;
  }

  console.log('[Room] Member left:', message.user);

  // Update member list
  state.currentRoomMembers = message.members;
  updateMembersList();

  // Show status message
  if (message.user !== state.username) {
    addSystemMessage(`${message.user} left the room`);
  }

  // Update member count in header
  updateMemberCount();
}

/**
 * Handle member list response
 */
function handleMemberList(message) {
  console.log('[Members] Received list for #' + message.room);

  if (message.room === state.currentRoom) {
    state.currentRoomMembers = message.members;
    updateMembersList();
    updateMemberCount();
  }
}

/**
 * Handle system messages (e.g., user joined server)
 */
function handleSystemMessage(message) {
  console.log('[System] Message:', message.text);
  showToast(message.text);
}

/**
 * Handle room creation response
 */
function handleRoomCreated(message) {
  console.log('[Room] Created:', message.room);
  showToast(message.message, 'success');

  // Clear input
  document.getElementById('roomNameInput').value = '';
}

/**
 * Handle error messages
 */
function handleError(message) {
  console.error('[Error] Server error:', message.message);
  showToast(message.message, 'error');
}

// ============================================================================
// EVENT LISTENERS
// ============================================================================

/**
 * Wire up all DOM event listeners
 */
function setupEventListeners() {
  // User authentication
  document.getElementById('setUserBtn').addEventListener('click', setUser);
  document.getElementById('usernameInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') setUser();
  });

  // Room creation
  document.getElementById('createRoomBtn').addEventListener('click', createRoom);
  document.getElementById('roomNameInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') createRoom();
  });

  // Room messaging
  document.getElementById('sendMessageBtn').addEventListener('click', sendMessage);
  document.getElementById('messageInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  // Room actions
  document.getElementById('leaveRoomBtn').addEventListener('click', leaveCurrentRoom);
  document.getElementById('toggleMembersBtn').addEventListener('click', toggleMembersPanel);
  document.getElementById('closeMembersBtn').addEventListener('click', closeMembersPanel);
}

// ============================================================================
// USER ACTIONS
// ============================================================================

/**
 * Set username and authenticate
 */
function setUser() {
  const username = document.getElementById('usernameInput').value.trim();

  if (!username) {
    showToast('Please enter a username', 'error');
    return;
  }

  if (username.length > 20) {
    showToast('Username must be 20 characters or less', 'error');
    return;
  }

  console.log('[Action] Setting user to:', username);

  sendToServer({
    type: 'set_user',
    user: username
  });
}

/**
 * Create a new room
 */
function createRoom() {
  if (!state.username) {
    showToast('You must set your username first', 'error');
    return;
  }

  const roomName = document.getElementById('roomNameInput').value.trim();

  if (!roomName) {
    showToast('Please enter a room name', 'error');
    return;
  }

  if (!/^[a-z0-9\-_]+$/.test(roomName)) {
    showToast('Room name can only contain lowercase letters, numbers, hyphens, and underscores', 'error');
    return;
  }

  console.log('[Action] Creating room:', roomName);

  sendToServer({
    type: 'create_room',
    room: roomName
  });
}

/**
 * Join a room
 */
function joinRoom(roomName) {
  if (!state.username) {
    showToast('You must set your username first', 'error');
    return;
  }

  // Check if already in room
  if (state.currentRoom === roomName) {
    showToast('Already in #' + roomName, 'error');
    return;
  }

  console.log('[Action] Joining room:', roomName);

  sendToServer({
    type: 'join',
    room: roomName,
    user: state.username
  });
}

/**
 * Leave current room
 */
function leaveCurrentRoom() {
  if (!state.currentRoom) {
    showToast('Not in any room', 'error');
    return;
  }

  const roomName = state.currentRoom;
  console.log('[Action] Leaving room:', roomName);

  sendToServer({
    type: 'leave',
    room: roomName
  });
}

/**
 * Send a message to the current room
 */
function sendMessage() {
  if (!state.username) {
    showToast('You must set your username first', 'error');
    return;
  }

  if (!state.currentRoom) {
    showToast('You must select a room first', 'error');
    return;
  }

  const text = document.getElementById('messageInput').value.trim();

  if (!text) {
    return;
  }

  if (text.length > 500) {
    showToast('Message must be 500 characters or less', 'error');
    return;
  }

  console.log('[Action] Sending message to #' + state.currentRoom);

  sendToServer({
    type: 'msg',
    room: state.currentRoom,
    text: text,
    user: state.username
  });

  // Clear input
  document.getElementById('messageInput').value = '';

  // Auto-scroll to bottom
  const chatMessages = document.getElementById('chatMessages');
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ============================================================================
// UI UPDATES
// ============================================================================

/**
 * Update connection status indicator
 */
function updateConnectionStatus(connected) {
  state.connected = connected;

  const statusDot = document.querySelector('.status-dot');
  const statusText = document.querySelector('.status-text');

  if (connected) {
    statusDot.classList.add('connected');
    statusText.textContent = 'Connected';
  } else {
    statusDot.classList.remove('connected');
    statusText.textContent = 'Disconnected';
  }
}

/**
 * Update rooms list in sidebar
 */
function updateRoomsList() {
  const roomsList = document.getElementById('roomsList');
  const yourRoomsList = document.getElementById('yourRoomsList');
  const roomCount = document.getElementById('roomCount');

  // Update total room count
  roomCount.textContent = `(${state.rooms.length})`;

  // Clear lists
  roomsList.innerHTML = '';
  yourRoomsList.innerHTML = '';

  // Populate available rooms
  state.rooms.forEach(room => {
    const button = createRoomButton(room);
    roomsList.appendChild(button);
  });

  // Populate user's rooms
  if (state.userRooms.length > 0) {
    state.userRooms.forEach(roomName => {
      const room = state.rooms.find(r => r.name === roomName);
      if (room) {
        const item = document.createElement('div');
        item.className = 'room-btn active';
        item.innerHTML = `
          <div class="room-btn-content">
            <span class="room-btn-name">#${room.name}</span>
            <span class="room-btn-count">${room.memberCount}</span>
          </div>
        `;
        item.addEventListener('click', () => joinRoom(room.name));
        yourRoomsList.appendChild(item);
      }
    });
  }
}

/**
 * Create a room button for the rooms list
 */
function createRoomButton(room) {
  const button = document.createElement('button');
  button.className = 'room-btn';
  button.innerHTML = `
    <div class="room-btn-content">
      <span class="room-btn-name">#${room.name}</span>
      <span class="room-btn-count">${room.memberCount}</span>
    </div>
  `;

  // Mark as active if current room
  if (room.name === state.currentRoom) {
    button.classList.add('active');
  }

  button.addEventListener('click', () => joinRoom(room.name));

  return button;
}

/**
 * Update room list highlight
 */
function updateRoomListHighlight() {
  const buttons = document.querySelectorAll('.room-btn');
  buttons.forEach(btn => {
    btn.classList.remove('active');

    // Check if this button is for the current room
    const roomName = btn.querySelector('.room-btn-name').textContent.replace('#', '');
    if (roomName === state.currentRoom) {
      btn.classList.add('active');
    }
  });
}

/**
 * Update current room display
 */
function updateCurrentRoomDisplay() {
  if (state.currentRoom) {
    document.getElementById('noRoomSelected').style.display = 'none';
    document.getElementById('roomChat').style.display = 'flex';

    document.getElementById('currentRoomName').textContent = '#' + state.currentRoom;
    updateMemberCount();
  } else {
    document.getElementById('noRoomSelected').style.display = 'flex';
    document.getElementById('roomChat').style.display = 'none';
  }
}

/**
 * Update member count in room header
 */
function updateMemberCount() {
  const count = state.currentRoomMembers.length;
  const text = count === 1 ? 'member' : 'members';
  document.getElementById('memberCount').textContent = `${count} ${text}`;
}

/**
 * Update members list panel
 */
function updateMembersList() {
  const membersList = document.getElementById('membersList');
  membersList.innerHTML = '';

  state.currentRoomMembers.forEach(username => {
    const item = document.createElement('div');
    item.className = 'member-item';

    const initial = username.charAt(0).toUpperCase();
    const isCurrentUser = username === state.username;

    item.innerHTML = `
      <div class="member-avatar">${initial}</div>
      <div class="member-name">${username}${isCurrentUser ? ' (you)' : ''}</div>
    `;

    membersList.appendChild(item);
  });
}

/**
 * Toggle members panel visibility
 */
function toggleMembersPanel() {
  state.membersPanelOpen = !state.membersPanelOpen;
  const panel = document.getElementById('membersPanel');

  if (state.membersPanelOpen) {
    panel.classList.add('show');
  } else {
    panel.classList.remove('show');
  }
}

/**
 * Close members panel
 */
function closeMembersPanel() {
  state.membersPanelOpen = false;
  document.getElementById('membersPanel').classList.remove('show');
}

// ============================================================================
// MESSAGE DISPLAY
// ============================================================================

/**
 * Add a message to the chat display
 */
function addMessage(username, text, timestamp) {
  const chatMessages = document.getElementById('chatMessages');

  const message = document.createElement('div');
  message.className = 'message';

  const time = new Date(timestamp).toLocaleTimeString();

  message.innerHTML = `
    <div class="message-user">${username}</div>
    <div class="message-text">${escapeHtml(text)}</div>
    <div class="message-time">${time}</div>
  `;

  chatMessages.appendChild(message);

  // Auto-scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

/**
 * Add a system message to the chat display
 */
function addSystemMessage(text, className = 'system') {
  const chatMessages = document.getElementById('chatMessages');

  const message = document.createElement('div');
  message.className = `message ${className}`;

  message.innerHTML = `
    <div class="message-text">${escapeHtml(text)}</div>
  `;

  chatMessages.appendChild(message);

  // Auto-scroll to bottom
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// ============================================================================
// NOTIFICATIONS & UTILITIES
// ============================================================================

/**
 * Show a toast notification
 */
function showToast(text, type = 'info') {
  const container = document.getElementById('toastContainer');

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = text;

  container.appendChild(toast);

  // Auto-remove after 3 seconds
  setTimeout(() => {
    toast.remove();
  }, 3000);
}

/**
 * Escape HTML special characters to prevent XSS
 */
function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };

  return text.replace(/[&<>"']/g, (char) => map[char]);
}
