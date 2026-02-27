/* ========================================================================
   LESSON 15: REQUEST & RESPONSE HANDLING - Deep Dive

   This comprehensive server demonstrates:
   - Different request content types (JSON, form data, plaintext)
   - Different response types (JSON, HTML, files, redirects)
   - Request inspection (headers, query, params, body, method)
   - Response status codes (200, 201, 400, 404, 500, 302)
   - Express middleware for parsing different content types
   - Header manipulation and CORS basics
   ======================================================================== */

const express = require('express');
const path = require('path');

// Initialize Express application
const app = express();
const PORT = 3000;

// ========================================================================
// MIDDLEWARE - Body Parsing Configuration
// ========================================================================
// Middleware processes incoming requests before they reach route handlers.
// These parsers convert different content types into usable data.

// Parse JSON content type (application/json)
// When a client sends Content-Type: application/json, this middleware
// converts the raw stream into req.body as a JavaScript object
app.use(express.json());

// Parse form-urlencoded content type (application/x-www-form-urlencoded)
// HTML forms by default send data as application/x-www-form-urlencoded
// This middleware parses that format into req.body
// extended: true allows parsing of rich objects and arrays
app.use(express.urlencoded({ extended: true }));

// Parse plain text content type (text/plain)
// Some clients might send raw text data
app.use(express.text());

// Serve static files from the public directory
// This allows serving HTML, CSS, JavaScript, and other assets
app.use(express.static(path.join(__dirname, 'public')));

// ========================================================================
// CUSTOM MIDDLEWARE - Request Logging
// ========================================================================
// Middleware that runs for EVERY request to log details
// This demonstrates how to inspect requests before they reach handlers
app.use((req, res, next) => {
  console.log('\n--- Incoming Request ---');
  console.log(`Method: ${req.method}`);
  console.log(`URL: ${req.url}`);
  console.log(`Path: ${req.path}`);
  console.log(`Content-Type: ${req.get('content-type') || 'not specified'}`);
  console.log(`User-Agent: ${req.get('user-agent') || 'not specified'}`);

  // Call next() to pass control to the next middleware/route handler
  next();
});

// ========================================================================
// ROUTE 1: GET /api/echo-headers
// ========================================================================
// Demonstrates: Reading request headers, returning JSON response
// Purpose: Shows how to inspect and echo back request headers
// HTTP: GET request with no body
// Response: JSON object containing all request headers
app.get('/api/echo-headers', (req, res) => {
  console.log('Echo Headers Route Handler');

  // Access request headers object
  const headers = req.headers;
  console.log('Headers received:', headers);

  // Create response object
  const response = {
    message: 'This is your request headers echoed back',
    headersReceived: headers,
    method: req.method,
    url: req.originalUrl,
    timestamp: new Date().toISOString()
  };

  // Send JSON response with 200 OK status (default)
  // res.json() automatically:
  // - Sets Content-Type: application/json
  // - Converts object to JSON string
  // - Sends 200 status code (if not specified)
  res.json(response);
});

// ========================================================================
// ROUTE 2: POST /api/parse-json
// ========================================================================
// Demonstrates: Receiving JSON, validating it, returning JSON response
// Purpose: Shows JSON request/response pattern
// HTTP: POST request with JSON body
// Input Content-Type: application/json
// Response: JSON with confirmation and echoed data
app.post('/api/parse-json', (req, res) => {
  console.log('Parse JSON Route Handler');

  // req.body is populated by express.json() middleware
  // Contains the parsed JSON object
  const body = req.body;
  console.log('JSON body received:', body);

  // Validate that we received data
  if (!body || Object.keys(body).length === 0) {
    // Return 400 Bad Request when data is missing or invalid
    // 400 indicates client error (bad request from client)
    return res.status(400).json({
      error: 'Bad Request',
      message: 'No JSON data received. Please send data in JSON format.',
      example: { name: 'John', age: 30 }
    });
  }

  // Process the received data
  const response = {
    status: 'success',
    message: 'JSON data received and processed',
    dataReceived: body,
    dataType: typeof body,
    keysCount: Object.keys(body).length,
    timestamp: new Date().toISOString()
  };

  // Send success response with 200 OK status
  res.status(200).json(response);
});

