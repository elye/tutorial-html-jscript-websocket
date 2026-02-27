/**
 * server.js
 *
 * Main Express server for the REST API.
 * This file sets up the Express application, configures middleware,
 * and mounts the API routes.
 *
 * Architecture Overview:
 * 1. Import required modules
 * 2. Create Express application
 * 3. Configure middleware
 * 4. Mount API routes
 * 5. Serve static files
 * 6. Error handling
 * 7. Start server
 */

// ====================================================================
// IMPORT REQUIRED MODULES
// ====================================================================

/**
 * Express: Web application framework for Node.js
 * Provides routing, middleware, and HTTP utilities
 */
const express = require('express');

/**
 * Path module: For handling file and directory paths
 * Useful for resolving __dirname and joining paths
 */
const path = require('path');

/**
 * Import the API router from routes/api.js
 * This contains all CRUD endpoint definitions
 */
const apiRouter = require('./routes/api');

// ====================================================================
// CREATE EXPRESS APPLICATION
// ====================================================================

/**
 * Create an Express application instance
 * This is the main application object that we configure and run
 */
const app = express();

/**
 * Define the port to listen on
 * Can be overridden by environment variable
 * Fallback to 3000 if PORT env variable is not set
 */
const PORT = process.env.PORT || 3000;

// ====================================================================
// CONFIGURE MIDDLEWARE
// ====================================================================

/**
 * Middleware: Body parser for JSON
 * Automatically parses incoming JSON request bodies
 * Converts JSON strings to JavaScript objects
 * This is required to read req.body in POST and PUT requests
 *
 * express.json() parses application/json content-type
 */
app.use(express.json());

/**
 * Middleware: URL encoded parser
 * Parses application/x-www-form-urlencoded data
 * Useful for form submissions from HTML
 */
app.use(express.urlencoded({ extended: true }));

/**
 * Middleware: Serve static files
 * Looks for static files (HTML, CSS, JS, images) in the 'public' directory
 * When a request comes for /index.html, it serves public/index.html
 * When a request comes for /styles.css, it serves public/styles.css
 * When a request comes for /app.js, it serves public/app.js
 */
app.use(express.static(path.join(__dirname, 'public')));

/**
 * Middleware: Logging middleware
 * Logs information about each request to the console
 * Helpful for debugging and understanding API usage
 * Shows: Method, URL, Status Code, Response Time
 */
app.use((req, res, next) => {
  // Record the start time of the request
  const start = Date.now();

  // Call res.on('finish') to log after the response is sent
  res.on('finish', () => {
    // Calculate response time in milliseconds
    const duration = Date.now() - start;

    // Log the request details
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - ${res.statusCode} (${duration}ms)`);
  });

  // Pass control to the next middleware
  next();
});

// ====================================================================
// MOUNT API ROUTES
// ====================================================================

/**
 * Mount the API router
 * All routes defined in routes/api.js are now accessible under /api
 *
 * Examples:
 * - GET /api/students (from router.get('/students', ...))
 * - GET /api/students/:id (from router.get('/students/:id', ...))
 * - POST /api/students (from router.post('/students', ...))
 * - PUT /api/students/:id (from router.put('/students/:id', ...))
 * - DELETE /api/students/:id (from router.delete('/students/:id', ...))
 */
app.use('/api', apiRouter);

// ====================================================================
// ROOT ROUTE - HOME PAGE
// ====================================================================

/**
 * GET /
 * Root route that serves the home page
 * Serves the public/index.html file
 * This is the web UI for testing the API
 */
app.get('/', (req, res) => {
  // Send the index.html file to the client
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ====================================================================
// HEALTH CHECK ENDPOINT
// ====================================================================

/**
 * GET /health
 * Simple health check endpoint
 * Useful for monitoring if the server is running
 * Returns a simple JSON response with status
 * Can be used by monitoring services or load balancers
 */
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    message: 'Server is running',
    timestamp: new Date().toISOString()
  });
});

// ====================================================================
// API DOCUMENTATION ENDPOINT
// ====================================================================

/**
 * GET /api/docs
 * Returns API documentation
 * Lists all available endpoints and their usage
 * Helpful for clients to understand the API
 */
app.get('/api/docs', (req, res) => {
  res.status(200).json({
    message: 'Student Management API Documentation',
    baseUrl: `http://localhost:${PORT}/api`,
    endpoints: {
      getAllStudents: {
        method: 'GET',
        url: '/api/students',
        description: 'Retrieve all students',
        params: 'none',
        statusCode: 200
      },
      getStudentById: {
        method: 'GET',
        url: '/api/students/:id',
        description: 'Retrieve a specific student by ID',
        params: 'id (number)',
        statusCode: '200 or 404'
      },
      createStudent: {
        method: 'POST',
        url: '/api/students',
        description: 'Create a new student',
        params: 'none',
        body: {
          name: 'string (required)',
          email: 'string (required)',
          age: 'number (required)',
          grade: 'string (required)'
        },
        statusCode: '201 or 400'
      },
      updateStudent: {
        method: 'PUT',
        url: '/api/students/:id',
        description: 'Update an existing student',
        params: 'id (number)',
        body: {
          name: 'string (optional)',
          email: 'string (optional)',
          age: 'number (optional)',
          grade: 'string (optional)'
        },
        statusCode: '200, 400, or 404'
      },
      deleteStudent: {
        method: 'DELETE',
        url: '/api/students/:id',
        description: 'Delete a student',
        params: 'id (number)',
        statusCode: '200 or 404'
      }
    }
  });
});

