# Exercises: Request & Response Handling

Complete these exercises to practice HTTP request and response handling. Each exercise builds on your understanding.

## Exercise 1: Basic JSON and Form Data Parsing

**Difficulty**: Easy
**Time**: 15-20 minutes
**Concepts**: JSON parsing, form data parsing, status codes

### Task

Create a new route that:
1. Accepts both JSON and form data
2. Validates the data
3. Returns appropriate status codes

### Requirements

Add these routes to `server.js`:

```
POST /exercise1/json-or-form
  - Accept JSON or form data
  - Validate that "name" and "email" are present
  - Return 400 if invalid
  - Return 200 with the data if valid
```

### Starter Code

Add this to server.js:

```javascript
// EXERCISE 1: JSON or Form Data
app.post('/exercise1/json-or-form', (req, res) => {
  // TODO: Get name and email from req.body
  // TODO: Validate both are present
  // TODO: Return 400 if invalid
  // TODO: Return 200 with data if valid
});
```

### Solution

```javascript
app.post('/exercise1/json-or-form', (req, res) => {
  const { name, email } = req.body;

  // Validate
  if (!name || !email) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Name and email are required',
      received: req.body
    });
  }

  // Valid
  res.status(200).json({
    status: 'success',
    message: 'Data received',
    name: name,
    email: email,
    contentType: req.get('content-type')
  });
});
```

### Testing

**Test with curl (JSON):**
```bash
curl -X POST http://localhost:3000/exercise1/json-or-form \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@example.com"}'
```

**Test with curl (form data):**
```bash
curl -X POST http://localhost:3000/exercise1/json-or-form \
  -d "name=John&email=john@example.com"
```

**Test in browser DevTools Console:**
```javascript
// JSON
fetch('http://localhost:3000/exercise1/json-or-form', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name: 'John', email: 'john@example.com' })
}).then(r => r.json()).then(console.log)

// Form data
const form = new FormData();
form.append('name', 'John');
form.append('email', 'john@example.com');
fetch('http://localhost:3000/exercise1/json-or-form', {
  method: 'POST',
  body: form
}).then(r => r.json()).then(console.log)
```

---

## Exercise 2: Multiple Response Types

**Difficulty**: Easy
**Time**: 15-20 minutes
**Concepts**: Response types, content-type headers, query parameters

### Task

Create a route that returns different response types based on query parameter.

### Requirements

Add this route to `server.js`:

```
GET /exercise2/format?type=json|html|text
  - Query param: type (json, html, or text)
  - Return JSON if type=json
  - Return HTML if type=html
  - Return plain text if type=text
  - Default to JSON
```

### Starter Code

```javascript
// EXERCISE 2: Multiple Response Types
app.get('/exercise2/format', (req, res) => {
  // TODO: Get type from query parameters
  // TODO: Set correct content type based on type
  // TODO: Return appropriate response
});
```

### Solution

```javascript
app.get('/exercise2/format', (req, res) => {
  const type = req.query.type || 'json';
  const data = {
    lesson: 'Exercise 2',
    timestamp: new Date().toISOString(),
    message: 'This is the same data in different formats'
  };

  if (type === 'html') {
    const html = `
      <!DOCTYPE html>
      <html>
        <head><title>Response</title></head>
        <body>
          <h1>Exercise 2: Multiple Response Types</h1>
          <p>Lesson: ${data.lesson}</p>
          <p>Message: ${data.message}</p>
          <p>Time: ${data.timestamp}</p>
        </body>
      </html>
    `;
    return res.type('html').send(html);
  } else if (type === 'text') {
    const text = `
Lesson: ${data.lesson}
Message: ${data.message}
Timestamp: ${data.timestamp}
    `.trim();
    return res.type('text/plain').send(text);
  } else {
    return res.json(data);
  }
});
```

### Testing

