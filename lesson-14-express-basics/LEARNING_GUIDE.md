# Express Basics - Learning Guide

This comprehensive guide walks you through every concept in the Express server.js file. Read each section carefully, understand the code examples, and then look at how they're implemented in the actual server.

---

## Section 1: Express Setup and Imports

### What is Express?

Express is a web application framework that makes it easy to build web servers with Node.js. Without Express, you would need to write a lot of low-level code to handle HTTP requests. Express provides convenient functions and methods that handle most of this for you.

### The First Step: Importing Express

Every Express server starts the same way:

```javascript
const express = require('express');
```

This line uses Node.js's `require()` function to load the Express library. Think of it like importing a toolkit that contains all the functions you need to build a web server.

### What Does `require()` Do?

`require()` is how Node.js loads external libraries:
- It looks for a package named 'express' (installed via npm)
- It loads all the code from that package
- It returns an object (in this case, a function) that you can use
- You store it in a variable called `express` for later use

### Real-World Analogy

Think of it like going to a store and checking out a toolbox:
- `require('express')` = borrowing a toolbox from the store
- `const express = ...` = putting that toolbox on your workbench
- Later methods = using specific tools from the toolbox

### Checking if Express is Installed

Express must be installed before you can use it. It's installed in a folder called `node_modules/`. The installation happens when you run:

```bash
npm install express
```

If Express isn't installed, you'll get an error:
```
Error: Cannot find module 'express'
```

### Why Use Express?

Without Express, handling a request would look like this:

```javascript
// Without Express (the hard way)
const http = require('http');

const server = http.createServer((req, res) => {
  // You have to manually:
  // - Parse the URL
  // - Check the request method
  // - Set response headers
  // - Handle errors
  // This gets complicated very quickly!
});
```

With Express, the same thing is much simpler:

```javascript
// With Express (the easy way)
const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello!');
});
```

Express handles all the complex stuff behind the scenes.

### Key Takeaway

The first line of import is crucial:
```javascript
const express = require('express');
```

Everything else in the server depends on this line. If this fails, nothing else works!

---

## Section 2: Creating a Server and Listening

### Creating Your App Instance

After importing Express, the next step is creating an application instance:

```javascript
const app = express();
```

This creates a new Express application object. The `app` variable is your main server object that you'll use to:
- Define routes (endpoints)
- Configure middleware
- Start the server
- Handle all HTTP requests

### Understanding the `app` Object

The `app` object is incredibly important. It has methods like:
- `app.get()` - Create a GET route
- `app.post()` - Create a POST route
- `app.use()` - Add middleware
- `app.listen()` - Start the server

### Defining the Port

The next important part is specifying which port the server listens on:

```javascript
const PORT = 3000;
```

A **port** is like a door on your computer where requests come in. Common ports are:
- **80**: Default for HTTP (but requires special permissions)
- **3000**: Very common for development
- **8080**: Another common development port
- **5000**: Flask and other frameworks often use this
- **8000**: Django often uses this

You can use any port above 1024 without special permissions. If you want to use port 80, you need administrator access.

### Multiple Ports are Separate

Think of ports like apartment numbers in a building:
- Port 3000 hosts one app
- Port 3001 could host a different app
- Port 8080 could host yet another app

They don't interfere with each other.

### Starting the Server: app.listen()

The actual server startup happens with `app.listen()`:

```javascript
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
```

This method:
1. Tells Express to start listening for requests on the specified port
2. Takes the port number as the first argument
3. Takes a callback function as the second argument
4. The callback runs ONCE, when the server successfully starts
5. The server continues running indefinitely until you stop it (Ctrl+C)

### The Callback Function Explained

The callback function is the code that runs when the server starts:

```javascript
app.listen(PORT, () => {
  // This code runs ONCE when the server starts
  console.log('Server is ready!');
  console.log(`Listening on port ${PORT}`);
});
```

This is your opportunity to confirm the server started successfully. In the actual server.js, this callback prints an attractive startup message showing all available routes.

### After app.listen() Runs

Once the server starts:
1. It keeps running indefinitely
2. It waits for incoming HTTP requests
3. Each request is routed to the appropriate handler
4. It responds to the client
5. It waits for the next request

### Stopping the Server

To stop the server, press:
```
Ctrl + C
```

This breaks the listening loop and the server stops. You'll see the prompt return.

### Multiple `app.listen()` on the Same Port

You can't have two servers listening on the same port:

```javascript
// This would throw an error if two servers ran this
app.listen(3000, () => console.log('Server 1'));
app.listen(3000, () => console.log('Server 2')); // ERROR: Port in use
```

Each requires a unique port.

### Port Already in Use?

If you get an error like "EADDRINUSE", it means something is already using that port:

**Solution 1**: Change the port
```javascript
const PORT = 3001; // Use a different port instead
```

**Solution 2**: Stop the other server
```bash
# Find what's using port 3000
lsof -i :3000
# Then kill that process
kill -9 <process-id>
```

### Key Takeaway

