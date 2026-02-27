# Lesson 11: Learning Guide - API Calls with Fetch

A comprehensive guide to understanding HTTP requests and the Fetch API in JavaScript.

## Table of Contents

1. [What is HTTP?](#1-what-is-http)
2. [Fetch API Basics](#2-fetch-api-basics)
3. [GET Requests](#3-get-requests)
4. [Response Handling and JSON Parsing](#4-response-handling-and-json-parsing)
5. [Error Handling Patterns](#5-error-handling-patterns)
6. [POST Requests](#6-post-requests)
7. [Other HTTP Methods](#7-other-http-methods)
8. [Headers and CORS](#8-headers-and-cors)
9. [Real-World Patterns](#9-real-world-patterns)
10. [Common Mistakes](#10-common-mistakes)
11. [Debugging API Calls](#11-debugging-api-calls)

---

## 1. What is HTTP?

### Understanding HTTP

HTTP (HyperText Transfer Protocol) is the protocol used for communication between clients (your browser) and servers (web servers). When you use an API, you're using HTTP to:

1. **Request** data from the server
2. **Send** data to the server
3. **Receive** responses

### Request/Response Cycle

```
Client (Browser)              Server
    |                           |
    |------> HTTP Request ----->|
    |         (GET /posts)       |
    |                           |
    |<-- HTTP Response (JSON)---|
    |                           |
```

### HTTP Methods

| Method | Purpose | Typically sends data? | Idempotent? |
|--------|---------|----------------------|-------------|
| **GET** | Retrieve data | No | Yes (safe) |
| **POST** | Create new resource | Yes | No |
| **PUT** | Replace entire resource | Yes | Yes |
| **PATCH** | Update part of resource | Yes | No |
| **DELETE** | Remove resource | No | Yes |

**Idempotent**: Calling the same method multiple times produces the same result.

### Status Codes

HTTP responses include a status code indicating the result:

```
2xx (Success)
├─ 200 OK           - Request succeeded
├─ 201 Created      - Resource created
└─ 204 No Content   - Success, no content returned

3xx (Redirect)
├─ 301 Moved        - Resource moved permanently
└─ 304 Not Modified - Use cached version

4xx (Client Error)
├─ 400 Bad Request  - Invalid request
├─ 401 Unauthorized - Authentication required
├─ 403 Forbidden    - No permission
└─ 404 Not Found    - Resource doesn't exist

5xx (Server Error)
├─ 500 Server Error - Something went wrong
└─ 503 Unavailable  - Service temporarily down
```

### Headers

HTTP headers provide metadata about the request/response:

```
Request Headers:
- Content-Type: application/json    (format of data being sent)
- Authorization: Bearer token...    (authentication)
- Accept: application/json          (what format we want back)

Response Headers:
- Content-Type: application/json    (format of response)
- Content-Length: 1234              (size of response)
- Cache-Control: max-age=3600       (caching instructions)
```

---

## 2. Fetch API Basics

### What is Fetch?

The Fetch API is a modern JavaScript interface for making HTTP requests. It:
- **Returns a Promise** for asynchronous operations
- **Replaces XMLHttpRequest** (older API)
- **Supports all HTTP methods** (GET, POST, PUT, DELETE, PATCH)
- **Handles JSON automatically** with `.json()` method
- **Cleaner syntax** than XMLHttpRequest

### Promise Basics

Before we dive into Fetch, let's understand Promises:

```javascript
// A Promise represents a value that may not be available yet
const promise = fetch(url);

// States:
// - Pending: Operation hasn't completed
// - Fulfilled: Operation succeeded, has a value
// - Rejected: Operation failed, has a reason

// Access the result with .then() or await
promise
    .then(result => console.log(result))
    .catch(error => console.error(error));
```

### Basic Fetch Syntax

```javascript
// The simplest fetch request (GET by default)
fetch(url)
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));

// With a second argument for options
fetch(url, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    }
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error(error));
```

### The Response Object

The first `.then()` receives a Response object:

```javascript
fetch(url)
    .then(response => {
        // Response object contains:
        console.log(response.status);      // Status code (200, 404, etc.)
        console.log(response.statusText);  // Status text ("OK", "Not Found")
        console.log(response.ok);          // true if status 200-299
        console.log(response.headers);     // Response headers
        console.log(response.url);         // Final URL (after redirects)

        // Methods to read the body:
        return response.json();  // Parse as JSON
        // return response.text();                  // Parse as text
        // return response.blob();                  // Get binary data
        // return response.arrayBuffer();           // Get array buffer
    })
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

---

## 3. GET Requests

### Simple GET Request

GET is the default method and is used to retrieve data:

```javascript
// Example: Fetch a post
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(post => {
        console.log(post.title);
        console.log(post.body);
    })
    .catch(error => console.error(error));
```

### Fetching Multiple Items

```javascript
// Fetch all posts
fetch('https://jsonplaceholder.typicode.com/posts')
    .then(response => response.json())
    .then(posts => {
        // posts is an array
        console.log(`Received ${posts.length} posts`);
        posts.forEach(post => {
            console.log(post.title);
        });
    })
    .catch(error => console.error(error));
```

### Query Parameters

Query parameters filter or configure the request:

```javascript
// Limit results to 10 items
fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')

// Filter by user ID
fetch('https://jsonplaceholder.typicode.com/posts?userId=1')

// Multiple parameters
fetch('https://jsonplaceholder.typicode.com/posts?userId=1&_limit=5')

// Pagination
fetch('https://jsonplaceholder.typicode.com/posts?_start=0&_limit=10')

// Sorting
fetch('https://jsonplaceholder.typicode.com/posts?_sort=id&_order=desc')
```

### Building URLs Dynamically

```javascript
const userId = 5;
const limit = 10;
const url = `https://jsonplaceholder.typicode.com/posts?userId=${userId}&_limit=${limit}`;

fetch(url)
    .then(response => response.json())
    .then(posts => console.log(posts))
    .catch(error => console.error(error));
```

### Using URL Constructor

```javascript
const url = new URL('https://jsonplaceholder.typicode.com/posts');
url.searchParams.append('userId', 5);
url.searchParams.append('_limit', 10);

fetch(url)
    .then(response => response.json())
    .then(posts => console.log(posts))
    .catch(error => console.error(error));

console.log(url.toString());
// Output: https://jsonplaceholder.typicode.com/posts?userId=5&_limit=10
```

---

## 4. Response Handling and JSON Parsing

### Understanding the Response

The Response object is a stream. You must parse it:

```javascript
fetch(url)
    .then(response => {
        // The body is a stream - you must parse it
        // These methods read and parse the stream:
        return response.json();     // Parse as JSON
        return response.text();     // Parse as plain text
        return response.blob();     // Get binary data
        return response.arrayBuffer(); // Get array buffer
    })
    .then(data => {
        // Now we have the parsed data
        console.log(data);
    })
    .catch(error => console.error(error));
```

### JSON.parse() vs response.json()

```javascript
// Using fetch's response.json()
fetch(url)
    .then(r => r.json())
    .then(data => console.log(data));

// Manually using JSON.parse()
fetch(url)
    .then(r => r.text())
    .then(text => JSON.parse(text))
    .then(data => console.log(data));

// Both do the same thing, but response.json() is cleaner
```

### Handling Different Response Types

```javascript
// JSON Response
fetch('https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data));

// Text Response
fetch('https://api.example.com/text')
    .then(response => response.text())
    .then(text => console.log(text));

// Binary Data (Image, PDF, etc.)
fetch('https://api.example.com/image.jpg')
    .then(response => response.blob())
    .then(blob => {
        const url = URL.createObjectURL(blob);
        const img = document.createElement('img');
        img.src = url;
        document.body.appendChild(img);
    });

// HTML
fetch('page.html')
    .then(response => response.text())
    .then(html => document.body.innerHTML = html);
```

### Displaying Data in HTML

```javascript
fetch('https://jsonplaceholder.typicode.com/posts/1')
    .then(response => response.json())
    .then(post => {
        // Create HTML from the data
        const html = `
            <article>
                <h2>${post.title}</h2>
                <p>${post.body}</p>
                <footer>By User ${post.userId}</footer>
            </article>
        `;

        // Insert into page
        document.getElementById('post-container').innerHTML = html;
    })
    .catch(error => {
        document.getElementById('post-container').innerHTML =
            `<p>Error: ${error.message}</p>`;
    });
```

---

## 5. Error Handling Patterns

### Understanding Error Types

```javascript
// There are two types of errors:

// 1. NETWORK ERRORS - caught by .catch() or try/catch
// This happens when:
// - No internet connection
// - Server is unreachable
// - CORS policy blocks the request
// - Invalid URL
fetch('invalid-url')
    .catch(error => {
        console.log(error.name);     // "TypeError"
        console.log(error.message);  // "Failed to fetch"
    });

// 2. HTTP ERRORS - NOT caught by .catch()
// This happens when the server responds with an error status (404, 500, etc.)
// The promise still resolves! You must check response.ok
fetch('https://api.example.com/missing-resource')
    .then(response => {
        // response.ok is FALSE for 4xx and 5xx status codes
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => console.log(data))
    .catch(error => {
        console.error('Error:', error.message);
    });
```

### Promise Chain Error Handling

```javascript
fetch(url)
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => {
        // .catch() catches errors from any of the above .then() calls
        // OR any manually thrown errors
        console.error('Error:', error.message);
    });
```

### Async/Await with Try/Catch

```javascript
// Modern approach - much cleaner!
async function fetchPost(id) {
    try {
        const response = await fetch(`/posts/${id}`);

        // Check for HTTP errors
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const post = await response.json();
        console.log(post);
        return post;

    } catch (error) {
        // Catches both network errors and manually thrown errors
        console.error('Failed to fetch post:', error.message);
        throw error; // Re-throw if you want to handle it elsewhere
    }
}

// Usage
fetchPost(1)
    .then(post => console.log('Got post:', post))
    .catch(error => console.error('Error:', error));
```

### Finally Block

```javascript
// Use finally() to run cleanup code regardless of success/failure
const container = document.getElementById('results');

fetch(url)
    .then(response => {
        container.style.display = 'none'; // Hide loading spinner
        return response.json();
    })
    .then(data => {
        container.innerHTML = `<p>${data.title}</p>`;
    })
    .catch(error => {
        container.innerHTML = `<p>Error: ${error.message}</p>`;
    })
    .finally(() => {
        // This runs regardless of success or error
        console.log('Request complete');
    });

// Or with async/await
async function fetch Data() {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    } finally {
        console.log('Done fetching');
    }
}
```

### Specific Error Handling

```javascript
async function fetchWithErrorHandling(url) {
    try {
        const response = await fetch(url);

        // Handle specific HTTP errors
        if (response.status === 404) {
            throw new Error('Resource not found');
        } else if (response.status === 500) {
            throw new Error('Server error - try again later');
        } else if (!response.ok) {
            throw new Error(`HTTP error ${response.status}`);
        }

        return await response.json();

    } catch (error) {
        // Handle specific error types
        if (error instanceof TypeError) {
            console.error('Network error - check your connection');
        } else if (error.message.includes('404')) {
            console.error('Resource not found');
        } else {
            console.error('Unknown error:', error.message);
        }

        // Return error value instead of throwing
        return { error: error.message };
    }
}
```

---

## 6. POST Requests

### What is POST?

POST creates a new resource on the server by sending data. Unlike GET, POST:
- Sends data in the request body (not in URL)
- The server typically creates a new resource
- The server usually returns the created resource with an ID

### Basic POST Request

```javascript
const newPost = {
    title: 'My First Post',
    body: 'This is my post content',
    userId: 1
};

fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',                    // Specify POST
    headers: {
        'Content-Type': 'application/json'  // Tell server we're sending JSON
    },
    body: JSON.stringify(newPost)           // Convert object to JSON string
})
.then(response => {
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }
    return response.json();
})
.then(createdPost => {
    console.log('Post created:', createdPost);
    console.log('New post ID:', createdPost.id);
})
.catch(error => console.error(error));
```

### Request Body Formats

```javascript
// JSON (most common)
fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title: 'Post', userId: 1 })
});

// Form Data (for forms and file uploads)
const formData = new FormData();
formData.append('title', 'Post');
formData.append('file', fileInput.files[0]);

fetch(url, {
    method: 'POST',
    body: formData  // Don't set Content-Type, browser will set it automatically
});

// Plain Text
fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: 'This is plain text'
});

// URL Encoded (form submissions)
fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: 'title=Post&userId=1&body=Content'
});
```

### Complete Async/Await Example

```javascript
async function createPost(title, body, userId) {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                title: title,
                body: body,
                userId: userId
            })
        });

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        const createdPost = await response.json();
        console.log('Success! Post created with ID:', createdPost.id);
        return createdPost;

    } catch (error) {
        console.error('Failed to create post:', error.message);
        throw error;
    }
}