// ========================================================================
// ROUTE 3: POST /api/parse-form
// ========================================================================
// Demonstrates: Receiving form data, parsing form-urlencoded
// Purpose: Shows how HTML forms send data (default method)
// HTTP: POST request with form-urlencoded body
// Input Content-Type: application/x-www-form-urlencoded
// Response: JSON with form data extracted
app.post('/api/parse-form', (req, res) => {
  console.log('Parse Form Route Handler');

  // req.body is populated by express.urlencoded() middleware
  // When a form is submitted, browsers send data as form-urlencoded
  const formData = req.body;
  console.log('Form data received:', formData);

  // Validate required fields
  if (!formData.username) {
    // Return 400 Bad Request for missing required field
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Username field is required',
      receivedData: formData
    });
  }

  // Process form data
  const response = {
    status: 'success',
    message: 'Form data received and processed',
    formData: formData,
    username: formData.username,
    email: formData.email || 'not provided',
    timestamp: new Date().toISOString()
  };

  // Send success response
  res.status(200).json(response);
});

// ========================================================================
// ROUTE 4: POST /api/parse-text
// ========================================================================
// Demonstrates: Receiving plain text, handling text/plain content type
// Purpose: Shows how to handle raw text input
// HTTP: POST request with plain text body
// Input Content-Type: text/plain
// Response: JSON confirmation with text received
app.post('/api/parse-text', (req, res) => {
  console.log('Parse Text Route Handler');

  // req.body is populated by express.text() middleware
  // Contains the raw text string
  const textData = req.body;
  console.log('Text data received:', textData);

  // Validate text was received
  if (!textData || textData.trim().length === 0) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'No text data received'
    });
  }

  // Process text data
  const response = {
    status: 'success',
    message: 'Text data received',
    textLength: textData.length,
    textReceived: textData,
    wordCount: textData.trim().split(/\s+/).length,
    timestamp: new Date().toISOString()
  };

  res.status(200).json(response);
});

// ========================================================================
// ROUTE 5: GET /api/query-params
// ========================================================================
// Demonstrates: Reading query parameters from URL
// Purpose: Shows how to extract ?key=value parameters from URL
// HTTP: GET request with query string (e.g., ?name=John&age=30)
// Response: JSON with extracted query parameters
app.get('/api/query-params', (req, res) => {
  console.log('Query Parameters Route Handler');

  // req.query contains parsed query string parameters
  // URL: /api/query-params?name=John&age=30
  // req.query = { name: 'John', age: '30' } (note: values are strings)
  const query = req.query;
  console.log('Query parameters:', query);

  // Extract specific query parameters
  const name = query.name;
  const age = query.age;

  // Validate required parameters
  if (!name) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'name query parameter is required',
      example: '/api/query-params?name=John&age=30'
    });
  }

  // Process query parameters
  const response = {
    status: 'success',
    message: 'Query parameters received',
    queriesReceived: query,
    name: name,
    age: age,
    ageAsNumber: age ? parseInt(age) : null,
    timestamp: new Date().toISOString()
  };

  res.status(200).json(response);
});

// ========================================================================
// ROUTE 6: GET /api/user/:id/:action
// ========================================================================
// Demonstrates: Reading route parameters
// Purpose: Shows how to extract dynamic segments from URL path
// HTTP: GET request with path parameters (e.g., /api/user/123/details)
// Response: JSON with extracted route parameters
app.get('/api/user/:id/:action', (req, res) => {
  console.log('User Route Handler with Route Parameters');

  // req.params contains values extracted from route pattern
  // Route: /api/user/:id/:action
  // URL: /api/user/123/details
  // req.params = { id: '123', action: 'details' }
  const params = req.params;
  console.log('Route parameters:', params);

  // Extract and process params
  const userId = params.id;
  const action = params.action;

  // Validate route parameters
  if (!userId || !action) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'Both id and action parameters are required',
      example: '/api/user/123/details'
    });
  }

  // Simulate different actions
  let userData = null;

  if (action === 'details') {
    userData = {
      id: userId,
      name: `User ${userId}`,
      email: `user${userId}@example.com`,
      status: 'active'
    };
  } else if (action === 'posts') {
    userData = {
      id: userId,
      posts: [
        { id: 1, title: 'First Post' },
        { id: 2, title: 'Second Post' }
      ]
    };
  } else {
    return res.status(400).json({
      error: 'Invalid action',
      message: `Action '${action}' not supported`,
      validActions: ['details', 'posts']
    });
  }

  const response = {
    status: 'success',
    message: `Retrieved user ${action}`,
    params: params,
    data: userData,
    timestamp: new Date().toISOString()
  };

  res.json(response);
});

