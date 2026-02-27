# Middleware & Error Handling Exercises

## Overview

This document contains 4 progressive exercises that will help you master middleware and error handling. Each exercise builds on previous knowledge.

**Difficulty Progression:**
1. Easy - Logging Middleware
2. Medium - Authentication Middleware
3. Medium-Hard - Validation Middleware with Error Handling
4. Hard - Complete Error Handling System with Multiple Layers

---

## Exercise 1: Create a Logging Middleware (Easy)

### Objective

Create a logging middleware that logs information about each incoming request.

### Requirements

Your middleware should:
1. Log the request method (GET, POST, etc.)
2. Log the request URL/path
3. Log the timestamp when the request arrived
4. Log the response status code after the response is sent
5. Log the response time (how long the request took)
6. Use the middleware on all routes

### Starter Code

Create a file: `middleware/logger.js`

```javascript
// TODO: Create the logging middleware here
```

Add to `server.js`:
```javascript
// TODO: Import the logger middleware
// TODO: Register it globally with app.use()
```

### Test Cases

```bash
# Should see logs like:
# [2024-02-26T10:30:45.123Z] GET /api/public - Response: 200 (15ms)
# [2024-02-26T10:30:46.456Z] GET /api/protected - Response: 401 (8ms)

curl http://localhost:3000/api/public
# Check console for logging output
```

---

## Exercise 1: Solution

### middleware/logger.js

```javascript
/**
 * LOGGER MIDDLEWARE
 *
 * Logs information about incoming requests and outgoing responses.
 * Demonstrates:
 * - Basic middleware pattern
 * - Accessing request properties
 * - Timing requests
 * - Listening to response events
 */

function loggerMiddleware(req, res, next) {
  // Record the start time
  const startTime = Date.now();
  const timestamp = new Date().toISOString();

  // Get request information
  const method = req.method;
  const path = req.path;
  const ip = req.ip;

  // Log incoming request
  console.log(`
[${timestamp}] INCOMING REQUEST
  ├─ Method: ${method}
  ├─ Path: ${path}
  ├─ IP: ${ip}
  ├─ Query: ${JSON.stringify(req.query)}
  └─ Has Body: ${!!req.body && Object.keys(req.body).length > 0}
  `);

  // Add metadata to request object
  req.arrivedAt = timestamp;
  req.startTime = startTime;

  // Listen for when response is sent
  res.on('finish', () => {
    const endTime = Date.now();
    const duration = endTime - startTime;

    console.log(`[${timestamp}] RESPONSE SENT
  ├─ Status: ${res.statusCode}
  ├─ Duration: ${duration}ms
  └─ Size: ${res.get('content-length')} bytes
    `);
  });

  // Pass control to next middleware
  next();
}

export default loggerMiddleware;
```

### Updated server.js (imports and usage)

```javascript
import loggerMiddleware from './middleware/logger.js';

// In your app setup:
app.use(express.json());
app.use(loggerMiddleware);  // ← Add this
```

### Expected Output

When you run `curl http://localhost:3000/api/public`:

```
[2024-02-26T10:30:45.123Z] INCOMING REQUEST
  ├─ Method: GET
  ├─ Path: /api/public
  ├─ IP: ::1
  ├─ Query: {}
  └─ Has Body: false

[2024-02-26T10:30:45.138Z] RESPONSE SENT
  ├─ Status: 200
  ├─ Duration: 15ms
  └─ Size: 123 bytes
```

---

## Exercise 2: Create Authentication Middleware (Medium)

### Objective

Create middleware that checks for a valid authentication token in the Authorization header.

### Requirements

Your middleware should:
1. Check if Authorization header exists
2. Verify the header format is "Bearer TOKEN"
3. Validate the token (for this exercise, accept "test-token-123")
4. Pass error to error handler if validation fails
5. Attach user information to `req.user` if validation succeeds
6. Be reusable on multiple routes

### Starter Code

Create a file: `middleware/authCheck.js`

```javascript
// TODO: Create authentication middleware
```