The server startup process is:
1. Create app with `express()`
2. Define configuration (port, routes, middleware)
3. Call `app.listen(PORT, callback)`
4. The callback confirms the server started
5. Server waits for requests
6. Press Ctrl+C to stop

---

## Section 3: Basic Routes - GET and POST

### What is a Route?

A route is a rule that tells Express how to respond to requests for a specific URL path. Each route consists of:
1. **HTTP Method** - GET, POST, PUT, DELETE, etc.
2. **Path** - The URL path like `/` or `/about`
3. **Handler Function** - Code that runs when someone requests that path

### Basic Route Structure

```javascript
app.METHOD(path, handlerFunction);
```

### GET Routes - Retrieving Data

The GET method is used to request data from the server. GET requests should not change any data:

```javascript
app.get('/about', (req, res) => {
  const message = 'This is the about page';
  res.send(message);
});
```

Breaking this down:
- `app.get()` - This is a GET route
- `/about` - Matches the URL path `/about`
- `(req, res) => { ... }` - The handler function with two parameters:
  - `req` - The request object (contains info about the request)
  - `res` - The response object (used to send a response)

When someone visits `http://localhost:3000/about`, this route runs.

### The Request Object (req)

The `req` object contains information about the incoming request:

```javascript
app.get('/example', (req, res) => {
  console.log(req.method);    // 'GET'
  console.log(req.path);      // '/example'
  console.log(req.url);       // '/example?foo=bar'
  console.log(req.body);      // Request body (for POST)
  console.log(req.params);    // Route parameters
  console.log(req.query);     // Query parameters
  console.log(req.headers);   // HTTP headers
});
```

Useful `req` properties:
- `req.method` - The HTTP method (GET, POST, etc.)
- `req.path` - The URL path without query string
- `req.query` - Object containing query string parameters
- `req.params` - Object containing route parameters
- `req.body` - The request body (after middleware parsing)
- `req.headers` - HTTP headers sent by the client

### The Response Object (res)

The `res` object is used to send a response back to the client:

```javascript
app.get('/example', (req, res) => {
  // Different ways to respond:
  res.send('Plain text');           // Send text
  res.json({ data: 'Hello' });      // Send JSON
  res.sendFile('/path/to/file');    // Send a file
  res.status(404).json({ error: 'Not found' }); // With status code
});
```

Useful `res` methods:
- `res.send(data)` - Send text or HTML
- `res.json(data)` - Send JSON
- `res.sendFile(path)` - Send a file
- `res.status(code)` - Set HTTP status code
- `res.redirect(url)` - Redirect to another URL

### Complete GET Example

Here's a complete example with explanation:

```javascript
app.get('/api/data', (req, res) => {
  // Create the data
  const data = {
    success: true,
    message: 'This is sample data',
    items: ['Item 1', 'Item 2', 'Item 3'],
    timestamp: new Date()
  };

  // Send it as JSON
  res.json(data);
});
```

When you visit `http://localhost:3000/api/data`:
1. Your browser sends a GET request to `/api/data`
2. Express finds the matching route
3. The handler function runs
4. A data object is created
5. `res.json()` converts it to JSON and sends it
6. Your browser receives the JSON and displays it

### POST Routes - Submitting Data

POST requests are used to send data TO the server (typically to create or store something):

```javascript
app.post('/api/echo', (req, res) => {
  // req.body contains the data sent by the client
  const receivedData = req.body;

  // Echo it back with additional info
  const response = {
    success: true,
    message: 'Your data was received',
    youSent: receivedData,
    receivedAt: new Date()
  };

  res.json(response);
});
```

### Important: Middleware for POST

Before you can use POST and access `req.body`, you need middleware to parse the incoming data:

```javascript
// Add this BEFORE your routes
app.use(express.json());        // Parse JSON
app.use(express.urlencoded({ extended: true })); // Parse form data
```

Without these middleware, `req.body` will be undefined.

### Testing POST Routes

You can't easily test POST with just a browser (browsers send GET by default). Use curl or a tool like Postman:

**With curl:**
```bash
curl -X POST http://localhost:3000/api/echo \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "age": 30}'
```

**With JavaScript fetch:**
```javascript
fetch('http://localhost:3000/api/echo', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'
  },
  body: JSON.stringify({
    name: 'Alice',
    age: 30
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

### Difference Between GET and POST

| GET | POST |
|-----|------|
| Retrieve data | Send data to server |
| Data in URL (query string) | Data in request body |
| Limited data size | Can send large amounts of data |
| Visible in URL history | Hidden from history |
| Should not create/modify | Creates or modifies data |
| Can test in browser | Requires special tools |

### Sending Responses with Status Codes

HTTP status codes tell the client if everything went well:

```javascript
// Success - 200 OK (default)
res.json(data);

// Success - 201 Created
res.status(201).json(newResource);

// Client error - 400 Bad Request
res.status(400).json({ error: 'Missing required field' });

// Client error - 404 Not Found
res.status(404).json({ error: 'Resource not found' });

