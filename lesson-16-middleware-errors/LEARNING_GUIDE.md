# Middleware & Error Handling - Deep Learning Guide

## Table of Contents

1. [What is Middleware?](#1-what-is-middleware)
2. [Middleware Order and Execution Flow](#2-middleware-order-and-execution-flow)
3. [Creating Custom Middleware](#3-creating-custom-middleware)
4. [Built-in Middleware](#4-built-in-middleware)
5. [Error Handling Middleware (Critical)](#5-error-handling-middleware-critical)
6. [Try-Catch Patterns for Async Code](#6-try-catch-patterns-for-async-code)
7. [Error Propagation and Flow](#7-error-propagation-and-flow)
8. [Production Error Handling](#8-production-error-handling)

---

## 1. What is Middleware?

### Definition

**Middleware** is a function that has access to the request object (`req`), the response object (`res`), and the next middleware function in the request/response cycle.

The next middleware function is commonly denoted by a variable named `next`.

### The Basic Function Signature

```javascript
function middleware(req, res, next) {
  // Do something with req or res
  // Call next() to pass control
  next();
}
```

### How Middleware Works Step-by-Step

```javascript
// Step 1: Define middleware
function logTime(req, res, next) {
  console.log('Time:', new Date());
  next();  // Pass control to next middleware/route
}

// Step 2: Register middleware
app.use(logTime);

// Step 3: When request comes in:
// Request arrives
//      ↓
// logTime middleware executes
//      ↓
// next() is called
//      ↓
// Route handler executes
//      ↓
// Response is sent
```

### Why Middleware?

Middleware allows you to:

1. **Execute code** - Run code before route handlers
2. **Modify req/res** - Add properties or modify data
3. **End the request** - Send a response early (skip rest of chain)
4. **Pass control** - Use `next()` to continue to next middleware
5. **Handle errors** - Use special error middleware to catch problems

### Concrete Example

```javascript
// Before middleware: Every route handler repeats the same code
app.get('/api/users', (req, res) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] GET /api/users`);
  res.json({ users: [] });
});

app.get('/api/posts', (req, res) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] GET /api/posts`);
  res.json({ posts: [] });
});

// After middleware: Code duplication eliminated
function logger(req, res, next) {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
}

app.use(logger);  // Applies to ALL routes!

app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.get('/api/posts', (req, res) => {
  res.json({ posts: [] });
});
```

---

## 2. Middleware Order and Execution Flow

### Why Order is Critical

**The request flows down the middleware stack from top to bottom.** If middleware is registered after a route, requests for that route will never see the middleware.

### The Correct Order

```
REQUEST ARRIVES
    ⬇
1. [BUILT-IN PARSERS] express.json(), express.urlencoded()
    ⬇
2. [GLOBAL MIDDLEWARE] Logger, cors, etc.
    ⬇
3. [STATIC FILES] express.static()
    ⬇
4. [ROUTE HANDLERS] GET /api/users, POST /api/posts, etc.
    ⬇
5. [404 HANDLER] For unmatched routes
    ⬇
6. [ERROR HANDLER] For errors (MUST BE LAST!)
    ⬇
RESPONSE SENT (or error is handled)
```

### Visual Example: What NOT To Do

```javascript
// ❌ WRONG ORDER!
app.get('/api/users', (req, res) => {
  res.json({ body: req.body });  // req.body might be undefined!
});

app.use(express.json());  // Too late! Route came first
```

When a request comes in:
```
Request arrives with JSON body
    ⬇
Route handler runs FIRST
    ⬇
req.body is still undefined (parser hasn't run)
    ⬇
express.json() middleware would run next (too late!)
```

### Visual Example: Correct Order

```javascript
// ✅ CORRECT ORDER!
app.use(express.json());  // Parsers first

app.get('/api/users', (req, res) => {
  res.json({ body: req.body });  // req.body is populated
});
```

When a request comes in:
```
Request arrives with JSON body
    ⬇
express.json() middleware runs FIRST
    ⬇
req.body is parsed and populated
    ⬇
Route handler runs
    ⬇
req.body is now available
    ⬇
Response is sent
```

### Complete Example with All Layers

```javascript
import express from 'express';

const app = express();

// ========== LAYER 1: BUILT-IN PARSERS ==========
// These run first and must be first
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ========== LAYER 2: GLOBAL CUSTOM MIDDLEWARE ==========
// These run for all routes

function loggerMiddleware(req, res, next) {
  console.log(`${req.method} ${req.path}`);
  next();
}

app.use(loggerMiddleware);

// ========== LAYER 3: STATIC FILES ==========
app.use(express.static('public'));

// ========== LAYER 4: ROUTES ==========
app.get('/api/users', (req, res) => {
  res.json({ users: [] });
});

app.post('/api/users', (req, res) => {
  // req.body is available because express.json() came first
  res.json({ created: req.body });
});

// ========== LAYER 5: 404 HANDLER ==========
app.use((req, res, next) => {
  const error = new Error(`Not found: ${req.method} ${req.path}`);
  error.status = 404;
  next(error);  // Pass to error handler
});

// ========== LAYER 6: ERROR HANDLER (MUST BE LAST!) ==========
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});

app.listen(3000);
```

### How Middleware Chains Work

Middleware can be chained - each calls `next()` to pass to the next:

```javascript
app.use((req, res, next) => {
  req.user = {};
  console.log('Middleware 1');
  next();  // ← Pass to Middleware 2
});

app.use((req, res, next) => {
  req.user.id = 123;
  console.log('Middleware 2');
  next();  // ← Pass to Middleware 3
});

app.get('/api/test', (req, res) => {
  console.log('Route handler');
  console.log(req.user);  // { id: 123 }
  res.json(req.user);
});

// Output when GET /api/test is called:
// Middleware 1
// Middleware 2
// Route handler
// { id: 123 }
```

### Different Execution Paths

**Different routes can have different middleware:**

```javascript
// All routes get this
app.use(express.json());
app.use(loggerMiddleware);

// Only public route
app.get('/api/public', (req, res) => {
  res.json({ public: true });
});

// Protected route: Uses additional authMiddleware
app.get('/api/protected', authMiddleware, (req, res) => {
  res.json({ protected: true, user: req.user });
});

// Admin route: Uses both authMiddleware AND adminMiddleware
app.get('/api/admin', authMiddleware, adminMiddleware, (req, res) => {
  res.json({ admin: true });
});
```

Request flow for `/api/protected`:
```
Request arrives
    ⬇
express.json() (global)
    ⬇
loggerMiddleware (global)
    ⬇
authMiddleware (specific to this route)
    ⬇
Route handler
    ⬇
Response sent
```

---

## 3. Creating Custom Middleware

### Basic Middleware Template

```javascript
function myMiddleware(req, res, next) {
  // 1. Do something

  // 2. Either:
  //    Option A: Call next() to continue
  //    Option B: Call next(error) to send error
  //    Option C: Send response directly (no next() call)
}
```

### Example 1: Logging Middleware

```javascript
function loggerMiddleware(req, res, next) {
  const timestamp = new Date().toISOString();
  const method = req.method;
  const path = req.path;

  console.log(`[${timestamp}] ${method} ${path}`);

  next();  // Continue to next middleware/route
}

app.use(loggerMiddleware);

// When GET /api/users is called:
// [2024-02-26T10:30:45.123Z] GET /api/users
```

### Example 2: Authentication Middleware

```javascript
function authMiddleware(req, res, next) {
  const token = req.get('Authorization');

  if (!token) {
    const error = new Error('No authorization token');
    error.status = 401;
    return next(error);  // Stop and pass error to error handler
  }

  if (!token.startsWith('Bearer ')) {
    const error = new Error('Invalid token format');
    error.status = 401;
    return next(error);
  }

  // Extract and validate token
  const actualToken = token.slice(7);  // Remove 'Bearer '

  if (actualToken !== 'valid-token') {
    const error = new Error('Invalid token');
    error.status = 401;
    return next(error);
  }

  // Token is valid, attach user info to request
  req.user = { id: 1, email: 'user@example.com' };

  next();  // Continue to route handler
}

// Apply to protected routes
app.get('/api/protected', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});
```

### Example 3: Validation Middleware

```javascript
function validateUserData(req, res, next) {
  const { name, email } = req.body;

  // Check required fields
  if (!name || !email) {
    const error = new Error('Name and email are required');
    error.status = 400;
    return next(error);
  }

  // Validate email format (simple check)
  if (!email.includes('@')) {
    const error = new Error('Invalid email format');
    error.status = 400;
    return next(error);
  }

  // Validation passed, continue
  next();
}

app.post('/api/users', validateUserData, (req, res) => {
  // At this point, we know name and email are valid
  res.json({ created: req.body });
});
```

### Example 4: Request Modification Middleware

```javascript
function requestTimestampMiddleware(req, res, next) {
  // Add timestamp to request object
  req.receivedAt = new Date();

  // Add request ID for tracking
  req.id = Math.random().toString(36).substr(2, 9);

  next();
}

app.use(requestTimestampMiddleware);

app.get('/api/test', (req, res) => {
  res.json({
    requestId: req.id,
    receivedAt: req.receivedAt
  });
});
```

### Example 5: Response-Modifying Middleware

```javascript
function responseWrapperMiddleware(req, res, next) {
  // Override the json() method
  const originalJson = res.json.bind(res);

  res.json = function(data) {
    // Wrap the response in a standard format
    const wrapped = {
      success: true,
      data: data,
      timestamp: new Date().toISOString()
    };
    originalJson(wrapped);
  };

  next();
}

app.use(responseWrapperMiddleware);

app.get('/api/users', (req, res) => {
  res.json({ users: [] });  // Will be wrapped
});

// Response:
// {
//   "success": true,
//   "data": { "users": [] },
//   "timestamp": "2024-02-26T10:30:45.123Z"
// }
```

---

## 4. Built-in Middleware

Express comes with several built-in middleware functions:

### JSON Parser

```javascript
// Parses incoming requests with JSON payloads
app.use(express.json());

// Add optional size limit
app.use(express.json({ limit: '10mb' }));
```

Without this:
```javascript
app.post('/api/users', (req, res) => {
  console.log(req.body);  // undefined
});
```

With this:
```javascript
app.use(express.json());  // ← Add this

app.post('/api/users', (req, res) => {
  console.log(req.body);  // { name: 'John', email: 'john@example.com' }
});
```

### URL-Encoded Parser

```javascript
// Parses HTML form submissions
app.use(express.urlencoded({ extended: true }));
```

### Static Files

```javascript
// Serve static files from 'public' folder
app.use(express.static('public'));

// Now requests to /style.css will serve public/style.css
```

### Text Parser

```javascript
// Parse plain text requests
app.use(express.text());
```

### Raw Parser

```javascript
// Parse raw binary data
app.use(express.raw());
```

### CORS Middleware (Third-party)

```javascript
import cors from 'cors';

app.use(cors());

// Or customize:
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

---

## 5. Error Handling Middleware (Critical)

### The 4-Parameter Signature

This is the most important detail about error handling in Express:

**Express recognizes error handlers by checking the number of parameters.**

```javascript
// Regular middleware: 3 parameters (req, res, next)
function regularMiddleware(req, res, next) {
  // NOT an error handler
}

// Error middleware: 4 parameters (err, req, res, next)
function errorHandler(err, req, res, next) {
  // THIS IS an error handler!
  // Express will call this when next(error) is called
}
```

Express literally checks the parameter count (called "arity") to determine if a middleware is an error handler.

### Correct Error Handler Pattern

```javascript
app.use((err, req, res, next) => {
  // err   = The error object
  // req   = The request object
  // res   = The response object
  // next  = The next middleware function (rarely used)

  // Log the error
  console.error(err.message);
  console.error(err.stack);

  // Get status code (or default to 500)
  const status = err.status || err.statusCode || 500;

  // Send error response
  res.status(status).json({
    error: {
      message: err.message,
      status: status,
      timestamp: new Date().toISOString()
    }
  });
});
```

### Multiple Error Handlers

You can have multiple error handlers. Each handles a specific type of error:

```javascript
// Error handler 1: Validation errors
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({ error: err.message });
  }
  next(err);  // Pass to next error handler
});

// Error handler 2: Authentication errors
app.use((err, req, res, next) => {
  if (err.name === 'AuthError') {
    return res.status(401).json({ error: 'Unauthorized' });
  }
  next(err);  // Pass to next error handler
});

// Error handler 3: Catch-all
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({ error: err.message });
});
```

### How Errors Reach the Error Handler

```javascript
// Method 1: Using next(error)
app.get('/api/test1', (req, res, next) => {
  const error = new Error('Something went wrong');
  error.status = 500;
  next(error);  // Pass to error handler
});