Add to `server.js`:
```javascript
// TODO: Import authCheck middleware
import authCheckMiddleware from './middleware/authCheck.js';

// TODO: Apply to protected routes
app.get('/api/protected', authCheckMiddleware, (req, res) => {
  res.json({
    message: 'This is a protected endpoint',
    user: req.user
  });
});
```

### Test Cases

```bash
# Test 1: No token (should fail with 401)
curl http://localhost:3000/api/protected
# Expected: Error - No authorization token

# Test 2: Invalid format (should fail with 401)
curl -H "Authorization: InvalidFormat" http://localhost:3000/api/protected
# Expected: Error - Invalid token format

# Test 3: Invalid token (should fail with 401)
curl -H "Authorization: Bearer invalid-token" http://localhost:3000/api/protected
# Expected: Error - Invalid token

# Test 4: Valid token (should succeed with 200)
curl -H "Authorization: Bearer test-token-123" http://localhost:3000/api/protected
# Expected: Success with user info
```

---

## Exercise 2: Solution

### middleware/authCheck.js

```javascript
/**
 * AUTHENTICATION MIDDLEWARE
 *
 * Verifies that the request includes a valid authentication token.
 *
 * Demonstrates:
 * - Reading and validating headers
 * - Passing errors with next(error)
 * - Attaching data to request object
 * - Route-specific middleware
 */

function authCheckMiddleware(req, res, next) {
  // Get the Authorization header
  const authHeader = req.get('Authorization');

  // Check if header exists
  if (!authHeader) {
    const error = new Error('No authorization token provided');
    error.status = 401;
    return next(error);  // Stop and pass error to error handler
  }

  // Check if format is "Bearer TOKEN"
  if (!authHeader.startsWith('Bearer ')) {
    const error = new Error('Invalid token format. Expected: "Bearer TOKEN"');
    error.status = 401;
    return next(error);
  }

  // Extract the token part after "Bearer "
  const token = authHeader.slice(7);  // Remove "Bearer "

  // Validate the token
  // In a real app, you would verify with a database or JWT
  const validTokens = ['test-token-123', 'admin-token-456'];

  if (!validTokens.includes(token)) {
    const error = new Error('Invalid or expired token');
    error.status = 401;
    return next(error);
  }

  // Token is valid! Attach user info to request
  // In a real app, you would decode the token and extract user info
  req.user = {
    id: 1,
    email: 'user@example.com',
    role: token === 'admin-token-456' ? 'admin' : 'user'
  };

  // Continue to the route handler
  next();
}

export default authCheckMiddleware;
```

### Updated server.js (imports and usage)

```javascript
import authCheckMiddleware from './middleware/authCheck.js';

// Apply to a protected route
app.get('/api/protected', authCheckMiddleware, (req, res) => {
  res.json({
    message: 'This is a protected endpoint',
    timestamp: new Date().toISOString(),
    authInfo: req.user,
    note: 'Only accessible with valid token!'
  });
});

// Apply to POST route (requires both auth and validation)
app.post('/api/users', authCheckMiddleware, validatorMiddleware, (req, res) => {
  res.status(201).json({
    message: 'User created successfully',
    userData: {
      name: req.body.name,
      email: req.body.email
    },
    createdAt: new Date().toISOString()
  });
});
```

### Expected Output

Test with valid token:
```bash
curl -H "Authorization: Bearer test-token-123" http://localhost:3000/api/protected
```

Response:
```json
{
  "message": "This is a protected endpoint",
  "timestamp": "2024-02-26T10:35:12.456Z",
  "authInfo": {
    "id": 1,
    "email": "user@example.com",
    "role": "user"
  },
  "note": "Only accessible with valid token!"
}
```

---

## Exercise 3: Create Validation Middleware with Error Handling (Medium-Hard)

### Objective

Create middleware that validates POST request data and handles validation errors properly.

### Requirements

Your middleware should:
1. Check that `req.body` exists and is not empty
2. Validate that required fields are present (name, email)
3. Validate field formats (email must contain @)
4. Validate field types (strings should be strings, not numbers)
5. Pass validation errors to error handler with status 400
6. Continue if all validations pass
7. Provide clear error messages

### Starter Code

Create a file: `middleware/validator.js`

```javascript
// TODO: Create validation middleware
```

