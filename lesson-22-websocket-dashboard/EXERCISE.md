# Exercises: Real-Time Dashboard with WebSockets

Hands-on exercises to deepen your understanding of real-time dashboards.

## Table of Contents
- [Exercise 1 (Easy): Display Metrics in Real-Time](#exercise-1-easy--display-metrics-in-real-time)
- [Exercise 2 (Easy): Add Min/Max Tracking](#exercise-2-easy--add-minmax-tracking)
- [Exercise 3 (Medium): Add Simple Chart Display](#exercise-3-medium--add-simple-chart-display)
- [Exercise 4 (Hard): Optimize Rendering Performance](#exercise-4-hard--optimize-rendering-performance)
- [Bonus Exercise: Add Timezone Selection](#bonus-exercise-add-timezone-selection)

---

## Exercise 1 (Easy): Display Metrics in Real-Time

### Objective
Get the basic dashboard working with live updates.

### Prerequisites
- Have completed the installation: `npm install`
- Server running: `npm start`
- Browser open to http://localhost:3000/

### Task 1.1: Verify Dashboard Loads
**Goal**: The dashboard should load without errors.

**Steps**:
1. Run `npm start` in the lesson directory
2. Open http://localhost:3000 in your browser
3. Open DevTools (F12) and check Console tab

**Expected**:
- Dashboard displays with metric cards
- No red errors in console
- Connection status shows "Connecting..." then "Connected"

**Troubleshooting**:
- See the [README.md troubleshooting section](./README.md#troubleshooting)

### Task 1.2: Watch Metrics Update
**Goal**: Verify real-time updates are working.

**Steps**:
1. Watch the CPU % value in the dashboard
2. Observe it change every 1.5 seconds
3. Open multiple browser tabs (same machine)
4. Verify all tabs show the same values at the same time

**Expected**:
- Values change smoothly (not jumping erratically)
- All tabs see identical updates
- Values stay within reasonable ranges
  - CPU: 60-95%
  - Memory: 40-80%
  - Users: 1-50

### Task 1.3: Check Network Traffic
**Goal**: Understand the WebSocket messages being sent.

**Steps**:
1. Open DevTools (F12)
2. Go to Network tab
3. Filter to WebSocket (type: WS)
4. Right-click the WebSocket connection
5. Select "Show different messages"

**Expected**:
- See message frames being sent/received
- Each message shows metrics data (JSON)
- Message size: ~200 bytes
- Frequency: every 1.5 seconds

**Observation Tips**:
- Click frame to see payload (the actual JSON data)
- Note the structure: `{ type: "metrics_update", data: {...} }`

### Task 1.4: Monitor Server Logs
**Goal**: Understand server-side activity.

**Steps**:
1. Look at terminal where you ran `npm start`
2. Connect new clients multiple times
3. Observe server output

**Expected**:
- Server logs "Client connected from..."
- Shows total connected clients count
- Periodic broadcast logs show metric samples
- Server logs "Client disconnected..." when you close browser

**Example Output**:
```
[2024-02-26T10:30:47.456Z] Client connected from 127.0.0.1:54321
[2024-02-26T10:30:47.456Z] Total connected clients: 1
[2024-02-26T10:30:48.000Z] Broadcast to 1 clients: CPU=78.3% Memory=62.1%
```

---

## Exercise 2 (Easy): Add Min/Max Tracking

### Objective
Understand and extend min/max value tracking.

### Task 2.1: Verify Min/Max Display
**Goal**: See that min/max values persist and update.

**Steps**:
1. Start the server: `npm start`
2. Access dashboard: http://localhost:3000
3. Watch CPU metric for 2-3 minutes
4. Note the Min and Max values changes

**Expected**:
- Min value stays constant or decreases (lowest seen)
- Max value stays constant or increases (highest seen)
- After 2-3 minutes, both have changed at least once
- Example: CPU Min: 60%, Max: 94%

### Task 2.2: Test Reset Functionality
**Goal**: Verify that Reset button clears min/max values.

**Steps**:
1. Let dashboard run for a minute to generate min/max
2. Note current min/max values
3. Click "Reset Data" button
4. Confirm reset dialog

**Expected**:
- Min values reset to current value
- Max values reset to current value
- Both should equal the current metric value
- Future updates will establish new min/max

**Verification**:
After reset, CPU shows: Current: 75%, Min: 75%, Max: 75%
After 10 more seconds, Min/Max expand as new values arrive.

### Task 2.3: Add New Min/Max Metric
**Goal**: Extend metrics with a new value and track min/max.

**File to Edit**: `utils/metricsGenerator.js`

**Steps**:

1. Open `utils/metricsGenerator.js`
2. Add a new metric "CPU Temperature" (separate from existing temperature):

```javascript
// Add to previousMetrics object
let previousMetrics = {
  cpu: 75,
  // ... existing metrics ...
  cpuTemp: 45,  // NEW: Separate CPU chip temperature
};

// Add generator function
function generateCPUTemp() {
  previousMetrics.cpuTemp = generateMetricWithChange(
    previousMetrics.cpuTemp,
    35,    // minimum CPU temp (°C)
    75,    // maximum CPU temp (°C)
    2      // change range
  );
  return previousMetrics.cpuTemp;
}

// Add to generateMetrics()
function generateMetrics() {
  return {
    // ... existing ...
    cpuTemp: generateCPUTemp(),  // NEW
    timestamp: Date.now()
  };
}

// Export new function
module.exports = {
  // ... other exports ...
  generateCPUTemp
};
```

3. Update `utils/dataManager.js` to track the new metric:

```javascript
// In dataStore.current
const dataStore = {
  current: {
    // ... existing ...
    cpuTemp: 45  // NEW
  },
  minValues: {
    // ... existing ...
    cpuTemp: 45  // NEW
  },
  maxValues: {
    // ... existing ...
    cpuTemp: 45  // NEW
  }
};

// Make sure updateMetrics() includes cpuTemp
const metricKeys = ['cpu', 'memory', /* ... */ 'cpuTemp'];
```

4. Add HTML card in `public/index.html` (after the Disk Usage card):

```html
<!-- CPU Temperature Card -->
<div class="metric-card" data-metric="cpuTemp">
  <div class="metric-header">
    <h3 class="metric-name">CPU Temperature</h3>
    <div class="metric-icon temperature-icon">🔥</div>
  </div>
  <div class="metric-content">
    <div class="metric-value-display">
      <span class="metric-current-value" id="cpuTempValue">--</span>
      <span class="metric-unit">°C</span>
    </div>
    <div class="metric-gauge">
      <div class="gauge-background">
        <div class="gauge-fill" id="cpuTempGauge" style="width: 0%"></div>
      </div>
    </div>
    <div class="metric-stats">
      <div class="stat-item">
        <span class="stat-label">Min</span>
        <span class="stat-value" id="cpuTempMin">--</span>
      </div>
      <div class="stat-item">
        <span class="stat-label">Max</span>
        <span class="stat-value" id="cpuTempMax">--</span>
      </div>
    </div>
  </div>
</div>
```

5. Add CSS styling in `public/styles.css`:

```css
.metric-card[data-metric="cpuTemp"] {
  border-top-color: #e67e22;
}

.metric-card[data-metric="cpuTemp"] .gauge-fill {
  background: linear-gradient(90deg, #d35400, #e67e22);
}
```

6. Verify it works:
   - Restart server (Ctrl+C, then `npm start`)
   - Refresh browser
   - New "CPU Temperature" card should appear
   - Should show values 35-75°C with min/max
   - Should update every 1.5 seconds

**Expected Result**:
A new metric card appears alongside the others, tracking CPU temperature with min/max values.

### Task 2.4: Compare Min/Max Ranges
**Goal**: Understand natural distribution of metric values.

**Steps**:
1. Run dashboard for 5-10 minutes
2. Record the min/max of each metric:

| Metric | Current | Min | Max | Range |
|--------|---------|-----|-----|-------|
| CPU | ___ | ___ | ___ | ___ |
| Memory | ___ | ___ | ___ | ___ |
| Users | ___ | ___ | ___ | ___ |
| Temp | ___ | ___ | ___ | ___ |

3. Calculate range = Max - Min
4. Predict: Will the range be larger or smaller if you wait 1 hour?

**Analysis**:
- Metrics with larger change ranges will have larger overall spreads
- With more time, ranges gradually expand (eventually hit bounds)
- Bounds check prevents ranges from exceeding design limits

---

## Exercise 3 (Medium): Add Simple Chart Display

### Objective
Extend dashboard with a simple chart showing recent metric history.

### Prerequisites
- Comfortable with array data structures
- Familiar with the HTML/CSS in the dashboard

### Task 3.1: Add Chart.js Library
**Goal**: Include Chart.js for simple graphing.

**Steps**:
1. Open `public/index.html`
2. Add Chart.js from CDN before `</head>`:

```html
<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
```

3. Add a chart container before `</body>`:

```html
<!-- Chart section -->
<section style="max-width: 1400px; margin: 0 auto 40px; padding: 20px; background: white; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.15);">
  <h2 style="margin: 0 0 20px 0; color: #2c3e50;">Historical Data (Last 30 Updates)</h2>
  <canvas id="cpuChart" style="max-height: 300px;"></canvas>
</section>
```

### Task 3.2: Add History Tracking
**Goal**: Keep last 30 metric readings for the chart.

**File to Edit**: `public/dashboard.js`

**Steps**:

1. Add history tracking to the `state` object:

```javascript
const state = {
  // ... existing state ...
  history: {
    timestamps: [],      // Time labels
    cpuValues: [],       // CPU history
    memoryValues: [],    // Memory history
    // ... other metrics ...
  },
  MAX_HISTORY: 30       // Keep last 30 readings
};
```

2. Update `handleMetricsUpdate()` to record history:

```javascript
function handleMetricsUpdate(data) {
  // ... existing code ...

  // Add to history
  state.history.timestamps.push(new Date().toLocaleTimeString());
  state.history.cpuValues.push(data.current.cpu);
  state.history.memoryValues.push(data.current.memory);

  // Keep only last 30
  if (state.history.timestamps.length > state.MAX_HISTORY) {
    state.history.timestamps.shift();
    state.history.cpuValues.shift();
    state.history.memoryValues.shift();
  }

  // Update chart if it exists
  if (window.cpuChart) {
    updateChart();
  }

  updateAllMetricsUI();
}
```

### Task 3.3: Create and Update Chart
**Goal**: Display historical data in a line chart.

**File to Edit**: `public/dashboard.js`

**Steps**:

1. Add chart creation function after `initDashboard()`:

```javascript
let cpuChart = null;

function initChart() {
  const ctx = document.getElementById('cpuChart');
  if (!ctx) return;  // Chart not available

  cpuChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: state.history.timestamps,
      datasets: [
        {
          label: 'CPU Usage (%)',
          data: state.history.cpuValues,
          borderColor: '#3498db',
          backgroundColor: 'rgba(52, 152, 219, 0.1)',
          tension: 0.4,
          fill: true
        },
        {
          label: 'Memory Usage (%)',
          data: state.history.memoryValues,
          borderColor: '#9b59b6',
          backgroundColor: 'rgba(155, 89, 182, 0.1)',
          tension: 0.4,
          fill: true
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: true,
          position: 'top'
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100
        }
      }
    }
  });

  window.cpuChart = cpuChart;
}

function updateChart() {
  if (!cpuChart) return;

  cpuChart.data.labels = state.history.timestamps;
  cpuChart.data.datasets[0].data = state.history.cpuValues;
  cpuChart.data.datasets[1].data = state.history.memoryValues;
  cpuChart.update();
}
```

2. Call `initChart()` in `initDashboard()`:

```javascript
function initDashboard() {
  console.log('[Dashboard] Initializing...');

  initWebSocket();
  setupKeepAlive();

  // Initialize chart
  initChart();  // NEW

  // ... rest of initialization ...
}
```

### Task 3.4: Test the Chart
**Steps**:
1. Save all changes
2. Restart server: Ctrl+C, then `npm start`
3. Refresh browser
4. Wait 30 seconds for enough data points
5. Observe chart updates in real-time

**Expected**:
- Chart appears below the metric cards
- Shows CPU and Memory as two separate lines
- Updates every 1.5 seconds with new points
- Keeps last 30 readings (scrolling window)

**Challenges** (Optional):
1. Add more metrics to the chart (requests/sec, temperature)
2. Add zoom/pan functionality
3. Add ability to export chart as image (Chart.js built-in)

---

## Exercise 4 (Hard): Optimize Rendering Performance

### Objective
Improve dashboard performance by optimizing DOM updates.

### Prerequisites
- Understand performance profiling
- Comfortable with JavaScript optimization
- Access to browser DevTools Performance tab

### Task 4.1: Measure Baseline Performance
**Goal**: Understand current performance characteristics.

**Steps**:
1. Open browser DevTools (F12)
2. Go to Performance tab
3. Click record button
4. Wait 10 seconds (watch several metric updates)
5. Stop recording
6. Analyze the timeline

**What to Look For**:
- How often does the "Recalculate Style" happen?
- How often does "Layout" occur?
- How often does "Paint" happen?
- Duration of each JavaScript task?

**Expected Observations**:
- High frequency of DOM updates
- Multiple reflows (Layout) per update
- Smooth 60 fps performance (no dropped frames)

### Task 4.2: Add Performance Monitoring
**Goal**: Track how long updates take.

**File to Edit**: `public/dashboard.js`

**Steps**:

1. Add performance tracking at the start of `updateAllMetricsUI()`:

```javascript
function updateAllMetricsUI() {
  const startTime = performance.now();

  // ... existing code ...

  const endTime = performance.now();
  const duration = endTime - startTime;

  // Log slow updates
  if (duration > 16.67) {  // Slower than 60 fps frame (16.67ms)
    console.warn(`[Performance] Slow update: ${duration.toFixed(2)}ms`);
  }

  // Update performance display
  if (Math.random() < 0.1) {  // Log 10% of updates
    console.log(`[Performance] Update took ${duration.toFixed(2)}ms`);
  }
}
```

2. Add performance summary display:

```javascript
function updateDebugInfo() {
  const element = document.getElementById('debugInfo');
  if (element) {
    // ... existing code ...
    const updateDuration = 0;  // Would calculate from above
    element.textContent += ` | Update Time: ${updateDuration.toFixed(1)}ms`;
  }
}
```

### Task 4.3: Optimize DOM Selectors
**Goal**: Use efficient DOM queries.

**Current Implementation** (in `updateMetricUI()`):
```javascript
const valueElement = document.getElementById(`${metricName}Value`);
```

**Optimization**: Cache frequently accessed elements.

**Steps**:

1. Add element cache to `state` object:

```javascript
const state = {
  // ... existing ...
  domElements: {}  // NEW: Cache DOM references
};
```

2. Create initialization function:

```javascript
function cacheElements() {
  const metrics = ['cpu', 'memory', 'usersOnline', 'requestsPerSec', 'temperature', 'diskUsage'];

  metrics.forEach(metric => {
    state.domElements[metric] = {
      value: document.getElementById(`${metric}Value`),
      min: document.getElementById(`${metric}Min`),
      max: document.getElementById(`${metric}Max`),
      gauge: document.getElementById(`${metric}Gauge`)
    };
  });
}

// Call in initDashboard()
function initDashboard() {
  // ... existing code ...
  cacheElements();  // NEW
  // ... rest ...
}
```

3. Update `updateMetricUI()` to use cache:

```javascript
function updateMetricUI(metricName) {
  // ... existing code ...

  // Use cached element
  const elements = state.domElements[metricName];
  if (!elements) return;

  // Replace document.getElementById calls with cached references
  if (elements.value) {
    elements.value.textContent = formattedValue;
  }
}
```

### Task 4.4: Batch DOM Updates
**Goal**: Group DOM changes to minimize reflows.

**Current**: Updates happen in `forEach` loop (individual reflows)
**Optimized**: Collect all changes, apply together

**Steps**:

1. Modify `updateAllMetricsUI()` to use fragments:

```javascript
function updateAllMetricsUI() {
  // Collect all updates
  const updates = [];

  const metrics = ['cpu', 'memory', 'usersOnline', 'requestsPerSec', 'temperature', 'diskUsage'];

  metrics.forEach(metric => {
    updates.push({
      metric: metric,
      value: state.currentMetrics[metric]
    });
  });

  // Apply all updates together
  updates.forEach(update => {
    updateMetricUI(update.metric);
  });

  // Single update to timestamp and debug (not per-metric)
  updateLastUpdateTime();
  updateDebugInfo();
}
```

2. Measure improvement:
   - Before: Multiple reflows (one per metric)
   - After: Single reflow (all metrics changed together)

### Task 4.5: Profile Before and After
**Goal**: Verify optimizations actually helped.

**Steps**:
1. Before optimizations:
   - Record 10-second Performance trace
   - Note total time in JavaScript, Layout, Paint
   - Note frame rate

2. After optimizations:
   - Record another 10-second Performance trace
   - Compare metrics

3. Expected improvements:
   - JavaScript time: slight decrease
   - Layout time: potentially significant decrease
   - Paint time: may stay similar
   - Overall: Smoother animation

### Task 4.6: Adaptive Throttling
**Goal**: Automatically adjust update frequency based on performance.

**File to Edit**: `public/dashboard.js`

**Steps**:

1. Add adaptive throttling:

```javascript
let slowUpdateCount = 0;
const SLOW_UPDATE_THRESHOLD = 16.67;  // More than one 60fps frame

function adaptiveThrottle() {
  // If we've had 3+ slow updates, increase throttle
  if (slowUpdateCount >= 3) {
    CONFIG.THROTTLE_THRESHOLD *= 1.5;
    slowUpdateCount = 0;
    console.log(`[Throttle] Performance poor, increasing threshold to ${CONFIG.THROTTLE_THRESHOLD}`);
  }

  // If performance is good, gradually relax throttle
  if (slowUpdateCount === 0 && CONFIG.THROTTLE_THRESHOLD > 0.5) {
    CONFIG.THROTTLE_THRESHOLD *= 0.95;
  }
}
```

2. Track slow updates:

```javascript
function updateAllMetricsUI() {
  const startTime = performance.now();

  // ... actual updates ...

  const duration = performance.now() - startTime;

  if (duration > SLOW_UPDATE_THRESHOLD) {
    slowUpdateCount++;
  } else {
    slowUpdateCount = 0;
  }

  // Adapt throttling
  adaptiveThrottle();
}
```

---

## Bonus Exercise: Add Timezone Selection

### Objective
Allow users to select different timezones for the last update timestamp.

### Task: Implement Timezone Selector

**Steps**:

1. Add timezone selector HTML in `public/index.html` (in header):

```html
<div style="display: flex; gap: 10px; align-items: center;">
  <label for="timezoneSelect">Timezone:</label>
  <select id="timezoneSelect" style="padding: 5px; border-radius: 4px;">
    <option value="local">Local Time</option>
    <option value="utc">UTC</option>
    <option value="utc-5">EST</option>
    <option value="utc-8">PST</option>
  </select>
</div>
```

2. Add JavaScript handler in `public/dashboard.js`:

```javascript
let selectedTimezone = 'local';

function formatTimeWithTimezone(date) {
  const options = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  };

  switch(selectedTimezone) {
    case 'utc':
      options.timeZone = 'UTC';
      break;
    case 'utc-5':
      options.timeZone = 'America/New_York';
      break;
    case 'utc-8':
      options.timeZone = 'America/Los_Angeles';
      break;
    default:
      // Local time (no timeZone option)
      return date.toLocaleTimeString();
  }

  return date.toLocaleString('en-US', options);
}

// Add event listener
const timezoneSelect = document.getElementById('timezoneSelect');
if (timezoneSelect) {
  timezoneSelect.addEventListener('change', (e) => {
    selectedTimezone = e.target.value;
    updateLastUpdateTime();
  });
}

// Update formatting
function updateLastUpdateTime() {
  const element = document.getElementById('lastUpdateTime');
  if (element) {
    const now = new Date();
    element.textContent = formatTimeWithTimezone(now);
  }
}
```

3. Test:
   - Refresh browser
   - Select different timezones
   - Watch timestamp update to show selected timezone

---

## Challenge Summary

| Exercise | Difficulty | Time | Skills |
|----------|------------|------|--------|
| 1 | Easy | 15 min | Basic testing |
| 2 | Easy | 30 min | Code modification |
| 3 | Medium | 45 min | JavaScript, Charts |
| 4 | Hard | 60 min | Performance, Optimization |
| Bonus | Medium | 20 min | Date handling |

Estimated total time: **2.5-3 hours** for all exercises.

---

## Verification Checklist

After completing the exercises:

- [ ] Exercise 1: Dashboard loads and updates without errors
- [ ] Exercise 2: Min/max values display and reset works
- [ ] Exercise 3: Chart displays and updates in real-time
- [ ] Exercise 4: Performance profiling shows smooth 60 fps
- [ ] Bonus: Timezone selector changes timestamp display

---

## Extension Ideas

Once you've completed the exercises:

1. **Data Persistence**: Save metrics to local storage, restore on reload
2. **Export Feature**: Download current metrics as CSV/JSON
3. **Alerts**: Flash when metrics exceed thresholds
4. **Dark Mode**: Toggle between light and dark themes
5. **Multi-Server**: Monitor multiple servers with dropdown
6. **Predictions**: Show trending (up/down) with arrows
7. **Comparison**: Compare current vs. average values
8. **Audio Alerts**: Play sound when critical threshold reached

Good luck, and happy coding!