```bash
# JSON (default)
curl http://localhost:3000/exercise2/format
curl "http://localhost:3000/exercise2/format?type=json"

# HTML
curl "http://localhost:3000/exercise2/format?type=html"

# Text
curl "http://localhost:3000/exercise2/format?type=text"
```

**In browser:**
```javascript
// Test JSON
fetch('http://localhost:3000/exercise2/format?type=json')
  .then(r => r.json()).then(console.log)

// Test HTML
fetch('http://localhost:3000/exercise2/format?type=html')
  .then(r => r.text()).then(console.log)

// Test Text
fetch('http://localhost:3000/exercise2/format?type=text')
  .then(r => r.text()).then(console.log)
```

---

## Exercise 3: Complex Status Code Handling

**Difficulty**: Medium
**Time**: 25-30 minutes
**Concepts**: Status codes, validation, error responses

### Task

Create routes that demonstrate various HTTP status codes and error scenarios.

### Requirements

Add these routes to `server.js`:

```
POST /exercise3/user/register
  - Validate name (required)
  - Validate email (required, must contain @)
  - Validate age (required, must be >= 13)
  - Return 201 if successful (created)
  - Return 400 for validation errors
  - Include validation error details in response

GET /exercise3/files/:filename
  - Validate filename (alphanumeric and dash/underscore only)
  - Return 200 with file info if valid format
  - Return 400 if invalid filename format
  - Return 404 if file doesn't exist
  - Return 410 if file was deleted (no longer available)
```

### Starter Code

```javascript
// EXERCISE 3: Complex Status Codes
app.post('/exercise3/user/register', (req, res) => {
  // TODO: Validate name, email, age
  // TODO: Return 400 with ValidationError for each invalid field
  // TODO: Return 201 with user data if valid
});

app.get('/exercise3/files/:filename', (req, res) => {
  // TODO: Validate filename format
  // TODO: Handle different error cases with correct status codes
});
```

### Solution

```javascript
app.post('/exercise3/user/register', (req, res) => {
  const { name, email, age } = req.body;
  const errors = [];

  // Validate name
  if (!name) {
    errors.push('name is required');
  } else if (name.length < 2) {
    errors.push('name must be at least 2 characters');
  }

  // Validate email
  if (!email) {
    errors.push('email is required');
  } else if (!email.includes('@')) {
    errors.push('email must be valid format');
  }

  // Validate age
  if (!age) {
    errors.push('age is required');
  } else if (isNaN(age) || age < 13) {
    errors.push('age must be 13 or older');
  }

  // Return validation errors
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Please fix the following errors',
      errors: errors
    });
  }

  // Create user (simulate)
  const user = {
    id: Math.random().toString(36).substr(2, 9),
    name: name,
    email: email,
    age: parseInt(age),
    createdAt: new Date().toISOString()
  };

  res.status(201).json({
    status: 'created',
    message: 'User registered successfully',
    user: user
  });
});

app.get('/exercise3/files/:filename', (req, res) => {
  const filename = req.params.filename;

  // Validate filename format (alphanumeric, dash, underscore, dot)
  if (!/^[a-zA-Z0-9._-]+$/.test(filename)) {
    return res.status(400).json({
      error: 'Bad request',
      message: 'Invalid filename format. Use alphanumeric, dash, underscore, and dot only'
    });
  }

  // Simulate file system
  const existingFiles = ['document.txt', 'image.jpg', 'data.json'];
  const deletedFiles = ['old-file.txt', 'archive.zip'];

  // Check if deleted
  if (deletedFiles.includes(filename)) {
    return res.status(410).json({
      error: 'Gone',
      message: `File '${filename}' has been permanently deleted`
    });
  }

  // Check if exists
  if (!existingFiles.includes(filename)) {
    return res.status(404).json({
      error: 'Not found',
      message: `File '${filename}' does not exist`
    });
  }

  // Return file info
  res.status(200).json({
    filename: filename,
    size: Math.floor(Math.random() * 1000000),
    created: new Date().toISOString(),
    available: true
  });
});
```

