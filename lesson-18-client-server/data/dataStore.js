/**
 * Data Store Module
 *
 * This module provides in-memory data storage and CRUD operations.
 * In a real application, this would connect to a database (MongoDB, PostgreSQL, etc).
 * For this lesson, we're using JavaScript objects to demonstrate the concept.
 */

// In-memory data storage
let tasksDatabase = [
  {
    id: 1,
    title: 'Learn Full-Stack Development',
    description: 'Understand client-server architecture',
    priority: 'High',
    completed: false,
    createdAt: new Date('2025-02-20')
  },
  {
    id: 2,
    title: 'Build a REST API',
    description: 'Create Express.js server with routes',
    priority: 'High',
    completed: false,
    createdAt: new Date('2025-02-21')
  },
  {
    id: 3,
    title: 'Design Database Schema',
    description: 'Plan data structure and relationships',
    priority: 'Medium',
    completed: false,
    createdAt: new Date('2025-02-22')
  }
];

// Track the next ID to assign
let nextId = 4;

/**
 * Get all tasks
 * @returns {Array} Array of all tasks
 */
function getAllTasks() {
  return tasksDatabase;
}

/**
 * Get a task by ID
 * @param {number} id - The task ID
 * @returns {Object|null} The task object or null if not found
 */
function getTaskById(id) {
  return tasksDatabase.find(task => task.id === parseInt(id));
}

/**
 * Create a new task
 * @param {Object} taskData - Task data (title, description, priority)
 * @returns {Object} The created task with ID
 */
function createTask(taskData) {
  if (!taskData.title) {
    throw new Error('Task title is required');
  }

  const newTask = {
    id: nextId++,
    title: taskData.title,
    description: taskData.description || '',
    priority: taskData.priority || 'Medium',
    completed: taskData.completed || false,
    createdAt: new Date()
  };

  tasksDatabase.push(newTask);
  return newTask;
}

/**
 * Update an existing task
 * @param {number} id - The task ID
 * @param {Object} updates - Fields to update
 * @returns {Object|null} The updated task or null if not found
 */
function updateTask(id, updates) {
  const task = tasksDatabase.find(t => t.id === parseInt(id));

  if (!task) {
    return null;
  }

  // Update allowed fields
  if (updates.title !== undefined) task.title = updates.title;
  if (updates.description !== undefined) task.description = updates.description;
  if (updates.priority !== undefined) task.priority = updates.priority;
  if (updates.completed !== undefined) task.completed = updates.completed;

  return task;
}

/**
 * Delete a task
 * @param {number} id - The task ID
 * @returns {boolean} True if deleted, false if not found
 */
function deleteTask(id) {
  const initialLength = tasksDatabase.length;
  tasksDatabase = tasksDatabase.filter(task => task.id !== parseInt(id));
  return tasksDatabase.length < initialLength;
}

/**
 * Search tasks by title
 * @param {string} searchTerm - The search term
 * @returns {Array} Filtered tasks
 */
function searchTasks(searchTerm) {
  if (!searchTerm) return tasksDatabase;

  const term = searchTerm.toLowerCase();
  return tasksDatabase.filter(task =>
    task.title.toLowerCase().includes(term) ||
    task.description.toLowerCase().includes(term)
  );
}

/**
 * Filter tasks by priority
 * @param {string} priority - The priority level
 * @returns {Array} Filtered tasks
 */
function filterByPriority(priority) {
  if (!priority) return tasksDatabase;
  return tasksDatabase.filter(task => task.priority === priority);
}

/**
 * Get task statistics
 * @returns {Object} Task statistics
 */
function getStatistics() {
  return {
    total: tasksDatabase.length,
    completed: tasksDatabase.filter(t => t.completed).length,
    pending: tasksDatabase.filter(t => !t.completed).length,
    highPriority: tasksDatabase.filter(t => t.priority === 'High').length
  };
}

// Export all functions for use in server.js
module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
  filterByPriority,
  getStatistics
};
