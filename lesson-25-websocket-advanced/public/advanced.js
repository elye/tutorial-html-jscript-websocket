/**
 * LESSON 25: Advanced WebSocket Client
 *
 * Production-ready WebSocket client with:
 * - Automatic reconnection with exponential backoff
 * - Message queuing during disconnection
 * - Message acknowledgment tracking
 * - Heartbeat monitoring
 * - Connection status tracking
 * - Detailed logging and statistics
 *
 * This demonstrates real-world client patterns needed for reliability
 */

class AdvancedWebSocketClient {
  constructor(url = window.location.origin) {
    // Base URL (will be converted to ws:// or wss://)
    this.wsUrl = url.replace(/^http/, 'ws');

    // Connection state
    this.ws = null;
    this.clientId = null;
    this.isConnected = false;
    this.isConnecting = false;

    // Reconnection configuration
    this.reconnectAttempts = 0;
    this.maxReconnectAttempts = 10;
    this.reconnectDelay = 1000;           // Start with 1 second
    this.maxReconnectDelay = 30000;       // Max 30 seconds
    this.reconnectTimeoutId = null;

    // Message tracking
    this.pendingAcks = new Map();          // Track unacknowledged messages
    this.messageId = 0;                    // Auto-incrementing message ID
    this.messageQueue = [];                // Queue messages while disconnected
    this.maxQueueSize = 100;

    // Heartbeat tracking
    this.lastHeartbeat = Date.now();
    this.heartbeatTimeout = null;
    this.heartbeatInterval = null;

    // Statistics
    this.stats = {
      messagesSent: 0,
      messagesReceived: 0,
      messagesQueued: 0,
      messagesDelivered: 0,
      acksReceived: 0,
      connectionTime: null,
      lastMessageTime: null,
      latency: 0,
      disconnections: 0
    };

    // Callbacks
    this.callbacks = {
      onConnect: () => {},
      onDisconnect: () => {},
      onMessage: () => {},
      onError: () => {},
      onStatusChange: () => {}
    };

    // Debug mode
    this.debug = true;
  }

  /**
   * Connect to the WebSocket server
   */
  connect() {
    if (this.isConnected || this.isConnecting) {
      this.log('Already connected or connecting');
      return;
    }

    this.isConnecting = true;
    this.updateStatus('connecting');
    this.log(`Connecting to ${this.wsUrl}...`);

    try {
      this.ws = new WebSocket(this.wsUrl);

      // Set binary type if needed
      this.ws.binaryType = 'arraybuffer';

      // WebSocket event handlers
      this.ws.onopen = () => this.handleOpen();
      this.ws.onmessage = (event) => this.handleMessage(event);
      this.ws.onerror = (error) => this.handleError(error);
      this.ws.onclose = () => this.handleClose();

    } catch (error) {
      this.log(`Connection error: ${error.message}`, 'error');
      this.isConnecting = false;
      this.scheduleReconnect();
    }
  }

  /**
   * Handle WebSocket open event
   */
  handleOpen() {
    this.log('WebSocket connected');
    this.isConnected = true;
    this.isConnecting = false;
    this.reconnectAttempts = 0;
    this.reconnectDelay = 1000;
    this.stats.connectionTime = Date.now();
    this.updateStatus('connected');

    // Start heartbeat monitoring
    this.startHeartbeatMonitoring();

    // Deliver queued messages
    this.deliverQueuedMessages();

    // Call connect callback
    this.callbacks.onConnect();
  }

  /**
   * Handle incoming messages from server
   */
  handleMessage(event) {
    try {
      const message = JSON.parse(event.data);
      this.log(`Received: ${message.type}`, 'info');

      // Update heartbeat timestamp
      this.lastHeartbeat = Date.now();

      switch (message.type) {
        case 'welcome':
          this.handleWelcome(message);
          break;

        case 'message':
        case 'chat':
          this.handleChatMessage(message);
          break;

        case 'ack':
          this.handleAck(message);
          break;

        case 'pong':
          this.handlePong(message);
          break;

        case 'status':
          this.handleStatusMessage(message);
          break;

        case 'error':
          this.handleServerError(message);
          break;

        default:
          this.log(`Unknown message type: ${message.type}`, 'warning');
          this.callbacks.onMessage(message);
      }

      this.stats.messagesReceived++;
      this.stats.lastMessageTime = Date.now();

    } catch (error) {
      this.log(`Failed to parse message: ${error.message}`, 'error');
    }
  }

