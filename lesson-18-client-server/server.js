/**
 * Server.js - Backend API Server
 *
 * This is the backend server that handles client requests.
 * It demonstrates a complete REST API with proper:
 * - Middleware configuration
 * - Route handling
 * - Error handling
 * - HTTP status codes
 * - JSON responses
 *
 * CLIENT-SERVER COMMUNICATION FLOW:
 * 1. Client sends HTTP request (GET, POST, PUT, DELETE)
 * 2. Server receives request
 * 3. Server processes data (CRUD operations)
 * 4. Server sends JSON response
 * 5. Client receives response and updates UI
 */

const express = require('express');
const path = require('path');
const dataStore = require('./data/dataStore');

const app = express();
const PORT = 3000;

// ============================================================================
// MIDDLEWARE CONFIGURATION
// ============================================================================

// Middleware to parse JSON request bodies
// This allows the server to understand JSON data sent by the client
app.use(express.json());

// Middleware to serve static files (HTML, CSS, JS, images, etc.)
// Any file in the 'public' folder is served directly without processing
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to log requests
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// ============================================================================
// API ROUTES
// ============================================================================

/**
 * GET /api/tasks
 * Retrieve all tasks
 * Response: JSON array of tasks
 * Status: 200 OK
 */
app.get('/api/tasks', (req, res) => {
  try {
    const tasks = dataStore.getAllTasks();
    res.status(200).json({
      success: true,
      message: 'Tasks retrieved successfully',
      data: tasks,
      count: tasks.length
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving tasks',
      error: error.message
    });
  }
});

/**
 * GET /api/tasks/:id
 * Retrieve a specific task by ID
 * Response: JSON object with task data
 * Status: 200 OK or 404 Not Found
 */
app.get('/api/tasks/:id', (req, res) => {
  try {
    const task = dataStore.getTaskById(req.params.id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
        taskId: req.params.id
      });
    }

    res.status(200).json({
      success: true,
      message: 'Task retrieved successfully',
      data: task
    });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving task',
      error: error.message
    });
  }
});

/**
 * POST /api/tasks
 * Create a new task
 * Expected JSON body: { title, description, priority }
 * Response: JSON object with newly created task
 * Status: 201 Created or 400 Bad Request
 */
app.post('/api/tasks', (req, res) => {
  try {
    // Validate that title exists in request body
    if (!req.body.title || req.body.title.trim() === '') {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: 'Task title is required and cannot be empty'
      });
    }

    // Create the task using dataStore
    const newTask = dataStore.createTask({
      title: req.body.title,
      description: req.body.description || '',
      priority: req.body.priority || 'Medium',
      completed: false
    });

    // Return 201 Created status code (not 200)
    res.status(201).json({
      success: true,
      message: 'Task created successfully',
      data: newTask
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating task',
      error: error.message
    });
  }
});

/**
 * PUT /api/tasks/:id
 * Update an existing task
 * Expected JSON body: { title, description, priority, completed }
 * Response: JSON object with updated task
 * Status: 200 OK, 400 Bad Request, or 404 Not Found
 */
app.put('/api/tasks/:id', (req, res) => {
  try {
    const taskId = req.params.id;

    // Check if task exists
    const existingTask = dataStore.getTaskById(taskId);
    if (!existingTask) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
        taskId: taskId
      });
    }

    // Validate that at least one field is provided
    if (Object.keys(req.body).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Validation error',
        error: 'At least one field must be provided to update'
      });
    }

    // Update the task
    const updatedTask = dataStore.updateTask(taskId, req.body);

    res.status(200).json({
      success: true,
      message: 'Task updated successfully',
      data: updatedTask
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating task',
      error: error.message
    });
  }
});

/**
 * DELETE /api/tasks/:id
 * Delete a task
 * Response: JSON confirmation message
 * Status: 200 OK or 404 Not Found
 */
app.delete('/api/tasks/:id', (req, res) => {
  try {
    const taskId = req.params.id;

    // Check if task exists before deleting
    const task = dataStore.getTaskById(taskId);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found',
        taskId: taskId
      });
    }

    // Delete the task
    const deleted = dataStore.deleteTask(taskId);

    if (deleted) {
      res.status(200).json({
        success: true,
        message: 'Task deleted successfully',
        taskId: taskId
      });
    } else {
      res.status(404).json({
        success: false,
        message: 'Task could not be deleted'
      });
    }
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting task',
      error: error.message
    });
  }
});

/**
 * GET /api/tasks/search
 * Search tasks by keyword
 * Query parameter: q (search term)
 * Response: JSON array of matching tasks
 * Status: 200 OK
 */
app.get('/api/search', (req, res) => {
  try {
    const searchTerm = req.query.q || '';
    const results = dataStore.searchTasks(searchTerm);

    res.status(200).json({
      success: true,
      message: 'Search completed',
      searchTerm: searchTerm,
      data: results,
      count: results.length
    });
  } catch (error) {
    console.error('Error searching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error searching tasks',
      error: error.message
    });
  }
});

/**
 * GET /api/tasks/filter/priority/:priority
 * Filter tasks by priority level
 * Response: JSON array of filtered tasks
 * Status: 200 OK
 */
app.get('/api/filter/priority/:priority', (req, res) => {
  try {
    const priority = req.params.priority;
    const validPriorities = ['Low', 'Medium', 'High'];

    if (!validPriorities.includes(priority)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid priority',
        error: `Priority must be one of: ${validPriorities.join(', ')}`
      });
    }

    const results = dataStore.filterByPriority(priority);

    res.status(200).json({
      success: true,
      message: 'Tasks filtered by priority',
      priority: priority,
      data: results,
      count: results.length
    });
  } catch (error) {
    console.error('Error filtering tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Error filtering tasks',
      error: error.message
    });
  }
});

/**
 * GET /api/statistics
 * Get task statistics
 * Response: JSON object with statistics
 * Status: 200 OK
 */
app.get('/api/statistics', (req, res) => {
  try {
    const stats = dataStore.getStatistics();

    res.status(200).json({
      success: true,
      message: 'Statistics retrieved successfully',
      data: stats
    });
  } catch (error) {
    console.error('Error fetching statistics:', error);
    res.status(500).json({
      success: false,
      message: 'Error retrieving statistics',
      error: error.message
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint
 * Used to verify the server is running
 * Status: 200 OK
 */
app.get('/api/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// ============================================================================
// ERROR HANDLING
// ============================================================================

/**
 * 404 Handler - Route not found
 * This catches any requests that don't match defined routes
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path,
    method: req.method,
    availableEndpoints: [
      'GET /api/health',
      'GET /api/tasks',
      'GET /api/tasks/:id',
      'POST /api/tasks',
      'PUT /api/tasks/:id',
      'DELETE /api/tasks/:id',
      'GET /api/search?q=keyword',
      'GET /api/filter/priority/:priority',
      'GET /api/statistics'
    ]
  });
});

/**
 * Error handling middleware
 * This catches any errors that occur during request processing
 */
app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({
    success: false,
    message: 'Internal server error',
    error: process.env.NODE_ENV === 'development' ? err.message : 'Unknown error'
  });
});

// ============================================================================
// SERVER START
// ============================================================================

app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║     LESSON 18: Client-Server Communication                    ║
║     Full-Stack Application Server Running                      ║
║                                                                ║
║     Server: http://localhost:${PORT}                           ║
║     API Base: http://localhost:${PORT}/api                     ║
║                                                                ║
║     Press Ctrl+C to stop the server                            ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝
  `);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  console.log('\nServer shutting down...');
  process.exit(0);
});