// ====================================================================
// 404 NOT FOUND HANDLER
// ====================================================================

/**
 * 404 error handler
 * If no route matches the request, this middleware will be called
 * Returns a 404 error response
 * Must come AFTER all other routes and middleware
 */
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.url,
    method: req.method,
    availableRoutes: [
      'GET /',
      'GET /health',
      'GET /api/docs',
      'GET /api/students',
      'GET /api/students/:id',
      'POST /api/students',
      'PUT /api/students/:id',
      'DELETE /api/students/:id'
    ]
  });
});

// ====================================================================
// GLOBAL ERROR HANDLER
// ====================================================================

/**
 * Global error handling middleware
 * Catches any errors thrown in route handlers or middleware
 * MUST come AFTER all other app.use() and route declarations
 *
 * Error handlers in Express are middleware with 4 parameters (err, req, res, next)
 * Express recognizes this signature and treats it as an error handler
 */
app.use((err, req, res, next) => {
  // Log the error to the console for debugging
  console.error('Error:', err);

  // Determine status code (use provided status or default to 500)
  const status = err.status || err.statusCode || 500;

  // Send error response
  res.status(status).json({
    success: false,
    message: err.message || 'Internal Server Error',
    error: process.env.NODE_ENV === 'development' ? err : {}
  });
});

// ====================================================================
// START SERVER
// ====================================================================

/**
 * Start the Express server
 * Listen on the configured PORT
 * Call the callback function when the server is ready
 */
app.listen(PORT, () => {
  // Display startup message in console
  console.log(`
╔════════════════════════════════════════╗
║   REST API Server Started Successfully ║
╚════════════════════════════════════════╝

Server Information:
  - Running on: http://localhost:${PORT}
  - Environment: ${process.env.NODE_ENV || 'development'}
  - Node version: ${process.version}

Available URLs:
  - Home Page: http://localhost:${PORT}
  - API Docs: http://localhost:${PORT}/api/docs
  - Health Check: http://localhost:${PORT}/health
  - API Root: http://localhost:${PORT}/api

Getting Started:
  - Open http://localhost:${PORT} in your browser
  - Or use curl to test endpoints:
    curl -X GET http://localhost:${PORT}/api/students

To stop the server, press Ctrl+C

  `);
});

// ====================================================================
// HANDLE SHUTDOWN GRACEFULLY
// ====================================================================

/**
 * Handle process signals for graceful shutdown
 * When the server receives SIGTERM or SIGINT, shut down cleanly
 * This ensures open connections close properly
 */
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  process.exit(0);
});

process.on('SIGINT', () => {
  console.log('SIGINT signal received: closing HTTP server');
  process.exit(0);
});

// ====================================================================
// MODULE EXPORTS
// ====================================================================
// Export app for testing purposes (e.g., with supertest)
module.exports = app;
