# Lesson 15: Request & Response Handling

## Overview

This lesson provides a comprehensive deep dive into HTTP request and response handling with Express.js. You will learn how to handle different content types, parse various request formats, return different response types, and use appropriate HTTP status codes.

## Learning Objectives

By completing this lesson, you will:

1. **Understand HTTP Fundamentals**
   - HTTP methods (GET, POST, PUT, DELETE, PATCH)
   - Request-response cycle
   - Stateless nature of HTTP

2. **Master Request Parsing**
   - Parse JSON content (application/json)
   - Parse form data (application/x-www-form-urlencoded)
   - Parse plain text (text/plain)
   - Extract query parameters from URL (?key=value)
   - Extract route parameters from URL path (/:param)
   - Access request headers

3. **Master Response Handling**
   - Send JSON responses (res.json())
   - Send HTML responses (res.send() with HTML)
   - Send plain text responses
   - Send files for download (res.sendFile())
   - Use redirects (res.redirect())
   - Set custom response headers

4. **Use HTTP Status Codes Correctly**
   - 200 OK - Successful request
   - 201 Created - Resource created successfully
   - 400 Bad Request - Client error, invalid data
   - 404 Not Found - Resource doesn't exist
   - 500 Internal Server Error - Server error
   - 302 Found - Redirect

5. **Implement Practical Patterns**
   - Request validation and error handling
   - Content negotiation (different response types)
   - RESTful API design basics
   - Middleware for request parsing

## Project Structure

```
lesson-15-request-response/
├── package.json              # Dependencies
├── server.js                 # Express server with 15 routes
├── public/
│   ├── index.html           # UI with interactive forms
│   ├── styles.css           # Professional styling
│   ├── client.js            # Fetch examples
│   └── sample-data.json     # Generated on first download
├── README.md                # This file
├── LEARNING_GUIDE.md        # Detailed concepts guide
├── EXERCISE.md              # Practice exercises
└── TESTING_GUIDE.md         # curl command examples
```

## Quick Start

### Installation

```bash
cd /path/to/lesson-15-request-response
npm install
```

### Running the Server

```bash
npm start
```

The server will start on `http://localhost:3000`

### Testing the API

1. **Web Browser**: Open `http://localhost:3000` - Interactive UI for testing
2. **Curl**: Use commands from TESTING_GUIDE.md
3. **Postman**: Import the API and test endpoints
4. **Browser DevTools**: Check Network tab and Console

## HTTP Methods

### GET
- Retrieves data from the server
- No request body
- Should be idempotent (safe to repeat)
- Parameters in URL (query string)

```javascript
// Client
fetch('/api/user/123?sort=name', { method: 'GET' })

// Server
app.get('/api/user/:id', (req, res) => {
  const id = req.params.id;
  const sort = req.query.sort;
});
```

### POST
- Sends data to the server
- Includes request body with data
- May create new resources
- Parameters in body or URL

```javascript
// Client
fetch('/api/users', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'John' })
})

// Server
app.post('/api/users', (req, res) => {
  const data = req.body;
});
```

## Content Types (MIME Types)

### application/json
JSON format - Most common for APIs

```javascript
// Sending
fetch('/api/data', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'John' })
})

// Receiving
app.use(express.json());
app.post('/api/data', (req, res) => {
  const data = req.body; // { name: 'John' }
});
```

### application/x-www-form-urlencoded
HTML form format - Key-value pairs

```javascript
// Client - HTML form
<form method="POST" action="/api/form">
  <input type="text" name="username">
  <input type="email" name="email">
  <button type="submit">Submit</button>
</form>

// Sending programmatically
const formData = new FormData();
formData.append('username', 'john');
formData.append('email', 'john@example.com');
fetch('/api/form', { method: 'POST', body: formData })

// Server
app.use(express.urlencoded({ extended: true }));
app.post('/api/form', (req, res) => {
  const username = req.body.username;
  const email = req.body.email;
});
```

### text/plain
Plain text format

```javascript
// Sending
fetch('/api/text', {
  method: 'POST',
  headers: { 'Content-Type': 'text/plain' },
  body: 'This is plain text'
})

// Server
app.use(express.text());
app.post('/api/text', (req, res) => {
  const text = req.body; // 'This is plain text'
});
```

## Request Components

### req.method
HTTP method used (GET, POST, etc.)

```javascript
if (req.method === 'GET') { }
if (req.method === 'POST') { }
```

### req.url / req.path
Full URL or just the path

```javascript
req.url  // '/api/user/123?sort=name'
req.path // '/api/user/123'
```

### req.headers
All request headers as an object

