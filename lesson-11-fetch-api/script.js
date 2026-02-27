/**
 * LESSON 11: API Calls with Fetch
 * ================================
 *
 * This script demonstrates how to use the Fetch API to make HTTP requests
 * from JavaScript. We'll learn about:
 *
 * 1. FETCH API BASICS
 *    - The fetch() function returns a Promise
 *    - It takes a URL and optional configuration object
 *    - Basic syntax: fetch(url, options)
 *
 * 2. HTTP METHODS
 *    - GET: Retrieve data from the server (default method)
 *    - POST: Send data to the server
 *    - PUT: Update entire resource
 *    - DELETE: Remove resource
 *    - PATCH: Partial update
 *
 * 3. RESPONSE HANDLING
 *    - .json() method to parse JSON response
 *    - .text() method for text responses
 *    - .blob() method for binary data
 *    - response.ok property (true for 200-299 status codes)
 *    - response.status property (e.g., 200, 404, 500)
 *
 * 4. ERROR HANDLING
 *    - Network errors are caught with .catch()
 *    - HTTP error codes must be checked manually (response.ok)
 *    - TypeError indicates network issue
 *    - try/catch works with async/await
 *
 * 5. HEADERS
 *    - Content-Type: tells server what format we're sending
 *    - Authorization: for authentication
 *    - Custom headers for APIs
 *    - Headers are passed in options object
 *
 * 6. REQUEST BODY
 *    - Use JSON.stringify() to convert objects to JSON string
 *    - Must include body in options object
 *    - Only needed for POST, PUT, PATCH requests
 */

// ============================================================================
// API CONFIGURATION
// ============================================================================
const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

// Simulate console output in the page
let consoleOutput = [];

/**
 * Custom console logger that both logs to browser console and displays on page
 */
const logger = {
    log: function(message, data = null) {
        console.log(message, data);
        this._addToConsole('log', message, data);
    },

    error: function(message, error = null) {
        console.error(message, error);
        this._addToConsole('error', message, error);
    },

    info: function(message, data = null) {
        console.info(message, data);
        this._addToConsole('info', message, data);
    },

    _addToConsole: function(type, message, data) {
        const output = document.getElementById('console-output');
        const entry = document.createElement('div');
        entry.className = `console-entry console-${type}`;

        let content = `<span class="console-prefix">[${type.toUpperCase()}]</span> ${message}`;
        if (data) {
            content += `<br><pre>${JSON.stringify(data, null, 2)}</pre>`;
        }

        entry.innerHTML = content;
        output.appendChild(entry);
        output.scrollTop = output.scrollHeight;
    }
};

// ============================================================================
// SECTION 1: BASIC GET REQUESTS
// ============================================================================

/**
 * Example 1: Fetch a single post
 *
 * This demonstrates:
 * - Basic fetch() syntax
 * - Promise chain with .then()
 * - Parsing JSON with response.json()
 * - Error handling with .catch()
 */
