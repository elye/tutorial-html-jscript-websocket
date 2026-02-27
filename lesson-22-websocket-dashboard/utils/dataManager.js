/**
 * Data Manager Utility
 *
 * This utility manages the shared data state across the dashboard.
 * It tracks current metrics, historical min/max values, and provides
 * methods to update and retrieve metrics data.
 *
 * Key responsibilities:
 * - Store current metric values
 * - Track minimum values for each metric
 * - Track maximum values for each metric
 * - Provide methods to update metrics
 * - Provide methods to retrieve current state
 * - Handle metrics persistence and history
 */

/**
 * Data store object that maintains the current state and history
 * This object is the single source of truth for all metrics data
 */
const dataStore = {
  // Current metric values
  current: {
    cpu: 75,
    memory: 55,
    usersOnline: 25,
    requestsPerSec: 400,
    temperature: 85,
    diskUsage: 65,
    networkLatency: 25,
    timestamp: Date.now()
  },

  // Historical min values for each metric
  minValues: {
    cpu: 75,
    memory: 55,
    usersOnline: 25,
    requestsPerSec: 400,
    temperature: 85,
    diskUsage: 65,
    networkLatency: 25
  },

  // Historical max values for each metric
  maxValues: {
    cpu: 75,
    memory: 55,
    usersOnline: 25,
    requestsPerSec: 400,
    temperature: 85,
    diskUsage: 65,
    networkLatency: 25
  },

  // Track when data was last updated
  lastUpdated: Date.now()
};

/**
 * Updates all metrics at once
 *
 * This function is called whenever new metrics are generated.
 * It updates the current values and tracks min/max values.
 *
 * @param {object} newMetrics - Object containing new metric values
 * @param {number} newMetrics.cpu - CPU usage percentage
 * @param {number} newMetrics.memory - Memory usage percentage
 * @param {number} newMetrics.usersOnline - Number of online users
 * @param {number} newMetrics.requestsPerSec - Requests per second
 * @param {number} newMetrics.temperature - Temperature in Fahrenheit
 * @param {number} newMetrics.diskUsage - Disk usage percentage
 * @param {number} newMetrics.networkLatency - Network latency in ms
 */
function updateMetrics(newMetrics) {
  // Update current values
  dataStore.current = {
    ...newMetrics,
    timestamp: Date.now()
  };

  // Update min values - check if any new metric is lower than stored minimum
  const metricKeys = ['cpu', 'memory', 'usersOnline', 'requestsPerSec', 'temperature', 'diskUsage', 'networkLatency'];

  metricKeys.forEach(key => {
    if (newMetrics[key] !== undefined) {
      // Set minimum value (lower is the minimum)
      if (newMetrics[key] < dataStore.minValues[key]) {
        dataStore.minValues[key] = newMetrics[key];
      }

      // Set maximum value (higher is the maximum)
      if (newMetrics[key] > dataStore.maxValues[key]) {
        dataStore.maxValues[key] = newMetrics[key];
      }
    }
  });

  // Update the last update timestamp
  dataStore.lastUpdated = Date.now();
}

/**
 * Gets the current metric values
 *
 * Returns a copy of the current metrics to prevent external modifications
 * to the internal data store.
 *
 * @returns {object} Current metric values with timestamp
 */
function getCurrentMetrics() {
  return {
    ...dataStore.current
  };
}

/**
 * Gets the minimum values for all metrics since server start
 *
 * @returns {object} Minimum values for each metric
 */
function getMinValues() {
  return {
    ...dataStore.minValues
  };
}

/**
 * Gets the maximum values for all metrics since server start
 *
 * @returns {object} Maximum values for each metric
 */
function getMaxValues() {
  return {
    ...dataStore.maxValues
  };
}

/**
 * Gets a single metric's current value
 *
 * @param {string} metricName - The name of the metric (e.g., 'cpu', 'memory')
 * @returns {number} The current value of the requested metric
 */
function getMetric(metricName) {
  return dataStore.current[metricName];
}

/**
 * Gets the time since the last metrics update
 *
 * @returns {number} Milliseconds since last update
 */
function getTimeSinceUpdate() {
  return Date.now() - dataStore.lastUpdated;
}

/**
 * Gets the complete current state including min/max
 *
 * This is useful for sending the entire dashboard state to new clients
 * upon connection.
 *
 * @returns {object} Complete state object with current, min, and max values
 */
function getCompleteState() {
  return {
    current: getCurrentMetrics(),
    minValues: getMinValues(),
    maxValues: getMaxValues(),
    lastUpdated: dataStore.lastUpdated
  };
}

/**
 * Resets all metrics and their min/max values
 *
 * This is useful for testing or if you want to clear the dashboard history
 */
function resetAll() {
  const initialValue = {
    cpu: 75,
    memory: 55,
    usersOnline: 25,
    requestsPerSec: 400,
    temperature: 85,
    diskUsage: 65,
    networkLatency: 25
  };

  dataStore.current = {
    ...initialValue,
    timestamp: Date.now()
  };

  dataStore.minValues = {
    ...initialValue
  };

  dataStore.maxValues = {
    ...initialValue
  };

  dataStore.lastUpdated = Date.now();
}

/**
 * Gets the internal data store (for debugging/testing only)
 *
 * WARNING: Modifying this directly bypasses all safeguards.
 * Only use this for testing purposes.
 *
 * @returns {object} The internal data store object
 */
function getInternalStore() {
  return dataStore;
}

// Export all functions for use in server.js and other modules
module.exports = {
  updateMetrics,
  getCurrentMetrics,
  getMinValues,
  getMaxValues,
  getMetric,
  getTimeSinceUpdate,
  getCompleteState,
  resetAll,
  getInternalStore
};
