/**
 * Message Queue Module
 *
 * Queues messages when clients disconnect and delivers them on reconnection.
 * This is crucial for reliable message delivery in production applications.
 *
 * Problem This Solves:
 * In production, clients may temporarily lose connection (switching networks,
 * browser tab becomes inactive, etc.). Without message queuing:
 * - Messages sent while disconnected are lost
 * - User experience is poor
 *
 * With Message Queuing:
 * - Messages persist until delivery
 * - When client reconnects, queued messages are delivered
 * - User doesn't lose important updates
 *
 * Limitations:
 * - Queue is in-memory (lost on server restart)
 * - For persistent queuing, use Redis or message broker
 * - Queue has a maximum size to prevent memory issues
 */

class MessageQueue {
  constructor(options = {}) {
    // Map of client ID -> array of queued messages
    this.queues = new Map();

    // Maximum messages per client queue (prevent unbounded memory growth)
    // In production, you'd want adjustable limits per client
    this.maxMessagesPerClient = options.maxMessagesPerClient || 100;

    // Maximum age of queued message before discarding (5 minutes default)
    this.maxMessageAge = options.maxMessageAge || 5 * 60 * 1000;

    // Global statistics
    this.stats = {
      totalQueued: 0,
      totalDelivered: 0,
      totalDiscarded: 0
    };
  }

  /**
   * Queue a message for a specific client
   * Called when client is disconnected
   *
   * @param {string} clientId - The client ID
   * @param {Object} message - Message to queue
   * @returns {boolean} True if queued, false if queue full or error
   */
  queueMessage(clientId, message) {
    // Don't queue acknowledgment messages (too much metadata)
    if (message.type === 'ack') {
      return false;
    }

    // Get or create queue for this client
    if (!this.queues.has(clientId)) {
      this.queues.set(clientId, []);
    }

    const queue = this.queues.get(clientId);

    // Check if queue is full
    if (queue.length >= this.maxMessagesPerClient) {
      console.log(`[MessageQueue] Queue full for client ${clientId}, dropping oldest message`);
      queue.shift(); // Remove oldest message
      this.stats.totalDiscarded++;
    }

    // Add message with timestamp
    const queuedMessage = {
      ...message,
      queuedAt: Date.now(),
      queuePosition: queue.length
    };

    queue.push(queuedMessage);
    this.stats.totalQueued++;

    console.log(`[MessageQueue] Queued message for ${clientId} (queue size: ${queue.length})`);
    return true;
  }

  /**
   * Get all queued messages for a client
   * Called when client reconnects
   *
   * @param {string} clientId - The client ID
   * @returns {Array} Array of queued messages
   */
  getQueuedMessages(clientId) {
    const queue = this.queues.get(clientId);

    if (!queue) {
      return [];
    }

    // Filter out expired messages
    const now = Date.now();
    const valid = queue.filter(msg => {
      const age = now - msg.queuedAt;
      if (age > this.maxMessageAge) {
        this.stats.totalDiscarded++;
        return false;
      }
      return true;
    });

    this.queues.set(clientId, valid);

    return valid;
  }

  /**
   * Clear the queue for a client
   * Called after messages have been delivered
   *
   * @param {clientId} clientId - The client ID
   * @returns {number} Number of messages delivered
   */
  clearQueue(clientId) {
    const queue = this.queues.get(clientId);

    if (!queue) {
      return 0;
    }

    const count = queue.length;
    this.stats.totalDelivered += count;
    this.queues.delete(clientId);

    console.log(`[MessageQueue] Cleared queue for ${clientId} (delivered ${count} messages)`);
    return count;
  }

  /**
   * Get queue size for a client
   *
   * @param {string} clientId - The client ID
   * @returns {number} Number of queued messages
   */
  getQueueSize(clientId) {
    const queue = this.queues.get(clientId);
    return queue ? queue.length : 0;
  }

  /**
   * Check if client has queued messages
   *
   * @param {string} clientId - The client ID
   * @returns {boolean} True if client has queued messages
   */
  hasQueuedMessages(clientId) {
    return this.getQueueSize(clientId) > 0;
  }

  /**
   * Get statistics about the message queuing system
   *
   * @returns {Object} Queue statistics
   */
  getStats() {
    const totalQueuedMessages = Array.from(this.queues.values())
      .reduce((sum, queue) => sum + queue.length, 0);

    return {
      ...this.stats,
      currentlyQueued: totalQueuedMessages,
      clientsWithQueues: this.queues.size
    };
  }

  /**
   * Cleanup old messages for all clients
   * Should be called periodically
   *
   * @returns {number} Number of old messages removed
   */
  cleanup() {
    const now = Date.now();
    let removed = 0;

    for (const [clientId, queue] of this.queues.entries()) {
      const beforeCount = queue.length;

      // Filter out expired messages
      const valid = queue.filter(msg => {
        const age = now - msg.queuedAt;
        if (age > this.maxMessageAge) {
          this.stats.totalDiscarded++;
          return false;
        }
        return true;
      });

      if (valid.length === 0) {
        // Remove empty queue entirely
        this.queues.delete(clientId);
      } else {
        this.queues.set(clientId, valid);
      }

      removed += beforeCount - valid.length;
    }

    if (removed > 0) {
      console.log(`[MessageQueue] Cleanup removed ${removed} expired messages`);
    }

    return removed;
  }

  /**
   * Clear all queues (useful for testing or emergency)
   */
  clear() {
    this.queues.clear();
  }

  /**
   * Get queue report for debugging
   *
   * @returns {string} Formatted queue report
   */
  getReport() {
    const stats = this.getStats();

    let report = `\n=== MESSAGE QUEUE REPORT ===\n`;
    report += `Total Queued: ${stats.totalQueued}\n`;
    report += `Total Delivered: ${stats.totalDelivered}\n`;
    report += `Total Discarded: ${stats.totalDiscarded}\n`;
    report += `Currently Queued: ${stats.currentlyQueued} messages\n`;
    report += `Clients with Queues: ${stats.clientsWithQueues}\n`;

    // Show details for each queue
    if (this.queues.size > 0) {
      report += `\n--- Queue Details ---\n`;

      for (const [clientId, queue] of this.queues.entries()) {
        const oldestAge = queue.length > 0
          ? Math.round((Date.now() - queue[0].queuedAt) / 1000)
          : 0;
        report += `Client ${clientId}: ${queue.length} messages (oldest: ${oldestAge}s)\n`;
      }
    }

    return report;
  }
}

module.exports = MessageQueue;
