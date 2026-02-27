/**
 * Dashboard Client Script
 *
 * This script handles the client-side functionality for the dashboard:
 * - WebSocket connection management
 * - Real-time metric updates
 * - DOM manipulation and animation
 * - Min/max value tracking
 * - Connection status indication
 * - Graceful error handling and reconnection
 *
 * Key Features:
 * - Automatic WebSocket connection
 * - Efficient DOM updates with throttling
 * - Animated value transitions
 * - Min/max value display
 * - Connection status indicator
 * - Reconnection on connection loss
 */

// ============================================================================
// Configuration and State Management
// ============================================================================

/**
 * Configuration object for the dashboard client
 * Centralizes all configuration in one place for easy modification
 */
const CONFIG = {
  // WebSocket server URL (auto-detect protocol and host)
  WEBSOCKET_URL: `ws://${window.location.hostname}:${window.location.port || 3000}`,

  // Throttle DOM updates to prevent excessive reflows
  // Only update DOM if value changed by this amount
  THROTTLE_THRESHOLD: 0.5,

  // Update animation duration
  ANIMATION_DURATION: 300,

  // Reconnection settings
  RECONNECT_DELAY: 3000,
  MAX_RECONNECT_ATTEMPTS: 10,

  // Gauge thresholds for color changes
  GAUGE_THRESHOLDS: {
    warning: 75,
    critical: 90
  }
};

/**
 * Client state object
 * Maintains the current state of the dashboard
 */
const state = {
  // WebSocket instance
  ws: null,

  // Connection status
  isConnected: false,
  reconnectAttempts: 0,

  // Current metric values
  currentMetrics: {},

  // Min/max values
  minValues: {},
  maxValues: {},

  // Last update timestamp
  lastUpdateTime: null,

  // For throttling updates
  lastUpdatedValues: {}
};

// ============================================================================
// WebSocket Connection Management
// ============================================================================

/**
 * Initialize WebSocket connection
 *
 * Creates a new WebSocket connection to the server and sets up event handlers.
 * If the connection fails, will automatically attempt to reconnect.
 */
function initWebSocket() {
  console.log('[Dashboard] Initializing WebSocket connection...');

  try {
    // Create new WebSocket connection
    state.ws = new WebSocket(CONFIG.WEBSOCKET_URL);

    // Set binary type for efficient data transfer (optional)
    state.ws.binaryType = 'arraybuffer';

    /**
     * Handle WebSocket open event
     * Called when the connection is successfully established
     */
    state.ws.onopen = () => {
      console.log('[Dashboard] WebSocket connected successfully');
      state.isConnected = true;
      state.reconnectAttempts = 0;
      updateConnectionStatus(true);
    };

    /**
     * Handle WebSocket message event
     * Called when a message is received from the server
     */
    state.ws.onmessage = (event) => {
      try {
        // Parse incoming JSON message
        const message = JSON.parse(event.data);

        // Route message to appropriate handler based on type
        switch (message.type) {
          case 'state_update':
            // Initial state synchronization when client connects
            handleStateUpdate(message.data);
            break;
          case 'metrics_update':
            // Regular metrics update broadcast
            handleMetricsUpdate(message.data);
            break;
          case 'pong':
            // Ping/pong keep-alive response
            console.log('[Dashboard] Pong received from server');
            break;
          default:
            console.warn('[Dashboard] Unknown message type:', message.type);
        }
      } catch (error) {
        console.error('[Dashboard] Error parsing message:', error);
      }
    };

    /**
     * Handle WebSocket error event
     * Called when a WebSocket error occurs
     */
    state.ws.onerror = (error) => {
      console.error('[Dashboard] WebSocket error:', error);
      updateConnectionStatus(false);
    };

    /**
     * Handle WebSocket close event
     * Called when the connection is closed
     */
    state.ws.onclose = () => {
      console.log('[Dashboard] WebSocket disconnected');
      state.isConnected = false;
      updateConnectionStatus(false);

      // Attempt to reconnect
      attemptReconnect();
    };

  } catch (error) {
    console.error('[Dashboard] Failed to create WebSocket:', error);
    updateConnectionStatus(false);
    attemptReconnect();
  }
}