// Server error - 500 Internal Server Error
res.status(500).json({ error: 'Something went wrong' });
```

### Key Takeaway

Routes are the core of any web server:
- GET routes retrieve data
- POST routes send data to the server
- Both need `req` (to read the request) and `res` (to send a response)
- Always use appropriate HTTP methods and status codes

---

## Section 4: Route Parameters and Query Strings

### Route Parameters - Dynamic URLs

Route parameters are values that vary in the URL path itself. They're especially useful for getting a specific resource:

```javascript
// Static route - always the same
app.get('/users', (req, res) => {
  // List all users
});

// Route with parameters - the URL varies
app.get('/users/:id', (req, res) => {
  // Get a specific user by ID
});
```

The `:id` part is a placeholder. Any value can go there.

### How Route Parameters Work

When someone visits `/users/123` and you have a route `/users/:id`:
1. Express matches the route pattern
2. It extracts `123` from the URL
3. Stores it in `req.params.id`
4. Your handler can use `req.params.id` to get `123`

```javascript
app.get('/users/:id', (req, res) => {
  const userId = req.params.id;  // "123"

  res.json({
    message: `You requested user ${userId}`,
    userId: userId
  });
});
```

### Multiple Route Parameters

You can have multiple parameters in one route:

```javascript
app.get('/users/:userId/posts/:postId', (req, res) => {
  const userId = req.params.userId;    // First parameter
  const postId = req.params.postId;    // Second parameter

  res.json({
    userId: userId,
    postId: postId,
    message: `Getting post ${postId} by user ${userId}`
  });
});
```

Example URLs:
- `/users/1/posts/5` → `userId: "1"`, `postId: "5"`
- `/users/john/posts/42` → `userId: "john"`, `postId: "42"`
- `/users/admin/posts/xyz` → `userId: "admin"`, `postId: "xyz"`

### Real-World Example

In the server.js, there's a user lookup example:

```javascript
app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;

  // Simulated user database
  const users = {
    '1': { id: 1, name: 'Alice Johnson', email: 'alice@example.com' },
    '2': { id: 2, name: 'Bob Smith', email: 'bob@example.com' },
    '3': { id: 3, name: 'Charlie Brown', email: 'charlie@example.com' }
  };

  // Look up the user
  if (users[userId]) {
    res.json({
      success: true,
      user: users[userId]
    });
  } else {
    res.status(404).json({
      success: false,
      message: `User ${userId} not found`
    });
  }
});
```

Test it:
- `http://localhost:3000/api/users/1` → Returns Alice
- `http://localhost:3000/api/users/2` → Returns Bob
- `http://localhost:3000/api/users/5` → Returns 404 error

### Query Strings - Filtering and Searching

Query strings come after a `?` in the URL and are used for filtering, sorting, or searching:

```
http://localhost:3000/search?q=express
http://localhost:3000/products?category=electronics&sort=price
http://localhost:3000/posts?page=2&limit=10
```

### Accessing Query Parameters

Query parameters are accessed via `req.query`:

```javascript
app.get('/search', (req, res) => {
  // req.query contains all the parameters
  const searchTerm = req.query.q;        // For /search?q=express
  const category = req.query.category;   // For /search?category=electronics
  const page = req.query.page;           // For /search?page=2
});
```

### Complete Query Parameter Example

Here's how the server implements search:

```javascript
app.get('/search', (req, res) => {
  // Get parameters with defaults
  const searchQuery = req.query.q || '';         // Default: empty string
  const category = req.query.category || 'all'; // Default: 'all'
  const limit = req.query.limit || '10';        // Default: '10'

  // Simulate a database of items
  const allResults = [
    { id: 1, title: 'Express Basics', category: 'tutorial' },
    { id: 2, title: 'Express Routing', category: 'tutorial' },
    { id: 3, title: 'Express Middleware', category: 'tutorial' },
    { id: 4, title: 'Node.js Express', category: 'documentation' },
    { id: 5, title: 'Express Security', category: 'best-practices' }
  ];

  // Filter by search term
  let results = allResults;
  if (searchQuery) {
    results = results.filter(item =>
      item.title.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }

  // Filter by category
  if (category !== 'all') {
    results = results.filter(item => item.category === category);
  }

  // Apply limit
  results = results.slice(0, parseInt(limit));

  res.json({
    query: searchQuery,
    category: category,
    limit: parseInt(limit),
    results: results,
    totalFound: results.length
  });
});
```

Test URLs:
- `http://localhost:3000/search?q=express` → Finds all with "express"
- `http://localhost:3000/search?category=tutorial` → Only tutorials
- `http://localhost:3000/search?q=express&category=tutorial` → Both filters
- `http://localhost:3000/search?q=express&limit=2` → Only 2 results

### Default Values for Query Parameters

Query parameters are optional. Use `||` to provide defaults:

```javascript
const searchTerm = req.query.q || '';          // '' if not provided
const page = parseInt(req.query.page) || 1;    // 1 if not provided
const limit = parseInt(req.query.limit) || 20; // 20 if not provided
```