document.getElementById('fetch-post-btn').addEventListener('click', async function() {
    const postId = document.getElementById('post-id-input').value;
    const resultBox = document.getElementById('post-result');
    const loading = document.getElementById('post-loading');

    // Show loading state
    loading.style.display = 'flex';
    resultBox.innerHTML = '';

    logger.log(`Fetching post with ID: ${postId}`);

    try {
        // FETCH BASICS: fetch() returns a Promise
        const url = `${API_BASE_URL}/posts/${postId}`;
        logger.info(`Making request to: ${url}`);

        // Step 1: Make the request
        const response = await fetch(url);

        // Step 2: Check if response is OK (status 200-299)
        // response.ok is true for successful responses
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status} ${response.statusText}`);
        }

        // Step 3: Parse the response body as JSON
        // response.json() returns a Promise that resolves with the parsed JSON
        const post = await response.json();

        // Step 4: Display the data
        logger.log('Post data received:', post);

        resultBox.innerHTML = `
            <div class="card">
                <h4>Post #${post.id} by User ${post.userId}</h4>
                <h5>${post.title}</h5>
                <p>${post.body}</p>
                <div class="meta">
                    <strong>Post ID:</strong> ${post.id}<br>
                    <strong>User ID:</strong> ${post.userId}
                </div>
            </div>
        `;

    } catch (error) {
        // Error handling: This catches both network errors and manually thrown errors
        logger.error('Error fetching post:', error);

        resultBox.innerHTML = `
            <div class="error-box">
                <strong>Error:</strong> ${error.message}
                <p>Make sure the post ID exists (1-100)</p>
            </div>
        `;
    } finally {
        // Hide loading state (runs regardless of success or failure)
        loading.style.display = 'none';
    }
});

document.getElementById('clear-post-btn').addEventListener('click', function() {
    document.getElementById('post-result').innerHTML = '';
    document.getElementById('post-id-input').value = '1';
});

/**
 * Example 2: Fetch and display multiple posts
 *
 * This demonstrates:
 * - Fetching a list of items
 * - Using query parameters (_limit parameter from JSONPlaceholder)
 * - Displaying data in a table format
 * - Looping through response data
 */
document.getElementById('fetch-posts-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('posts-result');
    const loading = document.getElementById('posts-loading');

    loading.style.display = 'flex';
    resultBox.innerHTML = '';

    logger.log('Fetching multiple posts');

    try {
        // Using query parameters: ?_limit=10 limits results to 10 posts
        const url = `${API_BASE_URL}/posts?_limit=10`;
        logger.info(`Making request to: ${url}`);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const posts = await response.json();
        logger.log(`Received ${posts.length} posts`, posts);

        // Create HTML table for display
        let html = '<table class="data-table"><thead><tr><th>ID</th><th>Title</th><th>Author</th></tr></thead><tbody>';

        posts.forEach(post => {
            html += `
                <tr>
                    <td>${post.id}</td>
                    <td>${post.title.substring(0, 50)}...</td>
                    <td>User ${post.userId}</td>
                </tr>
            `;
        });

        html += '</tbody></table>';
        resultBox.innerHTML = html;

    } catch (error) {
        logger.error('Error fetching posts:', error);
        resultBox.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    } finally {
        loading.style.display = 'none';
    }
});

document.getElementById('clear-posts-btn').addEventListener('click', function() {
    document.getElementById('posts-result').innerHTML = '';
});

// ============================================================================
// SECTION 2: ADVANCED GET REQUESTS
// ============================================================================

/**
 * Example 3: Fetch user details
 *
 * This demonstrates:
 * - Fetching different resource types (users instead of posts)
 * - Formatting complex data
 * - Dynamic URL construction
 */
document.getElementById('fetch-user-btn').addEventListener('click', async function() {
    const userId = document.getElementById('user-id-select').value;
    const resultBox = document.getElementById('user-result');
    const loading = document.getElementById('user-loading');

    if (!userId) {
        resultBox.innerHTML = '<div class="error-box">Please select a user</div>';
        return;
    }

    loading.style.display = 'flex';
    resultBox.innerHTML = '';

    logger.log(`Fetching user ${userId}`);

    try {
        const url = `${API_BASE_URL}/users/${userId}`;
        logger.info(`Making request to: ${url}`);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const user = await response.json();
        logger.log('User data:', user);

        resultBox.innerHTML = `
            <div class="card">
                <h4>${user.name}</h4>
                <p><strong>Username:</strong> ${user.username}</p>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>Phone:</strong> ${user.phone}</p>
                <p><strong>Website:</strong> ${user.website}</p>
                <p><strong>Company:</strong> ${user.company.name}</p>
                <div class="location">
                    <strong>Address:</strong>
                    <p>${user.address.street}, ${user.address.city}</p>
                </div>
            </div>
        `;

    } catch (error) {
        logger.error('Error fetching user:', error);
        resultBox.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    } finally {
        loading.style.display = 'none';
    }
});

/**
 * Example 4: Fetch user's comments
 *
 * This demonstrates:
 * - Using filter parameters in URLs
 * - Filtering results by a field (userId)
 * - Processing and grouping data
 */
document.getElementById('fetch-comments-btn').addEventListener('click', async function() {
    const userId = document.getElementById('comment-user-id').value;
    const resultBox = document.getElementById('comments-result');
    const loading = document.getElementById('comments-loading');

    if (!userId) {
        resultBox.innerHTML = '<div class="error-box">Please enter a User ID</div>';
        return;
    }

    loading.style.display = 'flex';
    resultBox.innerHTML = '';

    logger.log(`Fetching comments for user ${userId}`);

    try {
        // Using query parameter to filter by userId
        const url = `${API_BASE_URL}/comments?userId=${userId}`;
        logger.info(`Making request to: ${url}`);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const comments = await response.json();
        logger.log(`Found ${comments.length} comments`, comments);

        let html = `<h4>Comments by User ${userId}</h4>`;
        if (comments.length === 0) {
            html += '<p>No comments found for this user.</p>';
        } else {
            html += '<div class="comments-list">';
            comments.forEach(comment => {
                html += `
                    <div class="comment-item">
                        <p><strong>On Post #${comment.postId}:</strong></p>
                        <p>${comment.body}</p>
                        <div class="comment-meta">
                            <small>${comment.email}</small>
                        </div>
                    </div>
                `;
            });
            html += '</div>';
        }

        resultBox.innerHTML = html;

    } catch (error) {
        logger.error('Error fetching comments:', error);
        resultBox.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    } finally {
        loading.style.display = 'none';
    }
});

// ============================================================================
// SECTION 3: POST REQUESTS
// ============================================================================

/**
 * Example 5: Create a new post
 *
 * This demonstrates:
 * - POST method for sending data
 * - Headers object with Content-Type
 * - JSON.stringify() to convert object to JSON
 * - Request body in options object
 *
 * IMPORTANT: JSONPlaceholder doesn't actually save data to a database,
 * but it simulates the response as if it did. This is perfect for learning!
 */
document.getElementById('create-post-btn').addEventListener('click', async function() {
    const title = document.getElementById('post-title').value;
    const body = document.getElementById('post-body').value;
    const userId = document.getElementById('post-user-id').value;
    const resultBox = document.getElementById('create-result');
    const loading = document.getElementById('create-loading');

    // Validation
    if (!title || !body) {
        resultBox.innerHTML = '<div class="error-box">Please fill in title and body</div>';
        return;
    }

    loading.style.display = 'flex';
    resultBox.innerHTML = '';

    logger.log('Creating new post');

    try {
        // Prepare the data to send
        const newPost = {
            title: title,
            body: body,
            userId: parseInt(userId)
        };

        logger.info('Request body:', newPost);

        // FETCH OPTIONS FOR POST
        const options = {
            // Method must be specified for POST, PUT, DELETE, etc.
            method: 'POST',

            // Headers tell the server what format we're sending
            headers: {
                'Content-Type': 'application/json',
            },

            // Body contains the data we're sending
            // Must be a string, so we use JSON.stringify()
            body: JSON.stringify(newPost)
        };

        const url = `${API_BASE_URL}/posts`;
        logger.info(`Making POST request to: ${url}`, options);

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const createdPost = await response.json();
        logger.log('Post created successfully:', createdPost);

        resultBox.innerHTML = `
            <div class="success-box">
                <h4>Success! Post Created</h4>
                <p>The server simulated creating this post and returned:</p>
                <div class="card">
                    <p><strong>ID:</strong> ${createdPost.id}</p>
                    <p><strong>Title:</strong> ${createdPost.title}</p>
                    <p><strong>Body:</strong> ${createdPost.body}</p>
                    <p><strong>User ID:</strong> ${createdPost.userId}</p>
                </div>
                <note>Note: JSONPlaceholder doesn't save this data to a real database.</note>
            </div>
        `;

    } catch (error) {
        logger.error('Error creating post:', error);
        resultBox.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    } finally {
        loading.style.display = 'none';
    }
});

/**
 * Example 6: Create a comment
 */
document.getElementById('create-comment-btn').addEventListener('click', async function() {
    const postId = document.getElementById('comment-post-id').value;
    const name = document.getElementById('comment-name').value;
    const email = document.getElementById('comment-email').value;
    const body = document.getElementById('comment-body').value;
    const resultBox = document.getElementById('comment-create-result');
    const loading = document.getElementById('comment-create-loading');

    if (!postId || !name || !email || !body) {
        resultBox.innerHTML = '<div class="error-box">Please fill in all fields</div>';
        return;
    }

    loading.style.display = 'flex';
    resultBox.innerHTML = '';

    logger.log('Creating new comment');

    try {
        const newComment = {
            postId: parseInt(postId),
            name: name,
            email: email,
            body: body
        };

        const options = {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(newComment)
        };

        const url = `${API_BASE_URL}/comments`;
        logger.info(`Making POST request to: ${url}`);

        const response = await fetch(url, options);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const createdComment = await response.json();
        logger.log('Comment created:', createdComment);

        resultBox.innerHTML = `
            <div class="success-box">
                <h4>Success! Comment Posted</h4>
                <p><strong>On Post:</strong> ${createdComment.postId}</p>
                <p><strong>From:</strong> ${createdComment.name} (${createdComment.email})</p>
                <p><strong>Comment:</strong></p>
                <p>${createdComment.body}</p>
            </div>
        `;

    } catch (error) {
        logger.error('Error creating comment:', error);
        resultBox.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    } finally {
        loading.style.display = 'none';
    }
});

// ============================================================================
// SECTION 4: ERROR HANDLING
// ============================================================================

/**
 * Example 7: Network Error Handling
 *
 * This demonstrates:
 * - Catching network errors with .catch()
 * - Different error types (TypeError, etc.)
 * - Using try/catch with async/await
 */
document.getElementById('invalid-url-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('error-result');
    resultBox.innerHTML = '';

    logger.log('Attempting to fetch from invalid URL');

    try {
        // This will cause a TypeError because the URL is invalid
        // Network errors are caught by .catch() in promise chains
        // or caught by try/catch in async/await
        const response = await fetch('htp://invalid-url-format');
        const data = await response.json();

    } catch (error) {
        // Network errors become TypeError in catch block
        logger.error('Caught error:', error);

        resultBox.innerHTML = `
            <div class="error-box">
                <h4>Network Error Detected</h4>
                <p><strong>Error Type:</strong> ${error.constructor.name}</p>
                <p><strong>Message:</strong> ${error.message}</p>
                <p>This type of error occurs when there's a network problem, invalid URL, or CORS issue.</p>
            </div>
        `;
    }
});

/**
 * Timeout demonstration with AbortController
 */
document.getElementById('timeout-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('error-result');
    resultBox.innerHTML = '';

    logger.log('Demonstrating timeout with AbortController');

    try {
        // AbortController allows us to cancel a fetch request
        const controller = new AbortController();

        // Set timeout to abort after 2 seconds
        const timeoutId = setTimeout(() => {
            logger.info('Aborting request after 2 seconds');
            controller.abort();
        }, 2000);

        const response = await fetch(`${API_BASE_URL}/posts/1`, {
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }

        const data = await response.json();
        logger.log('Request completed before timeout');

        resultBox.innerHTML = `
            <div class="success-box">
                <p>Request completed successfully before 2-second timeout.</p>
            </div>
        `;

    } catch (error) {
        logger.error('Error:', error);

        let errorMessage = error.message;
        if (error.name === 'AbortError') {
            errorMessage = 'Request was aborted (timeout)';
        }

        resultBox.innerHTML = `
            <div class="error-box">
                <h4>Error Occurred</h4>
                <p><strong>Error Type:</strong> ${error.name}</p>
                <p><strong>Message:</strong> ${errorMessage}</p>
            </div>
        `;
    }
});

/**
 * Example 8: Response Status Checking
 *
 * This demonstrates:
 * - Using response.ok property
 * - Checking response.status
 * - Handling different HTTP status codes
 */
document.getElementById('not-found-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('status-result');
    resultBox.innerHTML = '';

    logger.log('Fetching a non-existent post (should return 404)');

    try {
        // Try to fetch a post that doesn't exist
        const response = await fetch(`${API_BASE_URL}/posts/99999`);

        // response.ok is true for 200-299 status codes
        // It's false for 4xx and 5xx status codes
        if (!response.ok) {
            // When response.ok is false, we need to handle it
            throw new Error(`HTTP ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        resultBox.innerHTML = `<div class="success-box"><p>Post found: ${data.title}</p></div>`;

    } catch (error) {
        logger.error('404 Error:', error);
        resultBox.innerHTML = `
            <div class="error-box">
                <h4>HTTP Error: Resource Not Found</h4>
                <p><strong>Error:</strong> ${error.message}</p>
                <p>The resource you requested doesn't exist on the server.</p>
            </div>
        `;
    }
});

