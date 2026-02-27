/**
 * WebSocket Client - Lesson 19: WebSocket Fundamentals
 *
 * This file demonstrates how to implement a WebSocket client in the browser.
 * It handles connection, sending/receiving messages, and managing the connection state.
 *
 * Key concepts demonstrated:
 * - Creating WebSocket connection
 * - Event listeners (onopen, onmessage, onerror, onclose)
 * - Sending messages with ws.send()
 * - Handling connection state
 * - Reconnection logic (basic)
 */

// ============================================================================
// STATE VARIABLES
// ============================================================================

/**
 * WebSocket connection object
 * Will be initialized to null, filled when connection is established
 */
let ws = null;

/**
 * Client ID assigned by the server
 * Used to identify this specific client
 */
let clientId = null;

/**
 * Connection state tracking
 * We track this locally to know if we're connected without relying on ws.readyState
 */
let isConnected = false;

/**
 * Message counter for tracking received messages
 */
let messageCount = 0;

/**
 * Reconnection attempt counter
 * Used for exponential backoff when reconnecting
 */
let reconnectAttempts = 0;

/**
 * Maximum reconnection attempts to try
 */
const MAX_RECONNECT_ATTEMPTS = 5;

/**
 * Base reconnection delay in milliseconds
 * Will increase exponentially with each attempt
 */
const RECONNECT_DELAY = 2000;

// ============================================================================
// DOM REFERENCES
// ============================================================================

/**
 * Cache DOM elements for faster access
 * These are the main UI elements we'll be manipulating
 */
const messagesDisplay = document.getElementById('messagesDisplay');
const messageInput = document.getElementById('messageInput');
const messageForm = document.getElementById('messageForm');
const sendButton = document.getElementById('sendButton');
const statusIndicator = document.getElementById('statusIndicator');
const clientIdDisplay = document.getElementById('clientId');
const connectedUsersDisplay = document.getElementById('connectedUsers');
const charCount = document.getElementById('charCount');

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize the WebSocket client when the DOM is ready
 * This runs once when the page loads
 */
document.addEventListener('DOMContentLoaded', () => {
  console.log('DOM loaded. Establishing WebSocket connection...');
  connectToServer();
  setupEventListeners();
});

// ============================================================================
// WEBSOCKET CONNECTION
// ============================================================================

/**
 * CONNECT TO SERVER
 *
 * This function establishes the WebSocket connection to the server.
 *
 * HOW IT WORKS:
 * 1. Create a new WebSocket object pointing to the server
 * 2. The WebSocket will automatically attempt to connect
 * 3. As connection state changes, event handlers fire (onopen, onerror, etc.)
 *
 * PROTOCOL SELECTION:
 * - "ws://" for non-secure connections (development)
 * - "wss://" for secure connections (production)
 */
