/**
 * Express Basics Server - Lesson 14
 *
 * This is the main server file for the Express Basics lesson.
 * It demonstrates:
 * - Creating an Express application
 * - Middleware setup (JSON parsing, static files, logging)
 * - Various route types (GET, POST, with parameters, with query strings)
 * - Request/response handling
 * - Error handling and 404 routes
 */

// ============================================================================
// STEP 1: REQUIRE DEPENDENCIES
// ============================================================================
// We use 'require' to import the Express library
// Express is a web application framework for Node.js
const express = require('express');

// ============================================================================
// STEP 2: CREATE AN EXPRESS APP
// ============================================================================
// Creating a new Express application instance
// This app object will be used to define routes and middleware
const app = express();

// Define the port where the server will listen
// We use port 3000, which is commonly used for development
const PORT = 3000;

// ============================================================================
// STEP 3: MIDDLEWARE SETUP
// ============================================================================
// Middleware functions are executed during the request-response cycle
// They can inspect, modify, or intercept requests and responses

// Middleware: Parse JSON request bodies
// This middleware allows us to parse incoming JSON data in POST requests
// For example, when a client sends: { "name": "John", "age": 30 }
// This middleware converts it to a JavaScript object we can work with
app.use(express.json());

// Middleware: Parse URL-encoded data (form data)
// This is used when HTML forms are submitted with method="POST"
app.use(express.urlencoded({ extended: true }));

// Middleware: Serve static files from the public directory
// Any files in the public/ folder (HTML, CSS, JS, images) can be accessed directly
// For example: public/index.html becomes accessible at http://localhost:3000/index.html
// And public/style.css becomes accessible at http://localhost:3000/style.css
app.use(express.static('public'));

// Custom Middleware: Log all requests
// This middleware runs on every request and logs information about it
// It helps us debug and understand what requests are being made
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  // next() passes control to the next middleware/route
  next();
});

// ============================================================================
// STEP 4: ROUTES - GET REQUESTS
// ============================================================================

/**
 * ROUTE 1: GET /
 * Purpose: Serve the main index.html file when accessing the root path
 * This is typically the home page of your application
 *
 * How it works:
 * - Browser or client sends GET request to http://localhost:3000/
 * - Express matches this route
 * - res.sendFile() sends the index.html file to the client
 * - Path is relative to the root of this project
 */
app.get('/', (req, res) => {
  // sendFile() sends a file as a response
  // __dirname is a Node.js variable that gives the current directory path
  res.sendFile(__dirname + '/public/index.html');
});

/**
 * ROUTE 2: GET /about
 * Purpose: Return a simple text response with information about the server
 *
 * How it works:
 * - Browser sends GET request to http://localhost:3000/about
 * - The route handler runs the function
 * - res.send() sends a text response back to the client
 */
app.get('/about', (req, res) => {
  const aboutText = `
    ========================================
    Express Basics & Server Setup Lesson
    ========================================

    This is a learning server demonstrating:
    - Express.js fundamentals
    - HTTP routing
    - Middleware
    - Request/response handling
    - Static file serving

    Author: Your Name
    Version: 1.0.0
    ========================================
  `;

  // Send text response with 200 status (OK)
  res.status(200).send(aboutText);
});

/**
 * ROUTE 3: GET /api/data
 * Purpose: Return JSON data that can be used by frontend JavaScript
 * This simulates a real API endpoint
 *
 * How it works:
 * - Browser/JavaScript sends GET request to http://localhost:3000/api/data
 * - The route handler runs
 * - res.json() sends a JavaScript object as JSON
 * - The client can parse and use this data
 */
app.get('/api/data', (req, res) => {
  // Create an object with sample data
  const data = {
    success: true,
    message: 'This is sample JSON data from the server',
    items: [
      { id: 1, name: 'Item One', value: 100 },
      { id: 2, name: 'Item Two', value: 200 },
      { id: 3, name: 'Item Three', value: 300 }
    ],
    count: 3,
    timestamp: new Date().toISOString()
  };

  // res.json() automatically converts the object to JSON and sends it
  // It also sets the Content-Type header to 'application/json'
  res.json(data);
});

/**
 * ROUTE 4: GET /api/time
 * Purpose: Return the current server time
 * Useful for demonstrating real-time data from the server
 *
 * How it works:
 * - Browser sends GET request to http://localhost:3000/api/time
 * - Get current time using JavaScript Date object
 * - Send back the formatted time
 */
