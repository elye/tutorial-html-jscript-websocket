/**
 * LESSON 16: Express Middleware & Error Handling
 *
 * KEY CONCEPT: MIDDLEWARE ORDER IS ABSOLUTELY CRITICAL!
 *
 * Middleware Order Rules:
 * 1. Built-in parsers first (express.json(), express.urlencoded())
 * 2. Custom middleware that should run for ALL routes
 * 3. Middleware for specific routes
 * 4. Routes/endpoints
 * 5. Error handling middleware MUST be LAST (after all other middleware and routes)
 *
 * WHY ORDER MATTERS:
 * - If error handler is not last, errors won't reach it
 * - If routes come before middleware, requests skip the middleware
 * - If parsers come late, routes won't have access to parsed data
 *
 * ERROR HANDLER SIGNATURE (Critical!):
 * - Must have exactly 4 parameters: (err, req, res, next)
 * - Express only recognizes it as error handler if it has 4 params
 * - Must be after all other middleware/routes
 */

import express from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import loggerMiddleware from './middleware/logger.js';
import authCheckMiddleware from './middleware/authCheck.js';
import validatorMiddleware from './middleware/validator.js';
import errorHandlerMiddleware from './middleware/errorHandler.js';

// Get directory name for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// ==============================================================================
// STEP 1: EXPRESS BUILT-IN MIDDLEWARE (Must be FIRST)
// ==============================================================================
// These parsers MUST come before custom middleware so that req.body is populated
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ==============================================================================
// STEP 2: GLOBAL CUSTOM MIDDLEWARE (Applied to ALL routes)
// ==============================================================================
// Logger middleware runs for every request - demonstrates basic middleware pattern
app.use(loggerMiddleware);

// ==============================================================================
// STEP 3: STATIC FILES
// ==============================================================================
app.use(express.static('public'));

// ==============================================================================
// STEP 4: SPECIFIC ROUTES WITH DIFFERENT MIDDLEWARE CONFIGURATIONS
// ==============================================================================

/**
 * ROUTE 1: Public route - no authentication required
 * Demonstrates: Simple route without special middleware
 */
app.get('/api/public', (req, res) => {
  res.json({
    message: 'This is a public endpoint',
    timestamp: new Date().toISOString(),
    note: 'No authentication required!'
  });
});

/**
 * ROUTE 2: Protected route - requires authentication
 * Demonstrates: Middleware on specific route
 * Middleware order on this route: authCheckMiddleware -> route handler -> error handler
 */
app.get('/api/protected', authCheckMiddleware, (req, res) => {
  res.json({
    message: 'This is a protected endpoint',
    timestamp: new Date().toISOString(),
    authInfo: req.authInfo,
    note: 'Only accessible with valid token!'
  });
});

/**
 * ROUTE 3: Validated POST route - requires both authentication and validation
 * Demonstrates: Multiple middleware on a single route
 * CRITICAL: Middleware is applied LEFT to RIGHT
 * Order: authCheckMiddleware -> validatorMiddleware -> route handler
 *
 * Why this order matters:
 * 1. Check authentication first (save time if not authenticated)
 * 2. Then validate data (only validate if authenticated)
 * 3. Then process the request
 */
app.post('/api/users', authCheckMiddleware, validatorMiddleware, (req, res) => {
  // By the time we reach here, we know:
  // - User is authenticated (from authCheckMiddleware)
  // - Data is valid (from validatorMiddleware)

  res.status(201).json({
    message: 'User created successfully',
    userData: {
      name: req.body.name,
      email: req.body.email
    },
    createdAt: new Date().toISOString()
  });
});

/**
 * ROUTE 4: Test validation errors
 * Demonstrates: Intentional validation error to test error handler
 */
app.post('/api/profile', validatorMiddleware, (req, res) => {
  res.json({
    message: 'Profile updated',
    profile: req.body
  });
});

/**
 * ROUTE 5: Middleware demonstration route
 * Shows how middleware can modify request object
 */
app.get('/api/middleware-test', (req, res, next) => {
  // Create custom middleware inline
  req.testData = {
    timestamp: new Date().toISOString(),
    middlewareExecuted: true
  };
  next(); // Pass control to next middleware/handler
}, (req, res) => {
  // This is the route handler (also middleware!)
  res.json({
    message: 'Middleware can add data to request',
    testData: req.testData
  });
});

/**
 * ROUTE 6: Demonstrate middleware stack
 * Multiple inline middleware to show the chain
 */