This prevents errors when parameters are missing.

### Route Parameters vs Query Parameters

They serve different purposes:

**Route Parameters** - Identify a specific resource:
```
GET /users/5          - Get user with ID 5
GET /posts/42         - Get post with ID 42
GET /products/xyz     - Get product with ID xyz
```

**Query Parameters** - Filter, sort, or search:
```
GET /users?role=admin           - Get users with admin role
GET /posts?sort=date&limit=10   - Get posts sorted by date, limit 10
GET /search?q=javascript&page=2 - Search for javascript, page 2
```

### URL Encoding in Query Parameters

Special characters in query parameters must be URL-encoded:

```
Space = %20
? = %3F
& = %26
= = %3D
```

Good news: Express automatically decodes these for you!

```javascript
// URL: /search?q=web%20development
app.get('/search', (req, res) => {
  console.log(req.query.q);  // Prints: "web development" (decoded)
});
```

### Key Takeaway

- **Route parameters** (`/:id`) identify specific resources
- **Query parameters** (`?q=value`) filter and search
- Use `req.params` for route parameters
- Use `req.query` for query parameters
- Always provide defaults for query parameters
- Always validate and use appropriate HTTP status codes

---

## Section 5: Request and Response Objects

### Understanding req and res

In every route handler, you receive two critical objects:

```javascript
app.get('/example', (req, res) => {
  // req = request object (what the client sent)
  // res = response object (what we send back)
});
```

These objects contain everything you need to process a request and send a response.

### The Request Object (req)

The request object contains information about the client's request:

#### req.method
The HTTP method used:
```javascript
app.get('/test', (req, res) => {
  console.log(req.method);  // 'GET'
});

app.post('/test', (req, res) => {
  console.log(req.method);  // 'POST'
});
```

#### req.path and req.url
The path or full URL:
```javascript
// Request to: /users/5?sort=name
console.log(req.path);     // '/users/5'
console.log(req.url);      // '/users/5?sort=name'
```

#### req.params
Route parameters extracted from the URL:
```javascript
app.get('/users/:id/posts/:postId', (req, res) => {
  console.log(req.params.id);       // '123' from /users/123/posts/...
  console.log(req.params.postId);   // '456' from .../posts/456
});
```

#### req.query
Query string parameters as an object:
```javascript
// Request to: /search?q=express&limit=5
app.get('/search', (req, res) => {
  console.log(req.query);      // { q: 'express', limit: '5' }
  console.log(req.query.q);    // 'express'
  console.log(req.query.limit); // '5' (note: it's a string!)
});
```

**Important**: Query parameter values are always strings. Convert them if needed:
```javascript
const limit = parseInt(req.query.limit);  // Convert to number
const page = parseFloat(req.query.page);  // Convert to decimal
```

#### req.body
The request body (only for POST/PUT):
```javascript
app.post('/api/users', (req, res) => {
  // With app.use(express.json()) middleware:
  console.log(req.body);        // { name: 'Alice', age: 30 }
  console.log(req.body.name);   // 'Alice'
  console.log(req.body.age);    // 30
});
```

**Critical**: To use `req.body`, you must have middleware:
```javascript
app.use(express.json());        // Required!
```

#### req.headers
HTTP headers sent by the client:
```javascript
app.get('/test', (req, res) => {
  console.log(req.headers);                    // All headers
  console.log(req.headers['content-type']);   // 'application/json'
  console.log(req.headers['user-agent']);     // Browser info
});
```

### The Response Object (res)

The response object is used to send data back to the client:

#### res.send()
Send text or HTML:
```javascript
app.get('/text', (req, res) => {
  res.send('Hello, World!');
});

app.get('/html', (req, res) => {
  res.send('<h1>Hello</h1><p>This is HTML</p>');
});
```

The `Content-Type` is automatically set based on what you send.

#### res.json()
Send a JavaScript object as JSON:
```javascript
app.get('/data', (req, res) => {
  res.json({
    success: true,
    message: 'Here is your data',
    items: [1, 2, 3],
    user: { name: 'Alice', age: 30 }
  });
});
```

This automatically:
- Converts the object to JSON
- Sets `Content-Type: application/json`
- Sends it to the client

#### res.sendFile()
Send a file from the server:
```javascript
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});
```

`__dirname` is a Node.js variable containing the current directory.

#### res.status()
Set the HTTP status code:
```javascript
// 200 OK (this is the default)
res.status(200).json({ success: true });

// 201 Created
res.status(201).json({ success: true, id: 123 });

// 400 Bad Request
res.status(400).json({ error: 'Invalid input' });

// 404 Not Found
res.status(404).json({ error: 'Not found' });

// 500 Server Error
res.status(500).json({ error: 'Internal server error' });
```

You can chain status with other methods:
```javascript
res.status(201).json(data);
res.status(404).send('Not found');
```