function connectToServer() {
  // Construct the WebSocket URL
  // Location.host gives us the same host as the HTTP server
  // This automatically works whether running locally or on a server
  const wsUrl = `ws://${window.location.host}`;

  console.log(`Attempting to connect to WebSocket server: ${wsUrl}`);

  try {
    // Create a new WebSocket connection
    // The 'new WebSocket()' constructor automatically initiates the connection
    ws = new WebSocket(wsUrl);

    /**
     * ONOPEN EVENT HANDLER
     *
     * Fires when the WebSocket connection is successfully established
     * At this point, the connection is ready for sending and receiving messages
     */
    ws.onopen = () => {
      console.log('WebSocket connection established!');

      // Reset reconnection attempts on successful connection
      reconnectAttempts = 0;

      // Update local state
      isConnected = true;

      // Update UI to show connected status
      updateConnectionStatus(true);

      // Enable input controls
      enableInputControls(true);

      // Log connection to console
      logMessageToUI('Connected to server!', 'system');
    };

    /**
     * ONMESSAGE EVENT HANDLER
     *
     * Fires whenever the server sends a message to this client
     * This is how the client receives data from the server
     *
     * MESSAGE FLOW:
     * 1. Server broadcasts message to all clients (wss.clients.forEach)
     * 2. Each client's ws.onmessage handler fires with the message
     * 3. We parse and display it
     *
     * WHY MESSAGES ARE STRINGS:
     * WebSocket.send() converts data to strings by default
     * Server sent it as JSON.stringify(message)
     * We must JSON.parse() to get the original object
     */
    ws.onmessage = (event) => {
      // The WebSocket event data is a string that we need to parse
      const message = JSON.parse(event.data);

      console.log('Message received from server:', message);

      // Increment message counter
      messageCount++;

      // Handle different message types
      handleIncomingMessage(message);
    };

    /**
     * ONERROR EVENT HANDLER
     *
     * Fires when an error occurs on the WebSocket connection
     * Common errors:
     * - Connection refused (server not running)
     * - Network errors
     * - Protocol violations
     */
    ws.onerror = (error) => {
      console.error('WebSocket error:', error);

      // Try to provide a helpful error message
      let errorMessage = 'Connection error occurred';

      // Check the readyState to determine what went wrong
      if (ws.readyState === WebSocket.CLOSED) {
        errorMessage = 'Connection was closed';
      } else if (ws.readyState === WebSocket.CLOSING) {
        errorMessage = 'Connection is closing';
      } else if (ws.readyState === WebSocket.CONNECTING) {
        errorMessage = 'Connection attempt failed';
      }

      logMessageToUI(errorMessage, 'error');
      updateConnectionStatus(false);
    };

    /**
     * ONCLOSE EVENT HANDLER
     *
     * Fires when the WebSocket connection closes
     * This can happen because:
     * 1. Client closes the connection (ws.close())
     * 2. Server closes the connection
     * 3. Network disconnects
     * 4. Browser tab is closed
     *
     * RECONNECTION LOGIC:
     * We attempt to reconnect with exponential backoff
     * This prevents hammering the server with connection attempts
     */
    ws.onclose = (event) => {
      console.log('WebSocket connection closed', event);

      // Update state
      isConnected = false;
      ws = null;

      // Update UI
      updateConnectionStatus(false);
      enableInputControls(false);

      logMessageToUI('Disconnected from server', 'system');

      // Attempt to reconnect
      attemptReconnect();
    };

  } catch (error) {
    console.error('Failed to create WebSocket:', error);
    logMessageToUI('Failed to create WebSocket connection', 'error');
    updateConnectionStatus(false);
  }
}

/**
 * RECONNECTION LOGIC
 *
 * If the connection drops, this function attempts to reconnect
 * It uses exponential backoff to avoid overwhelming the server:
 * - 1st attempt: after 2 seconds
 * - 2nd attempt: after 4 seconds
 * - 3rd attempt: after 8 seconds
 * - etc.
 */
function attemptReconnect() {
  // Don't reconnect if we've exceeded max attempts
  if (reconnectAttempts >= MAX_RECONNECT_ATTEMPTS) {
    console.error('Max reconnection attempts reached');
    logMessageToUI(
      `Failed to reconnect after ${MAX_RECONNECT_ATTEMPTS} attempts. Please refresh the page.`,
      'error'
    );
    return;
  }

  // Increment attempt counter
  reconnectAttempts++;

  // Calculate delay with exponential backoff
  // 2000ms * 2^(attempts-1)
  const delay = RECONNECT_DELAY * Math.pow(2, reconnectAttempts - 1);

  console.log(`Reconnection attempt ${reconnectAttempts} in ${delay}ms`);
  logMessageToUI(
    `Reconnecting... (Attempt ${reconnectAttempts}/${MAX_RECONNECT_ATTEMPTS})`,
    'system'
  );

  // Schedule reconnection after delay
  setTimeout(() => {
    console.log(`Attempting reconnection (attempt ${reconnectAttempts})...`);
    connectToServer();
  }, delay);
}

// ============================================================================
// SENDING MESSAGES
// ============================================================================

/**
 * SEND MESSAGE TO SERVER
 *
 * This function sends a message to the server
 * The server will then broadcast it to all connected clients
 *
 * WHY WE NEED TO STRINGIFY:
 * WebSocket.send() can only send:
 * - Strings
 * - Blobs
 * - ArrayBuffers
 * We use JSON.stringify() to convert our message object to a string
 * The server does JSON.parse() to get the object back
 */
function sendMessage(text) {
  // Check if connection is active
  if (!ws || ws.readyState !== WebSocket.OPEN) {
    console.error('WebSocket not connected. Cannot send message.');
    logMessageToUI('Error: Not connected to server', 'error');
    return;
  }

  // Validate message is not empty
  if (!text || text.trim().length === 0) {
    console.warn('Empty message not sent');
    return;
  }

  // Validate message length
  if (text.length > 500) {
    logMessageToUI('Message too long! Maximum 500 characters.', 'error');
    return;
  }

  try {
    // Create message object with required data
    const message = {
      text: text.trim(),
      timestamp: new Date().toISOString()
    };

    // Convert to JSON string and send through WebSocket
    ws.send(JSON.stringify(message));

    console.log('Message sent:', message);

  } catch (error) {
    console.error('Error sending message:', error);
    logMessageToUI('Failed to send message', 'error');
  }
}