```javascript
console.log(req.headers);
// {
//   'host': 'localhost:3000',
//   'content-type': 'application/json',
//   'content-length': '15',
//   'user-agent': 'Mozilla/5.0...'
// }

// Access specific header
const contentType = req.get('content-type');
```

### req.query
Query string parameters (?key=value)

```javascript
// Request: GET /api/search?name=john&age=30
req.query // { name: 'john', age: '30' }
```

### req.params
Route parameters from URL pattern

```javascript
// Route pattern: /api/user/:id/:action
// Request: GET /api/user/123/details
req.params // { id: '123', action: 'details' }
```

### req.body
Request body (parsed by middleware)

```javascript
// Client sends JSON: { name: 'John', age: 30 }
req.body // { name: 'John', age: 30 }
```

## Response Methods

### res.json(object)
Send JSON response

```javascript
res.json({ name: 'John', age: 30 });
// Automatically sets Content-Type: application/json
// Automatically sets 200 status code
```

### res.status(code).json(object)
Send JSON with custom status code

```javascript
res.status(201).json({ id: 1, created: true });
res.status(400).json({ error: 'Bad request' });
res.status(404).json({ error: 'Not found' });
```

### res.send(data)
Send text, HTML, or JSON

```javascript
res.send('Hello world');
res.send('<h1>HTML Response</h1>');
res.send({ name: 'John' }); // JSON
```

### res.type(type).send(data)
Send response with specific content type

```javascript
res.type('text/plain').send('Plain text');
res.type('text/html').send('<h1>HTML</h1>');
res.type('application/json').send({ data: 'value' });
```

### res.set(header, value)
Set response headers

```javascript
res.set('X-Custom-Header', 'value');
res.set({
  'X-Custom-Header': 'value',
  'Cache-Control': 'no-cache'
});
res.json({ data: 'value' });
```

### res.sendFile(path)
Send file for download

```javascript
res.sendFile('/path/to/file.pdf');
// Sets Content-Disposition: attachment automatically
```

### res.redirect(url)
Redirect to another URL

```javascript
res.redirect('/api/echo-headers');      // Relative
res.redirect('http://example.com');     // Absolute
res.redirect(302, '/new-location');     // With status code
```

## HTTP Status Codes

### 2xx Success
- **200 OK**: Request successful, response body included
- **201 Created**: Resource created successfully
- **204 No Content**: Request successful, no response body

### 3xx Redirection
- **301 Moved Permanently**: Resource moved, update bookmarks
- **302 Found**: Temporary redirect
- **304 Not Modified**: Cached response still valid

### 4xx Client Error
- **400 Bad Request**: Invalid request data, client error
- **401 Unauthorized**: Authentication required
- **403 Forbidden**: Authenticated but not authorized
- **404 Not Found**: Resource doesn't exist
- **405 Method Not Allowed**: HTTP method not allowed

### 5xx Server Error
- **500 Internal Server Error**: Unexpected server error
- **502 Bad Gateway**: Invalid response from upstream server
- **503 Service Unavailable**: Server temporarily unavailable

## Available Routes

### 1. GET /api/echo-headers
Echoes back request headers

**Response**: JSON with all request headers

### 2. POST /api/parse-json
Parses JSON request body

**Input**: `Content-Type: application/json` with JSON data
**Response**: 200 with parsed data or 400 if invalid

### 3. POST /api/parse-form
Parses form-urlencoded data

**Input**: `Content-Type: application/x-www-form-urlencoded`
**Response**: 200 with form data or 400 if missing required fields

### 4. POST /api/parse-text
Parses plain text

**Input**: `Content-Type: text/plain` with text data
**Response**: 200 with text info or 400 if empty

### 5. GET /api/query-params?name=...&age=...
Extracts query parameters

**Response**: 200 with extracted parameters or 400 if name missing

### 6. GET /api/user/:id/:action
Extracts route parameters

**Response**: 200 with user data based on action, 400 if invalid action

### 7. POST /api/create-resource
Creates a resource (201 Created)

**Input**: JSON with name and description
**Response**: 201 with created resource and Location header

### 8. GET /api/resource/:id
Retrieves a resource

**Response**: 200 with resource or 404 if not found

### 9. POST /api/validate-data
Validates request data

**Input**: JSON with email, age, password
**Response**: 200 if valid or 400 with validation errors

### 10. GET /api/download-sample
Downloads sample JSON file

**Response**: File download with proper headers

### 11. GET /api/redirect-example
Demonstrates redirect

**Response**: 302 redirect to /api/echo-headers

### 12. GET /api/set-headers-example
Sets custom response headers

**Response**: 200 with JSON and custom X-* headers

### 13. GET /api/html-response
Returns HTML response

**Response**: HTML document with Content-Type header