#### res.redirect()
Redirect to another URL:
```javascript
app.get('/old', (req, res) => {
  res.redirect('/new');  // Redirect to /new
});

app.get('/google', (req, res) => {
  res.redirect('https://google.com');  // Redirect to external site
});
```

#### res.set()
Set custom response headers:
```javascript
app.get('/headers', (req, res) => {
  res.set('Custom-Header', 'custom-value');
  res.set('X-Custom', 'hello');
  res.send('Headers set!');
});
```

### Request/Response Flow

Here's what happens when a request comes in:

```javascript
// 1. Client sends a request
// GET /users/123 with body {"search": "alice"}

app.get('/users/:id', (req, res) => {
  // 2. Express creates req and res objects

  // 3. We read from req
  console.log(req.params.id);    // '123'
  console.log(req.body);          // { search: 'alice' }

  // 4. We do our work (process data, query database, etc.)
  const user = findUserById(123);

  // 5. We write to res
  res.status(200).json({
    success: true,
    user: user
  });

  // 6. Express sends the response to the client
  // The client receives the JSON with status 200
});
```

### Important: Only Send ONE Response

A critical rule: you can only send one response per request. Sending a second response causes an error:

```javascript
// ❌ WRONG - Sends two responses
app.get('/bad', (req, res) => {
  res.json({ message: 'First response' });
  res.json({ message: 'Second response' }); // ERROR!
});

// ✅ CORRECT - Sends one response
app.get('/good', (req, res) => {
  if (someCondition) {
    res.json({ message: 'Condition met' });
  } else {
    res.json({ message: 'Condition not met' });
  }
  // Only one path runs, so one response
});
```

### Complete Request/Response Example

Here's a practical example:

```javascript
app.post('/api/users', (req, res) => {
  // Read from request
  const name = req.body.name;
  const email = req.body.email;
  const age = req.query.adult === 'true' ? 'adult' : 'minor'; // From query

  // Validate
  if (!name || !email) {
    return res.status(400).json({
      success: false,
      error: 'Name and email are required'
    });
  }

  // Process (in real app, save to database)
  const newUser = {
    id: Math.floor(Math.random() * 10000),
    name: name,
    email: email,
    age: age,
    created: new Date()
  };

  // Send response
  res.status(201).json({
    success: true,
    message: 'User created',
    user: newUser
  });
});
```

Test with curl:
```bash
curl -X POST http://localhost:3000/api/users?adult=true \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "email": "alice@example.com"}'
```

### Key Takeaway

- `req` contains everything about the request
- `res` is how you send a response back
- Always set appropriate status codes
- You can only send one response per request
- Chain methods like `res.status(201).json(data)`

---

## Section 6: Middleware Basics

### What is Middleware?

Middleware is code that runs during the request-response cycle. It can:
- Inspect requests
- Modify requests or responses
- Perform operations before a route handler runs
- End a request early with a response
- Pass control to the next middleware

Think of middleware as workers on an assembly line, each doing their job and passing the item forward.

### How Middleware Works

Middleware runs in order:

```
Request comes in
     ↓
Middleware 1 runs (maybe logs the request)
     ↓
Middleware 2 runs (maybe parses JSON)
     ↓
Middleware 3 runs (maybe checks authentication)
     ↓
Route handler runs
     ↓
Response is sent
```

### Basic Middleware Function

All middleware functions have the same signature:

```javascript
app.use((req, res, next) => {
  // Do something with the request
  // Call next() to move to the next middleware
  next();
});
```

The three parameters:
- `req` - The request object
- `res` - The response object
- `next` - A function to pass control to the next middleware

### Built-in Middleware

Express comes with useful middleware:

#### Parsing JSON
```javascript
// Parses JSON request bodies
// Without this, POST routes can't access req.body for JSON
app.use(express.json());
```

Example of what it does:
```
Raw request body: {"name":"Alice","age":30}
After middleware:  req.body = { name: 'Alice', age: 30 }
```

#### Parsing Form Data
```javascript
// Parses URL-encoded form data from HTML forms
app.use(express.urlencoded({ extended: true }));
```

#### Serving Static Files
```javascript
// Serves HTML, CSS, images, etc. from the public folder
app.use(express.static('public'));
```

Now any file in `public/` is accessible:
- `public/index.html` → `http://localhost:3000/index.html`
- `public/css/style.css` → `http://localhost:3000/css/style.css`
- `public/images/logo.png` → `http://localhost:3000/images/logo.png`

### Custom Middleware

Create your own middleware for logging, authentication, or other tasks:

#### Logging Middleware
```javascript
// Log every request
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  // Important: always call next() to continue
  next();
});
```

Every request now logs:
```
[14:23:45] GET /
[14:23:46] GET /about
[14:23:47] POST /api/echo
```

#### Authentication Middleware
```javascript
// Check if user is authenticated
app.use((req, res, next) => {
  const token = req.headers.authorization;

  if (!token) {
    // If no token, send error and DON'T call next()
    return res.status(401).json({ error: 'Not authenticated' });
  }

  // Token exists, so continue to next middleware
  next();
});
```