  /**
   * Handle welcome message (initial connection)
   */
  handleWelcome(message) {
    this.clientId = message.clientId;
    this.log(`Assigned client ID: ${this.clientId}`);
    this.updateClientId();
  }

  /**
   * Handle chat/regular messages
   */
  handleChatMessage(message) {
    this.log(`Message from ${message.from}: ${message.text}`);
    this.callbacks.onMessage(message);
    this.displayMessage(message);
  }

  /**
   * Handle acknowledgment messages
   */
  handleAck(message) {
    const msgId = message.id;
    this.log(`ACK received for message ${msgId}`);

    // Remove from pending acks
    if (this.pendingAcks.has(msgId)) {
      const originalMessage = this.pendingAcks.get(msgId);
      this.pendingAcks.delete(msgId);

      this.log(`Message ${msgId} acknowledged by server`);
      this.stats.acksReceived++;

      // Display ACK in UI
      this.displayAck(msgId);
    }
  }

  /**
   * Handle pong responses (heartbeat)
   */
  handlePong(message) {
    if (message.timestamp) {
      const latency = Date.now() - message.timestamp;
      this.stats.latency = latency;
      this.log(`Pong received, latency: ${latency}ms`);
      this.updateLatency(latency);
    }
  }

  /**
   * Handle server status messages
   */
  handleStatusMessage(message) {
    this.log(`Server status: ${message.totalConnected} connected`);
  }

  /**
   * Handle server errors
   */
  handleServerError(message) {
    this.log(`Server error: ${message.message}`, 'error');
    this.callbacks.onError(message);
  }

  /**
   * Handle WebSocket errors
   */
  handleError(error) {
    this.log(`WebSocket error: ${error}`, 'error');
    this.callbacks.onError(error);
    this.updateStatus('error');
  }

  /**
   * Handle WebSocket close event
   */
  handleClose() {
    const wasConnected = this.isConnected;
    this.isConnected = false;
    this.isConnecting = false;

    // Stop heartbeat
    this.stopHeartbeatMonitoring();

    this.log('WebSocket disconnected');
    this.updateStatus('disconnected');
    this.stats.disconnections++;

    // Call disconnect callback
    if (wasConnected) {
      this.callbacks.onDisconnect();
    }

    // Schedule reconnection
    this.scheduleReconnect();
  }

  /**
   * Send a message to the server
   * Message is queued while disconnected
   */
  sendMessage(text) {
    const message = {
      id: `msg-${++this.messageId}`,
      type: 'message',
      text,
      timestamp: Date.now()
    };

    if (!this.isConnected) {
      this.log(`Queuing message (disconnected): ${text}`);
      this.queueMessage(message);
      return;
    }

    try {
      this.ws.send(JSON.stringify(message));
      this.log(`Sent message ${message.id}: ${text}`);

      // Track that we're waiting for ACK
      this.pendingAcks.set(message.id, message);

      this.stats.messagesSent++;
      this.stats.lastMessageTime = Date.now();
      this.updateMessageStats();

    } catch (error) {
      this.log(`Failed to send message: ${error.message}`, 'error');
      this.queueMessage(message);
    }
  }

  /**
   * Queue a message for later delivery
   */
  queueMessage(message) {
    if (this.messageQueue.length >= this.maxQueueSize) {
      this.log('Message queue full, dropping oldest message', 'warning');
      this.messageQueue.shift();
    }

    this.messageQueue.push(message);
    this.stats.messagesQueued++;
    this.updateQueueStatus();
    this.log(`Message queued. Queue size: ${this.messageQueue.length}`);
  }

  /**
   * Deliver all queued messages when reconnected
   */
  deliverQueuedMessages() {
    if (this.messageQueue.length === 0) {
      return;
    }

    this.log(`Delivering ${this.messageQueue.length} queued messages...`);

    const messages = [...this.messageQueue];
    this.messageQueue = [];

    messages.forEach(message => {
      try {
        this.ws.send(JSON.stringify(message));
        this.pendingAcks.set(message.id, message);
        this.stats.messagesSent++;
        this.stats.messagesDelivered++;
      } catch (error) {
        this.log(`Failed to deliver queued message: ${error.message}`, 'error');
        this.queueMessage(message);
      }
    });

    this.updateQueueStatus();
  }

