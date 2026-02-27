/**
 * WebSocket Chat Client
 *
 * This client-side script handles:
 * - Establishing WebSocket connection to the server
 * - User authentication (nickname entry)
 * - Sending and receiving chat messages
 * - Displaying user list in real-time
 * - Handling join/leave notifications
 * - Managing connection state
 *
 * Key Features:
 * - Auto-scroll to latest messages
 * - Real-time user list updates
 * - Connection status indicator
 * - Professional message formatting
 * - Graceful error handling
 */

/**
 * ChatClient Class
 *
 * Encapsulates all chat functionality in a single class
 * Makes it easy to manage state and avoid global variables
 */
class ChatClient {
  /**
   * Constructor - Initialize the chat client
   */
  constructor() {
    // WebSocket connection object
    this.ws = null;

    // Current user information
    this.currentUser = {
      username: null,
      id: null,
      joined: false
    };

    // DOM elements
    this.elements = {
      // Auth section
      authSection: document.getElementById('auth-section'),
      nicknameInput: document.getElementById('nickname-input'),
      joinButton: document.getElementById('join-button'),

      // Chat section
      chatSection: document.getElementById('chat-section'),
      messagesContainer: document.getElementById('messages-container'),
      messageInput: document.getElementById('message-input'),
      sendButton: document.getElementById('send-button'),

      // Sidebar
      userList: document.getElementById('user-list'),
      userCount: document.getElementById('user-count'),

      // Status
      statusDot: document.getElementById('connection-status'),
      statusText: document.getElementById('status-text')
    };

    // Message types for easy reference
    this.MESSAGE_TYPES = {
      USER_JOINED: 'user_joined',
      USER_LEFT: 'user_left',
      CHAT_MESSAGE: 'chat_message',
      USER_LIST: 'user_list',
      SYSTEM: 'system'
    };

    // Initialize event listeners
    this.setupEventListeners();

    // Focus on nickname input on page load
    setTimeout(() => {
      this.elements.nicknameInput.focus();
    }, 100);
  }

