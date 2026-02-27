# Lesson 16: Express Middleware & Error Handling

## Overview

This lesson teaches the fundamentals of Express middleware and error handling patterns. Middleware is one of the most important concepts in Express - it's the building blocks that make your application work. Understanding how middleware works and the critical importance of **middleware order** is essential for writing robust Node.js applications.

## Learning Objectives

After completing this lesson, you will be able to:

1. **Understand middleware fundamentals** - Know what middleware is, how it works, and the request/response cycle
2. **Master middleware order** - Understand why middleware order is critical and how to correctly structure your application
3. **Create custom middleware** - Write your own middleware functions for logging, authentication, validation, and more
4. **Handle errors properly** - Implement error handling middleware with the correct 4-parameter signature
5. **Use try-catch patterns** - Properly catch synchronous and asynchronous errors and pass them to error handlers
6. **Build production-ready error handling** - Create comprehensive error handling systems that work in real applications

## What is Middleware?

Middleware is a function that runs during the request/response cycle. Think of it as a checkpoint that every request passes through.

**Simple definition:**
```javascript
// Middleware is a function with 3 parameters: (req, res, next)
function myMiddleware(req, res, next) {
  // Do something with the request
  console.log('Request received');

  // CRITICAL: Call next() to pass control to the next middleware
  next();
}

// Apply the middleware to your app
app.use(myMiddleware);
```

**Error handling middleware is different:**
```javascript
// Error handling middleware has 4 parameters: (err, req, res, next)
function errorHandler(err, req, res, next) {
  // Handle the error
  res.status(err.status || 500).json({ error: err.message });
}

// MUST be registered LAST!
app.use(errorHandler);
```

## Key Concepts

### 1. Middleware Order is Absolutely Critical

The order you register middleware matters because requests flow through middleware from top to bottom:

```
Request arrives
    ↓
[Built-in parsers - express.json()]
    ↓
[Your custom middleware]
    ↓
[Route handlers]
    ↓
[404 handler]
    ↓
[Error handler - MUST BE LAST]
```

**Why order matters:**
- Routes that come before middleware won't have access to that middleware
- Error handler MUST be last, or errors won't reach it
- Data parsers must come before routes that use the data

### 2. Common Middleware Patterns

**Pattern 1: Global middleware (applies to all routes)**
```javascript
app.use(express.json());      // ALL routes can access req.body
app.use(loggerMiddleware);    // ALL routes are logged
```

**Pattern 2: Route-specific middleware**
```javascript
// Only this route uses authCheck
app.get('/api/protected', authCheckMiddleware, (req, res) => {
  res.json({ message: 'This is protected' });
});
```

**Pattern 3: Multiple middleware on one route**
```javascript
// Applied LEFT to RIGHT: authCheck → validate → handler
app.post('/api/users', authCheckMiddleware, validateMiddleware, (req, res) => {
  res.json({ message: 'User created' });
});
```

### 3. Error Handling Middleware

The special 4-parameter signature is how Express identifies error handlers:

```javascript
// This is an ERROR handler - notice the 4 parameters!
app.use((err, req, res, next) => {
  console.error(err.message);
  res.status(err.status || 500).json({
    error: err.message
  });
});
```

**How errors reach the error handler:**
```javascript
// Method 1: Synchronous error with try-catch
app.get('/api/test', (req, res, next) => {
  try {
    throw new Error('Something broke');
  } catch (error) {
    next(error);  // Pass to error handler
  }
});

// Method 2: Async error with try-catch
app.get('/api/async', async (req, res, next) => {
  try {
    await someAsyncFunction();
  } catch (error) {
    next(error);  // Pass to error handler
  }
});
```

### 4. The next() Function

The `next()` function is how you pass control from one middleware to the next:

```javascript
function middleware(req, res, next) {
  // Do something

  // Pass control to next middleware
  next();

  // OR pass an error to error handler
  if (someCondition) {
    const error = new Error('Invalid request');
    error.status = 400;
    next(error);
  }

  // WARNING: If you don't call next(), the request hangs!
  // The response never gets sent.
}
```

## How to Run

### Prerequisites
- Node.js 16+
- Express.js installed

### Installation
```bash
npm install express
```

### Running the Server
```bash
node server.js
```

The server will start on `http://localhost:3000`

### Testing the Endpoints

**Using curl:**
```bash
# Public endpoint (no auth required)
curl http://localhost:3000/api/public

# Protected endpoint (requires Authorization header)
curl -H "Authorization: Bearer test-token-123" http://localhost:3000/api/protected

# Create user (requires auth and valid data)
curl -X POST http://localhost:3000/api/users \
  -H "Authorization: Bearer test-token-123" \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'

# Trigger an error
curl http://localhost:3000/api/trigger-error

# Test async error handling
curl http://localhost:3000/api/async-error

# Test middleware chain
curl -X POST http://localhost:3000/api/middleware-chain \
  -H "Content-Type: application/json" \
  -d '{"test":"data"}'
```

**Using Postman:**
1. Create a new request
2. Set the method and URL
3. Add header: `Authorization: Bearer test-token-123`
4. Send the request

## File Structure

```
lesson-16-middleware-errors/
├── server.js                 # Main app with routes and middleware setup
├── middleware/
│   ├── logger.js            # Logging middleware
│   ├── authCheck.js         # Authentication middleware (to implement)
│   ├── validator.js         # Request validation middleware (to implement)
│   └── errorHandler.js      # Error handling middleware (to implement)
├── README.md                # This file
├── LEARNING_GUIDE.md        # Detailed learning guide
└── EXERCISE.md              # Hands-on exercises
```

## Key Takeaways

1. **Middleware order is everything** - Get it wrong and nothing works
2. **Always call next()** - Without it, requests hang
3. **Error handlers need 4 parameters** - Express checks the parameter count
4. **Error handlers must be last** - They catch errors passed via `next(error)`
5. **Catch async errors** - Use try-catch in async route handlers
6. **Error handler runs once** - After sending a response, no more middleware runs

## Next Steps

1. Read the **LEARNING_GUIDE.md** for deep dives into each concept
2. Complete the **EXERCISE.md** exercises to practice middleware
3. Implement the missing middleware files: `authCheck.js`, `validator.js`, `errorHandler.js`
4. Modify the middleware and observe how order affects behavior

## Resources

- [Express Middleware Documentation](https://expressjs.com/en/guide/using-middleware.html)
- [Express Error Handling](https://expressjs.com/en/guide/error-handling.html)
- [Error Handling in Node.js](https://nodejs.org/en/docs/guides/nodejs-error-handling/)

## Common Gotchas

❌ **Don't do this:**
```javascript
// Wrong: Error handler in wrong position
app.use(errorHandler);  // This is too early!
app.get('/api/test', (req, res) => {
  // Errors here won't reach the handler above
});
```

✅ **Do this instead:**
```javascript
// Correct: All routes first, error handler last
app.get('/api/test', (req, res, next) => {
  try {
    // Something might fail
  } catch (error) {
    next(error);  // Pass to error handler
  }
});

app.use(errorHandler);  // Error handler is LAST
```

❌ **Don't do this:**
```javascript
// Wrong: Missing next() call - request hangs!
function middleware(req, res, next) {
  console.log('Something');
  // Forgot to call next()!
}
```

✅ **Do this instead:**
```javascript
// Correct: Always call next()
function middleware(req, res, next) {
  console.log('Something');
  next();  // ALWAYS call next()!
}
```

---

**Happy coding!** Middleware is foundational to Express. Once you master it, everything else becomes much easier.