  /**
   * Start heartbeat monitoring
   * Periodically sends ping to server
   */
  startHeartbeatMonitoring() {
    this.log('Starting heartbeat monitoring');

    // Send ping every 30 seconds
    this.heartbeatInterval = setInterval(() => {
      if (this.isConnected) {
        this.sendPing();
      }
    }, 30000);
  }

  /**
   * Stop heartbeat monitoring
   */
  stopHeartbeatMonitoring() {
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }

    if (this.heartbeatTimeout) {
      clearTimeout(this.heartbeatTimeout);
      this.heartbeatTimeout = null;
    }
  }

  /**
   * Send ping message to server
   */
  sendPing() {
    if (!this.isConnected) {
      return;
    }

    const ping = {
      type: 'ping',
      timestamp: Date.now()
    };

    try {
      this.ws.send(JSON.stringify(ping));
      this.log('Sent ping', 'debug');

      // Set timeout for pong response
      this.heartbeatTimeout = setTimeout(() => {
        if (this.isConnected) {
          this.log('Pong timeout, closing connection', 'warning');
          this.disconnect();
        }
      }, 5000);

    } catch (error) {
      this.log(`Failed to send ping: ${error.message}`, 'error');
    }
  }

  /**
   * Schedule automatic reconnection with exponential backoff
   *
   * EXPONENTIAL BACKOFF PATTERN:
   * - Attempt 1: 1 second
   * - Attempt 2: 2 seconds
   * - Attempt 3: 4 seconds
   * - ...
   * - Capped at 30 seconds
   *
   * Why Exponential Backoff?
   * If server is down and 1000 clients reconnect every 1 second,
   * that's 1000 connection attempts/sec. When server comes back up,
   * it's hit with a thundering herd. Exponential backoff spreads
   * reconnection attempts over time, preventing server overload.
   */
  scheduleReconnect() {
    // Don't reconnect if already scheduled
    if (this.reconnectTimeoutId) {
      return;
    }

    // Check if max attempts reached
    if (this.reconnectAttempts >= this.maxReconnectAttempts) {
      this.log('Max reconnection attempts reached', 'error');
      this.updateStatus('failed');
      return;
    }

    // Calculate backoff delay using exponential backoff formula
    // delay = min(maxDelay, baseDelay * 2^attempt)
    const delay = Math.min(
      this.maxReconnectDelay,
      this.reconnectDelay * Math.pow(2, this.reconnectAttempts)
    );

    this.reconnectAttempts++;
    this.log(`Reconnecting in ${(delay / 1000).toFixed(1)}s (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`);
    this.updateStatus('reconnecting');

    this.reconnectTimeoutId = setTimeout(() => {
      this.reconnectTimeoutId = null;
      this.connect();
    }, delay);
  }

  /**
   * Manually disconnect from the server
   */
  disconnect() {
    this.log('Disconnecting...');

    // Cancel pending reconnect
    if (this.reconnectTimeoutId) {
      clearTimeout(this.reconnectTimeoutId);
      this.reconnectTimeoutId = null;
    }

    // Stop heartbeat
    this.stopHeartbeatMonitoring();

    // Close WebSocket
    if (this.ws) {
      this.ws.close();
      this.ws = null;
    }

    this.isConnected = false;
    this.isConnecting = false;
  }

  /**
   * Request connection status from server
   */
  requestStatus() {
    if (!this.isConnected) {
      this.log('Cannot request status: not connected', 'warning');
      return;
    }

    const message = {
      type: 'request-status',
      timestamp: Date.now()
    };

    try {
      this.ws.send(JSON.stringify(message));
      this.log('Status request sent');
    } catch (error) {
      this.log(`Failed to request status: ${error.message}`, 'error');
    }
  }

  /**
   * Update connection status in UI
   */
  updateStatus(status) {
    const indicator = document.getElementById('statusIndicator');
    const statusText = document.getElementById('connectionStatus');
    const statusDetail = document.getElementById('statusDetail');

    // Map status to CSS class and display text
    const statusMap = {
      'connected': {
        class: 'connected',
        text: 'Connected',
        detail: 'Ready to send messages'
      },
      'disconnected': {
        class: 'disconnected',
        text: 'Disconnected',
        detail: 'Waiting for connection...'
      },
      'connecting': {
        class: 'connecting',
        text: 'Connecting...',
        detail: 'Attempting to connect'
      },
      'reconnecting': {
        class: 'connecting',
        text: 'Reconnecting...',
        detail: 'Attempting to reconnect'
      },
      'error': {
        class: 'disconnected',
        text: 'Connection Error',
        detail: 'Check console for details'
      },
      'failed': {
        class: 'disconnected',
        text: 'Connection Failed',
        detail: 'Max reconnect attempts reached'
      }
    };

    const statusInfo = statusMap[status] || statusMap['disconnected'];

    // Remove all status classes
    indicator.classList.remove('connected', 'disconnected', 'connecting');
    indicator.classList.add(statusInfo.class);

    statusText.textContent = statusInfo.text;
    statusDetail.textContent = statusInfo.detail;

    // Update send button state
    const sendBtn = document.getElementById('sendBtn');
    const messageInput = document.getElementById('messageInput');
    if (sendBtn && messageInput) {
      sendBtn.disabled = !this.isConnected;
      messageInput.disabled = !this.isConnected;
    }

    // Call status callback
    this.callbacks.onStatusChange(status);
  }

  /**
   * Update client ID in UI
   */
  updateClientId() {
    const element = document.getElementById('clientId');
    if (element) {
      element.textContent = this.clientId || '—';
    }
  }

  /**
   * Update message statistics in UI
   */
  updateMessageStats() {
    const sentEl = document.getElementById('messagesSent');
    const receivedEl = document.getElementById('messagesReceived');

    if (sentEl) sentEl.textContent = this.stats.messagesSent;
    if (receivedEl) receivedEl.textContent = this.stats.messagesReceived;
  }

  /**
   * Update queue status in UI
   */
  updateQueueStatus() {
    const countEl = document.getElementById('queuedCount');
    const statusEl = document.getElementById('queueStatus');

    const queueSize = this.messageQueue.length;

    if (countEl) countEl.textContent = queueSize;

    if (statusEl) {
      if (queueSize === 0) {
        statusEl.textContent = 'Empty';
        statusEl.classList.remove('has-queue');
        statusEl.classList.add('empty');
      } else {
        statusEl.textContent = `${queueSize} messages`;
        statusEl.classList.remove('empty');
        statusEl.classList.add('has-queue');
      }
    }
  }

  /**
   * Update latency in UI
   */
  updateLatency(latency) {
    const element = document.getElementById('latency');
    if (element) {
      element.textContent = `${latency}ms`;
    }
  }

  /**
   * Display message in UI
   */
  displayMessage(message) {
    const log = document.getElementById('messageLog');
    if (!log) return;

    // Remove placeholder if exists
    const placeholder = log.querySelector('.message-placeholder');
    if (placeholder) placeholder.remove();

    // Create message element
    const msgEl = document.createElement('div');
    msgEl.className = `message-item ${message.from ? 'received' : 'sent'}`;

    const time = new Date(message.timestamp || message.serverReceivedAt || Date.now())
      .toLocaleTimeString();

    msgEl.innerHTML = `
      <div class="message-header">
        <span class="message-from">${message.from || 'You'}</span>
        <span class="message-time">${time}</span>
      </div>
      <div class="message-text">${escapeHtml(message.text || '')}</div>
      <div class="message-meta">
        <span>ID: ${message.messageId || message.id || ''}</span>
      </div>
    `;

    log.appendChild(msgEl);

    // Auto-scroll to bottom
    log.scrollTop = log.scrollHeight;
  }

  /**
   * Display ACK in UI
   */
  displayAck(msgId) {
    const log = document.getElementById('messageLog');
    if (!log) return;

    const ackEl = document.createElement('div');
    ackEl.className = 'message-item ack';
    const time = new Date().toLocaleTimeString();

    ackEl.innerHTML = `
      <div class="message-header">
        <span class="message-from">ACK</span>
        <span class="message-time">${time}</span>
      </div>
      <div class="message-text">Message ${msgId} acknowledged</div>
    `;

    log.appendChild(ackEl);
    log.scrollTop = log.scrollHeight;
  }

  /**
   * Log message to debug console
   */
  log(message, type = 'info') {
    if (!this.debug) return;

    const timestamp = new Date().toLocaleTimeString();
    const prefix = `[${timestamp}]`;

    // Console output
    const consoleLog = `${prefix} ${message}`;
    switch (type) {
      case 'error':
        console.error(consoleLog);
        break;
      case 'warning':
        console.warn(consoleLog);
        break;
      case 'debug':
        console.debug(consoleLog);
        break;
      default:
        console.log(consoleLog);
    }

    // UI debug log
    const debugLog = document.getElementById('debugLog');
    if (debugLog) {
      const placeholder = debugLog.querySelector('.debug-placeholder');
      if (placeholder) placeholder.remove();

      const line = document.createElement('div');
      line.className = `debug-line debug-${type}`;
      line.innerHTML = `<span class="debug-time">${timestamp}</span> <span class="debug-type">${type.toUpperCase()}</span>: <span class="debug-content">${escapeHtml(message)}</span>`;
      debugLog.appendChild(line);

      // Keep only last 100 lines
      while (debugLog.children.length > 100) {
        debugLog.removeChild(debugLog.firstChild);
      }

      debugLog.scrollTop = debugLog.scrollHeight;
    }
  }

  /**
   * Get connection stats
   */
  getStats() {
    return {
      ...this.stats,
      isConnected: this.isConnected,
      clientId: this.clientId,
      queueSize: this.messageQueue.length,
      pendingAcks: this.pendingAcks.size,
      reconnectAttempts: this.reconnectAttempts
    };
  }
}