/**
 * Attempt to reconnect to the server
 *
 * Implements exponential backoff strategy to avoid overwhelming the server
 * with connection attempts.
 */
function attemptReconnect() {
  // Don't exceed maximum reconnection attempts
  if (state.reconnectAttempts >= CONFIG.MAX_RECONNECT_ATTEMPTS) {
    console.error('[Dashboard] Max reconnection attempts reached');
    showErrorMessage('Failed to connect after multiple attempts');
    return;
  }

  state.reconnectAttempts++;
  const delay = CONFIG.RECONNECT_DELAY * state.reconnectAttempts;

  console.log(`[Dashboard] Attempting to reconnect... (attempt ${state.reconnectAttempts}/${CONFIG.MAX_RECONNECT_ATTEMPTS})`);
  console.log(`[Dashboard] Waiting ${delay}ms before retry...`);

  setTimeout(() => {
    initWebSocket();
  }, delay);
}

/**
 * Send a message to the server
 *
 * @param {string} type - Message type identifier
 * @param {object} data - Message data payload
 */
function sendMessage(type, data = {}) {
  if (state.ws && state.isConnected && state.ws.readyState === WebSocket.OPEN) {
    try {
      state.ws.send(JSON.stringify({
        type: type,
        ...data
      }));
    } catch (error) {
      console.error('[Dashboard] Error sending message:', error);
    }
  } else {
    console.warn('[Dashboard] WebSocket not connected, cannot send message');
  }
}

// ============================================================================
// Message Handlers
// ============================================================================

/**
 * Handle initial state update message
 *
 * When a client first connects, the server sends the complete state
 * including current values, min/max values, and timestamps.
 *
 * @param {object} data - State data from server
 */
function handleStateUpdate(data) {
  console.log('[Dashboard] Received state update');

  // Update internal state
  state.currentMetrics = data.current || {};
  state.minValues = data.minValues || {};
  state.maxValues = data.maxValues || {};
  state.lastUpdateTime = data.timestamp || Date.now();

  // Initialize last updated values to prevent throttle issues
  Object.keys(state.currentMetrics).forEach(key => {
    state.lastUpdatedValues[key] = state.currentMetrics[key];
  });

  // Update all DOM elements with current values
  updateAllMetricsUI();
}

/**
 * Handle regular metrics update message
 *
 * Server sends updated metrics at regular intervals (every 1.5 seconds).
 *
 * @param {object} data - Updated metrics data from server
 */
function handleMetricsUpdate(data) {
  // Update internal state
  state.currentMetrics = data.current || {};
  state.minValues = data.minValues || {};
  state.maxValues = data.maxValues || {};
  state.lastUpdateTime = data.timestamp || Date.now();

  // Update DOM with new values only if they changed significantly
  updateAllMetricsUI();
}

// ============================================================================
// DOM Update Functions
// ============================================================================

/**
 * Update all metrics in the UI
 *
 * Iterates through all metric cards and updates their values,
 * gauges, and min/max displays.
 */
function updateAllMetricsUI() {
  // List of all metrics to update
  const metrics = ['cpu', 'memory', 'usersOnline', 'requestsPerSec', 'temperature', 'diskUsage', 'networkLatency'];

  metrics.forEach(metric => {
    updateMetricUI(metric);
  });

  // Update the last update timestamp display
  updateLastUpdateTime();

  // Update debug info
  updateDebugInfo();
}

/**
 * Update a single metric's UI
 *
 * @param {string} metricName - The name of the metric to update
 */