  /**
   * Setup event listeners for UI elements
   */
  setupEventListeners() {
    // Join button click
    this.elements.joinButton.addEventListener('click', () => {
      this.handleJoinClick();
    });

    // Nickname input Enter key
    this.elements.nicknameInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handleJoinClick();
      }
    });

    // Send button click
    this.elements.sendButton.addEventListener('click', () => {
      this.handleSendMessage();
    });

    // Message input Enter key
    this.elements.messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        this.handleSendMessage();
      }
    });
  }

  /**
   * Handle join button click
   * Validates nickname and establishes WebSocket connection
   */
  handleJoinClick() {
    const nickname = this.elements.nicknameInput.value.trim();

    // Validate nickname
    if (!nickname) {
      alert('Please enter a nickname');
      this.elements.nicknameInput.focus();
      return;
    }

    if (nickname.length < 1 || nickname.length > 30) {
      alert('Nickname must be between 1 and 30 characters');
      this.elements.nicknameInput.focus();
      return;
    }

    // Store username
    this.currentUser.username = nickname;

    // Disable join button and input during connection
    this.elements.joinButton.disabled = true;
    this.elements.nicknameInput.disabled = true;

    // Update status
    this.updateStatus('connecting', 'Connecting...');

    // Establish WebSocket connection
    this.connect();
  }

  /**
   * Establish WebSocket connection to the server
   */
  connect() {
    // Determine the correct WebSocket URL based on the current location
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${protocol}//${window.location.host}/ws`;

    console.log('[Chat] Connecting to:', wsUrl);

    try {
      // Create new WebSocket connection
      this.ws = new WebSocket(wsUrl);

      /**
       * WebSocket onopen event
       * Called when connection is successfully established
       */
      this.ws.onopen = () => {
        console.log('[Chat] Connected to server');

        // Update UI status
        this.updateStatus('connected', 'Connected');

        // Send join message with username
        this.ws.send(JSON.stringify({
          type: 'user_join',
          username: this.currentUser.username
        }));

        console.log('[Chat] Sent join message');
      };

      /**
       * WebSocket onmessage event
       * Called when a message is received from the server
       */
      this.ws.onmessage = (event) => {
        try {
          const message = JSON.parse(event.data);
          this.handleServerMessage(message);
        } catch (error) {
          console.error('[Chat] Error parsing message:', error);
        }
      };

      /**
       * WebSocket onerror event
       * Called when a WebSocket error occurs
       */
      this.ws.onerror = (error) => {
        console.error('[Chat] WebSocket error:', error);
        this.updateStatus('disconnected', 'Connection Error');
      };

      /**
       * WebSocket onclose event
       * Called when the connection is closed
       */
      this.ws.onclose = () => {
        console.log('[Chat] Disconnected from server');
        this.updateStatus('disconnected', 'Disconnected');
        this.currentUser.joined = false;

        // Re-enable join button
        this.elements.joinButton.disabled = false;
        this.elements.nicknameInput.disabled = false;
      };
    } catch (error) {
      console.error('[Chat] Connection error:', error);
      this.updateStatus('disconnected', 'Connection Failed');
      alert('Failed to connect to the server');

      // Re-enable join button
      this.elements.joinButton.disabled = false;
      this.elements.nicknameInput.disabled = false;
    }
  }

  /**
   * Handle messages received from the server
   *
   * @param {Object} message - The message object from server
   */
  handleServerMessage(message) {
    console.log('[Chat] Message received:', message.type);

    switch (message.type) {
      // User joined notification
      case this.MESSAGE_TYPES.USER_JOINED:
        this.handleUserJoined(message);
        break;

      // User left notification
      case this.MESSAGE_TYPES.USER_LEFT:
        this.handleUserLeft(message);
        break;

      // Chat message received
      case this.MESSAGE_TYPES.CHAT_MESSAGE:
        this.handleChatMessage(message);
        break;

      // User list update
      case this.MESSAGE_TYPES.USER_LIST:
        this.handleUserList(message);
        break;

      // System message
      case this.MESSAGE_TYPES.SYSTEM:
        this.handleSystemMessage(message);
        break;

      default:
        console.log('[Chat] Unknown message type:', message.type);
    }
  }

  /**
   * Handle user joined notification
   *
   * @param {Object} message - Message object with user info
   */
  handleUserJoined(message) {
    // Only show notification if it's not our join message
    if (message.username !== 'System' || !this.currentUser.joined) {
      // Display notification
      this.displayNotification(message.text, 'join');

      // Mark that we've successfully joined
      if (!this.currentUser.joined) {
        this.currentUser.joined = true;

        // Hide auth section and show chat section
        this.elements.authSection.style.display = 'none';
        this.elements.chatSection.style.display = 'flex';

        // Enable message input
        this.elements.messageInput.disabled = false;
        this.elements.sendButton.disabled = false;
        this.elements.messageInput.focus();

        console.log('[Chat] User joined successfully');
      }
    }
  }

  /**
   * Handle user left notification
   *
   * @param {Object} message - Message object with user info
   */
  handleUserLeft(message) {
    // Display leave notification
    this.displayNotification(message.text, 'leave');
  }

  /**
   * Handle chat message
   *
   * @param {Object} message - Message object with text, username, etc
   */
  handleChatMessage(message) {
    // Determine if this is our message or someone else's
    const isOwnMessage = message.username === this.currentUser.username;

    // Display the message
    this.displayMessage(
      message.text,
      message.username,
      message.timestamp_display,
      isOwnMessage
    );

    // Scroll to bottom to show latest message
    this.scrollToBottom();
  }

  /**
   * Handle system message
   *
   * @param {Object} message - System message object
   */
  handleSystemMessage(message) {
    // Display system message
    this.displaySystemMessage(message.text);
  }

  /**
   * Handle user list update
   *
   * @param {Object} message - Message with user list and count
   */
  handleUserList(message) {
    // Update user count
    const countText = message.count === 1 ? 'user' : 'users';
    this.elements.userCount.textContent = `${message.count} ${countText}`;

    // Clear user list
    this.elements.userList.innerHTML = '';

    // Add each user to the list
    message.users.forEach(user => {
      const userItem = document.createElement('div');
      userItem.className = 'user-item';

      // User status indicator
      const statusDot = document.createElement('div');
      statusDot.className = 'user-status';

      // User name
      const userName = document.createElement('div');
      userName.className = 'user-name';
      userName.textContent = user.username;

      // Highlight current user
      if (user.username === this.currentUser.username) {
        userName.textContent += ' (You)';
        userItem.style.fontWeight = '600';
      }

      userItem.appendChild(statusDot);
      userItem.appendChild(userName);
      this.elements.userList.appendChild(userItem);
    });

    console.log('[Chat] User list updated:', message.count, 'users online');
  }

  /**
   * Handle sending a message
   */
  handleSendMessage() {
    const messageText = this.elements.messageInput.value.trim();

    // Validate message isn't empty
    if (!messageText) {
      return;
    }

    // Check if connected
    if (!this.ws || this.ws.readyState !== WebSocket.OPEN) {
      alert('Disconnected from server. Please rejoin the chat.');
      return;
    }

    // Send message to server
    try {
      this.ws.send(JSON.stringify({
        type: 'chat_message',
        text: messageText,
        timestamp: new Date().toISOString()
      }));

      // Clear input field
      this.elements.messageInput.value = '';

      // Focus back on input
      this.elements.messageInput.focus();

      console.log('[Chat] Message sent:', messageText);
    } catch (error) {
      console.error('[Chat] Error sending message:', error);
      alert('Failed to send message');
    }
  }

  /**
   * Display a chat message in the messages container
   *
   * @param {string} text - The message text
   * @param {string} username - The sender's username
   * @param {string} time - The message time
   * @param {boolean} isOwn - Whether this is the current user's message
   */
  displayMessage(text, username, time, isOwn = false) {
    // Create message container
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isOwn ? 'own' : 'other'}`;

    // Create message content
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    // Create message header (username and time)
    const headerDiv = document.createElement('div');
    headerDiv.className = 'message-header';

    const usernameSpan = document.createElement('span');
    usernameSpan.className = 'message-username';
    usernameSpan.textContent = username;

    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = time;

    headerDiv.appendChild(usernameSpan);
    headerDiv.appendChild(timeSpan);

    // Create message text
    const textDiv = document.createElement('div');
    textDiv.className = 'message-text';
    textDiv.textContent = text;

    contentDiv.appendChild(headerDiv);
    contentDiv.appendChild(textDiv);
    messageDiv.appendChild(contentDiv);

    // Add to messages container
    this.elements.messagesContainer.appendChild(messageDiv);
  }

  /**
   * Display a system message
   *
   * @param {string} text - The system message text
   */
  displaySystemMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message system';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    this.elements.messagesContainer.appendChild(messageDiv);
  }

  /**
   * Display a notification message (user joined/left)
   *
   * @param {string} text - The notification text
   * @param {string} type - Type of notification ('join' or 'leave')
   */
  displayNotification(text, type = 'join') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message notification ${type === 'leave' ? 'leave' : ''}`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    this.elements.messagesContainer.appendChild(messageDiv);

    // Scroll to show the notification
    this.scrollToBottom();
  }

  /**
   * Scroll messages container to the bottom
   * Shows the most recent messages
   */
  scrollToBottom() {
    // Use setTimeout to ensure scroll happens after DOM update
    setTimeout(() => {
      this.elements.messagesContainer.scrollTop =
        this.elements.messagesContainer.scrollHeight;
    }, 0);
  }

  /**
   * Update connection status indicator and text
   *
   * @param {string} status - Status type: 'connected', 'disconnected', 'connecting'
   * @param {string} text - Status text to display
   */
  updateStatus(status, text) {
    // Update status dot color
    this.elements.statusDot.classList.remove('connected', 'disconnected', 'connecting');
    this.elements.statusDot.classList.add(status);

    // Update status text
    this.elements.statusText.textContent = text;

    console.log('[Chat] Status:', status, '-', text);
  }
}

/**
 * Initialize the chat client when DOM is ready
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('[Chat] Initializing chat client');
  window.chatClient = new ChatClient();
});

/**
 * Handle page unload
 * Close WebSocket connection gracefully
 */
window.addEventListener('beforeunload', () => {
  if (window.chatClient && window.chatClient.ws) {
    window.chatClient.ws.close();
  }
});

/**
 * Handle visibility change
 * Optional: Could send a "typing" or "away" status
 */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    console.log('[Chat] Page hidden');
  } else {
    console.log('[Chat] Page visible');
  }
});
