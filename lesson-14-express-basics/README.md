# Express Basics - Lesson 14

Welcome to the Express Basics lesson! This tutorial teaches you the fundamental concepts of building web servers with Express.js, a popular Node.js web application framework.

## What is Express.js?

Express.js is a minimal and flexible Node.js web application framework that provides a robust set of features for building web servers and APIs. It simplifies the process of handling HTTP requests, routing, and middleware without forcing you to use a specific architecture or libraries.

## Learning Objectives

By the end of this lesson, you will be able to:

1. **Create and configure an Express application** - Understand how to initialize Express and set up your server instance
2. **Define and handle HTTP routes** - Learn GET, POST, and other HTTP methods to handle different types of requests
3. **Work with route and query parameters** - Extract dynamic data from URLs to create flexible endpoints
4. **Implement middleware functions** - Use middleware to parse requests, serve files, and add custom functionality
5. **Handle JSON data** - Parse incoming JSON from clients and send JSON responses
6. **Create RESTful endpoints** - Build clean APIs following REST principles with proper status codes and responses

## Concepts Covered

- **HTTP Methods**: GET (retrieve), POST (create), and how they work
- **Routing**: Defining routes for different URL paths
- **Middleware**: Functions that process requests before they reach routes
- **Route Parameters**: Dynamic values in URLs (e.g., `/users/:id`)
- **Query Parameters**: Optional filter parameters in URLs (e.g., `?search=express`)
- **Request/Response Objects**: Understanding `req` and `res` properties
- **Static File Serving**: Serving HTML, CSS, and other assets
- **Error Handling**: 404 responses and error management
- **JSON APIs**: Building APIs that communicate with JSON

## How to Run This Server

### Prerequisites