app.get('/api/time', (req, res) => {
  // Get the current time
  const now = new Date();

  // Create a response object with time in multiple formats
  const timeData = {
    success: true,
    message: 'Current server time',
    time: {
      iso: now.toISOString(),           // ISO 8601 format
      local: now.toLocaleString(),      // Local format
      unix: now.getTime(),               // Unix timestamp (milliseconds)
      hours: now.getHours(),             // Hour
      minutes: now.getMinutes(),         // Minute
      seconds: now.getSeconds()          // Second
    }
  };

  res.json(timeData);
});

// ============================================================================
// STEP 5: ROUTES - POST REQUESTS
// ============================================================================

/**
 * ROUTE 5: POST /api/echo
 * Purpose: Receive JSON data from client and echo it back
 * Demonstrates different HTTP method (POST instead of GET)
 *
 * How it works:
 * - Client sends POST request with JSON body to http://localhost:3000/api/echo
 * - The express.json() middleware parses the body
 * - req.body contains the parsed JSON data
 * - The route handler sends back the same data with additional info
 *
 * POST is used when:
 * - Submitting form data
 * - Creating new data on the server
 * - Sending sensitive information (more secure than GET)
 */
app.post('/api/echo', (req, res) => {
  // req.body contains the parsed JSON from the request
  // This only works because we used app.use(express.json()) middleware

  // Create a response that includes the echoed data
  const echoResponse = {
    success: true,
    message: 'Your data has been received and echoed back',
    received: req.body,                    // The exact data the client sent
    receivedAt: new Date().toISOString(), // When it was received
    dataType: typeof req.body,             // Type of data (should be 'object')
    keys: Object.keys(req.body || {})     // All the property names in the data
  };

  res.json(echoResponse);
});

// ============================================================================
// STEP 6: ROUTES - ROUTE PARAMETERS
// ============================================================================

/**
 * ROUTE 6: GET /api/users/:id
 * Purpose: Demonstrate route parameters
 * The :id is a placeholder for dynamic values in the URL
 *
 * How it works:
 * - Client sends GET request to /api/users/123
 * - Express matches the route pattern /api/users/:id
 * - The value "123" is extracted and stored in req.params.id
 * - Route handler uses req.params to get the actual ID value
 *
 * Route parameters are useful for:
 * - Getting specific resources (user by ID, product by ID, etc.)
 * - Creating RESTful APIs
 *
 * Example URLs:
 * - /api/users/1 -> req.params.id = "1"
 * - /api/users/john -> req.params.id = "john"
 * - /api/users/12345 -> req.params.id = "12345"
 */
app.get('/api/users/:id', (req, res) => {
  // Extract the ID from the URL
  const userId = req.params.id;

  // Simulate looking up user data
  // In a real application, you would query a database
  const users = {
    '1': { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'admin' },
    '2': { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'user' },
    '3': { id: 3, name: 'Charlie Brown', email: 'charlie@example.com', role: 'user' },
    '4': { id: 4, name: 'Diana Prince', email: 'diana@example.com', role: 'moderator' }
  };

  // Check if user exists
  if (users[userId]) {
    // User found - send their data
    res.json({
      success: true,
      message: `User with ID ${userId} found`,
      user: users[userId]
    });
  } else {
    // User not found - send 404 error
    res.status(404).json({
      success: false,
      message: `User with ID ${userId} not found`,
      requestedId: userId,
      availableIds: Object.keys(users)
    });
  }
});

// ============================================================================
// STEP 7: ROUTES - QUERY PARAMETERS
// ============================================================================

/**
 * ROUTE 7: GET /search
 * Purpose: Demonstrate query parameters
 * Query parameters are appended to the URL with ?key=value&key2=value2
 *
 * How it works:
 * - Client sends GET request to /search?q=express
 * - Express extracts query parameters
 * - They are stored in req.query as an object
 * - Route handler uses req.query to get the actual values
 *
 * Query parameters are useful for:
 * - Search functionality
 * - Filtering data
 * - Pagination
 * - Sorting
 *
 * Example URLs:
 * - /search?q=express -> req.query.q = "express"
 * - /search?q=express&category=tutorial -> req.query = { q: "express", category: "tutorial" }
 * - /search?page=2&limit=10 -> req.query = { page: "2", limit: "10" }
 */