Add to `server.js`:
```javascript
// TODO: Import validator middleware
import validatorMiddleware from './middleware/validator.js';

// TODO: Apply to POST endpoint
app.post('/api/profile', validatorMiddleware, (req, res) => {
  res.json({
    message: 'Profile updated',
    profile: req.body
  });
});
```

### Test Cases

```bash
# Test 1: No body (should fail)
curl -X POST http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{}'

# Test 2: Missing fields (should fail)
curl -X POST http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'

# Test 3: Invalid email (should fail)
curl -X POST http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "email": "invalid-email"}'

# Test 4: Valid data (should succeed)
curl -X POST http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{"name": "John", "email": "john@example.com"}'
```

---

## Exercise 3: Solution

### middleware/validator.js

```javascript
/**
 * VALIDATION MIDDLEWARE
 *
 * Validates incoming request data before it reaches the route handler.
 *
 * Demonstrates:
 * - Validating request body
 * - Creating descriptive error messages
 * - Passing errors to error handler
 * - Data validation patterns
 */

function validatorMiddleware(req, res, next) {
  // Check if body exists
  if (!req.body || Object.keys(req.body).length === 0) {
    const error = new Error('Request body is required and cannot be empty');
    error.status = 400;
    error.field = 'body';
    return next(error);
  }

  // Extract data from body
  const { name, email } = req.body;

  // Validate required fields exist
  if (!name) {
    const error = new Error('Field "name" is required');
    error.status = 400;
    error.field = 'name';
    return next(error);
  }

  if (!email) {
    const error = new Error('Field "email" is required');
    error.status = 400;
    error.field = 'email';
    return next(error);
  }

  // Validate field types
  if (typeof name !== 'string') {
    const error = new Error('Field "name" must be a string');
    error.status = 400;
    error.field = 'name';
    return next(error);
  }

  if (typeof email !== 'string') {
    const error = new Error('Field "email" must be a string');
    error.status = 400;
    error.field = 'email';
    return next(error);
  }

  // Validate field values
  const trimmedName = name.trim();
  if (trimmedName.length === 0) {
    const error = new Error('Field "name" cannot be empty');
    error.status = 400;
    error.field = 'name';
    return next(error);
  }

  // Validate email format (simple check)
  if (!email.includes('@')) {
    const error = new Error('Field "email" must be a valid email (must contain @)');
    error.status = 400;
    error.field = 'email';
    return next(error);
  }

  // Validate email domain
  const emailParts = email.split('@');
  if (emailParts.length !== 2 || !emailParts[1].includes('.')) {
    const error = new Error('Field "email" must be a valid email format');
    error.status = 400;
    error.field = 'email';
    return next(error);
  }

  // Validate name length
  if (trimmedName.length < 2) {
    const error = new Error('Field "name" must be at least 2 characters');
    error.status = 400;
    error.field = 'name';
    return next(error);
  }

  // All validations passed!
  // Clean up the data
  req.body.name = trimmedName;
  req.body.email = email.toLowerCase();

  // Continue to the route handler
  next();
}

export default validatorMiddleware;
```

### Updated server.js (imports and usage)

```javascript
import validatorMiddleware from './middleware/validator.js';

// Apply to POST endpoint
app.post('/api/profile', validatorMiddleware, (req, res) => {
  res.json({
    message: 'Profile updated successfully',
    profile: req.body,
    updatedAt: new Date().toISOString()
  });
});

// Can also use on multiple routes
app.post('/api/users', authCheckMiddleware, validatorMiddleware, (req, res) => {
  res.status(201).json({
    message: 'User created successfully',
    userData: {
      name: req.body.name,
      email: req.body.email
    },
    createdAt: new Date().toISOString()
  });
});
```

### Updated error handler to show validation errors

```javascript
app.use((err, req, res, next) => {
  const status = err.status || 500;

  // If it's a validation error, include the field
  if (status === 400 && err.field) {
    return res.status(status).json({
      error: err.message,
      field: err.field,
      status: status
    });
  }

  res.status(status).json({
    error: err.message,
    status: status
  });
});
```

### Expected Output

Valid request:
```bash
curl -X POST http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}'
```