Make sure you have Node.js installed on your computer. You can download it from [nodejs.org](https://nodejs.org).

### Installation Steps

1. **Navigate to the lesson directory**:
   ```bash
   cd lesson-14-express-basics
   ```

2. **Install Express dependency**:
   ```bash
   npm install express
   ```

3. **Start the server**:
   ```bash
   node server.js
   ```

4. **Access the server** in your web browser:
   ```
   http://localhost:3000
   ```

You should see a welcome message and the server will be ready to handle requests.

## Key Concepts with Code Examples

### 1. Creating an Express Application

Express apps start with importing the library and creating an instance:

```javascript
// Import Express
const express = require('express');

// Create an Express application
const app = express();

// Define the port
const PORT = 3000;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

When you run `app.listen()`, your server starts listening for HTTP requests on the specified port.

### 2. Handling GET Requests

GET requests retrieve data from the server without making changes. Here's a simple example:

```javascript
// Route: GET /
app.get('/', (req, res) => {
  res.send('Hello, World!');
});

// Route: GET /about
app.get('/about', (req, res) => {
  const message = 'This is the about page';
  res.status(200).send(message);
});
```

When someone visits `http://localhost:3000`, the first route responds. When they visit `/about`, the second route responds.

### 3. Sending JSON Data

Modern applications often work with JSON data. Express makes this easy:

```javascript
// Route: GET /api/data
app.get('/api/data', (req, res) => {
  const data = {
    success: true,
    message: 'Here is your data',
    items: [1, 2, 3],
    count: 3
  };

  // res.json() sends the object as JSON and sets the correct headers
  res.json(data);
});
```

Visiting `http://localhost:3000/api/data` will return JSON that JavaScript code can easily work with.

### 4. Route Parameters for Dynamic URLs

Sometimes you need to capture values from the URL itself. This is done with route parameters:

```javascript
// Route: GET /api/users/:id
app.get('/api/users/:id', (req, res) => {
  // The :id is a placeholder that captures the value from the URL
  const userId = req.params.id;

  res.json({
    message: `You requested user ${userId}`,
    id: userId
  });
});
```

- Visit `http://localhost:3000/api/users/1` → `req.params.id` is "1"
- Visit `http://localhost:3000/api/users/john` → `req.params.id` is "john"
- Visit `http://localhost:3000/api/users/999` → `req.params.id` is "999"

### 5. Handling POST Requests

POST requests typically send data to the server. First, add middleware to parse JSON:

```javascript
// Middleware to parse JSON
app.use(express.json());

// Route: POST /api/echo
app.post('/api/echo', (req, res) => {
  // req.body contains the JSON data sent by the client
  const receivedData = req.body;

  res.json({
    message: 'Data received',
    echo: receivedData
  });
});
```

A JavaScript client can send data like this:

```javascript
// Client-side JavaScript
fetch('/api/echo', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Alice',
    message: 'Hello Server!'
  })
})
.then(response => response.json())
.then(data => console.log(data));
```

### 6. Query Parameters for Filtering

Query parameters come after a `?` in the URL and are useful for searching and filtering:

```javascript
// Route: GET /search
app.get('/search', (req, res) => {
  // req.query contains the parameters
  const searchTerm = req.query.q || '';
  const limit = req.query.limit || '10';

  res.json({
    search: searchTerm,
    limit: parseInt(limit),
    results: [/* ... */]
  });
});
```

- Visit `http://localhost:3000/search?q=express` → `req.query.q` is "express"
- Visit `http://localhost:3000/search?q=express&limit=5` → Gets both `q` and `limit`
- Visit `http://localhost:3000/search` → `q` defaults to empty string

### 7. Middleware Functions

Middleware runs during the request-response cycle. It's useful for logging, parsing, and authentication:

```javascript
// Custom logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  // Important: Call next() to pass control to the next middleware/route
  next();
});

// Middleware must call next() or respond
// If you forget next(), the request will hang
```

### 8. Error Handling with 404 Routes

Use a catch-all route at the end to handle unknown paths:

```javascript
// This must be defined LAST, after all other routes
app.get('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});
```

The `*` wildcard matches any path. Since Express checks routes in order, this must come after all specific routes.

## HTTP Status Codes

Common status codes you'll see:

- **200**: OK - Success
- **201**: Created - New resource created
- **400**: Bad Request - Client error
- **404**: Not Found - Route doesn't exist
- **500**: Server Error - Something went wrong on the server

## Testing the Server

Once running, test these URLs in your browser or with tools like Postman or curl:

| Method | URL | Purpose |
|--------|-----|---------|
| GET | `http://localhost:3000/` | View home page |
| GET | `http://localhost:3000/about` | View about page |
| GET | `http://localhost:3000/api/data` | Get sample JSON data |
| GET | `http://localhost:3000/api/time` | Get server time |
| GET | `http://localhost:3000/api/users/1` | Get user by ID |
| GET | `http://localhost:3000/search?q=express` | Search functionality |
| POST | `http://localhost:3000/api/echo` | Echo back sent data |

## What's Next?

After mastering Express basics, explore these topics:

1. **Databases**: Learn to store and retrieve data using MongoDB, PostgreSQL, or MySQL
2. **Authentication**: Implement user login and session management
3. **Advanced Routing**: Organize routes with Express routers and controllers
4. **Error Handling**: Create comprehensive error handling strategies
5. **Validation**: Validate incoming data before processing
6. **API Design**: Follow REST conventions for building professional APIs
7. **Deployment**: Deploy your Express app to production services like Heroku or AWS
8. **WebSockets**: Add real-time communication to your applications

## Troubleshooting

**Port already in use?**
```bash
# Change PORT in server.js or use a different port:
# Modify: const PORT = 3001;
```

**Module not found error?**
```bash
# Run npm install express first
npm install express
```

**Can't connect to server?**
- Check that the server is running (you should see the startup message)
- Make sure you're using the correct port (default is 3000)
- Check your firewall settings

## File Structure

```
lesson-14-express-basics/
├── server.js              # Main Express server file
├── package.json           # Node.js project metadata
├── public/                # Static files
│   ├── index.html         # Home page
│   └── style.css          # Styling (if present)
├── README.md              # This file
├── LEARNING_GUIDE.md      # Detailed step-by-step tutorial
└── EXERCISE.md            # Practice exercises with solutions
```

## Key Takeaways

1. Express simplifies creating web servers in Node.js
2. Routes handle different HTTP methods and paths
3. Middleware processes requests before they reach routes
4. Route parameters (`/:id`) capture values from the URL
5. Query parameters (`?q=value`) filter or search data
6. Always place catch-all routes at the end
7. Use appropriate HTTP status codes in responses
8. JSON is the standard format for modern APIs

Happy learning! Visit the LEARNING_GUIDE.md for detailed explanations of each concept, or EXERCISE.md to practice what you've learned.

---

**Questions?** Review the server.js file for working examples of each concept discussed here.