function updateMetricUI(metricName) {
  // Get current value
  const currentValue = state.currentMetrics[metricName];
  const minValue = state.minValues[metricName];
  const maxValue = state.maxValues[metricName];

  // Skip if value is undefined
  if (currentValue === undefined) {
    return;
  }

  // Get DOM elements for this metric
  const valueElement = document.getElementById(`${metricName}Value`);
  const minElement = document.getElementById(`${metricName}Min`);
  const maxElement = document.getElementById(`${metricName}Max`);
  const gaugeElement = document.getElementById(`${metricName}Gauge`);

  // Update current value with animation
  if (valueElement) {
    // Format value based on metric type
    const formattedValue = formatMetricValue(metricName, currentValue);

    // Only update if value changed significantly (throttling)
    const lastValue = state.lastUpdatedValues[metricName];
    if (lastValue === undefined || Math.abs(currentValue - lastValue) > CONFIG.THROTTLE_THRESHOLD) {
      // Add animation class
      valueElement.classList.add('updating');

      // Update value
      valueElement.textContent = formattedValue;

      // Remove animation class after duration
      setTimeout(() => {
        valueElement.classList.remove('updating');
      }, CONFIG.ANIMATION_DURATION);

      // Update last updated value
      state.lastUpdatedValues[metricName] = currentValue;
    }
  }

  // Update min value
  if (minElement && minValue !== undefined) {
    const formattedMin = formatMetricValue(metricName, minValue);
    minElement.textContent = formattedMin;
    minElement.classList.add('updated');
    setTimeout(() => {
      minElement.classList.remove('updated');
    }, CONFIG.ANIMATION_DURATION);
  }

  // Update max value
  if (maxElement && maxValue !== undefined) {
    const formattedMax = formatMetricValue(metricName, maxValue);
    maxElement.textContent = formattedMax;
    maxElement.classList.add('updated');
    setTimeout(() => {
      maxElement.classList.remove('updated');
    }, CONFIG.ANIMATION_DURATION);
  }

  // Update gauge (for percentage metrics)
  if (gaugeElement && isPercentageMetric(metricName)) {
    // Calculate percentage (0-100)
    const percentage = Math.min(100, Math.max(0, currentValue));
    gaugeElement.style.width = `${percentage}%`;

    // Change color based on threshold
    updateGaugeColor(gaugeElement, metricName, percentage);
  }
}

/**
 * Format metric value for display
 *
 * Different metrics have different formatting requirements.
 *
 * @param {string} metricName - The metric name
 * @param {number} value - The value to format
 * @returns {string} Formatted value for display
 */
function formatMetricValue(metricName, value) {
  if (value === undefined || value === null) {
    return '--';
  }

  switch (metricName) {
    case 'cpu':
    case 'memory':
    case 'diskUsage':
      // Percentage metrics: show 1 decimal place
      return value.toFixed(1);

    case 'temperature':
      // Temperature: show 1 decimal place
      return value.toFixed(1);

    case 'usersOnline':
    case 'requestsPerSec':
    case 'networkLatency':
      // Integer metrics
      return Math.round(value).toString();

    default:
      return value.toString();
  }
}

/**
 * Check if a metric is a percentage-based metric
 *
 * @param {string} metricName - The metric name
 * @returns {boolean} True if metric is percentage-based
 */
function isPercentageMetric(metricName) {
  return ['cpu', 'memory', 'temperature', 'diskUsage'].includes(metricName);
}

/**
 * Update gauge color based on value threshold
 *
 * @param {HTMLElement} gaugeElement - The gauge element
 * @param {string} metricName - The metric name
 * @param {number} percentage - The percentage value
 */
function updateGaugeColor(gaugeElement, metricName, percentage) {
  // Remove previous status classes
  gaugeElement.classList.remove('warning', 'critical');

  // Apply color based on metric-specific thresholds
  let warningThreshold = CONFIG.GAUGE_THRESHOLDS.warning;
  let criticalThreshold = CONFIG.GAUGE_THRESHOLDS.critical;

  // Adjust thresholds for different metrics
  if (metricName === 'temperature') {
    warningThreshold = 85;
    criticalThreshold = 95;
  }

  if (percentage >= criticalThreshold) {
    gaugeElement.classList.add('critical');
  } else if (percentage >= warningThreshold) {
    gaugeElement.classList.add('warning');
  }
}