// ========================================================================
// ROUTE 7: POST /api/create-resource
// ========================================================================
// Demonstrates: Creating a resource, returning 201 Created status
// Purpose: Shows POST method for resource creation with proper status code
// HTTP: POST request with JSON body
// Response: 201 Created with location header and created resource
app.post('/api/create-resource', (req, res) => {
  console.log('Create Resource Route Handler');

  const data = req.body;
  console.log('Create request received:', data);

  // Validate required fields
  if (!data.name) {
    return res.status(400).json({
      error: 'Bad Request',
      message: 'name field is required'
    });
  }

  // Simulate resource creation (in real app, would save to database)
  const newResource = {
    id: Math.floor(Math.random() * 10000),
    name: data.name,
    description: data.description || '',
    createdAt: new Date().toISOString()
  };

  console.log('Resource created:', newResource);

  // Return 201 Created status (indicates successful resource creation)
  // Set Location header to point to the newly created resource
  return res
    .status(201)
    .set('Location', `/api/resource/${newResource.id}`)
    .json({
      status: 'created',
      message: 'Resource created successfully',
      resource: newResource,
      timestamp: new Date().toISOString()
    });
});

// ========================================================================
// ROUTE 8: GET /api/resource/:id
// ========================================================================
// Demonstrates: Returning 404 Not Found for missing resources
// Purpose: Shows proper error handling with appropriate status codes
// HTTP: GET request for specific resource
// Response: 404 if not found, or 200 with resource if found
app.get('/api/resource/:id', (req, res) => {
  console.log('Get Resource Route Handler');

  const resourceId = req.params.id;
  console.log(`Attempting to retrieve resource: ${resourceId}`);

  // Simulate resource lookup (normally would query database)
  // Return 404 if resource doesn't exist
  const validIds = ['1', '2', '3', '100', '200'];

  if (!validIds.includes(resourceId)) {
    return res.status(404).json({
      error: 'Not Found',
      message: `Resource with id '${resourceId}' does not exist`,
      validIds: validIds
    });
  }

  // Return 200 OK with resource data
  const resource = {
    id: resourceId,
    name: `Resource ${resourceId}`,
    description: `This is resource number ${resourceId}`,
    createdAt: new Date().toISOString()
  };

  res.status(200).json({
    status: 'success',
    resource: resource
  });
});

// ========================================================================
// ROUTE 9: POST /api/validate-data
// ========================================================================
// Demonstrates: Server-side validation, returning 400 on validation error
// Purpose: Shows how to handle various validation scenarios
// HTTP: POST request with data to validate
// Response: 400 for validation errors, 200 if valid
app.post('/api/validate-data', (req, res) => {
  console.log('Validate Data Route Handler');

  const data = req.body;
  console.log('Data to validate:', data);

  // Perform validation checks
  const errors = [];

  if (!data.email) {
    errors.push('email is required');
  } else if (!data.email.includes('@')) {
    errors.push('email must be a valid email format');
  }

  if (!data.age) {
    errors.push('age is required');
  } else if (parseInt(data.age) < 18) {
    errors.push('age must be 18 or older');
  }

  if (!data.password) {
    errors.push('password is required');
  } else if (data.password.length < 8) {
    errors.push('password must be at least 8 characters long');
  }

  // Return 400 if validation fails
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation Failed',
      message: 'Data validation failed',
      errors: errors,
      receivedData: data
    });
  }

  // Return 200 if validation passes
  res.status(200).json({
    status: 'success',
    message: 'All validation checks passed',
    validatedData: data
  });
});

// ========================================================================
// ROUTE 10: GET /api/download-sample
// ========================================================================
// Demonstrates: Sending file for download, custom headers
// Purpose: Shows how to send files with appropriate content type
// HTTP: GET request
// Response: File as attachment with Content-Disposition header
app.get('/api/download-sample', (req, res) => {
  console.log('Download Sample Route Handler');

  // Create a sample data file path
  const filePath = path.join(__dirname, 'public', 'sample-data.json');

  // First check if file exists
  const fs = require('fs');
  if (!fs.existsSync(filePath)) {
    // Create sample file if it doesn't exist
    const sampleData = {
      lesson: 'HTTP Request & Response Handling',
      data: [
        { id: 1, name: 'Item 1', value: 100 },
        { id: 2, name: 'Item 2', value: 200 },
        { id: 3, name: 'Item 3', value: 300 }
      ],
      exportedAt: new Date().toISOString()
    };

    fs.writeFileSync(filePath, JSON.stringify(sampleData, null, 2));
    console.log('Sample file created');
  }

  // Set response headers for file download
  // Content-Disposition tells browser to download instead of display
  res.set({
    'Content-Type': 'application/json',
    'Content-Disposition': 'attachment; filename="sample-data.json"'
  });

  // Send file as response
  // Note: sendFile handles closing the response automatically
  res.sendFile(filePath);
});

