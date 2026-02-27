# Lesson 11: API Calls with Fetch

Learn how to make HTTP requests from JavaScript using the Fetch API. This lesson covers everything you need to know about fetching data from APIs, sending data to servers, and handling errors properly.

## Overview

The Fetch API is the modern standard way to make HTTP requests in JavaScript. It replaces the older `XMLHttpRequest` and provides a cleaner, Promise-based interface for working with APIs.

### What You'll Learn

- **HTTP Basics**: Understanding GET, POST, PUT, DELETE methods
- **Fetch API Syntax**: Making requests and handling responses
- **Response Handling**: Parsing JSON, checking status codes
- **Error Handling**: Network errors and HTTP errors
- **POST Requests**: Sending data to servers
- **Real APIs**: Working with JSONPlaceholder fake API
- **Advanced Patterns**: Async/await, request configuration
- **CORS**: Brief introduction to Cross-Origin Resource Sharing

## Quick Start

### 1. Open the Lesson

Simply open `index.html` in your web browser:

```bash
# Using a simple HTTP server (Python 3)
python3 -m http.server 8000

# Or using Node.js (if you have http-server installed)
http-server

# Or just open in browser
open index.html
```

Then visit `http://localhost:8000` in your browser.

### 2. Explore the Examples

The lesson is divided into 6 interactive sections:

1. **GET Basics** - Learn how to fetch single and multiple items
2. **GET Advanced** - Explore filtering, parameters, and complex data
3. **POST Requests** - Learn how to send data to a server
4. **Error Handling** - Handle network errors and HTTP errors
5. **Interactive App** - Build a simple blog app using the API
6. **API Explorer** - Freely explore the JSONPlaceholder API

Each section has multiple examples with:
- Interactive demonstrations
- Real API calls to JSONPlaceholder
- Code snippets you can view
- Console output showing request/response data

## File Structure

```
lesson-11-fetch-api/
├── index.html          # Interactive UI with examples
├── script.js           # JavaScript code (800+ lines)
├── styles.css          # Styling (300+ lines)
├── README.md          # This file
├── LEARNING_GUIDE.md  # Detailed learning guide
├── EXERCISE.md        # Exercises with solutions
└── QUICK_VIEW.md      # Quick reference (optional)
```

## Key Concepts

### 1. What is the Fetch API?

The Fetch API is a modern interface for making HTTP requests. It:
- Returns a Promise for asynchronous operations
- Supports all HTTP methods (GET, POST, PUT, DELETE, PATCH)
- Handles JSON parsing automatically with `.json()`
- Provides clean error handling with `.catch()` or try/catch

### 2. Basic Syntax

```javascript
// Simple GET request
fetch('https://api.example.com/posts')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));

// Modern async/await syntax
async function getPosts() {
    try {
        const response = await fetch('https://api.example.com/posts');
        const data = await response.json();
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
```

### 3. HTTP Methods

| Method | Purpose | Sends Data? |
|--------|---------|------------|
| GET    | Retrieve data | No |
| POST   | Create new data | Yes |
| PUT    | Replace entire resource | Yes |
| PATCH  | Partial update | Yes |
| DELETE | Remove data | No |

### 4. Handling Responses

```javascript
fetch(url)
    .then(response => {
        // Check if the response was successful
        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        // Parse the response body as JSON
        return response.json();

        // Other response methods:
        // response.text()     - Get as text
        // response.blob()     - Get as binary data
        // response.arrayBuffer() - Get as array buffer
    })
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### 5. Sending Data with POST

```javascript
const newPost = {
    title: 'My Post',
    body: 'Post content',
    userId: 1
};

fetch('https://api.example.com/posts', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify(newPost)
})
.then(response => response.json())
.then(data => console.log('Created:', data))
.catch(error => console.error(error));
```

## JSONPlaceholder API

This lesson uses the **JSONPlaceholder** API - a free fake API for learning and testing.

**Base URL**: `https://jsonplaceholder.typicode.com`

### Available Resources

- `/posts` - Blog posts (100 items)
- `/users` - Users (10 items)
- `/comments` - Comments (500 items)
- `/albums` - Albums (100 items)
- `/photos` - Photos (5000 items)
- `/todos` - Todo items (200 items)

### Common Requests

```javascript
// Get all posts
GET https://jsonplaceholder.typicode.com/posts

// Get specific post
GET https://jsonplaceholder.typicode.com/posts/1

// Filter posts by user
GET https://jsonplaceholder.typicode.com/posts?userId=1

// Limit results
GET https://jsonplaceholder.typicode.com/posts?_limit=10

// Pagination
GET https://jsonplaceholder.typicode.com/posts?_start=0&_limit=10

// Create a post (returns simulated response)
POST https://jsonplaceholder.typicode.com/posts
Content-Type: application/json

{"title": "New Post", "body": "Content", "userId": 1}
```