// Method 2: Throw in try-catch
app.get('/api/test2', (req, res, next) => {
  try {
    throw new Error('Sync error');
  } catch (error) {
    error.status = 500;
    next(error);  // Pass to error handler
  }
});

// Method 3: Async with try-catch
app.get('/api/test3', async (req, res, next) => {
  try {
    await someAsyncFunction();
  } catch (error) {
    error.status = 500;
    next(error);  // Pass to error handler
  }
});
```

### Custom Error Class

```javascript
class AppError extends Error {
  constructor(message, status) {
    super(message);
    this.status = status;
    this.name = this.constructor.name;
  }
}

// Usage
app.get('/api/test', (req, res, next) => {
  try {
    throw new AppError('User not found', 404);
  } catch (error) {
    next(error);
  }
});

// Error handler
app.use((err, req, res, next) => {
  res.status(err.status || 500).json({
    error: err.message
  });
});
```

---

## 6. Try-Catch Patterns for Async Code

### Why Try-Catch is Necessary

In async code, errors thrown inside promises won't automatically be caught by Express. You must use try-catch:

```javascript
// ❌ BAD: Error is not caught!
app.get('/api/data', async (req, res) => {
  const data = await fetchData();  // If this throws, Express doesn't catch it
  res.json(data);
});

// ✅ GOOD: Error is caught and passed to error handler
app.get('/api/data', async (req, res, next) => {
  try {
    const data = await fetchData();
    res.json(data);
  } catch (error) {
    next(error);  // Pass to error handler
  }
});
```

### Pattern 1: Simple Try-Catch

```javascript
app.get('/api/users/:id', async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      const error = new Error('User not found');
      error.status = 404;
      throw error;
    }
    res.json(user);
  } catch (error) {
    next(error);
  }
});
```

### Pattern 2: Async Wrapper Function

Create a wrapper to avoid repeating try-catch:

```javascript
// Wrapper function
const asyncHandler = (fn) => (req, res, next) => {
  fn(req, res, next).catch(next);
};

