/**
 * NOTIFICATIONS.JS - /public/notifications.js
 *
 * Client-side JavaScript for the Real-Time Notifications System
 *
 * This script:
 * 1. Establishes a WebSocket connection to the server
 * 2. Authenticates with a unique user ID
 * 3. Listens for incoming notifications
 * 4. Updates the UI in real-time
 * 5. Manages unread notification count
 */

// ============================================================================
// GLOBAL STATE
// ============================================================================

// Unique user ID for this client
let userId = generateUserId();

// WebSocket connection
let ws = null;

// Track notifications
let notifications = [];
let unreadCount = 0;

// UI Elements (cached for performance)
const UI = {
    userIdElement: document.getElementById('userId'),
    notificationBell: document.getElementById('notificationBell'),
    unreadBadge: document.getElementById('unreadBadge'),
    notificationDropdown: document.getElementById('notificationDropdown'),
    notificationList: document.getElementById('notificationList'),
    notificationHistory: document.getElementById('notificationHistory'),
    statusText: document.getElementById('statusText'),
    connectionStatus: document.getElementById('connectionStatus'),
    formStatus: document.getElementById('formStatus'),
    charCount: document.getElementById('charCount'),
    notificationTitle: document.getElementById('notificationTitle'),
    notificationMessage: document.getElementById('notificationMessage'),
    notificationType: document.getElementById('notificationType'),
    targetUser: document.getElementById('targetUser'),
    totalNotifications: document.getElementById('totalNotifications'),
    infoCount: document.getElementById('infoCount'),
    successCount: document.getElementById('successCount'),
    warningCount: document.getElementById('warningCount'),
    errorCount: document.getElementById('errorCount'),
    unreadCountStat: document.getElementById('unreadCount')
};

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * GENERATE UNIQUE USER ID
 * =======================
 * Creates a unique identifier for this client
 * Format: "user-" + timestamp + random number
 *
 * Why is this needed?
 * - The server needs to identify which user is connecting
 * - Allows targeted notifications to specific users
 * - Can be sent by admin to notify specific user
 */
function generateUserId() {
    return 'user-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9);
}

/**
 * INITIALIZE APPLICATION
 * =======================
 * Sets up the UI and establishes WebSocket connection
 * Called when page loads
 */
function initializeApp() {
    console.log('Initializing notification system...');

    // Display user ID on page
    UI.userIdElement.textContent = userId;

    // Set up character counter for message textarea
    UI.notificationMessage.addEventListener('input', (e) => {
        UI.charCount.textContent = e.target.value.length;
    });

    // Connect to WebSocket server
    connectWebSocket();

    // Load notification history from server
    loadNotificationHistory();

    // Update statistics
    updateStatistics();
}

// ============================================================================
// WEBSOCKET CONNECTION
// ============================================================================

/**
 * CONNECT TO WEBSOCKET SERVER
 * ============================
 * Establishes a WebSocket connection to the notification server
 *
 * WebSocket connection flow:
 * 1. Client initiates connection to ws://server:port
 * 2. 'open' event fires when connection established
 * 3. Client authenticates by sending user ID
 * 4. Server confirms with 'connection-confirmed' message
 * 5. Client listens for incoming 'notification' messages
 *
 * Why WebSocket?
 * - HTTP is request-response only (client initiates)
 * - WebSocket allows server to PUSH data to client
 * - Persistent connection (no need to poll)
 * - Bidirectional (both sides can send at any time)
 * - Low latency
 */
function connectWebSocket() {
    // Determine the WebSocket URL
    // If on localhost, use ws://localhost:3000
    // If on https site, use wss:// (WebSocket Secure)
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const host = window.location.host;
    const wsUrl = `${protocol}//${host}`;

    console.log(`Connecting to WebSocket server: ${wsUrl}`);

    ws = new WebSocket(wsUrl);

    /**
     * WEBSOCKET OPEN EVENT
     * ====================
     * Fired when the connection successfully opens
     *
     * At this point, we authenticate by sending our user ID
     */
    ws.onopen = () => {
        console.log('WebSocket connection established');
        updateConnectionStatus(true);

        // Send authentication message
        // The server will use this to track which user this connection belongs to
        ws.send(JSON.stringify({
            type: 'authenticate',
            userId: userId
        }));
    };

    /**
     * WEBSOCKET MESSAGE EVENT
     * =======================
     * Fired when the server sends a message to this client
     *
     * Message types:
     * 1. 'connection-confirmed' - Server confirms our auth
     * 2. 'notification' - A notification from the server
     */
    ws.onmessage = (event) => {
        try {
            const data = JSON.parse(event.data);
            console.log('Received message:', data);

            if (data.type === 'connection-confirmed') {
                // Server acknowledged our authentication
                console.log(`Connected as user: ${data.userId}`);
            } else if (data.type === 'notification') {
                // We received a notification!
                handleNotification(data.data);
            }
        } catch (error) {
            console.error('Error processing WebSocket message:', error);
        }
    };

    /**
     * WEBSOCKET CLOSE EVENT
     * =====================
     * Fired when the connection closes
     *
     * This can happen due to:
     * - Network interruption
     * - Server shutdown
     * - Browser closing tab
     * - Timeout
     *
     * In a production app, we'd implement reconnection logic
     */
    ws.onclose = () => {
        console.log('WebSocket connection closed');
        updateConnectionStatus(false);

        // In a real app, we might try to reconnect here
        // setTimeout(() => connectWebSocket(), 5000);
    };

    /**
     * WEBSOCKET ERROR EVENT
     * =====================
     * Fired if there's an error with the connection
     */
    ws.onerror = (error) => {
        console.error('WebSocket error:', error);
        updateConnectionStatus(false);
    };
}