#### Request Timing Middleware
```javascript
// Measure how long each request takes
app.use((req, res, next) => {
  const start = Date.now();

  // Run the next middleware/route
  next();

  // CAUTION: This actually runs before the response,
  // so timing won't be accurate this way
  const duration = Date.now() - start;
  console.log(`${req.method} ${req.path} took ${duration}ms`);
});
```

Better approach using res.on():
```javascript
app.use((req, res, next) => {
  const start = Date.now();

  // Tell Express to run this when response ends
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.path} took ${duration}ms`);
  });

  next();
});
```

### Calling next() - The Critical Part

Middleware must call `next()` to pass control forward:

```javascript
// ✅ CORRECT - Calls next(), so request continues
app.use((req, res, next) => {
  console.log('Middleware 1');
  next();  // Pass to next middleware
});

app.use((req, res, next) => {
  console.log('Middleware 2');
  next();
});

app.get('/', (req, res) => {
  res.send('Hello!');
});

// Request output:
// "Middleware 1"
// "Middleware 2"
// Response sent
```

```javascript
// ❌ WRONG - Forgets next(), so request hangs
app.use((req, res, next) => {
  console.log('Middleware');
  // Forgot next()!
});

app.get('/', (req, res) => {
  res.send('Hello!');  // This never runs
});

// Request output:
// "Middleware"
// ... then browser waits forever (times out)
```

### Middleware vs Route Handlers

There's an important difference:

**Middleware** - Runs on EVERY request (unless you specify a path):
```javascript
app.use(middleware);  // Runs on all requests
```

**Route handlers** - Run only on matching paths:
```javascript
app.get('/', handler);  // Runs only on GET /
```

### Path-Specific Middleware

You can limit middleware to specific paths:

```javascript
// Middleware for all /api/* paths
app.use('/api', (req, res, next) => {
  console.log('API request');
  next();
});

// This logs "API request"
GET /api/data

// This doesn't log "API request"
GET /about
```

### Order Matters

Middleware runs in the order you define it:

```javascript
// 1. This runs first
app.use((req, res, next) => {
  console.log('First');
  next();
});

// 2. This runs second
app.use((req, res, next) => {
  console.log('Second');
  next();
});

// 3. The route runs third
app.get('/', (req, res) => {
  res.send('Hello');
});

// Output:
// First
// Second
// (response sent)
```

### Middleware That Ends the Request

You don't have to call `next()` - you can send a response instead:

```javascript
// Middleware that ends the request
app.use((req, res, next) => {
  if (req.path === '/admin') {
    // Don't call next(), just send a response
    return res.status(403).json({ error: 'Admin access denied' });
  }

  // If not admin, continue
  next();
});

// Requests to /admin don't reach routes
// Other requests continue normally
```

### Real-World Server.js Middleware

The server.js file uses these middleware:

```javascript
// 1. Parse JSON bodies
app.use(express.json());

// 2. Parse form data
app.use(express.urlencoded({ extended: true }));

// 3. Serve static files
app.use(express.static('public'));

// 4. Custom logging
app.use((req, res, next) => {
  const timestamp = new Date().toLocaleTimeString();
  console.log(`[${timestamp}] ${req.method} ${req.path}`);
  next();
});

// Then routes are defined...
```

### Key Takeaway

- Middleware runs during the request-response cycle
- Always call `next()` to pass control to the next middleware
- Middleware order matters
- You can send a response instead of calling `next()`
- Use middleware for logging, authentication, parsing, and more

---

## Section 7: Serving Static Files

### What are Static Files?

Static files are files that don't change:
- HTML pages
- CSS stylesheets
- JavaScript files
- Images
- Videos
- Any other assets

These files are identical every time you serve them (unlike dynamic responses generated by route handlers).

### The Problem Without Static File Serving

Without Express's static file serving, you'd need a route for every file:

```javascript
// ❌ Very tedious without express.static()
app.get('/index.html', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});

app.get('/style.css', (req, res) => {
  res.sendFile(__dirname + '/public/css/style.css');
});

app.get('/script.js', (req, res) => {
  res.sendFile(__dirname + '/public/js/script.js');
});

app.get('/logo.png', (req, res) => {
  res.sendFile(__dirname + '/public/images/logo.png');
});

// And a route for every other file... This gets old fast!
```

### The Solution: express.static()

Express provides a middleware that automatically serves files from a directory:

```javascript
app.use(express.static('public'));
```

This single line replaces all those route handlers! Now:
- `public/index.html` → `http://localhost:3000/index.html`
- `public/css/style.css` → `http://localhost:3000/css/style.css`
- `public/js/script.js` → `http://localhost:3000/js/script.js`
- `public/images/logo.png` → `http://localhost:3000/images/logo.png`

### How Static File Serving Works

When a request comes in:
1. Express checks if the file exists in the static directory
2. If it exists, Express sends the file (middleware handles it)
3. If it doesn't exist, control passes to the next middleware/route
4. If nothing matches, the 404 route handles it