Response:
```json
{
  "message": "Profile updated successfully",
  "profile": {
    "name": "John Doe",
    "email": "john@example.com"
  },
  "updatedAt": "2024-02-26T10:40:15.789Z"
}
```

Invalid request:
```bash
curl -X POST http://localhost:3000/api/profile \
  -H "Content-Type: application/json" \
  -d '{"name": "John"}'
```

Response:
```json
{
  "error": "Field \"email\" is required",
  "field": "email",
  "status": 400
}
```

---

## Exercise 4: Build Complete Error Handling System (Hard)

### Objective

Create a comprehensive error handling system with multiple middleware layers that handle different types of errors appropriately.

### Requirements

Your system should:
1. Create a custom AppError class that extends Error
2. Create a 404 handler for undefined routes
3. Create an error validation middleware
4. Create a specific error handler for validation errors
5. Create a general error handler for all other errors
6. Create an asyncHandler wrapper for async routes
7. Demonstrate proper error flow through multiple handlers
8. Test with different types of errors

### Starter Code

Create a file: `middleware/errorHandler.js`

```javascript
// TODO: Create comprehensive error handling system
```

Create a file: `utils/asyncHandler.js`

```javascript
// TODO: Create async handler wrapper
```

Update `server.js` to use the new system:

```javascript
// TODO: Import error handlers and utilities
// TODO: Set up all error handlers correctly
// TODO: Use asyncHandler for any async routes
```

---

## Exercise 4: Solution

### middleware/errorHandler.js

```javascript
/**
 * ERROR HANDLING SYSTEM
 *
 * Provides comprehensive error handling with:
 * - Custom error class
 * - Multiple specialized error handlers
 * - Error logging
 * - Production-safe error responses
 *
 * Demonstrates:
 * - Custom Error class creation
 * - Multiple error handlers
 * - Error logging
 * - Status code handling
 * - Production vs. development error responses
 */

// 1. Custom Error Class
export class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
    this.timestamp = new Date().toISOString();
    this.name = this.constructor.name;
  }
}

// 2. Validation Error Class
export class ValidationError extends AppError {
  constructor(message, field) {
    super(message, 400);
    this.field = field;
    this.name = 'ValidationError';
  }
}

// 3. Authentication Error Class
export class AuthError extends AppError {
  constructor(message) {
    super(message, 401);
    this.name = 'AuthError';
  }
}

// 4. Not Found Error Class
export class NotFoundError extends AppError {
  constructor(message) {
    super(message, 404);
    this.name = 'NotFoundError';
  }
}

// 5. Validation Error Handler
// This error handler catches validation errors
export function validationErrorHandler(err, req, res, next) {
  if (err instanceof ValidationError) {
    return res.status(err.status).json({
      error: {
        type: 'ValidationError',
        message: err.message,
        field: err.field,
        status: err.status,
        timestamp: err.timestamp
      }
    });
  }
  next(err);
}

// 6. Authentication Error Handler
export function authErrorHandler(err, req, res, next) {
  if (err instanceof AuthError) {
    return res.status(err.status).json({
      error: {
        type: 'AuthError',
        message: err.message,
        status: err.status,
        timestamp: err.timestamp
      }
    });
  }
  next(err);
}

// 7. Not Found Error Handler
export function notFoundHandler(err, req, res, next) {
  if (err instanceof NotFoundError) {
    return res.status(err.status).json({
      error: {
        type: 'NotFoundError',
        message: err.message,
        status: err.status,
        timestamp: err.timestamp
      }
    });
  }
  next(err);
}

// 8. Catch-all Error Handler
export function globalErrorHandler(err, req, res, next) {
  // Log the error
  const timestamp = new Date().toISOString();
  console.error(`
[${timestamp}] ERROR
  ├─ Type: ${err.name}
  ├─ Status: ${err.status || 500}
  ├─ Message: ${err.message}
  ├─ Path: ${req.method} ${req.path}
  └─ Stack: ${err.stack}
  `);

  // Get status code
  const status = err.status || 500;

  // In production, don't expose sensitive error details
  const isDevelopment = process.env.NODE_ENV !== 'production';
  const message = isDevelopment ? err.message : 'An error occurred';

  // Send response
  res.status(status).json({
    error: {
      message: message,
      status: status,
      timestamp: timestamp,
      ...(isDevelopment && { details: err.stack })
    }
  });
}

// 9. 404 Route Handler (must be before error handlers)
export function notFoundRouteHandler(req, res, next) {
  const error = new NotFoundError(
    `Cannot ${req.method} ${req.path} - Route not found`
  );
  next(error);
}
```