### Testing

**Test registration - valid:**
```bash
curl -X POST http://localhost:3000/exercise3/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","age":25}'
```

**Test registration - invalid:**
```bash
curl -X POST http://localhost:3000/exercise3/user/register \
  -H "Content-Type: application/json" \
  -d '{"name":"A","email":"invalid","age":"10"}'
```

**Test files:**
```bash
# Valid existing file (200)
curl http://localhost:3000/exercise3/files/document.txt

# Invalid filename format (400)
curl "http://localhost:3000/exercise3/files/file<script>.txt"

# Non-existent file (404)
curl http://localhost:3000/exercise3/files/missing.txt

# Deleted file (410)
curl http://localhost:3000/exercise3/files/old-file.txt
```

---

## Exercise 4: Full Request/Response Flow

**Difficulty**: Hard
**Time**: 35-40 minutes
**Concepts**: Complex request handling, multiple parameters, comprehensive responses

### Task

Build a complete endpoint that demonstrates extracting data from all sources and returning comprehensive responses.

### Requirements

Create a route that:

```
POST /exercise4/search?includeStats=true&format=json
  - Accept query parameter: includeStats (true/false)
  - Accept query parameter: format (json/csv)
  - Extract route parameter: category (in path)
  - Parse body: searchTerm (string), minPrice (number), maxPrice (number)
  - Validate all inputs
  - Return different response formats
  - Include request inspection in response (if includeStats=true)
  - Return proper error codes for invalid input
```

### Starter Code

```javascript
// EXERCISE 4: Complex Full Flow
app.post('/exercise4/search/:category', (req, res) => {
  // TODO: Extract category from URL params
  // TODO: Extract searchTerm from body
  // TODO: Extract minPrice, maxPrice from body
  // TODO: Extract includeStats, format from query
  // TODO: Validate all inputs
  // TODO: Return appropriate response based on format
  // TODO: Include request inspection if includeStats=true
});
```

### Solution

```javascript
app.post('/exercise4/search/:category', (req, res) => {
  // Extract from all sources
  const category = req.params.category;
  const { searchTerm, minPrice = 0, maxPrice = 999999 } = req.body;
  const includeStats = req.query.includeStats === 'true';
  const format = req.query.format || 'json';

  // Validate
  const errors = [];

  if (!category) {
    errors.push('Category is required in URL');
  }

  if (!searchTerm) {
    errors.push('searchTerm is required in body');
  } else if (searchTerm.length < 2) {
    errors.push('searchTerm must be at least 2 characters');
  }

  if (isNaN(minPrice) || minPrice < 0) {
    errors.push('minPrice must be a valid positive number');
  }

  if (isNaN(maxPrice) || maxPrice < minPrice) {
    errors.push('maxPrice must be greater than minPrice');
  }

  // Return validation errors
  if (errors.length > 0) {
    return res.status(400).json({
      error: 'Validation failed',
      errors: errors,
      received: {
        category: category,
        searchTerm: searchTerm,
        minPrice: minPrice,
        maxPrice: maxPrice,
        query: req.query
      }
    });
  }

  // Simulate search results
  const results = [
    { id: 1, title: 'Product A', category: category, price: 49.99 },
    { id: 2, title: 'Product B', category: category, price: 79.99 },
    { id: 3, title: 'Product C', category: category, price: 29.99 }
  ];

  // Filter by price range
  const filtered = results.filter(r => r.price >= minPrice && r.price <= maxPrice);

  // Build base response
  const response = {
    status: 'success',
    category: category,
    searchTerm: searchTerm,
    priceRange: { min: minPrice, max: maxPrice },
    found: filtered.length,
    results: filtered
  };

  // Add stats if requested
  if (includeStats) {
    response.stats = {
      requestMethod: req.method,
      requestUrl: req.originalUrl,
      requestPath: req.path,
      requestParams: req.params,
      requestQuery: req.query,
      requestBody: req.body,
      userAgent: req.get('user-agent'),
      timestamp: new Date().toISOString()
    };
  }

  // Return in requested format
  if (format === 'csv') {
    res.type('text/csv');
    let csv = 'ID,Title,Category,Price\n';
    filtered.forEach(item => {
      csv += `${item.id},"${item.title}","${item.category}",${item.price}\n`;
    });
    return res.send(csv);
  } else {
    return res.json(response);
  }
});
```