// Usage
createPost('My Title', 'My Content', 1)
    .then(post => console.log(post))
    .catch(error => console.error(error));
```

---

## 7. Other HTTP Methods

### PUT - Replace Entire Resource

```javascript
// PUT completely replaces a resource
const updatedPost = {
    id: 1,
    title: 'Updated Title',
    body: 'Updated content',
    userId: 1
};

fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updatedPost)
})
.then(response => response.json())
.then(data => console.log('Updated:', data))
.catch(error => console.error(error));
```

### PATCH - Partial Update

```javascript
// PATCH updates only the specified fields
const updates = {
    title: 'New Title'  // Only updating title, other fields unchanged
};

fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(updates)
})
.then(response => response.json())
.then(data => console.log('Updated:', data))
.catch(error => console.error(error));
```

### DELETE - Remove Resource

```javascript
// DELETE removes a resource
fetch('https://jsonplaceholder.typicode.com/posts/1', {
    method: 'DELETE'
})
.then(response => {
    if (response.ok) {
        console.log('Post deleted successfully');
    }
})
.catch(error => console.error(error));
```

---

## 8. Headers and CORS

### Request Headers

Headers provide metadata about your request:

```javascript
fetch(url, {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',        // Format of data
        'Authorization': 'Bearer token123',         // Authentication
        'Accept': 'application/json',               // Expected response format
        'User-Agent': 'My App v1.0',               // Client info
        'X-Custom-Header': 'Custom value'          // Custom headers
    },
    body: JSON.stringify(data)
});
```

### Common Headers

| Header | Purpose |
|--------|---------|
| `Content-Type` | Format of request body (application/json, text/plain, etc.) |
| `Authorization` | Authentication credentials (Bearer token, Basic auth, etc.) |
| `Accept` | Preferred response format |
| `Accept-Language` | Preferred language |
| `User-Agent` | Information about the client |
| `Cache-Control` | Caching instructions |
| `X-*-Header` | Custom headers (convention: start with X-) |

### CORS (Cross-Origin Resource Sharing)

CORS controls whether a browser can access resources from a different domain:

```
  Your App             External API
  (example.com)        (api.another.com)
       |                    |
       |---> Request ------>|
       |                    |
       |<----- Response ----|
       | (may be blocked    |
       |  if CORS not       |
       |  configured)       |