### utils/asyncHandler.js

```javascript
/**
 * ASYNC HANDLER WRAPPER
 *
 * Wraps async route handlers to automatically catch errors
 * and pass them to the error handler.
 *
 * Without this wrapper, async errors won't be caught by Express.
 *
 * Usage:
 * app.get('/api/users', asyncHandler(async (req, res) => {
 *   const user = await User.findById(req.params.id);
 *   res.json(user);
 * }));
 */

export function asyncHandler(fn) {
  return (req, res, next) => {
    // Execute the async function and catch any errors
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
```

### Updated server.js (Complete Error Handling Setup)

```javascript
import express from 'express';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

// Import middleware
import loggerMiddleware from './middleware/logger.js';
import authCheckMiddleware from './middleware/authCheck.js';
import validatorMiddleware from './middleware/validator.js';
import {
  AppError,
  ValidationError,
  AuthError,
  NotFoundError,
  validationErrorHandler,
  authErrorHandler,
  notFoundHandler,
  globalErrorHandler,
  notFoundRouteHandler
} from './middleware/errorHandler.js';

// Import utilities
import { asyncHandler } from './utils/asyncHandler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const PORT = 3000;

// ========== SETUP: Built-in Middleware ==========
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========== SETUP: Global Custom Middleware ==========
app.use(loggerMiddleware);
app.use(express.static('public'));

// ========== ROUTES ==========

// Public route
app.get('/api/public', (req, res) => {
  res.json({
    message: 'This is a public endpoint',
    timestamp: new Date().toISOString()
  });
});

// Protected route
app.get('/api/protected', authCheckMiddleware, (req, res) => {
  res.json({
    message: 'This is a protected endpoint',
    user: req.user
  });
});

// Validated POST
app.post('/api/users', authCheckMiddleware, validatorMiddleware, (req, res) => {
  res.status(201).json({
    message: 'User created successfully',
    userData: {
      name: req.body.name,
      email: req.body.email
    }
  });
});

// Route with manual error throwing
app.get('/api/custom-error', (req, res, next) => {
  try {
    throw new AppError('Custom error message', 403);
  } catch (error) {
    next(error);
  }
});

// Async route with asyncHandler
app.get('/api/async-error', asyncHandler(async (req, res) => {
  // This error will be automatically caught
  throw new Error('Async operation failed');
}));

// Validation error example
app.get('/api/validation-error', (req, res, next) => {
  const error = new ValidationError('Username is required', 'username');
  next(error);
});

// Auth error example
app.get('/api/auth-error', (req, res, next) => {
  const error = new AuthError('Invalid credentials provided');
  next(error);
});

// Database simulation error
app.get('/api/db-error', asyncHandler(async (req, res) => {
  // Simulate database failure
  throw new AppError('Database connection failed', 500);
}));

// ========== ERROR HANDLERS (MUST BE LAST) ==========

// 404 Handler (before error handlers)
app.use(notFoundRouteHandler);

// Specific Error Handlers (in order)
app.use(validationErrorHandler);
app.use(authErrorHandler);
app.use(notFoundHandler);

// Global Error Handler (last)
app.use(globalErrorHandler);

// ========== START SERVER ==========
app.listen(PORT, () => {
  console.log(`
╔════════════════════════════════════════════════════════════════╗
║     LESSON 16: Complete Error Handling System                 ║
║                  Server Running on ${PORT}                        ║
╚════════════════════════════════════════════════════════════════╝

📚 Error Handling Architecture:
   1. Custom Error Classes (AppError, ValidationError, etc.)
   2. Route-Specific Error Handlers
   3. asyncHandler wrapper for async routes
   4. Multiple specialized error handlers
   5. Global catch-all error handler