// ============================================================================
// MESSAGE HANDLING
// ============================================================================

/**
 * HANDLE INCOMING MESSAGE
 *
 * Routes messages to appropriate handlers based on message type
 * The server sends different message types:
 * - 'message': Regular user message
 * - 'system': System/status messages
 * - 'error': Error messages
 */
function handleIncomingMessage(message) {
  const { type, clientId: senderClientId, text, timestamp } = message;

  // Log all messages to console for debugging
  console.log(`[${type.toUpperCase()}] ${text}`);

  switch (type) {
    case 'message':
      // Regular message from another client or broadcast
      displayUserMessage(senderClientId, text, timestamp);
      break;

    case 'system':
      // System messages (connections, disconnections, status)
      // System message might contain clientId info - extract it if provided
      displaySystemMessage(message.message || text, timestamp);

      // If this is a welcome message, extract our client ID
      if (message.message && message.message.includes('Client #')) {
        const match = message.message.match(/Client #(\d+)/);
        if (match) {
          clientId = match[1];
          updateClientIdDisplay();
        }
      }

      // If this is a status message with client count, update display
      if (message.message && message.message.includes('connected')) {
        const match = message.message.match(/(\d+)\s+client/);
        if (match) {
          updateConnectedUsersDisplay(match[1]);
        }
      }
      break;

    case 'error':
      // Error messages from server
      displayErrorMessage(message.message || text, timestamp);
      break;

    default:
      console.warn('Unknown message type:', type);
  }
}

// ============================================================================
// UI DISPLAY FUNCTIONS
// ============================================================================

/**
 * DISPLAY USER MESSAGE
 *
 * Shows a regular message in the chat display
 * User messages have styling to distinguish them from system messages
 */
function displayUserMessage(clientId, text, timestamp) {
  const messageEl = createMessageElement(
    `Client #${clientId}`,
    text,
    timestamp,
    'user-message'
  );
  messagesDisplay.appendChild(messageEl);
  scrollToBottom();
}

/**
 * DISPLAY SYSTEM MESSAGE
 *
 * Shows a system message (connections, notifications, etc.)
 * System messages have special styling and are usually smaller
 */
function displaySystemMessage(text, timestamp) {
  const messageEl = createMessageElement(
    'System',
    text,
    timestamp,
    'system-message'
  );
  messagesDisplay.appendChild(messageEl);
  scrollToBottom();
}

/**
 * DISPLAY ERROR MESSAGE
 *
 * Shows an error message with error styling
 */
function displayErrorMessage(text, timestamp) {
  const messageEl = createMessageElement(
    'Error',
    text,
    timestamp,
    'error-message'
  );
  messagesDisplay.appendChild(messageEl);
  scrollToBottom();
}

/**
 * LOG MESSAGE TO UI
 *
 * Convenience function to log a message immediately without waiting for server
 * Used for client-side messages like "Connected" or connection errors
 */
function logMessageToUI(text, type = 'system') {
  const timestamp = new Date().toLocaleTimeString();
  const messageEl = createMessageElement('Client', text, timestamp, `${type}-message`);
  messagesDisplay.appendChild(messageEl);
  scrollToBottom();
}

/**
 * CREATE MESSAGE ELEMENT
 *
 * Factory function that creates a DOM element for displaying a message
 * Returns a formatted message div that can be appended to the messages display
 */
function createMessageElement(sender, text, timestamp, className) {
  const messageEl = document.createElement('div');
  messageEl.className = `message ${className}`;

  const headerEl = document.createElement('div');
  headerEl.className = 'message-header';

  const senderEl = document.createElement('span');
  senderEl.className = 'message-client';
  senderEl.textContent = sender;

  const timeEl = document.createElement('span');
  timeEl.className = 'message-time';
  // Format timestamp to readable time only
  const timeStr = typeof timestamp === 'string'
    ? timestamp.includes('T')
      ? new Date(timestamp).toLocaleTimeString()
      : timestamp
    : new Date().toLocaleTimeString();
  timeEl.textContent = timeStr;

  headerEl.appendChild(senderEl);
  headerEl.appendChild(timeEl);

  const contentEl = document.createElement('div');
  contentEl.className = 'message-content';
  contentEl.textContent = text;

  messageEl.appendChild(headerEl);
  messageEl.appendChild(contentEl);

  return messageEl;
}

/**
 * SCROLL TO BOTTOM
 *
 * Automatically scrolls the messages display to show the latest message
 * This creates the effect of the chat automatically staying at the bottom
 */
function scrollToBottom() {
  messagesDisplay.scrollTop = messagesDisplay.scrollHeight;
}

/**
 * CLEAR MESSAGE TEXTAREA
 *
 * Resets the input field after sending a message
 */
function clearMessageInput() {
  messageInput.value = '';
  updateCharCount();
}

/**
 * UPDATE CLIENT ID DISPLAY
 *
 * Updates the UI to show the client ID assigned by the server
 */
function updateClientIdDisplay() {
  if (clientId) {
    clientIdDisplay.textContent = `Client ID: ${clientId}`;
  }
}

/**
 * UPDATE CONNECTED USERS DISPLAY
 *
 * Updates the UI to show how many clients are currently connected
 */
function updateConnectedUsersDisplay(count) {
  connectedUsersDisplay.textContent = `Connected Users: ${count}`;
}

/**
 * UPDATE CONNECTION STATUS
 *
 * Updates the visual indicator showing whether we're connected
 * Also updates the status text
 */
function updateConnectionStatus(connected) {
  const statusDot = statusIndicator.querySelector('.status-dot');
  const statusText = statusIndicator.querySelector('.status-text');

  if (connected) {
    statusDot.className = 'status-dot connected';
    statusText.textContent = 'Connected';
  } else {
    statusDot.className = 'status-dot disconnected';
    statusText.textContent = 'Disconnected';
  }
}

/**
 * ENABLE/DISABLE INPUT CONTROLS
 *
 * Enables or disables the message input and send button
 * When disconnected, we disable these so users can't try to send messages
 */
function enableInputControls(enabled) {
  messageInput.disabled = !enabled;
  sendButton.disabled = !enabled;
}

// ============================================================================
// EVENT LISTENERS AND HANDLERS
// ============================================================================

/**
 * SETUP EVENT LISTENERS
 *
 * Attaches all event listeners to UI elements
 * This happens once when the page loads
 */
function setupEventListeners() {
  // Form submission (sending messages)
  messageForm.addEventListener('submit', handleFormSubmit);

  // Character counter for message input
  messageInput.addEventListener('input', updateCharCount);

  // Allow sending with Ctrl+Enter even if not focused on button
  messageInput.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleFormSubmit(event);
    }
  });
}