```

### CORS Errors

```javascript
// If you see this error in the console:
// "Access to XMLHttpRequest at 'https://api.example.com' from origin 'https://yoursite.com'
//  has been blocked by CORS policy"

// The server doesn't allow requests from your origin
// Solutions:
// 1. Use a CORS proxy (not recommended for production)
// 2. Ask the API owner to allow your domain
// 3. Make the request from your own backend server

// Example with CORS proxy (development only)
fetch('https://cors-anywhere.herokuapp.com/https://api.example.com/data')
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error(error));
```

### Handling CORS

```javascript
// Some servers require specific headers for CORS
fetch(url, {
    method: 'GET',
    headers: {
        'Content-Type': 'application/json'
    },
    mode: 'cors',                    // Explicitly allow CORS
    credentials: 'include'            // Include cookies in cross-origin requests
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('CORS error:', error));
```

---

## 9. Real-World Patterns

### Loading State Management

```javascript
async function fetchWithLoadingState(url, loadingElement, resultElement) {
    try {
        // Show loading
        loadingElement.style.display = 'block';
        resultElement.innerHTML = '';

        // Fetch data
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        // Display result
        resultElement.innerHTML = JSON.stringify(data, null, 2);

    } catch (error) {
        resultElement.innerHTML = `<p class="error">Error: ${error.message}</p>`;

    } finally {
        // Hide loading (runs always)
        loadingElement.style.display = 'none';
    }
}
```

### Debouncing API Calls

```javascript
// Prevent too many API calls when user types
function debounce(func, delay) {
    let timeoutId;
    return function(...args) {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => func(...args), delay);
    };
}