document.getElementById('valid-post-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('status-result');
    resultBox.innerHTML = '';

    logger.log('Fetching a valid post (should return 200)');

    try {
        const response = await fetch(`${API_BASE_URL}/posts/1`);

        logger.info(`Response status: ${response.status} ${response.statusText}`);
        logger.info(`Response.ok: ${response.ok}`);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        logger.log('Post data:', data);

        resultBox.innerHTML = `
            <div class="success-box">
                <h4>HTTP 200 - Success!</h4>
                <p><strong>Post Title:</strong> ${data.title}</p>
                <p><strong>Status Code:</strong> ${response.status}</p>
                <p><strong>Response.ok:</strong> true</p>
            </div>
        `;

    } catch (error) {
        logger.error('Error:', error);
        resultBox.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    }
});

/**
 * Example 9: Async/Await Error Handling
 *
 * This demonstrates:
 * - Modern async/await syntax
 * - try/catch for error handling
 * - Cleaner code than promise chains
 */
async function asyncFetchExample(postId) {
    try {
        // Try to execute the fetch request
        const response = await fetch(`${API_BASE_URL}/posts/${postId}`);

        // Always check response.ok
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} - Post not found`);
        }

        // Parse the JSON
        const data = await response.json();
        return { success: true, data: data };

    } catch (error) {
        // Catch any errors (network or manually thrown)
        logger.error('Async/await error:', error);
        return { success: false, error: error.message };
    }
}

document.getElementById('async-valid-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('async-result');
    resultBox.innerHTML = '';

    logger.log('Using async/await with valid post ID');

    const result = await asyncFetchExample(5);

    if (result.success) {
        resultBox.innerHTML = `
            <div class="success-box">
                <h4>Success with Async/Await</h4>
                <p><strong>Title:</strong> ${result.data.title}</p>
                <p><strong>Body:</strong> ${result.data.body}</p>
            </div>
        `;
    } else {
        resultBox.innerHTML = `
            <div class="error-box">
                <strong>Error:</strong> ${result.error}
            </div>
        `;
    }
});

document.getElementById('async-invalid-btn').addEventListener('click', async function() {
    const resultBox = document.getElementById('async-result');
    resultBox.innerHTML = '';

    logger.log('Using async/await with invalid post ID');

    const result = await asyncFetchExample(99999);

    if (result.success) {
        resultBox.innerHTML = `
            <div class="success-box">
                <p><strong>Title:</strong> ${result.data.title}</p>
            </div>
        `;
    } else {
        resultBox.innerHTML = `
            <div class="error-box">
                <h4>Error Caught</h4>
                <strong>Error:</strong> ${result.error}
                <p>This error was caught and handled gracefully.</p>
            </div>
        `;
    }
});

// ============================================================================
// SECTION 5: INTERACTIVE BLOG APPLICATION
// ============================================================================

let currentPage = 1;
let allPosts = [];

/**
 * Load and display posts in the interactive app
 */
async function loadBlogPosts() {
    const postsList = document.getElementById('posts-list');
    const start = (currentPage - 1) * 10;

    logger.log(`Loading posts page ${currentPage}`);

    try {
        const response = await fetch(`${API_BASE_URL}/posts?_start=${start}&_limit=10`);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const posts = await response.json();
        allPosts = posts;
        logger.log(`Loaded ${posts.length} posts`, posts);

        posts.forEach(post => {
            const postItem = document.createElement('div');
            postItem.className = 'post-item';
            postItem.innerHTML = `
                <h5>${post.title}</h5>
                <p class="excerpt">${post.body.substring(0, 80)}...</p>
                <small>User ${post.userId}</small>
            `;
            postItem.addEventListener('click', () => displayPostDetail(post));
            postsList.appendChild(postItem);
        });

    } catch (error) {
        logger.error('Error loading posts:', error);
        postsList.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    }
}

/**
 * Display detailed view of a post
 */
async function displayPostDetail(post) {
    const detailArea = document.getElementById('post-detail-area');

    logger.log('Displaying post detail:', post);

    try {
        // Fetch comments for this post
        const response = await fetch(`${API_BASE_URL}/comments?postId=${post.id}&_limit=5`);

        if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
        }

        const comments = await response.json();
        logger.log(`Loaded ${comments.length} comments for post ${post.id}`);

        let html = `
            <div class="post-detail">
                <h3>${post.title}</h3>
                <p class="body">${post.body}</p>
                <div class="meta">
                    <strong>Post ID:</strong> ${post.id} |
                    <strong>Author (User ID):</strong> ${post.userId}
                </div>

                <h4>Comments (${comments.length})</h4>
                <div class="comments">
        `;

        if (comments.length === 0) {
            html += '<p>No comments yet.</p>';
        } else {
            comments.forEach(comment => {
                html += `
                    <div class="comment">
                        <p class="comment-name">${comment.name}</p>
                        <p class="comment-email">${comment.email}</p>
                        <p class="comment-body">${comment.body}</p>
                    </div>
                `;
            });
        }

        html += `
                </div>
            </div>
        `;

        detailArea.innerHTML = html;

    } catch (error) {
        logger.error('Error loading post detail:', error);
        detailArea.innerHTML = `<div class="error-box"><strong>Error:</strong> ${error.message}</div>`;
    }
}

document.getElementById('load-more-posts-btn').addEventListener('click', function() {
    currentPage++;
    loadBlogPosts();
});

document.getElementById('reset-posts-btn').addEventListener('click', function() {
    currentPage = 1;
    document.getElementById('posts-list').innerHTML = '';
    document.getElementById('post-detail-area').innerHTML = '<p class="placeholder">Select a post to view details</p>';
    loadBlogPosts();
});

// Load initial posts when page loads
window.addEventListener('DOMContentLoaded', function() {
    // Uncomment to auto-load posts on page load:
    // loadBlogPosts();
});

// ============================================================================
// SECTION 6: API EXPLORER
// ============================================================================

/**
 * Dynamic API explorer - send requests to any endpoint
 */
document.getElementById('api-request-btn').addEventListener('click', async function() {
    const endpoint = document.getElementById('api-endpoint').value;
    const method = document.getElementById('api-method').value;
    const params = document.getElementById('api-params').value;
    const body = document.getElementById('api-body').value;
    const responseBox = document.getElementById('api-response');
    const loading = document.getElementById('explorer-loading');

    loading.style.display = 'flex';
    responseBox.textContent = '// Loading...';

    try {
        // Build the URL
        let url = `${API_BASE_URL}${endpoint}`;
        if (params) {
            url += '?' + params;
        }

        logger.info(`${method} request to: ${url}`);

        // Build options
        const options = { method: method };

        if (method !== 'GET' && body) {
            options.headers = {
                'Content-Type': 'application/json'
            };
            options.body = body;
            logger.info('Request body:', JSON.parse(body));
        }

        // Make the request
        const response = await fetch(url, options);

        logger.info(`Response status: ${response.status} ${response.statusText}`);

        // Get response data
        const data = await response.json();
        logger.log('Response data:', data);

        // Display response
        responseBox.textContent = JSON.stringify(data, null, 2);

    } catch (error) {
        logger.error('API Explorer error:', error);
        responseBox.textContent = `Error: ${error.message}`;
    } finally {
        loading.style.display = 'none';
    }
});

/**
 * Copy response to clipboard
 */
document.getElementById('copy-response-btn').addEventListener('click', function() {
    const responseText = document.getElementById('api-response').textContent;

    navigator.clipboard.writeText(responseText).then(() => {
        logger.log('Response copied to clipboard');
        this.textContent = 'Copied!';
        setTimeout(() => {
            this.textContent = 'Copy';
        }, 2000);
    }).catch(err => {
        logger.error('Failed to copy:', err);
    });
});

// ============================================================================
// SECTION 7: CONSOLE UTILITIES
// ============================================================================

/**
 * Clear console output
 */
document.getElementById('clear-console-btn').addEventListener('click', function() {
    document.getElementById('console-output').innerHTML = '';
    consoleOutput = [];
});

// ============================================================================
// SECTION 8: SECTION NAVIGATION
// ============================================================================

/**
 * Handle navigation between different sections
 */
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const sectionId = this.dataset.section;

        // Hide all sections
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });

        // Show selected section
        document.getElementById(sectionId).classList.add('active');

        // Update active button
        document.querySelectorAll('.nav-btn').forEach(b => {
            b.classList.remove('active');
        });
        this.classList.add('active');

        logger.log(`Navigated to section: ${sectionId}`);

        // Scroll to top
        window.scrollTo(0, 0);
    });
});

// Log that the script has loaded
logger.log('Lesson 11: Fetch API - Script loaded successfully!');
logger.info('Ready to learn about HTTP requests and the Fetch API');
