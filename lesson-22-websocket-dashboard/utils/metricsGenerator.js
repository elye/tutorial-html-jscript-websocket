/**
 * Metrics Generator Utility
 *
 * This utility generates realistic-looking fake metrics for the dashboard.
 * It simulates various system and application metrics with natural-looking
 * variations and trends that don't jump erratically.
 *
 * Key features:
 * - Generates CPU usage between 60-95%
 * - Generates Memory usage between 40-80%
 * - Generates Users Online between 1-50
 * - Generates Requests Per Second between 0-1000
 * - Generates Temperature between 70-100°F
 * - Uses incremental changes for smooth transitions
 * - Each metric has previous value carried forward for realistic trends
 */

// Store previous metric values for smooth incremental changes
let previousMetrics = {
  cpu: 75,
  memory: 55,
  usersOnline: 25,
  requestsPerSec: 400,
  temperature: 85,
  diskUsage: 65,
  networkLatency: 25
};

/**
 * Generates a new metric value with smooth incremental change
 *
 * @param {number} previousValue - The previous metric value
 * @param {number} minValue - Minimum allowed value for the metric
 * @param {number} maxValue - Maximum allowed value for the metric
 * @param {number} changeRange - Maximum change allowed per update (smoothing factor)
 * @returns {number} New metric value
 */
function generateMetricWithChange(previousValue, minValue, maxValue, changeRange) {
  // Generate a random change between -changeRange and +changeRange
  const change = (Math.random() - 0.5) * 2 * changeRange;

  // Apply the change to previous value
  let newValue = previousValue + change;

  // Constrain the value between min and max
  newValue = Math.max(minValue, Math.min(maxValue, newValue));

  // Return rounded to 2 decimal places
  return Math.round(newValue * 100) / 100;
}

/**
 * Generates realistic CPU usage metrics
 * CPU tends to have gradual changes rather than sudden spikes
 *
 * @returns {number} CPU usage percentage (60-95%)
 */
function generateCPU() {
  previousMetrics.cpu = generateMetricWithChange(
    previousMetrics.cpu,
    60,    // minimum CPU
    95,    // maximum CPU
    3      // max change per update
  );
  return previousMetrics.cpu;
}

/**
 * Generates realistic memory usage metrics
 * Memory usage is typically stable with occasional spikes
 *
 * @returns {number} Memory usage percentage (40-80%)
 */
function generateMemory() {
  previousMetrics.memory = generateMetricWithChange(
    previousMetrics.memory,
    40,    // minimum memory
    80,    // maximum memory
    2      // max change per update (memory more stable than CPU)
  );
  return previousMetrics.memory;
}

/**
 * Generates users online metrics
 * User count has realistic increases during peak hours, decreases during quiet periods
 *
 * @returns {number} Number of users currently online (1-50)
 */
function generateUsersOnline() {
  previousMetrics.usersOnline = generateMetricWithChange(
    previousMetrics.usersOnline,
    1,     // minimum users
    50,    // maximum users
    2      // max change per update
  );
  return Math.round(previousMetrics.usersOnline);
}

/**
 * Generates requests per second metrics
 * Request count can vary significantly and rapidly based on user activity
 *
 * @returns {number} Requests per second (0-1000)
 */
function generateRequestsPerSec() {
  previousMetrics.requestsPerSec = generateMetricWithChange(
    previousMetrics.requestsPerSec,
    0,     // minimum requests
    1000,  // maximum requests
    50     // max change per update (more volatile than CPU/Memory)
  );
  return Math.round(previousMetrics.requestsPerSec);
}

/**
 * Generates temperature metrics
 * Temperature changes gradually based on system load
 *
 * @returns {number} Temperature in Fahrenheit (70-100°F)
 */
function generateTemperature() {
  previousMetrics.temperature = generateMetricWithChange(
    previousMetrics.temperature,
    70,    // minimum temperature
    100,   // maximum temperature
    1.5    // max change per update (temperature changes slowly)
  );
  return Math.round(previousMetrics.temperature * 10) / 10;
}

/**
 * Generates disk usage metrics
 * Disk usage is typically stable with gradual increases
 *
 * @returns {number} Disk usage percentage (0-95%)
 */
function generateDiskUsage() {
  previousMetrics.diskUsage = generateMetricWithChange(
    previousMetrics.diskUsage,
    0,     // minimum disk
    95,    // maximum disk
    1      // max change per update (very stable)
  );
  return Math.round(previousMetrics.diskUsage * 100) / 100;
}

/**
 * Generates network latency metrics
 * Latency can spike during high traffic but generally returns to normal
 *
 * @returns {number} Latency in milliseconds (5-100ms)
 */
function generateNetworkLatency() {
  previousMetrics.networkLatency = generateMetricWithChange(
    previousMetrics.networkLatency,
    5,     // minimum latency
    100,   // maximum latency
    4      // max change per update (can vary quickly)
  );
  return Math.round(previousMetrics.networkLatency);
}

/**
 * Main function to generate a complete set of metrics
 *
 * This function generates all metrics and returns them as a single object
 * along with metadata about the update (timestamp, metrics that changed, etc.)
 *
 * @returns {object} Object containing all current metrics
 */
function generateMetrics() {
  return {
    cpu: generateCPU(),
    memory: generateMemory(),
    usersOnline: generateUsersOnline(),
    requestsPerSec: generateRequestsPerSec(),
    temperature: generateTemperature(),
    diskUsage: generateDiskUsage(),
    networkLatency: generateNetworkLatency(),
    timestamp: Date.now()
  };
}

/**
 * Resets all metrics to initial values
 * Useful for testing or resetting the dashboard
 */
function resetMetrics() {
  previousMetrics = {
    cpu: 75,
    memory: 55,
    usersOnline: 25,
    requestsPerSec: 400,
    temperature: 85,
    diskUsage: 65,
    networkLatency: 25
  };
}

// Export the functions for use in server.js and other modules
module.exports = {
  generateMetrics,
  generateCPU,
  generateMemory,
  generateUsersOnline,
  generateRequestsPerSec,
  generateTemperature,
  generateDiskUsage,
  generateNetworkLatency,
  resetMetrics
};