const searchInput = document.getElementById('search');
const searchWithDebounce = debounce(async (query) => {
    const response = await fetch(`/api/search?q=${query}`);
    const results = await response.json();
    console.log(results);
}, 500);  // Wait 500ms after user stops typing

searchInput.addEventListener('input', (e) => {
    searchWithDebounce(e.target.value);
});
```

### Retry Logic with Exponential Backoff

```javascript
async function fetchWithRetry(url, maxAttempts = 3) {
    for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            return await response.json();

        } catch (error) {
            if (attempt === maxAttempts) throw error;

            // Wait before retrying (exponential backoff)
            const delay = Math.pow(2, attempt - 1) * 1000;  // 1s, 2s, 4s
            console.log(`Attempt ${attempt} failed, retrying in ${delay}ms...`);
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}
```

### Request Timeout

```javascript
function fetchWithTimeout(url, timeout = 5000) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), timeout);

    return fetch(url, { signal: controller.signal })
        .then(response => {
            clearTimeout(timeoutId);
            return response;
        })
        .catch(error => {
            clearTimeout(timeoutId);
            if (error.name === 'AbortError') {
                throw new Error('Request timeout');
            }
            throw error;
        });
}

// Usage
fetchWithTimeout('https://api.example.com/slow', 5000)
    .then(response => response.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error.message));