// ========================================================================
// ROUTE 11: GET /api/redirect-example
// ========================================================================
// Demonstrates: Redirects with 302 status code
// Purpose: Shows how to redirect client to different URL
// HTTP: GET request
// Response: 302 Found with Location header (automatic redirect)
app.get('/api/redirect-example', (req, res) => {
  console.log('Redirect Route Handler');

  // Send 302 Found redirect to another endpoint
  // res.redirect() automatically:
  // - Sets status code 302
  // - Sets Location header
  // - Returns empty body
  // Browser automatically follows redirect
  console.log('Redirecting client to /api/echo-headers');
  res.redirect('/api/echo-headers');
});

// ========================================================================
// ROUTE 12: GET /api/set-headers-example
// ========================================================================
// Demonstrates: Setting custom response headers
// Purpose: Shows how to control response headers
// HTTP: GET request
// Response: JSON with custom headers set
app.get('/api/set-headers-example', (req, res) => {
  console.log('Set Headers Example Route Handler');

  // Use res.set() to define custom headers
  // Can be called multiple times or with object
  res.set({
    'X-Custom-Header': 'This is a custom header',
    'X-Lesson': 'Lesson 15: Request & Response Handling',
    'X-Timestamp': new Date().toISOString(),
    'Cache-Control': 'no-cache'
  });

  console.log('Custom headers set in response');

  const response = {
    message: 'Check response headers - custom headers have been set',
    headers: {
      'X-Custom-Header': 'This is a custom header',
      'X-Lesson': 'Lesson 15: Request & Response Handling',
      'X-Timestamp': new Date().toISOString(),
      'Cache-Control': 'no-cache'
    }
  };

  res.json(response);
});

// ========================================================================
// ROUTE 13: GET /api/html-response
// ========================================================================
// Demonstrates: Returning HTML response (not JSON)
// Purpose: Shows how to send HTML content as response
// HTTP: GET request
// Response: HTML string with proper content-type
app.get('/api/html-response', (req, res) => {
  console.log('HTML Response Route Handler');

  // Set content type to HTML
  res.type('html');

  // Send HTML string
  // res.send() automatically sets appropriate content-type
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>API HTML Response</title>
        <style>
          body { font-family: Arial; margin: 20px; }
          .box { border: 1px solid #ccc; padding: 15px; }
        </style>
      </head>
      <body>
        <h1>This is an HTML Response from the API</h1>
        <div class="box">
          <p>This route returns HTML instead of JSON.</p>
          <p>Server can send different content types based on requirements.</p>
          <p>Timestamp: ${new Date().toISOString()}</p>
        </div>
      </body>
    </html>
  `;

  res.send(html);
});

// ========================================================================
// ROUTE 14: GET /api/text-response
// ========================================================================
// Demonstrates: Returning plain text response
// Purpose: Shows how to send plain text (not JSON, not HTML)
// HTTP: GET request
// Response: Plain text string
app.get('/api/text-response', (req, res) => {
  console.log('Text Response Route Handler');

  // Set content type to text/plain
  res.type('text/plain');

  // Send plain text string
  const text = `
This is a plain text response from the API.

The server can return different content types:
1. application/json (res.json())
2. text/html (res.type('html'); res.send())
3. text/plain (res.type('text/plain'); res.send())
4. application/octet-stream (res.sendFile())

Current time: ${new Date().toISOString()}
  `.trim();

  res.send(text);
});

// ========================================================================
// ROUTE 15: POST /api/complete-flow
// ========================================================================
// Demonstrates: Complete request/response flow with all features
// Purpose: Shows inspection of complete request and building response
// HTTP: POST request with JSON body and query parameters
// Example: POST /api/complete-flow?timestamp=true with { name: 'John' }
// Response: JSON with complete request/response details
app.post('/api/complete-flow', (req, res) => {
  console.log('Complete Flow Route Handler');
  console.log('=== Complete Request Inspection ===');

  // Inspect all aspects of the request
  console.log('Method:', req.method);
  console.log('URL:', req.originalUrl);
  console.log('Path:', req.path);
  console.log('Headers:', req.headers);
  console.log('Query:', req.query);
  console.log('Body:', req.body);
  console.log('IP Address:', req.ip);
  console.log('=== End Request Inspection ===');

  // Build comprehensive response
  const response = {
    message: 'Complete request/response flow demonstrated',
    requestInfo: {
      method: req.method,
      url: req.originalUrl,
      path: req.path,
      headers: {
        contentType: req.get('content-type'),
        userAgent: req.get('user-agent'),
        host: req.get('host')
      },
      query: req.query,
      body: req.body,
      ip: req.ip
    },
    responseInfo: {
      status: 200,
      statusMessage: 'OK',
      contentType: 'application/json',
      timestamp: new Date().toISOString()
    }
  };

  // Send response with explicit status code and JSON
  // res.status(code).json(data) is common pattern
  res.status(200).json(response);
});

// ========================================================================
// ERROR HANDLING - Route Not Found (404)
// ========================================================================
// This middleware catches all requests that don't match a route above
// Must be defined AFTER all other routes
// Demonstrates: 404 Not Found response
app.use((req, res) => {
  console.log(`404 Error: Route not found - ${req.method} ${req.url}`);

  // Return 404 Not Found for unmatched routes
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.url} does not exist`,
    availableRoutes: [
      'GET /api/echo-headers',
      'POST /api/parse-json',
      'POST /api/parse-form',
      'POST /api/parse-text',
      'GET /api/query-params?name=value',
      'GET /api/user/:id/:action',
      'POST /api/create-resource',
      'GET /api/resource/:id',
      'POST /api/validate-data',
      'GET /api/download-sample',
      'GET /api/redirect-example',
      'GET /api/set-headers-example',
      'GET /api/html-response',
      'GET /api/text-response',
      'POST /api/complete-flow'
    ]
  });
});