// Usage - much cleaner!
app.get('/api/users/:id', asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    const error = new Error('User not found');
    error.status = 404;
    throw error;
  }
  res.json(user);
}));
```

### Pattern 3: Multiple Async Operations

```javascript
app.post('/api/users', async (req, res, next) => {
  try {
    // Multiple async operations
    const existingUser = await User.findByEmail(req.body.email);
    if (existingUser) {
      const error = new Error('User already exists');
      error.status = 409;
      throw error;
    }

    const user = await User.create(req.body);
    await sendWelcomeEmail(user.email);

    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
});
```

### Pattern 4: Async Middleware with Error Handling

```javascript
const authMiddleware = async (req, res, next) => {
  try {
    const token = req.get('Authorization');
    if (!token) {
      const error = new Error('No token');
      error.status = 401;
      throw error;
    }

    const decoded = await verifyToken(token);
    req.user = decoded;
    next();
  } catch (error) {
    next(error);
  }
};

app.get('/api/protected', authMiddleware, (req, res) => {
  res.json({ user: req.user });
});
```

---

## 7. Error Propagation and Flow

### Understanding Error Flow

```
Error is thrown/created
    ⬇
next(error) is called
    ⬇
Request skips remaining middleware/routes
    ⬇
Error handler middleware is called
    ⬇
Error handler sends response
    ⬇
Request ends
```

### Example: Complete Error Flow

```javascript
import express from 'express';

const app = express();
app.use(express.json());

// Middleware 1: Logger
app.use((req, res, next) => {
  console.log('Middleware: Logger');
  next();
});

// Middleware 2: Check auth
app.use((req, res, next) => {
  console.log('Middleware: Auth Check');
  next();
});

// Route 1: Public
app.get('/api/public', (req, res) => {
  console.log('Route: Public');
  res.json({ message: 'public' });
});

// Route 2: Protected with error
app.get('/api/trigger-error', (req, res, next) => {
  console.log('Route: Trigger Error');
  const error = new Error('Intentional error');
  error.status = 500;
  next(error);  // Pass error to error handler
  // NOTE: Code below does NOT execute!
  console.log('This never runs');
});

// Route 3: Another route
app.get('/api/other', (req, res) => {
  console.log('Route: Other');
  res.json({ message: 'other' });
});

// Error handler (MUST BE LAST)
app.use((err, req, res, next) => {
  console.log('Error Handler:', err.message);
  res.status(err.status || 500).json({ error: err.message });
});

// Test flow 1: Normal request to /api/public
// Output:
// Middleware: Logger
// Middleware: Auth Check
// Route: Public

// Test flow 2: Request to /api/trigger-error
// Output:
// Middleware: Logger
// Middleware: Auth Check
// Route: Trigger Error
// Error Handler: Intentional error
// (Remaining routes are skipped!)
```

### Detailed Error Flow Diagram

```
REQUEST: GET /api/trigger-error
    ⬇
Logger middleware (runs)
    ⬇
Auth Check middleware (runs)
    ⬇
Public route (skipped - not this path)
    ⬇
Trigger Error route (matches /api/trigger-error)
  Error is created: new Error('Intentional error')
  next(error) is called
    ⬇
*** AT THIS POINT ***
*** Request enters ERROR MODE ***
*** Remaining routes are skipped ***
    ⬇
Other route (SKIPPED - we're in error mode)
    ⬇
Error Handler middleware (called because we have 4 params)
    ⬇
Error response is sent
    ⬇
REQUEST ENDS
```

### What Happens When Error Handler Runs

```javascript
app.use((err, req, res, next) => {
  // err.message = 'Intentional error'
  // err.status = 500 (if set)
  // req = The request object
  // res = The response object (NOT sent yet)
  // next = The next error handler (if any)

  // You can:
  // 1. Send response immediately
  res.status(err.status || 500).json({ error: err.message });

  // 2. OR call next(err) to pass to next error handler
  // next(err);

  // WARNING: Never call next() without err in error handler
  // That would be treated as a regular middleware!
});
```

---

## 8. Production Error Handling

### Production-Ready Error Handler

```javascript
app.use((err, req, res, next) => {
  // 1. Log the error
  const timestamp = new Date().toISOString();
  console.error(`[${timestamp}] ${err.name}: ${err.message}`);
  console.error(err.stack);

  // 2. Determine status code
  const status = err.status || err.statusCode || 500;

  // 3. Determine message (don't expose internal details in prod)
  const message = process.env.NODE_ENV === 'production'
    ? 'An error occurred'
    : err.message;

  // 4. Send response
  res.status(status).json({
    error: {
      message: message,
      status: status,
      timestamp: timestamp
    }
  });

  // 5. Optional: Send to error reporting service
  // sendToErrorReporter(err);
});
```

### Comprehensive Error Handling System

```javascript
import express from 'express';

const app = express();

// ========== CUSTOM ERROR CLASS ==========
class AppError extends Error {
  constructor(message, status = 500) {
    super(message);
    this.status = status;
    this.timestamp = new Date().toISOString();
  }
}

// ========== MIDDLEWARE TO CATCH ASYNC ERRORS ==========
const asyncHandler = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

// ========== ROUTES ==========
app.get('/api/users/:id', asyncHandler(async (req, res) => {
  const { id } = req.params;

  if (!id || isNaN(id)) {
    throw new AppError('Invalid user ID', 400);
  }

  const user = await User.findById(id);

  if (!user) {
    throw new AppError('User not found', 404);
  }

  res.json(user);
}));

// ========== 404 HANDLER ==========
app.use((req, res, next) => {
  const error = new AppError(
    `Cannot ${req.method} ${req.path}`,
    404
  );
  next(error);
});

// ========== ERROR HANDLERS (Specific to General) ==========

// Validation Error Handler
app.use((err, req, res, next) => {
  if (err.name === 'ValidationError') {
    return res.status(400).json({
      error: {
        message: 'Validation failed',
        status: 400,
        details: err.errors
      }
    });
  }
  next(err);
});

// Database Error Handler
app.use((err, req, res, next) => {
  if (err.name === 'MongoError' || err.code === 11000) {
    return res.status(409).json({
      error: {
        message: 'Database error',
        status: 409
      }
    });
  }
  next(err);
});

// Custom App Error Handler
app.use((err, req, res, next) => {
  if (err instanceof AppError) {
    return res.status(err.status).json({
      error: {
        message: err.message,
        status: err.status,
        timestamp: err.timestamp
      }
    });
  }
  next(err);
});

// Global Error Handler (Catch-all)
app.use((err, req, res, next) => {
  const status = err.status || 500;
  const message = process.env.NODE_ENV === 'production'
    ? 'An error occurred'
    : err.message;

  console.error(`[${new Date().toISOString()}] ${err.name}: ${err.message}`);

  res.status(status).json({
    error: {
      message: message,
      status: status,
      timestamp: new Date().toISOString()
    }
  });
});

// ========== START SERVER ==========
app.listen(3000, () => {
  console.log('Server running on port 3000');
});
```

### Error Handling Checklist

When building a production app, ensure:

```
✓ All async code is wrapped in try-catch
✓ All errors call next(error)
✓ Error handler has 4 parameters (err, req, res, next)
✓ Error handler is the last middleware
✓ Custom error class for app-specific errors
✓ Status codes are set on errors
✓ Sensitive details are not exposed in production
✓ Errors are logged with timestamps
✓ Different error types are handled appropriately
✓ 404 errors are handled
✓ Unhandled promise rejections are logged
```

---

## Summary

| Concept | Remember |
|---------|----------|
| **Middleware** | Function with (req, res, next) - runs before routes |
| **Order** | Parsers → Global Middleware → Routes → 404 → Error Handler |
| **Error Handler** | Must have 4 params (err, req, res, next) |
| **next()** | Always call it, or request hangs |
| **next(error)** | Pass errors to error handler |
| **Try-catch** | Required for async code to pass errors to handler |
| **Error propagation** | next(error) skips remaining middleware and routes |
| **Production** | Don't expose internal errors to clients |

---

**Now that you understand middleware deeply, check out EXERCISE.md for hands-on practice!**