## Common Patterns

### Pattern 1: Loading State

```javascript
const loading = document.getElementById('loading');
const result = document.getElementById('result');

async function fetchData(url) {
    // Show loading
    loading.style.display = 'block';
    result.innerHTML = '';

    try {
        const response = await fetch(url);
        const data = await response.json();
        result.innerHTML = `<p>${data.title}</p>`;
    } catch (error) {
        result.innerHTML = `<p>Error: ${error.message}</p>`;
    } finally {
        // Hide loading
        loading.style.display = 'none';
    }
}
```

### Pattern 2: Timeout

```javascript
async function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    try {
        const response = await fetch(url, { signal: controller.signal });
        return await response.json();
    } finally {
        clearTimeout(timeoutId);
    }
}
```

### Pattern 3: Retry Logic

```javascript
async function fetchWithRetry(url, maxRetries = 3) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            const response = await fetch(url);
            if (response.ok) {
                return await response.json();
            }
        } catch (error) {
            if (i === maxRetries - 1) throw error;
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
}
```

## Common Mistakes to Avoid

1. **Forgetting to check `response.ok`**
   ```javascript
   // WRONG - doesn't check for HTTP errors
   const response = await fetch(url);
   const data = await response.json(); // May fail if 404 or 500

   // RIGHT - check response.ok
   const response = await fetch(url);
   if (!response.ok) throw new Error(`HTTP ${response.status}`);
   const data = await response.json();
   ```

2. **Forgetting to stringify JSON**
   ```javascript
   // WRONG
   fetch(url, { body: { title: 'Post' } })

   // RIGHT
   fetch(url, { body: JSON.stringify({ title: 'Post' }) })
   ```

3. **Not handling errors**
   ```javascript
   // WRONG - errors silently fail
   fetch(url).then(r => r.json()).then(data => console.log(data))

   // RIGHT - always handle errors
   fetch(url)
       .then(r => r.json())
       .then(data => console.log(data))
       .catch(error => console.error(error))
   ```

4. **Assuming all HTTP responses are successful**
   ```javascript
   // 404 and 500 errors don't reject the promise
   // You must check response.ok or response.status
   ```

5. **Not awaiting all async operations**
   ```javascript
   // WRONG - data not available yet
   const response = fetch(url);
   const data = response.json();

   // RIGHT
   const response = await fetch(url);
   const data = await response.json();
   ```

## Debugging Tips

### 1. Console Logging

```javascript
const url = 'https://api.example.com/posts/1';
console.log('Fetching:', url);

fetch(url)
    .then(response => {
        console.log('Response status:', response.status);
        console.log('Response headers:', response.headers);
        return response.json();
    })
    .then(data => {
        console.log('Received data:', data);
    })
    .catch(error => {
        console.error('Error:', error);
    });
```

### 2. Browser DevTools

- Open DevTools (F12 or Right-click → Inspect)
- Go to **Network** tab to see all requests and responses
- Check **Console** tab for any error messages
- Look at Response headers and body

### 3. This Lesson's Console Output

This lesson includes a console output panel that shows:
- All requests being made
- Response data received
- Any errors that occur
- Status codes and headers

## Real-World Usage

The Fetch API is used everywhere in modern web applications:

- **Loading data**: Fetching posts, comments, user profiles
- **Submitting forms**: Sending form data without page refresh
- **Real-time updates**: Fetching new data periodically
- **Authentication**: Logging in and getting tokens
- **File uploads**: Sending files to server
- **Integrations**: Connecting with third-party APIs

## Next Steps

1. **Read the Learning Guide**: See LEARNING_GUIDE.md for detailed explanations
2. **Try the Exercises**: Complete exercises in EXERCISE.md
3. **Experiment**: Modify the code and try different API endpoints
4. **Build a Project**: Create your own application using a real API

## Resources

- [MDN: Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)
- [MDN: Using Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
- [JSONPlaceholder Documentation](https://jsonplaceholder.typicode.com)
- [HTTP Status Codes](https://httpwg.org/specs/rfc7231.html#status.codes)
- [CORS Documentation](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)

## Summary

The Fetch API is essential for modern JavaScript development. With this lesson, you now understand:

✓ How to make HTTP requests with Fetch
✓ How to handle JSON responses
✓ How to send data to servers
✓ How to handle errors properly
✓ How to work with real APIs
✓ Modern async/await patterns

Continue practicing with different APIs, and you'll become proficient in API integration!

---

**Created as part of the Web Socket Tutorial series**
For more lessons, check the parent directory.