// ========================================
// UI INITIALIZATION & EVENT HANDLERS
// ========================================

let client;

document.addEventListener('DOMContentLoaded', () => {
  // Initialize WebSocket client
  client = new AdvancedWebSocketClient(window.location.origin);

  // Setup UI event listeners
  setupEventListeners();

  // Connect to server
  client.connect();

  // Update connection time
  setInterval(updateConnectionTime, 1000);
});

function setupEventListeners() {
  // Send button
  const sendBtn = document.getElementById('sendBtn');
  const messageInput = document.getElementById('messageInput');

  if (sendBtn && messageInput) {
    sendBtn.addEventListener('click', () => sendMessage());
    messageInput.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') sendMessage();
    });
  }

  // Disconnect button
  const disconnectBtn = document.getElementById('disconnectBtn');
  const reconnectBtn = document.getElementById('reconnectBtn');

  if (disconnectBtn) {
    disconnectBtn.addEventListener('click', () => {
      client.disconnect();
      disconnectBtn.style.display = 'none';
      reconnectBtn.style.display = 'block';
    });
  }

  if (reconnectBtn) {
    reconnectBtn.addEventListener('click', () => {
      client.connect();
      reconnectBtn.style.display = 'none';
      disconnectBtn.style.display = 'block';
    });
  }

  // Clear button
  const clearBtn = document.getElementById('clearBtn');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      const log = document.getElementById('messageLog');
      if (log) {
        log.innerHTML = '<div class="message-placeholder">Messages will appear here...</div>';
      }
    });
  }

  // Refresh button
  const refreshBtn = document.getElementById('refreshBtn');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      client.requestStatus();
    });
  }

  // Debug clear button
  const debugClearBtn = document.getElementById('debugClearBtn');
  if (debugClearBtn) {
    debugClearBtn.addEventListener('click', () => {
      const debugLog = document.getElementById('debugLog');
      if (debugLog) {
        debugLog.innerHTML = '<div class="debug-placeholder">Debug messages will appear here...</div>';
      }
    });
  }
}