// ========================================================================
// ERROR HANDLING - Server Errors (500)
// ========================================================================
// Global error handler for any unexpected errors
// Must be defined AFTER all routes and other middleware
app.use((err, req, res, next) => {
  console.error('Server Error:', err);

  // Return 500 Internal Server Error
  res.status(500).json({
    error: 'Internal Server Error',
    message: 'An unexpected error occurred on the server',
    details: process.env.NODE_ENV === 'development' ? err.message : undefined,
    timestamp: new Date().toISOString()
  });
});

// ========================================================================
// START SERVER
// ========================================================================
app.listen(PORT, () => {
  console.log('\n========================================');
  console.log('LESSON 15: REQUEST & RESPONSE HANDLING');
  console.log('========================================');
  console.log(`Server running at http://localhost:${PORT}`);
  console.log('\nKey Learning Points:');
  console.log('1. Understanding HTTP methods (GET, POST)');
  console.log('2. Parsing different content types');
  console.log('3. Extracting request data (headers, params, query, body)');
  console.log('4. Returning different response types');
  console.log('5. Setting appropriate HTTP status codes');
  console.log('6. Custom headers and redirects');
  console.log('\nAPI Routes:');
  console.log('- GET /api/echo-headers         → Echo back request headers');
  console.log('- POST /api/parse-json          → Parse JSON request body');
  console.log('- POST /api/parse-form          → Parse form-urlencoded data');
  console.log('- POST /api/parse-text          → Parse plain text');
  console.log('- GET /api/query-params?...     → Extract query parameters');
  console.log('- GET /api/user/:id/:action     → Extract route parameters');
  console.log('- POST /api/create-resource     → Return 201 Created status');
  console.log('- GET /api/resource/:id         → Return 404 errors');
  console.log('- POST /api/validate-data       → Validate and error handling');
  console.log('- GET /api/download-sample      → Send file download');
  console.log('- GET /api/redirect-example     → Redirect with 302');
  console.log('- GET /api/set-headers-example  → Set custom headers');
  console.log('- GET /api/html-response        → Send HTML response');
  console.log('- GET /api/text-response        → Send plain text response');
  console.log('- POST /api/complete-flow       → Full request/response flow');
  console.log('\nTest at: http://localhost:' + PORT);
  console.log('========================================\n');
});

// ========================================================================
// MODULE EXPORTS - For testing purposes
// ========================================================================
module.exports = app;