### Testing

**Test - valid JSON:**
```bash
curl -X POST "http://localhost:3000/exercise4/search/electronics?includeStats=true" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm":"phone","minPrice":20,"maxPrice":100}'
```

**Test - valid CSV:**
```bash
curl -X POST "http://localhost:3000/exercise4/search/electronics?format=csv" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm":"phone","minPrice":20,"maxPrice":100}'
```

**Test - validation error:**
```bash
curl -X POST "http://localhost:3000/exercise4/search/electronics" \
  -H "Content-Type: application/json" \
  -d '{"searchTerm":"x","minPrice":"invalid"}'
```

**Test in browser:**
```javascript
// JSON with stats
fetch('http://localhost:3000/exercise4/search/electronics?includeStats=true', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    searchTerm: 'phone',
    minPrice: 20,
    maxPrice: 100
  })
}).then(r => r.json()).then(console.log)

// CSV format
fetch('http://localhost:3000/exercise4/search/electronics?format=csv', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    searchTerm: 'phone',
    minPrice: 20,
    maxPrice: 100
  })
}).then(r => r.text()).then(console.log)
```

---

## Additional Challenges

### Challenge 1: Authenticated Endpoints

Add to server.js:

```javascript
// Middleware to check authentication
const checkAuth = (req, res, next) => {
  const token = req.get('authorization');
  if (!token) {
    return res.status(401).json({ error: 'Authentication required' });
  }
  next();
};

app.get('/challenge1/protected', checkAuth, (req, res) => {
  res.json({ message: 'Secret data', data: 42 });
});
```

Test without auth:
```bash
curl http://localhost:3000/challenge1/protected
# Returns 401

# Test with auth
curl -H "Authorization: Bearer token123" \
  http://localhost:3000/challenge1/protected
# Returns 200
```

### Challenge 2: Rate Limiting Response

```javascript
const requestCounts = {};

app.get('/challenge2/limited', (req, res) => {
  const ip = req.ip;
  requestCounts[ip] = (requestCounts[ip] || 0) + 1;

  if (requestCounts[ip] > 5) {
    return res.status(429).json({
      error: 'Too Many Requests',
      message: 'Rate limit exceeded',
      retryAfter: 60
    });
  }

  res.set('X-RateLimit-Remaining', 5 - requestCounts[ip]);
  res.json({ message: 'Request allowed', remaining: 5 - requestCounts[ip] });
});
```

### Challenge 3: Content Negotiation

```javascript
app.get('/challenge3/data', (req, res) => {
  const accept = req.get('accept');
  const data = { id: 1, name: 'Item 1' };

  if (accept && accept.includes('xml')) {
    res.type('xml').send(`<item><id>${data.id}</id><name>${data.name}</name></item>`);
  } else if (accept && accept.includes('csv')) {
    res.type('csv').send(`id,name\n${data.id},${data.name}`);
  } else {
    res.json(data);
  }
});
```

---

## Summary

By completing these exercises, you've practiced:

1. **Exercise 1** - Parsing different content types
2. **Exercise 2** - Returning multiple response types
3. **Exercise 3** - Proper HTTP status code usage
4. **Exercise 4** - Complex request/response flows
5. **Challenges** - Advanced patterns (auth, rate limiting, content negotiation)

Continue building on these patterns to master HTTP request/response handling!