/**
 * UPDATE CONNECTION STATUS
 * ========================
 * Updates the UI to show if we're connected to the server
 *
 * Parameters:
 * - connected: boolean
 */
function updateConnectionStatus(connected) {
    if (connected) {
        UI.connectionStatus.classList.add('connected');
        UI.statusText.textContent = 'Connected';
    } else {
        UI.connectionStatus.classList.remove('connected');
        UI.statusText.textContent = 'Disconnected';
    }
}

// ============================================================================
// NOTIFICATION HANDLING
// ============================================================================

/**
 * HANDLE INCOMING NOTIFICATION
 * =============================
 * Processes a notification received from the server
 *
 * Steps:
 * 1. Add to notifications array
 * 2. Increment unread count
 * 3. Add to dropdown
 * 4. Trigger bell animation
 * 5. Show browser notification (if permission granted)
 */
function handleNotification(notification) {
    console.log('New notification received:', notification);

    // Add to our notifications array
    notifications.unshift(notification);

    // Increment unread count
    unreadCount++;

    // Update UI
    updateUnreadBadge();
    addNotificationToDropdown(notification);
    animateBell();

    // Show browser notification (desktop notification)
    showBrowserNotification(notification);

    // Update statistics
    updateStatistics();

    // Play sound (optional - commented out by default)
    // playNotificationSound();
}

/**
 * ADD NOTIFICATION TO DROPDOWN
 * ============================
 * Adds a notification to the dropdown list at the top
 *
 * Parameters:
 * - notification: The notification object to display
 */
function addNotificationToDropdown(notification) {
    // Remove "no notifications" message if present
    const emptyState = UI.notificationList.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }

    // Create notification item HTML
    const notifElement = createNotificationElement(notification);

    // Add to top of list
    UI.notificationList.insertBefore(notifElement, UI.notificationList.firstChild);
}

/**
 * CREATE NOTIFICATION ELEMENT
 * ===========================
 * Builds the HTML for a notification item
 *
 * Returns: HTML element
 */
function createNotificationElement(notification) {
    const div = document.createElement('div');
    div.className = `notification-item unread ${notification.type}`;
    div.dataset.notificationId = notification.id;

    // Get emoji for notification type
    const typeEmoji = {
        'info': 'ℹ️',
        'success': '✓',
        'warning': '⚠️',
        'error': '✕'
    }[notification.type] || '●';

    // Format timestamp
    const time = new Date(notification.timestamp);
    const timeString = time.toLocaleTimeString();

    div.innerHTML = `
        <div class="notification-title">
            ${typeEmoji} ${notification.title}
            <span class="notification-type-badge ${notification.type}">${notification.type}</span>
        </div>
        <div class="notification-message">${escapeHtml(notification.message)}</div>
        <div class="notification-time">${timeString}</div>
    `;

    // Click to dismiss
    div.addEventListener('click', () => {
        dismissNotification(notification.id);
    });

    return div;
}

/**
 * DISMISS NOTIFICATION
 * ====================
 * Removes a notification from the dropdown
 *
 * Parameters:
 * - notificationId: ID of notification to remove
 */
function dismissNotification(notificationId) {
    // Remove from DOM
    const element = UI.notificationList.querySelector(`[data-notification-id="${notificationId}"]`);
    if (element) {
        element.style.animation = 'none';
        element.style.opacity = '0';
        element.style.transform = 'translateX(20px)';

        setTimeout(() => {
            element.remove();

            // If no more notifications, show empty state
            if (UI.notificationList.children.length === 0) {
                UI.notificationList.innerHTML = '<div class="empty-state">No notifications yet</div>';
            }
        }, 200);
    }

    // Decrease unread count
    unreadCount = Math.max(0, unreadCount - 1);
    updateUnreadBadge();
}