function sendMessage() {
  const messageInput = document.getElementById('messageInput');
  if (!messageInput || !messageInput.value.trim()) {
    return;
  }

  const text = messageInput.value.trim();
  client.sendMessage(text);

  // Display sent message immediately
  client.displayMessage({
    from: client.clientId,
    text: text,
    timestamp: Date.now(),
    id: `msg-${client.messageId}`
  });

  messageInput.value = '';
  client.updateMessageStats();
}

function updateConnectionTime() {
  const element = document.getElementById('connectionTime');
  if (!element) return;

  if (!client.stats.connectionTime) {
    element.textContent = '—';
    return;
  }

  const seconds = Math.floor((Date.now() - client.stats.connectionTime) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    element.textContent = `${hours}h ${minutes % 60}m`;
  } else if (minutes > 0) {
    element.textContent = `${minutes}m ${seconds % 60}s`;
  } else {
    element.textContent = `${seconds}s`;
  }
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Update heartbeat indicator periodically
setInterval(() => {
  const indicator = document.getElementById('heartbeatText');
  if (!indicator) return;

  if (client.isConnected) {
    const timeSinceLastBeat = Math.round((Date.now() - client.lastHeartbeat) / 1000);
    indicator.textContent = `${timeSinceLastBeat}s ago`;
  } else {
    indicator.textContent = '—';
  }
}, 1000);