### 14. GET /api/text-response
Returns plain text response

**Response**: Plain text with Content-Type header

### 15. POST /api/complete-flow
Complete request/response demonstration

**Response**: 200 with complete request inspection

## Key Concepts

### Middleware
Middleware processes requests before they reach route handlers:

```javascript
// Parse JSON bodies
app.use(express.json());

// Parse form data
app.use(express.urlencoded({ extended: true }));

// Parse text
app.use(express.text());

// Custom middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next(); // Pass to next middleware/route
});
```

### Status Codes
Always use appropriate status codes:

```javascript
// Success
res.status(200).json({ success: true });
res.status(201).json({ created: true });

// Client error
res.status(400).json({ error: 'Bad request' });
res.status(404).json({ error: 'Not found' });

// Server error
res.status(500).json({ error: 'Server error' });
```

### Headers
Pass metadata about request/response:

```javascript
// Request headers
const auth = req.get('authorization');
const type = req.get('content-type');

// Response headers
res.set('Content-Type', 'application/json');
res.set('X-Custom-Header', 'value');
res.set({
  'Header1': 'value1',
  'Header2': 'value2'
});
```

### Content Negotiation
Different response types for different requests:

```javascript
if (req.query.format === 'json') {
  res.json(data);
} else if (req.query.format === 'csv') {
  res.type('text/csv').send(csvData);
} else {
  res.type('html').send(`<h1>${data.title}</h1>`);
}
```

## Common Patterns

### Validation Pattern
```javascript
app.post('/api/users', (req, res) => {
  const { email, age } = req.body;

  // Validate
  if (!email || !age) {
    return res.status(400).json({
      error: 'Validation failed',
      errors: ['email required', 'age required']
    });
  }

  // Process
  res.status(201).json({ id: 1, email, age });
});
```

### Error Handling Pattern
```javascript
app.get('/api/resource/:id', (req, res) => {
  const resource = findResource(req.params.id);

  if (!resource) {
    return res.status(404).json({
      error: 'Not found',
      message: 'Resource does not exist'
    });
  }

  res.json(resource);
});
```

### Content Type Detection
```javascript
const contentType = req.get('content-type');

if (contentType.includes('application/json')) {
  const data = req.body;
} else if (contentType.includes('application/x-www-form-urlencoded')) {
  const formData = req.body;
} else if (contentType.includes('text/plain')) {
  const text = req.body;
}
```

## Testing Methods

### Browser
1. Open `http://localhost:3000`
2. Use interactive forms
3. Check Network tab in DevTools
4. View request/response details

### curl
```bash
# GET request
curl http://localhost:3000/api/echo-headers

# POST with JSON
curl -X POST http://localhost:3000/api/parse-json \
  -H "Content-Type: application/json" \
  -d '{"name":"John"}'

# POST with form data
curl -X POST http://localhost:3000/api/parse-form \
  -d "username=john&email=john@example.com"

# Query parameters
curl "http://localhost:3000/api/query-params?name=John&age=30"
```

### Postman
1. Create GET request to `http://localhost:3000/api/echo-headers`
2. Create POST request to `http://localhost:3000/api/parse-json`
3. Set Content-Type header
4. Add JSON body
5. Send and view response

## Next Steps

1. **Read** LEARNING_GUIDE.md for detailed concepts
2. **Practice** EXERCISE.md with hands-on exercises
3. **Test** using TESTING_GUIDE.md with curl commands
4. **Modify** routes to add your own request/response handling
5. **Build** your own API following these patterns

## Additional Resources

- [MDN: HTTP Overview](https://developer.mozilla.org/en-US/docs/Web/HTTP)
- [Express Middleware Documentation](https://expressjs.com/en/guide/using-middleware.html)
- [HTTP Status Codes Reference](https://httpwg.org/specs/rfc7231.html)
- [REST API Design Guidelines](https://restfulapi.net/)

## Troubleshooting

### "Cannot GET /api/..."
The route is not defined. Check the spelling and method (GET vs POST).

### "Unexpected token < in JSON at position 0"
Server is returning HTML instead of JSON. Check Content-Type header.

### "Cannot read property of undefined"
Middleware might not be set up correctly. Verify middleware order in server.js.

### Request body is empty
Make sure:
1. Appropriate middleware is loaded (`express.json()`, etc.)
2. Content-Type header is set correctly
3. Data is actually being sent

## Summary

This lesson covers:
- HTTP request structure and parsing
- HTTP response structure and methods
- Content type handling (JSON, form, text)
- Parameter extraction (query, route, body)
- Status code usage
- Header manipulation
- File downloads and redirects
- Error handling patterns

Master these concepts and you'll be able to build robust APIs and web services!