/**
 * HANDLE FORM SUBMIT
 *
 * Called when the user clicks Send or presses Enter in the message input
 */
function handleFormSubmit(event) {
  event.preventDefault();

  const text = messageInput.value;

  // Send the message
  sendMessage(text);

  // Clear the input
  clearMessageInput();
}

/**
 * UPDATE CHARACTER COUNT
 *
 * Updates the character counter display as user types
 * Provides visual feedback about message length and remaining characters
 */
function updateCharCount() {
  const length = messageInput.value.length;
  charCount.textContent = length;

  // Change color if approaching limit
  if (length > 400) {
    charCount.parentElement.style.color = '#e74c3c';
  } else {
    charCount.parentElement.style.color = var(--message-system);
  }
}

// ============================================================================
// DEBUGGING AND MONITORING
// ============================================================================

/**
 * ADVANCED: Monitor connection state
 *
 * This is useful for debugging connection issues
 * Uncomment to see connection state logs
 */
function monitorConnectionState() {
  console.group('WebSocket Connection State');
  if (!ws) {
    console.log('ws: null (not connected)');
  } else {
    const readyStateMap = {
      0: 'CONNECTING',
      1: 'OPEN',
      2: 'CLOSING',
      3: 'CLOSED'
    };
    console.log(`ws.readyState: ${ws.readyState} (${readyStateMap[ws.readyState]})`);
    console.log(`ws.url: ${ws.url}`);
    console.log(`Message count received: ${messageCount}`);
  }
  console.groupEnd();
}

/**
 * WEBSOCKET READYSTATE CONSTANTS (for reference)
 *
 * WebSocket.CONNECTING = 0 - Connection is being established
 * WebSocket.OPEN       = 1 - Connection is open and ready
 * WebSocket.CLOSING    = 2 - Connection is closing
 * WebSocket.CLOSED     = 3 - Connection is closed
 */

// Make monitoring function available in console
window.monitorConnectionState = monitorConnectionState;

console.log('WebSocket client loaded. Type monitorConnectionState() in console to check connection state.');
