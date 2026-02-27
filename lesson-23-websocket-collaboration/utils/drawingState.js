/**
 * Drawing State Management Module
 *
 * This module manages the state of all drawing operations performed on the
 * collaborative whiteboard. It tracks every drawing action (lines, eraser strokes)
 * and provides methods to retrieve this state for synchronization with new clients.
 *
 * Key responsibilities:
 * - Store all drawing operations in a list
 * - Add new operations as they come from clients
 * - Clear the canvas (reset operations)
 * - Retrieve all operations for new clients joining
 * - Reset the entire state
 *
 * Why this matters:
 * When a new client connects, they need to receive the complete drawing history
 * so their canvas matches everyone else's. This module provides that history.
 */

class DrawingState {
  /**
   * Initialize the drawing state
   *
   * operations: Array to store all drawing operations
   * This array grows as clients draw on the whiteboard
   */
  constructor() {
    this.operations = [];
  }

  /**
   * Add a new drawing operation to the state
   *
   * Operation format should include:
   * {
   *   type: 'line' | 'clear' | 'erase',
   *   x0: number (starting x coordinate),
   *   y0: number (starting y coordinate),
   *   x1: number (ending x coordinate),
   *   y1: number (ending y coordinate),
   *   color: string (hex color code, e.g., '#FF0000'),
   *   size: number (brush/eraser size in pixels),
   *   userId: string (unique identifier for the user),
   *   timestamp: number (when the operation was performed)
   * }
   *
   * This method is called every time a client sends a drawing event.
   * By storing operations instead of storing the final image, we can:
   * - Synchronize with new clients
   * - Replay the drawing history
   * - Maintain consistent state across all users
   *
   * @param {Object} operation - The drawing operation to add
   */
  addOperation(operation) {
    // Validate the operation has required fields
    if (!operation || typeof operation !== 'object') {
      console.warn('Invalid operation received');
      return false;
    }

    // Add the operation to our list
    this.operations.push(operation);

    // Log for debugging (optional, can be removed in production)
    console.log(`Added operation: type=${operation.type}, userId=${operation.userId}`);

    return true;
  }

  /**
   * Handle a clear canvas operation
   *
   * When a user clears the canvas, we need to:
   * 1. Add a special 'clear' operation to the operations list
   * 2. This 'clear' operation signals that everything before it is invalid
   *
   * Alternative approach (not used here):
   * We could clear the operations array directly, but that loses history.
   * Instead, we add a marker operation that clients can use to know when to clear.
   *
   * @param {string} userId - ID of the user performing the clear
   * @param {number} timestamp - When the clear happened
   */
  clearCanvas(userId, timestamp) {
    // Add a special 'clear' operation
    const clearOp = {
      type: 'clear',
      userId: userId,
      timestamp: timestamp
    };

    this.operations.push(clearOp);
    console.log(`Canvas cleared by user ${userId}`);
  }

  /**
   * Get all drawing operations
   *
   * This is called when a new client connects to get the complete drawing
   * state. The new client will replay all these operations to build up
   * the canvas to match everyone else's.
   *
   * Why return a copy?
   * We return a copy of the array to prevent external code from modifying
   * our internal operations list. This protects data integrity.
   *
   * @returns {Array} Array of all drawing operations
   */
  getAllOperations() {
    // Return a shallow copy to prevent external modifications
    return [...this.operations];
  }

  /**
   * Get the number of operations currently stored
   *
   * This is useful for:
   * - Debugging and monitoring the state
   * - Checking if the whiteboard has been used
   * - Logging information about the drawing
   *
   * @returns {number} Count of operations
   */
  getOperationCount() {
    return this.operations.length;
  }

  /**
   * Reset all drawing state
   *
   * This clears the operations array completely.
   * This is a more destructive operation than clearCanvas().
   *
   * Use cases:
   * - Resetting the entire whiteboard application
   * - Database cleanup
   * - Moving to a new drawing session
   */
  reset() {
    this.operations = [];
    console.log('Drawing state reset');
  }

  /**
   * Get a slice of operations
   *
   * This is useful for pagination or getting only recent operations.
   * For example, a client might only want operations after a certain timestamp.
   *
   * @param {number} startIndex - Starting index (default 0)
   * @param {number} endIndex - Ending index (default to end of array)
   * @returns {Array} Slice of operations
   */
  getOperationsSlice(startIndex = 0, endIndex = undefined) {
    return this.operations.slice(startIndex, endIndex);
  }

  /**
   * Get operations after a certain timestamp
   *
   * Useful for clients that want only updates since they last checked.
   *
   * @param {number} timestamp - Only return operations after this time
   * @returns {Array} Filtered operations
   */
  getOperationsSince(timestamp) {
    return this.operations.filter(op => op.timestamp > timestamp);
  }
}

// Export the DrawingState class
module.exports = DrawingState;