// ============================================================================
// UI UPDATES
// ============================================================================

/**
 * UPDATE UNREAD BADGE
 * ===================
 * Updates the badge showing the number of unread notifications
 *
 * The badge:
 * - Shows the count (1, 2, 3, etc.)
 * - Is hidden if count is 0
 */
function updateUnreadBadge() {
    UI.unreadBadge.textContent = unreadCount;

    if (unreadCount === 0) {
        UI.unreadBadge.classList.add('hidden');
    } else {
        UI.unreadBadge.classList.remove('hidden');
    }

    // Update stats
    UI.unreadCountStat.textContent = unreadCount;
}

/**
 * ANIMATE BELL
 * ============
 * Triggers the bell ringing animation
 *
 * When a new notification arrives:
 * 1. Bell rotates and scales up
 * 2. Animation runs for 0.6 seconds
 * 3. Then returns to normal
 */
function animateBell() {
    UI.notificationBell.classList.remove('ringing');

    // Reflow to restart animation
    void UI.notificationBell.offsetHeight;

    UI.notificationBell.classList.add('ringing');

    // Remove animation class after it completes
    setTimeout(() => {
        UI.notificationBell.classList.remove('ringing');
    }, 600);
}

/**
 * TOGGLE NOTIFICATION DROPDOWN
 * ============================
 * Shows/hides the notification dropdown menu
 *
 * Called when user clicks the bell icon
 */
function toggleNotificationDropdown() {
    const isActive = UI.notificationDropdown.classList.contains('active');

    if (isActive) {
        UI.notificationDropdown.classList.remove('active');
    } else {
        UI.notificationDropdown.classList.add('active');

        // Mark all visible notifications as read
        markNotificationsAsRead();
    }
}

/**
 * MARK NOTIFICATIONS AS READ
 * ==========================
 * Removes the "unread" styling from notifications
 *
 * Steps:
 * 1. Reset unread count
 * 2. Remove unread class from notification items
 * 3. Update badge
 *
 * In a real app, we'd send this info to the server
 */
function markNotificationsAsRead() {
    // Remove unread class from all notification items
    const items = UI.notificationList.querySelectorAll('.notification-item.unread');
    items.forEach(item => {
        item.classList.remove('unread');
    });

    // Tell server we read these
    if (ws && ws.readyState === WebSocket.OPEN) {
        ws.send(JSON.stringify({
            type: 'mark-read',
            notificationId: 'all'
        }));
    }

    // Reset unread count
    unreadCount = 0;
    updateUnreadBadge();
}

/**
 * CLEAR ALL NOTIFICATIONS
 * =======================
 * Clears all notifications from the dropdown
 */
function clearAllNotifications() {
    UI.notificationList.innerHTML = '<div class="empty-state">No notifications yet</div>';
    notifications = [];
    unreadCount = 0;
    updateUnreadBadge();
}

// ============================================================================
// ADMIN PANEL FUNCTIONALITY
// ============================================================================

/**
 * SEND NOTIFICATION
 * =================
 * Called when user submits the admin form
 *
 * Steps:
 * 1. Get form values
 * 2. Validate
 * 3. Send to server via HTTP POST
 * 4. Show success/error response
 * 5. Clear form
 */
function sendNotification(event) {
    event.preventDefault();

    // Get form values
    const title = UI.notificationTitle.value.trim();
    const message = UI.notificationMessage.value.trim();
    const type = UI.notificationType.value;
    const targetUser = UI.targetUser.value.trim();

    // Validate
    if (!title || !message) {
        showFormStatus('Please fill in all required fields', 'error');
        return;
    }

    // Show loading state
    showFormStatus('Sending notification...', 'loading');

    // Send to server
    fetch('/api/notifications', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            title: title,
            message: message,
            type: type,
            targetUser: targetUser || undefined
        })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                showFormStatus(`Notification sent successfully! ${data.deliveryStats.message}`, 'success');

                // Clear form
                event.target.reset();
                UI.charCount.textContent = '0';

                // Reload notification history
                loadNotificationHistory();
            } else {
                showFormStatus(`Error: ${data.error}`, 'error');
            }
        })
        .catch(error => {
            console.error('Error sending notification:', error);
            showFormStatus('Failed to send notification', 'error');
        });
}

/**
 * SHOW FORM STATUS
 * ================
 * Displays a status message below the form
 *
 * Parameters:
 * - message: Text to display
 * - type: 'success', 'error', or 'loading'
 */
function showFormStatus(message, type = 'info') {
    UI.formStatus.textContent = message;
    UI.formStatus.className = `form-status ${type}`;

    // Auto-hide after 5 seconds
    setTimeout(() => {
        if (type !== 'loading') {
            UI.formStatus.className = 'form-status';
        }
    }, 5000);
}