📌 Test Endpoints:
   GET  /api/public               - Success
   GET  /api/protected            - Auth required
   POST /api/users                - Auth + Validation required
   GET  /api/custom-error         - Custom AppError
   GET  /api/async-error          - Async error handling
   GET  /api/validation-error     - Validation error
   GET  /api/auth-error           - Auth error
   GET  /api/db-error             - Database error
   GET  /api/undefined-route      - 404 error

🔐 Test with auth header:
   Authorization: Bearer test-token-123
  `);
});
```

### Test Cases for Exercise 4

```bash
# Test 1: Custom AppError
curl http://localhost:3000/api/custom-error
# Output: { error: { type: "AppError", message: "Custom error message", status: 403 } }

# Test 2: Validation Error
curl http://localhost:3000/api/validation-error
# Output: { error: { type: "ValidationError", message: "Username is required", field: "username", status: 400 } }

# Test 3: Auth Error
curl http://localhost:3000/api/auth-error
# Output: { error: { type: "AuthError", message: "Invalid credentials provided", status: 401 } }

# Test 4: Async Error (caught by asyncHandler)
curl http://localhost:3000/api/async-error
# Output: { error: { message: "Async operation failed", status: 500 } }

# Test 5: 404 Not Found
curl http://localhost:3000/api/undefined-route
# Output: { error: { type: "NotFoundError", message: "Cannot GET /api/undefined-route - Route not found", status: 404 } }

# Test 6: Protected route without auth
curl http://localhost:3000/api/protected
# Output: { error: { type: "AuthError", message: "No authorization token provided", status: 401 } }

# Test 7: Protected route with valid auth
curl -H "Authorization: Bearer test-token-123" http://localhost:3000/api/protected
# Output: { message: "This is a protected endpoint", user: { ... } }
```

---

## Exercise Summary

### What You Learned

| Exercise | Key Concepts |
|----------|--------------|
| 1 | Logging middleware, timing requests, response events |
| 2 | Route-specific middleware, token validation, next(error) |
| 3 | Data validation, error messages, field validation |
| 4 | Custom error classes, async error handling, error flow |

### Progressive Difficulty

- **Exercise 1-2**: Foundation concepts (middleware pattern, error passing)
- **Exercise 3**: Data validation (one middleware, multiple validations)
- **Exercise 4**: System design (multiple handlers, error classes, async handling)

### Key Patterns to Remember

```javascript
// Pattern 1: Basic Middleware
function middleware(req, res, next) {
  next();
}

// Pattern 2: Error Middleware
function errorHandler(err, req, res, next) {
  res.status(err.status).json({ error: err.message });
}

// Pattern 3: Passing Errors
app.get('/api/test', (req, res, next) => {
  const error = new Error('Something failed');
  next(error);  // Pass to error handler
});

// Pattern 4: Try-Catch with next()
app.get('/api/test', async (req, res, next) => {
  try {
    await something();
  } catch (error) {
    next(error);
  }
});

// Pattern 5: Async Wrapper
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};
```

### Common Mistakes to Avoid

❌ **Don't:** Forget to call `next()`
```javascript
function middleware(req, res, next) {
  console.log('Something');
  // Missing next()! Request hangs!
}
```

✅ **Do:** Always call `next()` or send response
```javascript
function middleware(req, res, next) {
  console.log('Something');
  next();
}
```

❌ **Don't:** Put error handler in wrong position
```javascript
app.use(errorHandler);  // Too early!
app.get('/api/test', (req, res) => {});  // Errors won't reach handler
```

✅ **Do:** Put error handler last
```javascript
app.get('/api/test', (req, res) => {});
app.use(errorHandler);  // Last!
```

---

## Challenge: Extend the System

Once you've completed all exercises, try these challenges:

1. **Add Request ID Tracking**: Modify the logger to generate unique request IDs and include them in error responses
2. **Add Error Rate Limiting**: Create middleware that returns 429 (Too Many Errors) if too many errors occur in short time
3. **Add Request Timeout**: Create middleware that times out requests after 30 seconds
4. **Add CORS Middleware**: Add proper CORS handling with error middleware
5. **Add Rate Limiting**: Add rate limiting with custom error classes

---

**Congratulations! You now understand Express middleware and error handling completely!**
