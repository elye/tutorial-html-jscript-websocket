# Lesson 11: Exercises - API Calls with Fetch

Complete these exercises to master the Fetch API. Each exercise builds on the previous one and includes a solution.

**API Used**: JSONPlaceholder (`https://jsonplaceholder.typicode.com`)

---

## Exercise 1: Basic Data Fetching (Easy)

### Problem

Fetch a list of posts from JSONPlaceholder and display them in an HTML list.

**Requirements:**
- Fetch posts from `/posts?_limit=5`
- Display each post's ID, title, and userId in a list
- Handle errors and show an error message if the fetch fails
- Show a loading message while fetching

**Starter Code:**

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .loading { color: blue; font-weight: bold; }
        .error { color: red; font-weight: bold; }
        .post { padding: 10px; border: 1px solid #ccc; margin: 10px 0; }
    </style>
</head>
<body>
    <div id="status"></div>
    <ul id="postsList"></ul>

    <script>
        async function fetchAndDisplayPosts() {
            const statusDiv = document.getElementById('status');
            const postsList = document.getElementById('postsList');

            // TODO: Implement this function
        }

        // Call the function when page loads
        window.addEventListener('DOMContentLoaded', fetchAndDisplayPosts);
    </script>
</body>
</html>
```

### Solution

```javascript
async function fetchAndDisplayPosts() {
    const statusDiv = document.getElementById('status');
    const postsList = document.getElementById('postsList');

    try {
        // Show loading message
        statusDiv.textContent = 'Loading posts...';
        statusDiv.className = 'loading';

        // Fetch the posts
        const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=5');

        // Check if response is successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response
        const posts = await response.json();

        // Clear status message
        statusDiv.textContent = '';

        // Display each post
        posts.forEach(post => {
            const li = document.createElement('li');
            li.className = 'post';
            li.textContent = `#${post.id}: ${post.title} (by User ${post.userId})`;
            postsList.appendChild(li);
        });

    } catch (error) {
        // Show error message
        statusDiv.textContent = `Error: ${error.message}`;
        statusDiv.className = 'error';
        console.error('Fetch error:', error);
    }
}
```

### Key Points

- Use `await fetch()` to wait for the response
- Always check `response.ok` to catch HTTP errors
- Use `response.json()` to parse JSON
- Wrap in try/catch to handle errors
- Show loading state while fetching

---

## Exercise 2: Error Handling (Easy)

### Problem

Fetch a post by ID and handle different error scenarios properly.

**Requirements:**
- Create a function `fetchPostById(id)` that fetches a specific post
- Handle 404 errors (post not found) with a specific message
- Handle network errors with a specific message
- Handle other HTTP errors (500, etc.) with a generic message
- Return the post data on success

**Starter Code:**

```javascript
async function fetchPostById(id) {
    // TODO: Implement this function
    // Should return the post object or throw an error with appropriate message
}

// Test your function
fetchPostById(1)
    .then(post => console.log('Got post:', post))
    .catch(error => console.error('Error:', error.message));

fetchPostById(999999)  // Non-existent post
    .then(post => console.log('Got post:', post))
    .catch(error => console.error('Error:', error.message));
```

### Solution

```javascript
async function fetchPostById(id) {
    try {
        const url = `https://jsonplaceholder.typicode.com/posts/${id}`;
        const response = await fetch(url);

        // Handle specific HTTP errors
        if (response.status === 404) {
            throw new Error('Post not found');
        } else if (response.status === 500) {
            throw new Error('Server error - try again later');
        } else if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse and return the post
        const post = await response.json();
        return post;

    } catch (error) {
        // Distinguish between network errors and HTTP errors
        if (error instanceof TypeError) {
            throw new Error('Network error - check your connection');
        }
        // Re-throw other errors as-is
        throw error;
    }
}

// Test cases:
async function testFetchPostById() {
    console.log('--- Test 1: Valid post ---');
    try {
        const post = await fetchPostById(1);
        console.log('Success:', post.title);
    } catch (error) {
        console.error('Error:', error.message);
    }

    console.log('\n--- Test 2: Invalid post ---');
    try {
        const post = await fetchPostById(999999);
        console.log('Success:', post.title);
    } catch (error) {
        console.error('Error:', error.message);  // Should be "Post not found"
    }

    console.log('\n--- Test 3: Invalid URL ---');
    try {
        const post = await fetchPostById('invalid');
        console.log('Success:', post.title);
    } catch (error) {
        console.error('Error:', error.message);
    }
}

testFetchPostById();
```

### Key Points

- Check `response.status` for specific error codes
- Distinguish between different error types
- Throw appropriate error messages
- TypeError indicates network/connection errors
- Other errors are HTTP-related

---

## Exercise 3: Creating Data with POST (Medium)

### Problem

Create a form that allows users to create a new post on the server using a POST request.

**Requirements:**
- Create an HTML form with fields: title, body, userId
- When submitted, send a POST request to create the post
- Display the created post data (including the ID assigned by server)
- Handle validation (require title and body)
- Show loading state while creating
- Show success or error messages

**Starter Code:**

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .form-group { margin-bottom: 10px; }
        label { display: block; font-weight: bold; margin-bottom: 5px; }
        input, textarea { width: 100%; padding: 8px; }
        .result { margin-top: 20px; padding: 10px; border: 1px solid #ccc; }
        .success { background-color: #d4edda; }
        .error { background-color: #f8d7da; }
    </style>
</head>
<body>
    <form id="postForm">
        <div class="form-group">
            <label for="title">Post Title:</label>
            <input type="text" id="title" required>
        </div>
        <div class="form-group">
            <label for="body">Post Body:</label>
            <textarea id="body" required></textarea>
        </div>
        <div class="form-group">
            <label for="userId">User ID:</label>
            <input type="number" id="userId" value="1" min="1" max="10">
        </div>
        <button type="submit">Create Post</button>
    </form>

    <div id="result"></div>

    <script>
        // TODO: Implement form submission and POST request
    </script>
</body>
</html>
```

### Solution

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .form-group { margin-bottom: 10px; }
        label { display: block; font-weight: bold; margin-bottom: 5px; }
        input, textarea { width: 100%; padding: 8px; }
        .result { margin-top: 20px; padding: 10px; border: 1px solid #ccc; }
        .success { background-color: #d4edda; }
        .error { background-color: #f8d7da; }
        .loading { color: blue; }
    </style>
</head>
<body>
    <form id="postForm">
        <div class="form-group">
            <label for="title">Post Title:</label>
            <input type="text" id="title" required>
        </div>
        <div class="form-group">
            <label for="body">Post Body:</label>
            <textarea id="body" required></textarea>
        </div>
        <div class="form-group">
            <label for="userId">User ID:</label>
            <input type="number" id="userId" value="1" min="1" max="10">
        </div>
        <button type="submit">Create Post</button>
    </form>

    <div id="result"></div>

    <script>
        const form = document.getElementById('postForm');
        const resultDiv = document.getElementById('result');

        form.addEventListener('submit', handleFormSubmit);

        async function handleFormSubmit(e) {
            e.preventDefault();

            // Get form values
            const title = document.getElementById('title').value;
            const body = document.getElementById('body').value;
            const userId = parseInt(document.getElementById('userId').value);

            // Validate form
            if (!title.trim() || !body.trim()) {
                showError('Please fill in all fields');
                return;
            }

            // Show loading state
            resultDiv.textContent = 'Creating post...';
            resultDiv.className = 'loading';

            try {
                // Create the POST request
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

                // Check if successful
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }

                // Parse the response (contains the created post with ID)
                const createdPost = await response.json();

                // Show success
                showSuccess(createdPost);

                // Clear the form
                form.reset();

            } catch (error) {
                showError(`Error creating post: ${error.message}`);
                console.error('Error:', error);
            }
        }

        function showSuccess(post) {
            resultDiv.className = 'success';
            resultDiv.innerHTML = `
                <h3>Post Created Successfully!</h3>
                <p><strong>ID:</strong> ${post.id}</p>
                <p><strong>Title:</strong> ${post.title}</p>
                <p><strong>Body:</strong> ${post.body}</p>
                <p><strong>User ID:</strong> ${post.userId}</p>
                <p><em>Note: JSONPlaceholder simulates this - data isn't actually saved.</em></p>
            `;
        }

        function showError(message) {
            resultDiv.className = 'error';
            resultDiv.textContent = message;
        }
    </script>
</body>
</html>
```

### Key Points

- Use `method: 'POST'` in fetch options
- Include proper headers (`Content-Type: application/json`)
- Use `JSON.stringify()` to convert data to JSON string
- Check `response.ok` even for POST requests
- The response typically contains the created object with an ID
- JSONPlaceholder simulates the creation but doesn't persist data

---

## Exercise 4: Complete CRUD Application (Hard)

### Problem

Build a complete blog application that can Create, Read, Update, and Delete posts. Users should be able to:
1. View a list of all posts
2. Click on a post to see its details
3. Create a new post
4. Update an existing post
5. Delete a post

**Starter Code:**

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial; max-width: 1200px; margin: 0 auto; }
        .container { display: grid; grid-template-columns: 250px 1fr; gap: 20px; }
        .sidebar { border-right: 1px solid #ccc; padding-right: 20px; }
        .post-item {
            padding: 10px;
            cursor: pointer;
            border: 1px solid #ddd;
            margin-bottom: 10px;
            border-radius: 4px;
        }
        .post-item:hover { background-color: #f0f0f0; }
        .main { padding: 20px; }
        .controls { margin-bottom: 20px; }
        button { padding: 8px 15px; margin-right: 10px; cursor: pointer; }
        .form { display: none; }
        .form.active { display: block; margin-bottom: 20px; padding: 10px; border: 1px solid #ddd; }
        .form-group { margin-bottom: 10px; }
        label { display: block; font-weight: bold; margin-bottom: 3px; }
        input, textarea { width: 100%; padding: 6px; }
    </style>
</head>
<body>
    <h1>Blog Application</h1>

    <div class="container">
        <div class="sidebar">
            <h3>Posts</h3>
            <button onclick="fetchAndDisplayPosts()">Refresh</button>
            <button onclick="showCreateForm()">New Post</button>
            <div id="postsList"></div>
        </div>

        <div class="main">
            <div id="createForm" class="form">
                <h3>Create New Post</h3>
                <div class="form-group">
                    <label>Title:</label>
                    <input type="text" id="newTitle">
                </div>
                <div class="form-group">
                    <label>Body:</label>
                    <textarea id="newBody"></textarea>
                </div>
                <div class="form-group">
                    <label>User ID:</label>
                    <input type="number" id="newUserId" value="1">
                </div>
                <button onclick="createPost()">Save</button>
                <button onclick="cancelCreate()">Cancel</button>
            </div>

            <div id="postDetail"></div>
        </div>
    </div>

    <script>
        let currentPostId = null;

        // TODO: Implement CRUD operations
    </script>
</body>
</html>
```

### Solution

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        body { font-family: Arial; max-width: 1200px; margin: 0 auto; padding: 20px; }
        .container { display: grid; grid-template-columns: 250px 1fr; gap: 20px; }
        .sidebar { border-right: 1px solid #ccc; padding-right: 20px; }
        .post-item {
            padding: 10px;
            cursor: pointer;
            border: 1px solid #ddd;
            margin-bottom: 10px;
            border-radius: 4px;
            user-select: none;
        }
        .post-item:hover { background-color: #f0f0f0; }
        .post-item.active { background-color: #e3f2fd; border-color: #2196F3; }
        .main { padding: 20px; }
        .form { display: none; }
        .form.active { display: block; margin-bottom: 20px; padding: 15px; border: 1px solid #ccc; background: #f9f9f9; }
        .form-group { margin-bottom: 10px; }
        label { display: block; font-weight: bold; margin-bottom: 3px; }
        input, textarea { width: 100%; padding: 6px; }
        button { padding: 8px 15px; margin-right: 10px; cursor: pointer; border: 1px solid #ccc; background: #f0f0f0; }
        button:hover { background: #e0e0e0; }
        button.danger { color: red; }
        .post-detail { padding: 20px; border: 1px solid #ddd; }
        .loading { color: blue; }
        .error { color: red; }
        .success { color: green; }
        .message { padding: 10px; margin-bottom: 10px; border-radius: 4px; }
    </style>
</head>
<body>
    <h1>Blog Application (CRUD)</h1>

    <div id="message"></div>

    <div class="container">
        <div class="sidebar">
            <h3>Posts</h3>
            <button onclick="fetchAndDisplayPosts()">Refresh</button>
            <button onclick="showCreateForm()">New Post</button>
            <div id="postsList"></div>
        </div>

        <div class="main">
            <div id="createForm" class="form">
                <h3>Create New Post</h3>
                <div class="form-group">
                    <label>Title:</label>
                    <input type="text" id="newTitle">
                </div>
                <div class="form-group">
                    <label>Body:</label>
                    <textarea id="newBody"></textarea>
                </div>
                <div class="form-group">
                    <label>User ID:</label>
                    <input type="number" id="newUserId" value="1" min="1" max="10">
                </div>
                <button onclick="createPost()">Save</button>
                <button onclick="cancelCreate()">Cancel</button>
            </div>

            <div id="postDetail"></div>
        </div>
    </div>

    <script>
        const API_URL = 'https://jsonplaceholder.typicode.com';
        let currentPostId = null;
        let allPosts = [];

        /**
         * Fetch and display all posts
         */
        async function fetchAndDisplayPosts() {
            const list = document.getElementById('postsList');
            list.innerHTML = '<p class="loading">Loading posts...</p>';

            try {
                const response = await fetch(`${API_URL}/posts?_limit=10`);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                allPosts = await response.json();
                list.innerHTML = '';

                allPosts.forEach(post => {
                    const div = document.createElement('div');
                    div.className = 'post-item';
                    div.textContent = post.title.substring(0, 30) + '...';
                    div.onclick = () => selectPost(post.id);
                    list.appendChild(div);
                });

            } catch (error) {
                list.innerHTML = `<p class="error">Error: ${error.message}</p>`;
            }
        }

        /**
         * Select and display a post
         */
        async function selectPost(id) {
            currentPostId = id;

            // Update active styling
            document.querySelectorAll('.post-item').forEach(item => {
                item.classList.remove('active');
            });

            // Find and highlight the selected post
            const selectedPost = allPosts.find(p => p.id === id);
            if (selectedPost) {
                const items = document.querySelectorAll('.post-item');
                const index = allPosts.indexOf(selectedPost);
                if (items[index]) items[index].classList.add('active');
            }

            // Hide create form
            document.getElementById('createForm').classList.remove('active');

            // Fetch and display post details
            await displayPostDetail(id);
        }

        /**
         * Display post details with edit and delete options
         */
        async function displayPostDetail(id) {
            const detail = document.getElementById('postDetail');
            detail.innerHTML = '<p class="loading">Loading...</p>';

            try {
                const [postRes, commentsRes] = await Promise.all([
                    fetch(`${API_URL}/posts/${id}`),
                    fetch(`${API_URL}/comments?postId=${id}&_limit=3`)
                ]);

                if (!postRes.ok || !commentsRes.ok) throw new Error('HTTP error');

                const post = await postRes.json();
                const comments = await commentsRes.json();

                detail.innerHTML = `
                    <div class="post-detail">
                        <h2>${post.title}</h2>
                        <p>${post.body}</p>
                        <small>By User ${post.userId}</small>

                        <h4>Comments (${comments.length})</h4>
                        ${comments.map(c => `
                            <div style="background: #f9f9f9; padding: 10px; margin: 10px 0; border-radius: 4px;">
                                <strong>${c.name}</strong>
                                <p>${c.body}</p>
                            </div>
                        `).join('')}

                        <div style="margin-top: 20px;">
                            <button onclick="showEditForm(${post.id}, '${post.title.replace(/'/g, "\\'")}', '${post.body.replace(/'/g, "\\'")}'})">Edit</button>
                            <button class="danger" onclick="deletePost(${post.id})">Delete</button>
                        </div>
                    </div>
                `;

            } catch (error) {
                detail.innerHTML = `<p class="error">Error loading post: ${error.message}</p>`;
            }
        }

        /**
         * Show create form
         */
        function showCreateForm() {
            currentPostId = null;
            document.getElementById('createForm').classList.add('active');
            document.getElementById('postDetail').innerHTML = '';
            document.getElementById('newTitle').value = '';
            document.getElementById('newBody').value = '';
            document.getElementById('newUserId').value = '1';
        }

        /**
         * Show edit form (reuse create form)
         */
        function showEditForm(id, title, body) {
            currentPostId = id;
            document.getElementById('createForm').classList.add('active');
            document.getElementById('createForm').innerHTML = `
                <h3>Edit Post</h3>
                <div class="form-group">
                    <label>Title:</label>
                    <input type="text" id="newTitle" value="${title}">
                </div>
                <div class="form-group">
                    <label>Body:</label>
                    <textarea id="newBody">${body}</textarea>
                </div>
                <button onclick="updatePost()">Save</button>
                <button onclick="cancelCreate()">Cancel</button>
            `;
        }

        /**
         * Create a new post
         */
        async function createPost() {
            const title = document.getElementById('newTitle').value.trim();
            const body = document.getElementById('newBody').value.trim();
            const userId = parseInt(document.getElementById('newUserId').value);

            if (!title || !body) {
                showMessage('Please fill in all fields', 'error');
                return;
            }

            try {
                const response = await fetch(`${API_URL}/posts`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, body, userId })
                });

                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                const newPost = await response.json();

                showMessage(`Post created with ID: ${newPost.id}`, 'success');
                cancelCreate();
                fetchAndDisplayPosts();

            } catch (error) {
                showMessage(`Error creating post: ${error.message}`, 'error');
            }
        }

        /**
         * Update an existing post
         */
        async function updatePost() {
            const title = document.getElementById('newTitle').value.trim();
            const body = document.getElementById('newBody').value.trim();

            if (!title || !body) {
                showMessage('Please fill in all fields', 'error');
                return;
            }

            try {
                const response = await fetch(`${API_URL}/posts/${currentPostId}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ title, body, userId: 1, id: currentPostId })
                });

                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                showMessage('Post updated successfully', 'success');
                cancelCreate();
                displayPostDetail(currentPostId);

            } catch (error) {
                showMessage(`Error updating post: ${error.message}`, 'error');
            }
        }

        /**
         * Delete a post
         */
        async function deletePost(id) {
            if (!confirm('Are you sure you want to delete this post?')) return;

            try {
                const response = await fetch(`${API_URL}/posts/${id}`, {
                    method: 'DELETE'
                });

                if (!response.ok) throw new Error(`HTTP ${response.status}`);

                showMessage('Post deleted successfully', 'success');
                currentPostId = null;
                document.getElementById('postDetail').innerHTML = '';
                fetchAndDisplayPosts();

            } catch (error) {
                showMessage(`Error deleting post: ${error.message}`, 'error');
            }
        }

        /**
         * Cancel form editing
         */
        function cancelCreate() {
            currentPostId = null;
            document.getElementById('createForm').classList.remove('active');
            document.getElementById('createForm').innerHTML = `
                <h3>Create New Post</h3>
                <div class="form-group">
                    <label>Title:</label>
                    <input type="text" id="newTitle">
                </div>
                <div class="form-group">
                    <label>Body:</label>
                    <textarea id="newBody"></textarea>
                </div>
                <div class="form-group">
                    <label>User ID:</label>
                    <input type="number" id="newUserId" value="1" min="1" max="10">
                </div>
                <button onclick="createPost()">Save</button>
                <button onclick="cancelCreate()">Cancel</button>
            `;
        }

        /**
         * Show message to user
         */
        function showMessage(text, type) {
            const messageDiv = document.getElementById('message');
            messageDiv.textContent = text;
            messageDiv.className = `message ${type}`;
            setTimeout(() => {
                messageDiv.textContent = '';
                messageDiv.className = '';
            }, 3000);
        }

        // Load posts on startup
        window.addEventListener('DOMContentLoaded', fetchAndDisplayPosts);
    </script>
</body>
</html>
```

### Key Points

- **READ**: GET requests to fetch data
- **CREATE**: POST request with new data
- **UPDATE**: PUT request to replace resource
- **DELETE**: DELETE request to remove resource
- Use Promise.all() to fetch multiple resources in parallel
- Always check response.ok for all HTTP methods
- Provide user feedback for all operations
- Handle errors gracefully

---

## Challenge Exercises

### Challenge 1: Add Pagination

Modify Exercise 4 to implement pagination instead of limiting to 10 posts:
- Show first 10 posts initially
- Add "Load More" button
- Each click loads next 10 posts
- Keep track of current page

**Hint:** Use `_start` and `_limit` parameters

```javascript
async function loadMorePosts() {
    currentPage++;
    const start = (currentPage - 1) * 10;
    const response = await fetch(`${API_URL}/posts?_start=${start}&_limit=10`);
    // ... rest of implementation
}
```

### Challenge 2: Add Search/Filter

Add ability to search posts by title:
- Add search input field
- Filter posts as user types (with debounce)
- Show only matching posts

**Hint:** Filter the allPosts array on the client side

```javascript
function searchPosts(query) {
    allPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(query.toLowerCase())
    );
    // Redisplay filtered posts
}
```

### Challenge 3: Add Local Caching

Cache API responses to reduce network requests:
- Cache fetched posts
- Only fetch if cache is empty or older than 5 minutes
- Add cache clear button

**Hint:** Use Map or localStorage

```javascript
const cache = {
    posts: null,
    timestamp: null,

    isFresh() {
        return this.posts && Date.now() - this.timestamp < 5 * 60 * 1000;
    }
};
```

---

## Summary

- **Exercise 1**: Master basic fetch and data fetching
- **Exercise 2**: Understand error handling strategies
- **Exercise 3**: Learn how to send data with POST
- **Exercise 4**: Complete understanding of CRUD operations
- **Challenges**: Real-world patterns and optimization

All exercises use JSONPlaceholder, so no real data is created or destroyed. This is perfect for learning!

Next, try these exercises on a real API (with proper authentication) to solidify your skills.