/**
 * SET CURRENT USER AS TARGET
 * ==========================
 * Fills the target user field with current user's ID
 *
 * This allows user to test sending notifications to themselves
 */
function setCurrentUserAsTarget() {
    UI.targetUser.value = userId;
}

/**
 * COPY USER ID
 * ============
 * Copies user ID to clipboard
 */
function copyUserId() {
    const userIdText = UI.userIdElement.textContent;

    navigator.clipboard.writeText(userIdText).then(() => {
        showFormStatus('User ID copied to clipboard!', 'success');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showFormStatus('Failed to copy user ID', 'error');
    });
}

// ============================================================================
// NOTIFICATION HISTORY
// ============================================================================

/**
 * LOAD NOTIFICATION HISTORY
 * =========================
 * Fetches notification history from the server
 *
 * Displays recent notifications in the history section
 */
function loadNotificationHistory() {
    fetch('/api/notifications')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayNotificationHistory(data.notifications);
                updateStatistics();
            }
        })
        .catch(error => {
            console.error('Error loading notification history:', error);
        });
}

/**
 * DISPLAY NOTIFICATION HISTORY
 * ============================
 * Renders notification history in the history section
 *
 * Parameters:
 * - notifications: Array of notification objects
 */
function displayNotificationHistory(notificationArray) {
    UI.notificationHistory.innerHTML = '';

    if (notificationArray.length === 0) {
        UI.notificationHistory.innerHTML = '<div class="empty-state">No notifications in history</div>';
        return;
    }

    notificationArray.forEach(notif => {
        const element = createNotificationElement(notif);
        UI.notificationHistory.appendChild(element);
    });
}

/**
 * FILTER BY TYPE
 * ==============
 * Filters notification history by type
 *
 * Called when user changes the type filter dropdown
 */
function filterByType() {
    const typeFilter = document.getElementById('typeFilter').value;

    if (!typeFilter) {
        // Show all
        loadNotificationHistory();
        return;
    }

    // Fetch filtered notifications
    fetch(`/api/notifications?type=${typeFilter}`)
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                displayNotificationHistory(data.notifications);
            }
        })
        .catch(error => {
            console.error('Error filtering notifications:', error);
        });
}

/**
 * LOAD MORE NOTIFICATIONS
 * =======================
 * Loads additional notifications (pagination)
 *
 * In this simple version, just reloads all
 */
function loadMoreNotifications() {
    loadNotificationHistory();
}

// ============================================================================
// STATISTICS
// ============================================================================

/**
 * UPDATE STATISTICS
 * =================
 * Fetches and displays notification statistics
 *
 * Shows:
 * - Total notifications
 * - Count by type (info, success, warning, error)
 * - Unread count
 */
function updateStatistics() {
    fetch('/api/notifications')
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                const notifs = data.notifications;

                // Count by type
                const stats = {
                    total: notifs.length,
                    info: 0,
                    success: 0,
                    warning: 0,
                    error: 0
                };

                notifs.forEach(notif => {
                    if (notif.type && stats.hasOwnProperty(notif.type)) {
                        stats[notif.type]++;
                    }
                });

                // Update UI
                UI.totalNotifications.textContent = stats.total;
                UI.infoCount.textContent = stats.info;
                UI.successCount.textContent = stats.success;
                UI.warningCount.textContent = stats.warning;
                UI.errorCount.textContent = stats.error;
            }
        })
        .catch(error => {
            console.error('Error updating statistics:', error);
        });
}

// ============================================================================
// UTILITIES
// ============================================================================

/**
 * ESCAPE HTML
 * ===========
 * Prevents XSS attacks by escaping HTML special characters
 *
 * Parameters:
 * - text: String to escape
 *
 * Returns: Escaped string safe to put in HTML
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

/**
 * SHOW BROWSER NOTIFICATION
 * =========================
 * Shows an OS-level notification (if permission granted)
 *
 * Parameters:
 * - notification: Notification object
 *
 * This requires user permission first:
 * - Notification.requestPermission()
 */
function showBrowserNotification(notification) {
    // Only show if user has granted permission
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(notification.title, {
            body: notification.message,
            icon: '/favicon.ico'
        });
    }
}

/**
 * PLAY NOTIFICATION SOUND
 * =======================
 * Plays a sound when notification arrives
 */
function playNotificationSound() {
    // Create audio context
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();

    // Create a simple beep
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = 'sine';

    gain.gain.setValueAtTime(0.3, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.5);
}

// ============================================================================
// PAGE LOAD
// ============================================================================

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

// Request notification permission (optional)
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission().catch(err => console.log('Notification permission denied:', err));
}