```

### Caching Responses

```javascript
const cache = new Map();

async function fetchWithCache(url) {
    // Check cache first
    if (cache.has(url)) {
        console.log('Using cached data');
        return cache.get(url);
    }

    try {
        // Fetch from server
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json();

        // Store in cache
        cache.set(url, data);

        return data;

    } catch (error) {
        // Return cached data if available, even if it's old
        if (cache.has(url)) {
            console.warn('Error fetching, returning cached data');
            return cache.get(url);
        }
        throw error;
    }
}
```

---

## 10. Common Mistakes

### Mistake 1: Forgetting response.ok Check

**WRONG:**
```javascript
const response = await fetch(url);
const data = await response.json();  // Might fail if 404 or 500
console.log(data);
```

**RIGHT:**
```javascript
const response = await fetch(url);
if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
}
const data = await response.json();
console.log(data);
```

### Mistake 2: Not Stringifying JSON

**WRONG:**
```javascript
fetch(url, {
    method: 'POST',
    body: { title: 'Post' }  // ERROR: body must be a string
});
```

**RIGHT:**
```javascript
fetch(url, {
    method: 'POST',
    body: JSON.stringify({ title: 'Post' })
});
```

### Mistake 3: Forgetting to Await

**WRONG:**
```javascript
const response = fetch(url);
const data = response.json();  // Not a promise result!
console.log(data);             // Logs Promise, not data
```

**RIGHT:**
```javascript
const response = await fetch(url);
const data = await response.json();
console.log(data);
```

### Mistake 4: Not Handling Errors

**WRONG:**
```javascript
fetch(url)
    .then(r => r.json())
    .then(data => console.log(data))
    // No error handling!
