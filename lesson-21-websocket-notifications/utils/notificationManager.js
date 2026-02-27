/**
 * NOTIFICATION MANAGER - /utils/notificationManager.js
 *
 * This utility class manages the notification history
 * It provides methods to:
 * - Add notifications
 * - Retrieve all notifications
 * - Filter notifications by type
 * - Clean up old notifications
 *
 * In a production app, this would connect to a database
 * For this tutorial, we use an in-memory array
 */

class NotificationManager {
  /**
   * CONSTRUCTOR
   * ===========
   * Initialize the notification manager
   *
   * properties:
   * - notifications: Array to store notification objects
   * - maxNotifications: Maximum notifications to keep (rest are deleted)
   */
  constructor() {
    this.notifications = [];
    this.maxNotifications = 50; // Keep last 50 notifications
  }

  /**
   * ADD NOTIFICATION
   * ================
   * Stores a new notification in the history
   *
   * Parameters:
   * - notification: Object {
   *     id: string (unique ID)
   *     title: string
   *     message: string
   *     type: "info" | "warning" | "error" | "success"
   *     timestamp: ISO string
   *     targetUser: string | null
   *   }
   *
   * Returns: The added notification
   *
   * Side effects:
   * - Adds to front of array (most recent first)
   * - Removes oldest if over max limit
   */
  addNotification(notification) {
    // Add to beginning of array (most recent first)
    this.notifications.unshift(notification);

    // If we've exceeded our limit, remove the oldest ones
    if (this.notifications.length > this.maxNotifications) {
      // Remove excess notifications from the end
      this.notifications = this.notifications.slice(0, this.maxNotifications);
      console.log(`Notification limit reached. Keeping last ${this.maxNotifications}.`);
    }

    return notification;
  }

  /**
   * GET ALL NOTIFICATIONS
   * =====================
   * Returns all stored notifications
   *
   * Returns:
   * - Array of notification objects, sorted by recency (newest first)
   *
   * Use cases:
   * - Loading notification history on page load
   * - Admin dashboard to view all notifications
   * - API endpoint to list notifications
   */
  getAllNotifications() {
    return this.notifications;
  }

  /**
   * GET NOTIFICATIONS BY TYPE
   * =========================
   * Filters notifications by their type
   *
   * Parameters:
   * - type: "info" | "warning" | "error" | "success"
   *
   * Returns:
   * - Array of notifications matching the type, sorted by recency
   *
   * Use cases:
   * - Show only error notifications
   * - Show only warnings to the user
   * - Admin filter by type
   */
  getNotificationsByType(type) {
    return this.notifications.filter(notif => notif.type === type);
  }

  /**
   * CLEAR OLD NOTIFICATIONS
   * =======================
   * Removes all but the most recent notifications
   *
   * This is useful for:
   * - Cleaning up the system periodically
   * - Freeing memory
   * - Simplifying the notification list
   *
   * Implementation:
   * - Keeps only the last maxNotifications
   * - Removes everything else
   *
   * Returns:
   * - Number of notifications removed
   */
  clearOldNotifications() {
    const initialCount = this.notifications.length;

    if (initialCount > this.maxNotifications) {
      this.notifications = this.notifications.slice(0, this.maxNotifications);
      const removed = initialCount - this.notifications.length;
      console.log(`Cleared ${removed} old notifications`);
      return removed;
    }

    return 0;
  }

  /**
   * CLEAR ALL NOTIFICATIONS
   * =======================
   * Completely empties the notification history
   *
   * Use with caution! This deletes all notifications.
   *
   * Use cases:
   * - Testing/debugging
   * - Admin manual clear action
   * - System reset
   *
   * Returns:
   * - Number of notifications that were cleared
   */
  clearAll() {
    const count = this.notifications.length;
    this.notifications = [];
    console.log(`Cleared all ${count} notifications`);
    return count;
  }

  /**
   * GET STATISTICS
   * ==============
   * Returns statistics about stored notifications
   *
   * Returns:
   * {
   *   totalNotifications: number,
   *   byType: {
   *     info: number,
   *     warning: number,
   *     error: number,
   *     success: number
   *   },
   *   oldestNotification: ISO timestamp | null,
   *   newestNotification: ISO timestamp | null
   * }
   */
  getStatistics() {
    const byType = {
      info: 0,
      warning: 0,
      error: 0,
      success: 0
    };

    this.notifications.forEach(notif => {
      if (byType.hasOwnProperty(notif.type)) {
        byType[notif.type]++;
      }
    });

    return {
      totalNotifications: this.notifications.length,
      byType: byType,
      oldestNotification: this.notifications.length > 0
        ? this.notifications[this.notifications.length - 1].timestamp
        : null,
      newestNotification: this.notifications.length > 0
        ? this.notifications[0].timestamp
        : null
    };
  }
}

// Export the class
module.exports = NotificationManager;
