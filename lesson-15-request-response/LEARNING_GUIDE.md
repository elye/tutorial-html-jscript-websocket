# Learning Guide: Request & Response Handling

## Table of Contents

1. [Step 1: Understanding HTTP](#step-1-understanding-http)
2. [Step 2: Request Structure & Headers](#step-2-request-structure--headers)
3. [Step 3: Response Structure & Status Codes](#step-3-response-structure--status-codes)
4. [Step 4: Parsing Different Content Types](#step-4-parsing-different-content-types)
5. [Step 5: Sending Different Response Types](#step-5-sending-different-response-types)
6. [Step 6: Headers and CORS](#step-6-headers-and-cors)
7. [Step 7: Common Patterns](#step-7-common-patterns)
8. [Common Mistakes](#common-mistakes)

---

## Step 1: Understanding HTTP

### What is HTTP?

HTTP (HyperText Transfer Protocol) is the foundation of data transfer on the web. It's a **request-response protocol**:

1. **Client** sends REQUEST to server
2. **Server** processes request
3. **Server** sends RESPONSE back to client

### Request-Response Flow

```
Client                                    Server
  |                                         |
  |-- 1. Send HTTP Request ----------------->|
  |     (method, URL, headers, body)        |
  |                                         |
  |                                    2. Process
  |                                    (parse data,
  |                                     logic,
  |                                     validation)
  |                                         |
  |<---- 3. Send HTTP Response -------------|
  |     (status, headers, body)             |
  |                                         |
```

### HTTP Methods

Each method indicates the **intent** of the request:

#### GET - Retrieve Data
```http
GET /api/users HTTP/1.1
Host: example.com

(No body)
```

Characteristics:
- Should NOT have request body
- Idempotent (safe to repeat)
- Parameters in URL (query string)
- Used for reading/retrieving data

**Server-side:**
```javascript
app.get('/api/users', (req, res) => {
  res.json(users);
});
```

#### POST - Create/Send Data
```http
POST /api/users HTTP/1.1
Host: example.com
Content-Type: application/json

{"name":"John","age":30}
```

Characteristics:
- Includes request body
- NOT idempotent (may create side effects)
- Parameters in body or URL
- Used for creating/modifying data

**Server-side:**
```javascript
app.post('/api/users', (req, res) => {
  const newUser = req.body;
  users.push(newUser);
  res.status(201).json(newUser);
});
```

#### PUT - Replace Data
```http
PUT /api/users/1 HTTP/1.1
Host: example.com
Content-Type: application/json

{"name":"Jane","age":25}
```

Characteristics:
- Replaces entire resource
- Idempotent
- Includes request body
- Used for updating data

**Server-side:**
```javascript
app.put('/api/users/:id', (req, res) => {
  const id = req.params.id;
  users[id] = req.body;
  res.json(users[id]);
});
```

#### DELETE - Remove Data
```http
DELETE /api/users/1 HTTP/1.1
Host: example.com
```

Characteristics:
- Removes resource
- Idempotent
- Usually no body
- Used for deletion

**Server-side:**
```javascript
app.delete('/api/users/:id', (req, res) => {
  const id = req.params.id;
  users.splice(id, 1);
  res.json({ deleted: true });
});
```

### Why Methods Matter

Using correct methods makes APIs **predictable** and **following REST conventions**:

**Good API Design:**
```
GET    /api/users          → Retrieve list of users
GET    /api/users/1        → Retrieve specific user
POST   /api/users          → Create new user
PUT    /api/users/1        → Update user 1
DELETE /api/users/1        → Delete user 1
```

**Bad API Design (Don't do this!):**
```
GET    /api/getUsers       → Should be GET /api/users
GET    /api/createUser     → Should be POST /api/users
GET    /api/deleteUser/1   → Should be DELETE /api/users/1
```

---

## Step 2: Request Structure & Headers

### Anatomy of an HTTP Request

```
GET /api/users?sort=name HTTP/1.1          ← Request line (method path version)
Host: localhost:3000                       ← Header
Content-Type: application/json             ← Header
Content-Length: 27                         ← Header
User-Agent: Mozilla/5.0                    ← Header
Accept: application/json                   ← Header
Authorization: Bearer token123             ← Header
X-Custom-Header: myvalue                   ← Header
                                          ← Blank line (separates headers from body)
{"name":"John","age":30}                   ← Body (optional)
```

### Request Line

```
METHOD URL HTTP-VERSION
GET    /api/users?sort=name HTTP/1.1
```

- **METHOD**: HTTP method (GET, POST, PUT, DELETE)
- **URL**: Path and query string
- **HTTP-VERSION**: Usually HTTP/1.1

### Headers

Headers provide **metadata** about the request:

#### Common Request Headers

**Content-Type** - Format of request body
```javascript
'Content-Type': 'application/json'         // JSON data
'Content-Type': 'application/x-www-form-urlencoded' // Form data
'Content-Type': 'text/plain'               // Plain text
```

**Content-Length** - Size of request body
```javascript
'Content-Length': '27'                     // 27 bytes
```

**Authorization** - Authentication credentials
```javascript
'Authorization': 'Bearer eyJhbGciOiJIUzI1NiIs...'
```

**User-Agent** - Client information
```javascript
'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)...'
```

**Accept** - Desired response format
```javascript
'Accept': 'application/json'               // I want JSON
'Accept': 'text/html'                      // I want HTML
```

**Host** - Server the request is for
```javascript
'Host': 'localhost:3000'
```

**Accessing Headers in Express**

```javascript
app.get('/api/example', (req, res) => {
  // Get all headers as object
  console.log(req.headers);
  // { host: 'localhost:3000', 'user-agent': '...', ... }

  // Get specific header (case-insensitive)
  const contentType = req.get('content-type');
  const auth = req.get('authorization');
  const userAgent = req.get('user-agent');
});
```

### Request Body

Body contains the data being sent (for POST, PUT, PATCH):

```javascript
// JSON body
app.use(express.json());
app.post('/api/users', (req, res) => {
  console.log(req.body); // { name: 'John', age: 30 }
});

// Form body
app.use(express.urlencoded({ extended: true }));
app.post('/api/form', (req, res) => {
  console.log(req.body); // { username: 'john', email: 'john@example.com' }
});

// Text body
app.use(express.text());
app.post('/api/text', (req, res) => {
  console.log(req.body); // 'This is plain text'
});
```

### Query Parameters

Data sent in URL after `?`:

```
GET /api/users?sort=name&limit=10
       ↑       ↑ query string
       path
```

**Accessing in Express:**
```javascript
app.get('/api/users', (req, res) => {
  console.log(req.query);
  // { sort: 'name', limit: '10' }

  // NOTE: Query values are always STRINGS
  const limit = parseInt(req.query.limit); // Convert to number
});
```

**Client-side:**
```javascript
// Method 1: String concatenation (simple)
fetch('/api/users?sort=name&limit=10')

// Method 2: URLSearchParams (better)
const params = new URLSearchParams({
  sort: 'name',
  limit: 10
});
fetch(`/api/users?${params.toString()}`)

// Method 3: URL constructor (modern)
const url = new URL('/api/users', location.origin);
url.searchParams.append('sort', 'name');
url.searchParams.append('limit', 10);
fetch(url)
```

### Route Parameters

Data extracted from URL **path pattern**:

```
Route: /api/users/:id/:action
URL:   /api/users/123/details
            ↑   ↑   ↑   ↑
            |   |   path params
            path   id=123, action=details
```

**Accessing in Express:**
```javascript
app.get('/api/users/:id/:action', (req, res) => {
  console.log(req.params);
  // { id: '123', action: 'details' }

  const userId = req.params.id;
  const action = req.params.action;
});
```

**Client-side:**
```javascript
const userId = 123;
const action = 'profile';
fetch(`/api/users/${userId}/${action}`)
```

### Comparison: Query vs Route Parameters

```javascript
// Route parameters - identifying resources
GET /api/users/:id              // Get specific user
GET /api/users/:id/posts/:postId // Get specific post

// Query parameters - filtering/sorting
GET /api/users?sort=name&limit=10    // Filter & paginate
GET /api/users?status=active&role=admin  // Filter by criteria
```

---

## Step 3: Response Structure & Status Codes

### Anatomy of an HTTP Response

```
HTTP/1.1 200 OK                          ← Status line (version status message)
Content-Type: application/json           ← Header
Content-Length: 123                      ← Header
Set-Cookie: sessionId=abc123             ← Header
X-Custom-Header: myvalue                 ← Header
                                         ← Blank line
{"id":1,"name":"John","age":30}         ← Body
```

### Status Line

```
HTTP-VERSION STATUS-CODE STATUS-MESSAGE
HTTP/1.1     200          OK
```

- **HTTP-VERSION**: HTTP/1.1 or HTTP/2
- **STATUS-CODE**: 3-digit code (200, 404, 500, etc.)
- **STATUS-MESSAGE**: Human-readable message (OK, Not Found, etc.)

### Response Headers

Headers provide **metadata** about the response:

#### Content-Type
Tells client what format the body is in:
```javascript
'Content-Type': 'application/json'
'Content-Type': 'text/html; charset=utf-8'
'Content-Type': 'text/plain'
'Content-Type': 'application/octet-stream' // for downloads
```

#### Content-Length
Size of response body in bytes:
```javascript
'Content-Length': '1234'
```

#### Location
For redirects, where to go next:
```javascript
res.status(302);
res.set('Location', '/api/new-location');
```

#### Set-Cookie
Sends cookies to client:
```javascript
res.set('Set-Cookie', 'sessionId=abc123; Path=/; HttpOnly');
```

#### Custom Headers
Application-specific headers:
```javascript
res.set('X-RateLimit-Remaining', '99');
res.set('X-API-Version', '1.0');
```

**Setting Headers in Express:**
```javascript
app.get('/api/example', (req, res) => {
  // Set one header
  res.set('X-Custom', 'value');

  // Set multiple headers
  res.set({
    'X-Custom': 'value1',
    'X-Another': 'value2'
  });

  // Type shortcut
  res.type('application/json');
  res.type('html');
  res.type('text/plain');
});
```

### Response Body

Data being sent back to client:

```javascript
// JSON
res.json({ name: 'John', age: 30 });

// HTML
res.type('html').send('<h1>Welcome</h1>');

// Plain text
res.type('text/plain').send('Hello world');

// File download
res.sendFile('/path/to/file.pdf');
```

### Status Codes

3-digit codes that indicate the **result** of the request:

#### 2xx Success (Request successful)

**200 OK** - Request successful, response body included
```javascript
res.json({ data: 'value' });  // Implicitly 200
res.status(200).json({ data: 'value' });  // Explicit
```

**201 Created** - Resource created successfully
```javascript
const newUser = { id: 1, name: 'John' };
res.status(201).set('Location', '/api/users/1').json(newUser);
```

**204 No Content** - Request successful, but no body
```javascript
res.status(204).send();
```

#### 3xx Redirection (Need additional action)

**301 Moved Permanently** - Resource permanently moved
```javascript
// Old location is gone forever
res.status(301).redirect('/api/new-location');
```

**302 Found** - Temporary redirect
```javascript
// Temporary redirect, client should follow
res.redirect('/api/temp-location');
res.status(302).redirect('/api/temp-location');
```

**304 Not Modified** - Use cached copy
```javascript
// Client's cached version is still valid
res.status(304).send();
```

#### 4xx Client Error (Client's mistake)

**400 Bad Request** - Invalid request data
```javascript
if (!name) {
  res.status(400).json({ error: 'Name required' });
}
```

**401 Unauthorized** - Authentication required
```javascript
if (!token) {
  res.status(401).json({ error: 'Authentication required' });
}
```

**403 Forbidden** - Authenticated but not authorized
```javascript
if (user.role !== 'admin') {
  res.status(403).json({ error: 'Admin access required' });
}
```

**404 Not Found** - Resource doesn't exist
```javascript
const user = findUser(id);
if (!user) {
  res.status(404).json({ error: 'User not found' });
}
```

#### 5xx Server Error (Server's mistake)

**500 Internal Server Error** - Unexpected server error
```javascript
try {
  // problematic code
} catch (error) {
  res.status(500).json({ error: 'Server error' });
}
```

**503 Service Unavailable** - Server temporarily down
```javascript
if (database.offline) {
  res.status(503).json({ error: 'Service unavailable' });
}
```

### Status Code Flowchart

```
Is request valid and complete?
├─ No → 400 Bad Request
└─ Yes → Is user authenticated?
  ├─ No → 401 Unauthorized
  └─ Yes → Does user have permission?
    ├─ No → 403 Forbidden
    └─ Yes → Does resource exist?
      ├─ No → 404 Not Found
      └─ Yes → Should redirect?
        ├─ Yes → 301/302 Redirect
        └─ No → Is this a creation?
          ├─ Yes → 201 Created
          └─ No → 200 OK
```

---

## Step 4: Parsing Different Content Types

### Why Multiple Content Types?

Different clients may send data in different formats. Express middleware converts the raw data into usable `req.body`.

### Content Type 1: application/json

**When Used**: APIs, JavaScript fetch, modern clients

**Client sends:**
```javascript
fetch('/api/users', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json'  // This declares the format
  },
  body: JSON.stringify({ name: 'John' })  // Convert to JSON string
})
```

**Raw HTTP:**
```http
POST /api/users HTTP/1.1
Content-Type: application/json
Content-Length: 18

{"name":"John"}
```

**Server Setup:**
```javascript
app.use(express.json());  // Add this middleware

app.post('/api/users', (req, res) => {
  // req.body is automatically parsed JavaScript object
  const name = req.body.name;
  console.log(name);  // 'John'
  res.json({ created: true });
});
```

**Under the Hood:**
```
Raw bytes (JSON string) → express.json() → JavaScript object → req.body
'{"name":"John"}'    →                  → { name: 'John' }
```

### Content Type 2: application/x-www-form-urlencoded

**When Used**: HTML forms, form fields

**Client - HTML Form:**
```html
<form method="POST" action="/api/form">
  <input name="username" value="john">
  <input name="email" value="john@example.com">
  <button type="submit">Submit</button>
</form>

<!-- Browser sends as: -->
<!-- POST /api/form
     Content-Type: application/x-www-form-urlencoded

     username=john&email=john@example.com -->
```

**Client - JavaScript:**
```javascript
const formData = new FormData();
formData.append('username', 'john');
formData.append('email', 'john@example.com');

fetch('/api/form', {
  method: 'POST',
  // Don't set Content-Type! Browser will set it to application/x-www-form-urlencoded
  body: formData
})
```

**Raw HTTP:**
```http
POST /api/form HTTP/1.1
Content-Type: application/x-www-form-urlencoded

username=john&email=john@example.com
```

**Server Setup:**
```javascript
app.use(express.urlencoded({ extended: true }));

app.post('/api/form', (req, res) => {
  // req.body is parsed into object
  const username = req.body.username;
  const email = req.body.email;
  console.log(username);  // 'john'
  console.log(email);     // 'john@example.com'
  res.json({ received: true });
});
```

**Under the Hood:**
```
Encoded string → express.urlencoded() → JavaScript object → req.body
'username=john&email=john@example.com' →                  → { username: 'john', email: 'john@example.com' }
```

**Encoding Details:**
```
Space → %20 (or +)
? → %3F
& → %26 (in values)
= → %3D (in values)
```

### Content Type 3: text/plain

**When Used**: Simple text data, logs, raw content

**Client sends:**
```javascript
fetch('/api/text', {
  method: 'POST',
  headers: {
    'Content-Type': 'text/plain'
  },
  body: 'This is plain text'
})
```

**Raw HTTP:**
```http
POST /api/text HTTP/1.1
Content-Type: text/plain

This is plain text
```

**Server Setup:**
```javascript
app.use(express.text());

app.post('/api/text', (req, res) => {
  // req.body is the raw text string
  const text = req.body;
  console.log(text);  // 'This is plain text'
  res.json({ length: text.length });
});
```

### Middleware Processing Order

**Important**: Middleware order matters!

```javascript
// WRONG - Wrong order
app.post('/api/data', (req, res) => {
  // This runs BEFORE middleware!
  console.log(req.body);  // undefined
});
app.use(express.json());

// CORRECT - Middleware first
app.use(express.json());
app.post('/api/data', (req, res) => {
  // This runs AFTER middleware!
  console.log(req.body);  // { parsed: 'object' }
});
```

### Parsing Multiple Content Types

```javascript
// Parse both JSON and form data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.text());

app.post('/api/flexible', (req, res) => {
  // Middleware automatically chose the right parser
  // based on Content-Type header
  console.log(req.body);
  res.json({ received: req.body });
});
```

---

## Step 5: Sending Different Response Types

### Response Type 1: JSON

**Best for**: APIs, data exchange

```javascript
app.get('/api/users', (req, res) => {
  const users = [
    { id: 1, name: 'John', age: 30 },
    { id: 2, name: 'Jane', age: 25 }
  ];

  // res.json() automatically:
  // - Converts object to JSON string
  // - Sets Content-Type: application/json
  // - Sets 200 status (if not specified)
  res.json(users);
});
```

**Client receives:**
```javascript
fetch('/api/users')
  .then(res => res.json())   // Parse JSON
  .then(users => console.log(users));  // Array of user objects
```

**With Status Code:**
```javascript
app.post('/api/users', (req, res) => {
  const newUser = { id: 3, name: 'Bob', age: 28 };

  // res.status().json() for non-200 responses
  res.status(201).json(newUser);
});
```

### Response Type 2: HTML

**Best for**: Web pages, full HTML documents

```javascript
app.get('/page', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html>
      <head>
        <title>My Page</title>
      </head>
      <body>
        <h1>Welcome</h1>
      </body>
    </html>
  `;

  // Set content type and send HTML
  res.type('html').send(html);
  // or
  res.set('Content-Type', 'text/html').send(html);
});
```

**Client receives:**
```javascript
fetch('/page')
  .then(res => res.text())   // Get as text (not JSON)
  .then(html => {
    document.body.innerHTML = html;  // Insert into page
  });
```

### Response Type 3: Plain Text

**Best for**: Log output, simple text responses

```javascript
app.get('/status', (req, res) => {
  res.type('text/plain').send('Server is running');
});
```

### Response Type 4: File Download

**Best for**: Serving files, downloads, exports

```javascript
app.get('/download/report', (req, res) => {
  const filePath = '/path/to/report.pdf';

  // res.sendFile() automatically:
  // - Reads file from disk
  // - Sets Content-Type based on file extension
  // - Sets Content-Disposition for download
  // - Sends file content
  res.sendFile(filePath);
});
```

**Also works with:**
```javascript
res.sendFile('/path/to/file.pdf');      // PDF
res.sendFile('/path/to/data.json');     // JSON
res.sendFile('/path/to/image.png');     // Image
res.sendFile('/path/to/document.docx'); // Document
```

### Response Type 5: Redirect

**Best for**: URL changes, authentication flows

```javascript
app.get('/old-page', (req, res) => {
  // res.redirect() automatically:
  // - Sets 302 Found status
  // - Sets Location header
  // - Closes connection
  // Browser follows the redirect
  res.redirect('/new-page');
});

// Explicit status code
res.status(301).redirect('/new-location');  // Permanent
res.status(307).redirect('/new-location');  // Temporary
```

**Client behavior:**
```
1. Client requests /old-page
2. Server responds with 302 + Location: /new-page
3. Browser automatically requests /new-page
4. Client ends up on /new-page
```

### Response Type 6: Custom Response

**Best for**: Multiple content types, complex logic

```javascript
app.get('/data', (req, res) => {
  const data = { name: 'John', age: 30 };

  // Check what client wants
  if (req.query.format === 'json') {
    res.json(data);
  } else if (req.query.format === 'xml') {
    res.type('xml').send(`<person><name>${data.name}</name></person>`);
  } else if (req.query.format === 'csv') {
    res.type('text/csv').send(`name,age\n${data.name},${data.age}`);
  } else {
    res.type('html').send(`<h1>${data.name}</h1><p>Age: ${data.age}</p>`);
  }
});
```

---

## Step 6: Headers and CORS

### Response Headers

Headers send **metadata** about the response:

```javascript
app.get('/api/data', (req, res) => {
  // Set single header
  res.set('X-Custom-Header', 'my-value');

  // Set multiple headers
  res.set({
    'X-API-Version': '1.0',
    'X-RateLimit-Remaining': '99',
    'Cache-Control': 'no-cache'
  });

  res.json({ data: 'value' });
});
```

**Common Custom Headers:**

| Header | Purpose | Example |
|--------|---------|---------|
| X-RateLimit-Limit | API rate limit | 100 |
| X-RateLimit-Remaining | Remaining requests | 45 |
| X-RateLimit-Reset | When limit resets | 1234567890 |
| X-API-Version | API version | 1.0 |
| X-Request-ID | Unique request ID | abc-123 |

### CORS (Cross-Origin Resource Sharing)

#### What is CORS?

Browsers block requests to different **origins** for security:

```
Origin = protocol + domain + port
http://localhost:3000       ✓ Same origin
http://localhost:3001       ✗ Different port
https://localhost:3000      ✗ Different protocol
http://example.com:3000     ✗ Different domain
```

#### CORS Headers

Server specifies who can access it:

```javascript
app.get('/api/data', (req, res) => {
  // Allow any origin
  res.set('Access-Control-Allow-Origin', '*');

  // Allow specific origin
  res.set('Access-Control-Allow-Origin', 'http://example.com');

  // Allow specific methods
  res.set('Access-Control-Allow-Methods', 'GET, POST, PUT');

  // Allow specific headers
  res.set('Access-Control-Allow-Headers', 'Content-Type, Authorization');

  // Allow credentials
  res.set('Access-Control-Allow-Credentials', 'true');

  res.json({ data: 'value' });
});
```

#### Using CORS Middleware

```javascript
const cors = require('cors');

// Allow all origins
app.use(cors());

// Allow specific origin
app.use(cors({
  origin: 'http://example.com',
  methods: ['GET', 'POST'],
  credentials: true
}));

// CORS for specific route
app.get('/api/public', cors(), (req, res) => {
  res.json({ data: 'public' });
});
```

---

## Step 7: Common Patterns

### Pattern 1: Validation + Error Response

```javascript
app.post('/api/users', (req, res) => {
  const { name, email, age } = req.body;

  // Validate
  if (!name) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Name is required'
    });
  }

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Valid email is required'
    });
  }

  if (age < 18) {
    return res.status(400).json({
      error: 'Validation failed',
      message: 'Must be 18 or older'
    });
  }

  // If all valid, process
  const user = { id: 1, name, email, age };
  res.status(201).json(user);
});
```

### Pattern 2: Resource Not Found

```javascript
app.get('/api/users/:id', (req, res) => {
  const user = findUserById(req.params.id);

  if (!user) {
    return res.status(404).json({
      error: 'Not found',
      message: `User with id ${req.params.id} not found`
    });
  }

  res.json(user);
});
```

### Pattern 3: Filtering and Pagination

```javascript
app.get('/api/users', (req, res) => {
  let results = getAllUsers();

  // Filter by status
  if (req.query.status) {
    results = results.filter(u => u.status === req.query.status);
  }

  // Sort
  if (req.query.sort) {
    results.sort((a, b) => a[req.query.sort].localeCompare(b[req.query.sort]));
  }

  // Paginate
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const start = (page - 1) * limit;
  results = results.slice(start, start + limit);

  res.json({
    data: results,
    page,
    limit,
    total: getAllUsers().length
  });
});
```

### Pattern 4: Conditional GET (If-Modified-Since)

```javascript
app.get('/api/data', (req, res) => {
  const lastModified = new Date('2024-01-01');
  const ifModifiedSince = req.get('if-modified-since');

  if (ifModifiedSince) {
    const clientDate = new Date(ifModifiedSince);
    if (lastModified <= clientDate) {
      return res.status(304).send();  // Not modified
    }
  }

  res.set('Last-Modified', lastModified);
  res.json({ data: 'value' });
});
```

---

## Common Mistakes

### Mistake 1: Middleware Order

```javascript
// WRONG ✗
app.post('/api/users', (req, res) => {
  console.log(req.body);  // undefined!
});
app.use(express.json());

// CORRECT ✓
app.use(express.json());
app.post('/api/users', (req, res) => {
  console.log(req.body);  // { parsed: 'data' }
});
```

**Why**: Middleware must be loaded **before** routes that use the data.

---

### Mistake 2: Forgetting to Return After Error Response

```javascript
// WRONG ✗
app.post('/api/users', (req, res) => {
  if (!req.body.name) {
    res.status(400).json({ error: 'Name required' });
    // Missing return - code continues!
  }
  // This runs even if there's an error!
  const user = { id: 1, name: req.body.name };
  res.status(201).json(user);
});

// CORRECT ✓
app.post('/api/users', (req, res) => {
  if (!req.body.name) {
    return res.status(400).json({ error: 'Name required' });
    //     ↑ Return stops execution
  }
  const user = { id: 1, name: req.body.name };
  res.status(201).json(user);
});
```

---

### Mistake 3: Sending Response Multiple Times

```javascript
// WRONG ✗
app.get('/api/data', (req, res) => {
  res.json({ data: 'first' });
  res.json({ data: 'second' });  // Error! Already sent response
});

// CORRECT ✓
app.get('/api/data', (req, res) => {
  if (someCondition) {
    return res.json({ data: 'first' });
  }
  return res.json({ data: 'second' });
});
```

---

### Mistake 4: Wrong Status Code for Redirects

```javascript
// WRONG ✗
app.get('/old', (req, res) => {
  res.status(200).redirect('/new');  // Wrong status code with redirect
});

// CORRECT ✓
app.get('/old', (req, res) => {
  res.redirect('/new');              // 302 by default
  // or explicit
  res.status(301).redirect('/new');  // Permanent
  res.status(302).redirect('/new');  // Temporary
});
```

---

### Mistake 5: Not Parsing Request Body

```javascript
// WRONG ✗
// No middleware loaded
app.post('/api/users', (req, res) => {
  console.log(req.body);  // undefined!
  const name = req.body.name;  // Error!
});

// CORRECT ✓
app.use(express.json());
app.post('/api/users', (req, res) => {
  console.log(req.body);  // { name: 'John' }
  const name = req.body.name;  // 'John'
});
```

---

## Summary

You now understand:

1. **HTTP Fundamentals** - Methods, request-response cycle
2. **Request Details** - Headers, body, parameters (query, route)
3. **Response Details** - Status codes, headers, body types
4. **Content Type Parsing** - JSON, forms, text
5. **Response Types** - JSON, HTML, plain text, files, redirects
6. **Headers and CORS** - Custom headers, cross-origin requests
7. **Common Patterns** - Validation, error handling, pagination
8. **Common Mistakes** - What to avoid and why

Master these concepts and you can build robust, professional APIs!