app.post('/api/middleware-chain',
  // MIDDLEWARE 1: Parse and validate content type
  (req, res, next) => {
    const contentType = req.get('content-type');
    if (contentType && contentType.includes('application/json')) {
      next();
    } else {
      const error = new Error('Invalid Content-Type. Must be application/json');
      error.status = 400;
      next(error); // IMPORTANT: Pass error to error handler with next(error)
    }
  },

  // MIDDLEWARE 2: Check request body exists
  (req, res, next) => {
    if (!req.body || Object.keys(req.body).length === 0) {
      const error = new Error('Request body is required');
      error.status = 400;
      next(error);
    } else {
      next();
    }
  },

  // MIDDLEWARE 3: Add metadata
  (req, res, next) => {
    req.processedAt = new Date().toISOString();
    next();
  },

  // ROUTE HANDLER
  (req, res) => {
    res.json({
      message: 'Successfully processed through middleware chain',
      body: req.body,
      processedAt: req.processedAt
    });
  }
);

/**
 * ROUTE 7: Intentional error for testing error handler
 * Demonstrates: How errors flow through next(error)
 */
app.get('/api/trigger-error', (req, res, next) => {
  try {
    // Simulate an error (e.g., database failure)
    throw new Error('Database connection failed');
  } catch (error) {
    error.status = 500;
    next(error); // Pass error to error handler middleware
  }
});

/**
 * ROUTE 8: Async error handling
 * Demonstrates: Error handling in async route handlers
 */
app.get('/api/async-error', async (req, res, next) => {
  try {
    // Simulate async operation
    await new Promise((_, reject) => {
      setTimeout(() => {
        reject(new Error('Async operation failed: Timeout'));
      }, 100);
    });

    res.json({ message: 'Success' });
  } catch (error) {
    error.status = 500;
    next(error); // Critical: catch async errors and pass to error handler
  }
});

/**
 * ROUTE 9: Test authentication error
 * Even without authCheckMiddleware, trying to get auth info should fail gracefully
 */
app.get('/api/check-auth', (req, res) => {
  const hasAuth = req.get('authorization');

  res.json({
    authenticated: !!hasAuth,
    authHeader: hasAuth ? 'Present' : 'Missing',
    message: 'Use header: Authorization: Bearer YOUR_TOKEN'
  });
});

/**
 * ROUTE 10: Custom error with status code
 * Demonstrates: Creating errors with custom status codes
 */
app.get('/api/custom-error', (req, res, next) => {
  const error = new Error('Custom error message');
  error.status = 403; // Forbidden
  error.details = {
    reason: 'Permission denied',
    resource: 'sensitive-data'
  };
  next(error);
});

// ==============================================================================
// STEP 5: 404 HANDLER (Routes that don't match)
// ==============================================================================
// This catches all requests that didn't match any route
app.use((req, res, next) => {
  const error = new Error(`Route not found: ${req.method} ${req.path}`);
  error.status = 404;
  next(error); // Pass to error handler
});

// ==============================================================================
// STEP 6: ERROR HANDLING MIDDLEWARE (MUST BE LAST!)
// ==============================================================================
// CRITICAL RULES:
// 1. Must have exactly 4 parameters (err, req, res, next) - Express checks parameter count!
// 2. Must be registered AFTER all other middleware and routes
// 3. Only called when next(error) is called with an argument
// 4. If you don't call next(error) or have try-catch errors won't reach here
//
// Why it's called "Error Handling Middleware":
// - Regular middleware: (req, res, next)
// - Error middleware:   (err, req, res, next) <- 4 parameters!
// - Express checks arity (parameter count) to identify error handlers
//
// Flow:
// 1. Synchronous error: throw error; next(error)
// 2. Async error: catch in try-catch, then next(error)
// 3. Error handler catches it and sends response
// 4. Important: Error handler sends response, so no more middleware/routes run

app.use(errorHandlerMiddleware);

// ==============================================================================
// START SERVER
// ==============================================================================
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║           LESSON 16: Express Middleware & Errors              ║
║                    Server Running on ${PORT}                      ║
╚════════════════════════════════════════════════════════════════╝

📚 Middleware Order Recap:
   1. express.json() & parsers        ← FIRST
   2. Custom global middleware        ← For all routes
   3. Static files                    ← Public assets
   4. Specific routes with middleware ← Selective middleware
   5. Routes without middleware       ← Global only
   6. Error handler                   ← LAST!

📌 Test Endpoints:
   GET    /api/public              - No auth required
   GET    /api/protected           - Requires token
   POST   /api/users               - Requires token + valid data
   POST   /api/profile             - Requires valid data
   GET    /api/middleware-test     - Shows middleware effects
   POST   /api/middleware-chain    - Multiple middleware demo
   GET    /api/trigger-error       - Tests error handler
   GET    /api/async-error         - Tests async error handling
   GET    /api/check-auth          - Check auth header
   GET    /api/custom-error        - Custom error demo

🔐 Test with token header:
   Authorization: Bearer test-token-123

📄 Valid POST data:
   { "name": "John", "email": "john@example.com" }

🌐 Open browser to: http://localhost:3000
  `);
});