app.get('/search', (req, res) => {
  // Get the query parameters
  // The 'q' parameter is what the user is searching for
  const searchQuery = req.query.q || '';
  const category = req.query.category || 'all';
  const limit = req.query.limit || '10';

  // Simulate search results
  const allResults = [
    { id: 1, title: 'Express Basics', category: 'tutorial', relevance: 95 },
    { id: 2, title: 'Express Routing', category: 'tutorial', relevance: 90 },
    { id: 3, title: 'Express Middleware', category: 'tutorial', relevance: 88 },
    { id: 4, title: 'Node.js Express', category: 'documentation', relevance: 92 },
    { id: 5, title: 'Express Security', category: 'best-practices', relevance: 85 }
  ];

  // Filter results based on search query
  let results = allResults;
  if (searchQuery) {
    results = results.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Filter by category if specified
  if (category !== 'all') {
    results = results.filter(item => item.category === category);
  }

  // Apply limit
  results = results.slice(0, parseInt(limit));

  // Send response
  res.json({
    success: true,
    message: 'Search results',
    query: {
      searchTerm: searchQuery,
      category: category,
      limit: parseInt(limit)
    },
    results: results,
    totalFound: results.length
  });
});

// ============================================================================
// STEP 8: CATCH-ALL ROUTE FOR 404 ERRORS
// ============================================================================

/**
 * ROUTE 8: GET * (wildcard)
 * Purpose: Handle any request that doesn't match previous routes
 * This creates a 404 (Not Found) error page
 *
 * How it works:
 * - If a client requests any URL that hasn't been defined
 * - This catch-all route matches it
 * - It returns a 404 status code and error message
 * - This prevents the server from crashing
 *
 * Important: This route must be defined LAST
 * Express matches routes in order, so wildcards must be at the end
 */
app.get('*', (req, res) => {
  // 404 status = Not Found
  res.status(404).json({
    success: false,
    message: 'Route not found',
    requestedPath: req.path,
    method: req.method,
    availableRoutes: [
      'GET /',
      'GET /about',
      'GET /api/data',
      'GET /api/time',
      'POST /api/echo',
      'GET /api/users/:id (try /api/users/1)',
      'GET /search?q=search_term'
    ]
  });
});

// ============================================================================
// STEP 9: START THE SERVER
// ============================================================================

/**
 * app.listen() starts the server and makes it listen for connections
 *
 * Parameters:
 * - PORT: the port number (3000)
 * - callback: a function that runs once the server starts
 *
 * Once started:
 * - The server waits for incoming HTTP requests
 * - It continues running until you stop it (Ctrl+C)
 * - All routes defined above become available
 */
app.listen(PORT, () => {
  console.log('');
  console.log('╔════════════════════════════════════════════════════════╗');
  console.log('║        Express Server Started Successfully!            ║');
  console.log('╚════════════════════════════════════════════════════════╝');
  console.log('');
  console.log(`📍 Server is running at: http://localhost:${PORT}`);
  console.log('');
  console.log('Available Routes:');
  console.log('  GET  http://localhost:' + PORT + '/');
  console.log('  GET  http://localhost:' + PORT + '/about');
  console.log('  GET  http://localhost:' + PORT + '/api/data');
  console.log('  GET  http://localhost:' + PORT + '/api/time');
  console.log('  POST http://localhost:' + PORT + '/api/echo');
  console.log('  GET  http://localhost:' + PORT + '/api/users/:id (try /1, /2, etc)');
  console.log('  GET  http://localhost:' + PORT + '/search?q=search_term');
  console.log('');
  console.log('Press Ctrl+C to stop the server');
  console.log('');
});

// ============================================================================
// EXPLANATION OF KEY CONCEPTS
// ============================================================================

/**
 * HTTP METHODS:
 * - GET: Retrieve data from server (should not modify data)
 * - POST: Submit data to server (typically creates new data)
 * - PUT: Update existing data on server
 * - DELETE: Remove data from server
 *
 * ROUTE PARAMETERS vs QUERY PARAMETERS:
 * - Route parameters: /users/123 - used for identifying specific resources
 * - Query parameters: /users?age=30 - used for filtering/searching
 *
 * MIDDLEWARE:
 * - Code that runs during request-response cycle
 * - Can inspect, modify, or intercept requests
 * - Must call next() to pass to next middleware
 *
 * RESPONSE METHODS:
 * - res.send(data) - send text/HTML
 * - res.json(data) - send JSON
 * - res.sendFile(path) - send a file
 * - res.status(code) - set HTTP status code
 *
 * STATUS CODES:
 * - 200: OK (success)
 * - 201: Created
 * - 400: Bad Request
 * - 404: Not Found
 * - 500: Server Error
 */