```

**RIGHT:**
```javascript
fetch(url)
    .then(r => r.json())
    .then(data => console.log(data))
    .catch(error => console.error('Error:', error));
```

### Mistake 5: Treating 404 as a Caught Error

**WRONG:**
```javascript
fetch(url)
    .then(r => r.json())
    .catch(error => {
        console.error('Server error:', error);
        // Never reaches here for 404!
    });
```

**RIGHT:**
```javascript
fetch(url)
    .then(r => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
    })
    .catch(error => {
        console.error('Error:', error);
        // Now catches 404 errors
    });
```

---

## 11. Debugging API Calls

### Console Logging

```javascript
fetch(url)
    .then(response => {
        console.log('Status:', response.status);
        console.log('Headers:', new Map(response.headers));
        return response.json();
    })
    .then(data => {
        console.log('Data:', data);
    })
    .catch(error => {
        console.error('Error:', error);
    });
```

### Browser DevTools

1. **Open DevTools**: F12 or Right-click → Inspect
2. **Go to Network Tab**:
   - See all requests made
   - Click on request to see details
   - View request headers, response, and timing
3. **Go to Console Tab**:
   - See any errors
   - Type commands to test fetch manually
   - Check console.log() outputs

### Common Issues

| Issue | Cause | Solution |
|-------|-------|----------|
| 404 Not Found | Resource doesn't exist | Check URL and resource ID |
| 401 Unauthorized | Not authenticated | Add authentication token |
| 403 Forbidden | No permission | Check if you have access |
| 500 Server Error | Server problem | Wait and retry |
| CORS Error | Cross-origin blocked | Check CORS headers or use proxy |
| Network Error | Can't reach server | Check internet connection |
| JSON Parse Error | Response isn't JSON | Check response format |

### Debugging Checklist

```javascript
async function debugFetch(url) {
    console.log('1. Attempting to fetch:', url);

    try {
        console.log('2. Making request...');
        const response = await fetch(url);

        console.log('3. Response received');
        console.log('   Status:', response.status);
        console.log('   OK:', response.ok);
        console.log('   Content-Type:', response.headers.get('content-type'));

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}: ${response.statusText}`);
        }

        console.log('4. Parsing JSON...');
        const data = await response.json();

        console.log('5. Success!');
        console.log('   Data:', data);
        return data;

    } catch (error) {
        console.error('6. Error occurred');
        console.error('   Type:', error.constructor.name);
        console.error('   Message:', error.message);
        console.error('   Stack:', error.stack);
        throw error;
    }
}
```

---

## Summary

You now understand:

✓ **HTTP Basics** - How requests and responses work
✓ **Fetch API** - Making asynchronous HTTP requests
✓ **GET Requests** - Retrieving data from servers
✓ **Response Handling** - Parsing JSON and accessing data
✓ **Error Handling** - Catching both network and HTTP errors
✓ **POST Requests** - Sending data to servers
✓ **Other Methods** - PUT, PATCH, DELETE operations
✓ **Headers & CORS** - Configuring requests and handling cross-origin access
✓ **Real Patterns** - Loading states, retries, caching, timeouts
✓ **Common Mistakes** - What to avoid and why
✓ **Debugging** - How to troubleshoot API issues

## Next Steps

1. Try all the interactive examples in the lesson
2. Complete the exercises in EXERCISE.md
3. Experiment with different APIs
4. Build a small project using a real API
5. Practice error handling in different scenarios

Happy coding! 🚀