/**
 * Update the last update time display
 *
 * Shows the current time when the last metrics update was received.
 */
function updateLastUpdateTime() {
  const element = document.getElementById('lastUpdateTime');
  if (element) {
    // Get current time
    const now = new Date();

    // Format as HH:MM:SS
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    element.textContent = `${hours}:${minutes}:${seconds}`;
  }
}

/**
 * Update debug info display
 *
 * Shows connection info and message count for debugging.
 */
function updateDebugInfo() {
  const element = document.getElementById('debugInfo');
  if (element) {
    const metricsCount = Object.keys(state.currentMetrics).length;
    const connectionState = state.isConnected ? 'Connected' : 'Disconnected';
    element.textContent = `Status: ${connectionState} | Metrics: ${metricsCount} | Last Update: ${state.lastUpdateTime ? new Date(state.lastUpdateTime).toLocaleTimeString() : 'N/A'}`;
  }
}

/**
 * Update connection status indicator
 *
 * Changes the visual indicator to show if connected or disconnected.
 *
 * @param {boolean} connected - Whether connected to server
 */
function updateConnectionStatus(connected) {
  const indicator = document.getElementById('connectionIndicator');
  const statusText = document.getElementById('connectionText');

  if (indicator) {
    if (connected) {
      indicator.classList.add('connected');
    } else {
      indicator.classList.remove('connected');
    }
  }

  if (statusText) {
    if (connected) {
      statusText.textContent = 'Connected';
      statusText.classList.add('connected');
      statusText.classList.remove('disconnected');
    } else {
      statusText.textContent = 'Disconnected';
      statusText.classList.add('disconnected');
      statusText.classList.remove('connected');
    }
  }
}

/**
 * Show error message to user
 *
 * @param {string} message - The error message to display
 */
function showErrorMessage(message) {
  console.error('[Dashboard] Error:', message);
  // Could implement a toast notification or modal here
}

// ============================================================================
// Event Handlers
// ============================================================================

/**
 * Handle reset button click
 *
 * Sends a reset request to the server to clear all metrics data.
 */
function handleResetClick() {
  console.log('[Dashboard] Reset button clicked');

  // Confirm with user before resetting
  if (confirm('Are you sure you want to reset all metrics data? This action cannot be undone.')) {
    sendMessage('reset');
    console.log('[Dashboard] Reset request sent to server');
  }
}

/**
 * Implement periodic keep-alive ping
 *
 * Sends a ping to the server every 30 seconds to keep the connection alive
 * and detect connection issues.
 */
function setupKeepAlive() {
  setInterval(() => {
    if (state.isConnected) {
      sendMessage('ping');
    }
  }, 30000);
}

// ============================================================================
// Initialization
// ============================================================================

/**
 * Initialize the dashboard when DOM is ready
 *
 * This function is called once when the page loads.
 */
function initDashboard() {
  console.log('[Dashboard] Initializing...');

  // Initialize WebSocket connection
  initWebSocket();

  // Setup keep-alive ping
  setupKeepAlive();

  // Attach event listeners
  const resetButton = document.getElementById('resetButton');
  if (resetButton) {
    resetButton.addEventListener('click', handleResetClick);
  }

  // Update UI every second to keep timestamps current
  setInterval(updateLastUpdateTime, 1000);

  console.log('[Dashboard] Initialization complete');
}

// Start the dashboard when the DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  // DOM already loaded
  initDashboard();
}

// ============================================================================
// Graceful Shutdown
// ============================================================================

/**
 * Handle page unload
 *
 * Gracefully close the WebSocket connection when the user navigates away.
 */
window.addEventListener('beforeunload', () => {
  if (state.ws) {
    console.log('[Dashboard] Closing WebSocket connection (page unload)');
    state.ws.close();
  }
});