### File Structure

Typically, you organize static files like this:

```
lesson-14-express-basics/
├── server.js
├── package.json
└── public/                    ← Static files go here
    ├── index.html
    ├── css/
    │   └── style.css
    ├── js/
    │   └── script.js
    └── images/
        ├── logo.png
        └── icon.jpg
```

Then in server.js:
```javascript
app.use(express.static('public'));
```

### Accessing Static Files

In your HTML, reference static files without the `public/` prefix:

```html
<!-- index.html in public/ -->
<html>
  <head>
    <!-- References public/css/style.css -->
    <link rel="stylesheet" href="/css/style.css">
  </head>
  <body>
    <h1>Home Page</h1>
    <img src="/images/logo.png" alt="Logo">
    <!-- References public/js/script.js -->
    <script src="/js/script.js"></script>
  </body>
</html>
```

Notice: You use `/css/style.css` not `/public/css/style.css`. The public folder is invisible to the client.

### Serving the Home Page

A common pattern is to serve index.html when someone visits the root:

```javascript
app.use(express.static('public'));

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});
```

Actually, even simpler: Express automatically serves `index.html` when a directory is requested:

```javascript
app.use(express.static('public'));
// Now GET / automatically serves public/index.html
// And GET /about automatically serves public/about/index.html (if it exists)
```

### Multiple Static Directories

You can serve files from multiple directories:

```javascript
app.use(express.static('public'));
app.use(express.static('uploads'));
app.use(express.static('downloads'));
```

Files from all three directories become accessible.

### Serving Files with a Prefix

You can serve static files under a URL path:

```javascript
// Serve public files under /static/
app.use('/static', express.static('public'));
```

Now:
- `public/style.css` → `http://localhost:3000/static/style.css`
- `public/images/logo.png` → `http://localhost:3000/static/images/logo.png`

This is useful for organizing many assets.

### Real-World Example from server.js

The server.js file uses:

```javascript
// Serve any file from public/
app.use(express.static('public'));

// Then provide a specific route for the home page
app.get('/', (req, res) => {
  res.sendFile(__dirname + '/public/index.html');
});
```

When someone visits `http://localhost:3000`:
1. The `static('public')` middleware checks if `/` (root) is a file
2. It's not, so it continues
3. The `app.get('/')` route handles it
4. It sends `/public/index.html`

When someone visits `http://localhost:3000/style.css`:
1. The `static('public')` middleware finds `public/style.css`
2. It returns the file immediately
3. No route handler needed

### MIME Types

Express automatically sets the correct `Content-Type` header based on file extension:

- `.html` → `text/html`
- `.css` → `text/css`
- `.js` → `application/javascript`
- `.json` → `application/json`
- `.png` → `image/png`
- `.jpg` → `image/jpeg`
- `.gif` → `image/gif`
- `.pdf` → `application/pdf`

This is important because browsers need to know the file type to display it correctly.

### Caching Static Files

Express can help browsers cache static files for performance:

```javascript
app.use(express.static('public', {
  maxAge: '1d'  // Cache for 1 day
}));
```

With caching:
- First request: Browser downloads and caches the file
- Subsequent requests: Browser uses the cached version (much faster!)

### Setting Custom Headers for Static Files

```javascript
app.use(express.static('public', {
  setHeaders: function(res, path, stat) {
    res.set('Cache-Control', 'public, max-age=3600');
    res.set('X-Custom-Header', 'value');
  }
}));
```

### Key Takeaway

- Static files are served from a designated directory (usually `public/`)
- Use `app.use(express.static('public'))` to enable static file serving
- Static files don't need individual route handlers
- Reference static files in HTML without the `public/` prefix
- Organize static files into subdirectories (css/, js/, images/)
- Express automatically sets the correct `Content-Type` header

---

## Section 8: Error Handling and 404 Routes

### HTTP Status Codes - A Quick Review

HTTP status codes tell clients whether a request succeeded:

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK - Success | GET request found data |
| 201 | Created - New resource made | POST created a user |
| 400 | Bad Request - Client error | Invalid data sent |
| 401 | Unauthorized - Not authenticated | Missing login |
| 403 | Forbidden - Authenticated but denied | No permission |
| 404 | Not Found - Route doesn't exist | Invalid URL path |
| 500 | Server Error - Code error | Bug in your code |

### The 404 Error - Request Not Found

A 404 error happens when a client requests a URL path that doesn't match any route:

```javascript
// What if someone visits /this-does-not-exist?
// None of the above routes match
// The server must return a 404
```

### The Catch-All Route

To handle unmapped routes, define a catch-all route at the END using `*`:

```javascript
// This catches any path that didn't match above routes
app.get('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found',
    path: req.path
  });
});
```

The `*` is a wildcard that matches ANY path.

### Why the Catch-All Must Be Last

Express checks routes in order. Define specific routes first, then the catch-all:

```javascript
// ✅ CORRECT - Specific routes first, catch-all last
app.get('/', (req, res) => { res.send('Home'); });
app.get('/about', (req, res) => { res.send('About'); });
app.post('/api/create', (req, res) => { res.json({ ok: true }); });

app.get('*', (req, res) => { res.status(404).json({ error: 'Not found' }); });
```

```javascript
// ❌ WRONG - Catch-all first, so specific routes never match
app.get('*', (req, res) => { res.status(404).json({ error: 'Not found' }); });

app.get('/', (req, res) => { res.send('Home'); }); // Never runs!
app.get('/about', (req, res) => { res.send('About'); }); // Never runs!
```

### Complete 404 Handler Example

From server.js:

```javascript
app.get('*', (req, res) => {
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
```

This provides helpful information about what routes ARE available.

### Error Responses

When an error occurs, respond with the appropriate status and message:

```javascript
app.get('/api/users/:id', (req, res) => {
  const userId = req.params.id;

  // Look up user
  const user = findUserById(userId);

  if (!user) {
    // 404 - Record not found
    return res.status(404).json({
      success: false,
      error: `User with ID ${userId} not found`,
      userId: userId
    });
  }

  // 200 - Success (default)
  res.json({
    success: true,
    user: user
  });
});
```

### Validation Errors

When a client sends bad data, use 400 Bad Request:

```javascript
app.post('/api/create-user', (req, res) => {
  const name = req.body.name;
  const email = req.body.email;

  // Validate
  if (!name) {
    return res.status(400).json({
      success: false,
      error: 'Name is required'
    });
  }

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      error: 'Valid email is required'
    });
  }

  // If we get here, validation passed
  const newUser = { id: 1, name, email };
  res.status(201).json({
    success: true,
    user: newUser
  });
});
```

### Server Errors

When something breaks in your code, use 500 Server Error:

```javascript
app.get('/risky', (req, res) => {
  try {
    // Some code that might throw an error
    const result = riskyOperation();
    res.json(result);
  } catch (error) {
    // Send 500 error
    res.status(500).json({
      success: false,
      error: 'Something went wrong',
      message: error.message  // Include error details in development
    });
  }
});

function riskyOperation() {
  throw new Error('Something broke!');
}
```

### Custom Error Messages

Always include helpful error information:

```javascript
// ❌ Not helpful
res.status(404).send('Not found');

// ✅ Helpful
res.status(404).json({
  success: false,
  error: 'User not found',
  userId: requestedId,
  availableIds: [1, 2, 3, 4, 5],
  suggestion: 'Try requesting user ID 1, 2, 3, 4, or 5'
});
```

### Error Handling Middleware

You can create middleware to handle all errors:

```javascript
// Place this AFTER all other middleware and routes
app.use((err, req, res, next) => {
  console.error('Error:', err);

  res.status(500).json({
    success: false,
    error: 'Something went wrong',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Internal server error'
  });
});
```

**Important**: Error-handling middleware has 4 parameters: `(err, req, res, next)`

### Handling Different HTTP Methods

You might want different responses for different methods:

```javascript
// This only handles GET
app.get('/data', (req, res) => {
  res.json({ data: 'here' });
});

// What if someone POST to /data?
// The catch-all route catches it
```

To explicitly handle all methods on a path:

```javascript
app.get('/data', (req, res) => {
  res.json({ data: 'here' });
});

app.post('/data', (req, res) => {
  // Handle POST differently
  res.status(201).json({ created: true });
});

// GET and POST work
// But DELETE, PUT to /data still returns 404
```

### Custom 404 Page

For a user-friendly 404, send HTML instead of JSON:

```javascript
app.get('*', (req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>404 - Not Found</title>
        <style>
          body { font-family: Arial; text-align: center; padding: 50px; }
          h1 { color: #333; }
          p { color: #666; }
          a { color: #0066cc; }
        </style>
      </head>
      <body>
        <h1>404 - Page Not Found</h1>
        <p>The page you're looking for doesn't exist.</p>
        <p><a href="/">Go Home</a></p>
      </body>
    </html>
  `);
});
```

### Key Takeaway

- Always return appropriate HTTP status codes
- Use 400 for client errors (bad data)
- Use 404 for "not found" errors
- Use 500 for server errors (bugs)
- Place the catch-all 404 route at the very end
- Provide helpful error messages
- Include relevant details (ID, available options, etc.)

---

## Putting It All Together

The server.js file demonstrates all these concepts working together:

1. **Setup** - Import Express and create app
2. **Middleware** - Parse JSON, serve static files, log requests
3. **Routes** - Handle GET and POST requests
4. **Parameters** - Extract dynamic values from URLs
5. **Responses** - Send JSON and HTML with appropriate status codes
6. **Error handling** - Provide 404 responses for unmapped routes

Now that you understand each concept, study how they fit together in the complete server.js file. Then move on to the EXERCISE.md file to practice what you've learned!

---

**Congratulations!** You now understand the fundamentals of Express.js and can build basic web servers and APIs. The next step is to practice with the exercises, then explore more advanced topics like databases, authentication, and deployment.
