/**
 * ADMIN ROUTES - /routes/admin.js
 *
 * This module handles HTTP endpoints for creating and managing notifications
 * These are regular REST API endpoints, not WebSocket
 *
 * Endpoints:
 * - POST /notifications - Create a new notification
 * - GET /notifications - Retrieve notification history
 */

const express = require('express');

/**
 * ROUTE FACTORY FUNCTION
 * ======================
 * Returns an Express Router with the admin routes
 *
 * This is a "dependency injection" pattern
 * We receive the sendNotificationToClients function and notificationManager
 * from the main server, making this module reusable and testable
 *
 * Parameters:
 * - sendNotificationToClients: Function to send notifications via WebSocket
 * - notificationManager: Utility for storing notification history
 */
module.exports = function createAdminRoutes({ sendNotificationToClients, notificationManager }) {
  const router = express.Router();

  /**
   * POST /api/notifications
   * =======================
   * Creates a new notification and sends it to recipients
   *
   * Request body:
   * {
   *   "title": "System Update",
   *   "message": "A new feature is available",
   *   "type": "info",                    // "info" | "warning" | "error" | "success"
   *   "targetUser": "user123"            // Optional - if omitted, broadcasts to all
   * }
   *
   * Response on success:
   * {
   *   "success": true,
   *   "notification": {
   *     "id": "notif-1708956234567",
   *     "title": "System Update",
   *     "message": "A new feature is available",
   *     "type": "info",
   *     "timestamp": "2024-02-26T10:30:34.567Z",
   *     "targetUser": null
   *   },
   *   "deliveryStats": {
   *     "sent": 3,
   *     "failed": 0
   *   }
   * }
   *
   * Response on error:
   * {
   *   "success": false,
   *   "error": "Missing required fields"
   * }
   */
  router.post('/notifications', (req, res) => {
    try {
      // VALIDATION
      // ==========
      // Check that all required fields are present
      const { title, message, type = 'info', targetUser } = req.body;

      if (!title || !message) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: title and message'
        });
      }

      // Validate notification type
      const validTypes = ['info', 'warning', 'error', 'success'];
      if (!validTypes.includes(type)) {
        return res.status(400).json({
          success: false,
          error: `Invalid type. Must be one of: ${validTypes.join(', ')}`
        });
      }

      // CREATE NOTIFICATION OBJECT
      // ==========================
      // Generate a unique ID and timestamp
      const notification = {
        id: `notif-${Date.now()}`,
        title: title,
        message: message,
        type: type,
        timestamp: new Date().toISOString(),
        targetUser: targetUser || null // null means broadcast
      };

      // STORE NOTIFICATION
      // ==================
      // Save to history for later retrieval
      notificationManager.addNotification(notification);

      // SEND NOTIFICATION
      // =================
      // Determine if this is targeted or broadcast
      let deliveryStatsMessage = '';

      if (targetUser) {
        // Targeted notification
        const stats = sendNotificationToClients(notification, targetUser);
        deliveryStatsMessage = `Notification sent to user: ${targetUser}`;
        if (stats.failed > 0) {
          deliveryStatsMessage += ` (failed to reach: ${stats.failed})`;
        }
      } else {
        // Broadcast notification
        const stats = sendNotificationToClients(notification);
        deliveryStatsMessage = `Broadcast to ${stats.sent} users`;
        if (stats.failed > 0) {
          deliveryStatsMessage += ` (failed: ${stats.failed})`;
        }
      }

      // RESPOND WITH SUCCESS
      // ====================
      console.log(`[Notification Created] ${notification.title}`);
      console.log(`  Type: ${type}`);
      console.log(`  Target: ${targetUser || 'All users (broadcast)'}`);
      console.log(`  Message: ${message}`);
      console.log(`  ${deliveryStatsMessage}`);

      res.status(201).json({
        success: true,
        notification: notification,
        deliveryStats: {
          message: deliveryStatsMessage
        }
      });

    } catch (error) {
      console.error('Error creating notification:', error);
      res.status(500).json({
        success: false,
        error: 'Server error creating notification'
      });
    }
  });

  /**
   * GET /api/notifications
   * ======================
   * Retrieves the notification history
   *
   * Query parameters (optional):
   * - type: Filter by notification type (info, warning, error, success)
   * - limit: Maximum number of notifications to return (default: 50)
   *
   * Examples:
   * GET /api/notifications                    - Get last 50 notifications
   * GET /api/notifications?type=error         - Get only error notifications
   * GET /api/notifications?type=warning&limit=10 - Get 10 warning notifications
   *
   * Response:
   * {
   *   "success": true,
   *   "notifications": [
   *     {
   *       "id": "notif-1708956234567",
   *       "title": "Server Down",
   *       "message": "Database server is offline",
   *       "type": "error",
   *       "timestamp": "2024-02-26T10:30:34.567Z",
   *       "targetUser": null
   *     },
   *     ...
   *   ],
   *   "total": 25,
   *   "filtered": false
   * }
   */
  router.get('/notifications', (req, res) => {
    try {
      const { type, limit } = req.query;
      const limitNum = parseInt(limit) || 50;

      let notifications;

      if (type) {
        // Get notifications of specific type
        // Validate type parameter
        const validTypes = ['info', 'warning', 'error', 'success'];
        if (!validTypes.includes(type)) {
          return res.status(400).json({
            success: false,
            error: `Invalid type. Must be one of: ${validTypes.join(', ')}`
          });
        }

        notifications = notificationManager.getNotificationsByType(type);
        notifications = notifications.slice(0, limitNum);

        return res.json({
          success: true,
          notifications: notifications,
          total: notifications.length,
          filtered: true,
          filterType: type
        });
      }

      // Get all notifications
      notifications = notificationManager.getAllNotifications();
      notifications = notifications.slice(0, limitNum);

      res.json({
        success: true,
        notifications: notifications,
        total: notifications.length,
        filtered: false
      });

    } catch (error) {
      console.error('Error retrieving notifications:', error);
      res.status(500).json({
        success: false,
        error: 'Server error retrieving notifications'
      });
    }
  });

  /**
   * DELETE /api/notifications/:id
   * =============================
   * Clears old notifications (keeps the system from growing unbounded)
   * This endpoint clears notifications older than a certain time
   *
   * Response:
   * {
   *   "success": true,
   *   "cleared": 5,
   *   "remaining": 25
   * }
   */
  router.delete('/notifications/clear', (req, res) => {
    try {
      notificationManager.clearOldNotifications();
      const remaining = notificationManager.getAllNotifications().length;

      res.json({
        success: true,
        message: 'Old notifications cleared',
        remaining: remaining
      });
    } catch (error) {
      console.error('Error clearing notifications:', error);
      res.status(500).json({
        success: false,
        error: 'Server error clearing notifications'
      });
    }
  });

  return router;
};
