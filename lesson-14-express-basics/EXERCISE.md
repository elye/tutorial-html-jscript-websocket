# Express Basics - Progressive Exercises

This file contains 4 progressively challenging exercises to help you practice everything you've learned. Start with Exercise 1 and work your way up. Each exercise includes:

- **Objective** - What you're trying to accomplish
- **Instructions** - Step-by-step directions
- **Hints** - Tips if you get stuck
- **Solution** - Complete working code
- **Testing** - How to verify your solution works
- **Learning Goals** - What you're practicing

Work on each exercise by modifying your server.js file. After completing an exercise, move on to the next one.

---

## Exercise 1: Add a New Route

### Difficulty: Easy ⭐

### Objective

Add a new GET route called `/api/status` that returns the server status as JSON.

### Instructions

1. Open your server.js file
2. Add a new route between the `/api/time` route and the `/api/echo` route
3. The route should respond to GET requests to `/api/status`
4. It should return a JSON object with:
   - `success: true`
   - `message: "Server is running"` (or similar)
   - `uptime: (time since the server started)` (use `process.uptime()`)
   - `timestamp: (current time)`
5. Save the file and test it in your browser

### Hints

- Use `app.get()` to create a GET route
- Use `process.uptime()` to get seconds since server started
- Use `new Date().toISOString()` to get the current time
- Place the new route after other endpoints but before the catch-all 404 route
- Remember to restart your server after saving changes
- Test by visiting: `http://localhost:3000/api/status`

### Solution

Here's the complete code for the new route. Add this after the `/api/time` route:

```javascript
/**
 * ROUTE: GET /api/status
 * Purpose: Return information about the server status
 *
 * How it works:
 * - Returns JSON with server status information
 * - Shows how long the server has been running
 * - Demonstrates returning multiple fields in a response
 */
app.get('/api/status', (req, res) => {
  // Get the server uptime
  // process.uptime() returns seconds since the server started
  const uptimeInSeconds = process.uptime();
  const uptimeInMinutes = Math.floor(uptimeInSeconds / 60);
  const uptimeInHours = Math.floor(uptimeInMinutes / 60);

  // Format uptime nicely
  const uptimeString = uptimeInHours > 0
    ? `${uptimeInHours}h ${uptimeInMinutes % 60}m`
    : `${uptimeInMinutes}m`;

  // Create response object
  const statusData = {
    success: true,
    message: 'Server is running',
    status: 'online',
    uptime: {
      seconds: Math.round(uptimeInSeconds),
      minutes: Math.round(uptimeInSeconds / 60),
      formatted: uptimeString
    },
    timestamp: new Date().toISOString(),
    port: 3000,
    environment: 'development'
  };

  res.json(statusData);
});
```

### Testing Your Solution

1. Make sure your server is running:
   ```bash
   node server.js
   ```

2. Visit this URL in your browser:
   ```
   http://localhost:3000/api/status
   ```

3. You should see JSON output like:
   ```json
   {
     "success": true,
     "message": "Server is running",
     "status": "online",
     "uptime": {
       "seconds": 45,
       "minutes": 1,
       "formatted": "1m"
     },
     "timestamp": "2024-02-26T14:30:00.000Z",
     "port": 3000,
     "environment": "development"
   }
   ```

### Learning Goals

- ✓ Practice creating a new route
- ✓ Understand JSON response structure
- ✓ Learn about built-in Node.js functions like `process.uptime()`
- ✓ Practice using `res.json()` method

---

## Exercise 2: Add Route with Parameters

### Difficulty: Medium ⭐⭐

### Objective

Add a new GET route that gets product information by product ID. The route should return different data for different product IDs, with a 404 error for invalid IDs.

### Instructions

1. Create a new route `/api/products/:id`
2. The route should extract the product ID from the URL
3. Create a simulated product database with at least 5 products
4. Each product should have: `id`, `name`, `description`, `price`, `inStock` (boolean)
5. If the product ID exists, return the product with `success: true`
6. If the product ID doesn't exist, return a 404 error with `success: false` and a helpful message
7. Test with both valid and invalid product IDs

### Hints

- Use `req.params.id` to get the ID from the URL
- Products should be stored in an object with IDs as keys (like the users example)
- Check if the product exists before returning it
- Return `404` status when product is not found
- Test URLs: `/api/products/1`, `/api/products/2`, `/api/products/999`

### Solution

Add this route after the `/api/users/:id` route:

```javascript
/**
 * ROUTE: GET /api/products/:id
 * Purpose: Get a specific product by ID
 *
 * How it works:
 * - Extracts product ID from the URL (:id)
 * - Looks up the product in a simulated database
 * - Returns product details with JSON
 * - Returns 404 if product not found
 *
 * Example URLs:
 * - /api/products/1 -> Returns Product 1
 * - /api/products/3 -> Returns Product 3
 * - /api/products/99 -> Returns 404 error
 */
app.get('/api/products/:id', (req, res) => {
  // Extract product ID from URL
  const productId = req.params.id;

  // Simulated product database
  const products = {
    '1': {
      id: 1,
      name: 'Laptop',
      description: 'High-performance laptop for coding',
      price: 999.99,
      inStock: true,
      specs: { cpu: 'Intel i7', ram: '16GB', storage: '512GB SSD' }
    },
    '2': {
      id: 2,
      name: 'Monitor',
      description: '27-inch 4K monitor',
      price: 399.99,
      inStock: true,
      specs: { resolution: '3840x2160', refreshRate: '60Hz', panel: 'IPS' }
    },
    '3': {
      id: 3,
      name: 'Keyboard',
      description: 'Mechanical keyboard with RGB lighting',
      price: 149.99,
      inStock: false,
      specs: { switches: 'Cherry MX Blue', layout: 'Full Size', connection: 'Wireless' }
    },
    '4': {
      id: 4,
      name: 'Mouse',
      description: 'Ergonomic wireless mouse',
      price: 59.99,
      inStock: true,
      specs: { dpi: 3200, buttons: 7, batteryLife: '18 months' }
    },
    '5': {
      id: 5,
      name: 'Webcam',
      description: '1080p HD webcam with microphone',
      price: 89.99,
      inStock: true,
      specs: { resolution: '1920x1080', frameRate: '30fps', microphone: true }
    }
  };

  // Check if product exists
  if (products[productId]) {
    // Product found - return it with 200 status (default)
    res.json({
      success: true,
      message: `Product with ID ${productId} found`,
      product: products[productId]
    });
  } else {
    // Product not found - return 404 error
    res.status(404).json({
      success: false,
      message: `Product with ID ${productId} not found`,
      requestedId: productId,
      availableIds: Object.keys(products).map(id => parseInt(id)),
      availableProducts: Object.values(products).map(p => ({ id: p.id, name: p.name }))
    });
  }
});
```

### Testing Your Solution

1. Test valid product ID:
   ```
   http://localhost:3000/api/products/1
   ```
   Should return the laptop product.

2. Test another valid ID:
   ```
   http://localhost:3000/api/products/5
   ```
   Should return the webcam product.

3. Test invalid product ID:
   ```
   http://localhost:3000/api/products/999
   ```
   Should return a 404 error with available products listed.

4. Expected output for `/api/products/1`:
   ```json
   {
     "success": true,
     "message": "Product with ID 1 found",
     "product": {
       "id": 1,
       "name": "Laptop",
       "description": "High-performance laptop for coding",
       "price": 999.99,
       "inStock": true,
       "specs": {
         "cpu": "Intel i7",
         "ram": "16GB",
         "storage": "512GB SSD"
       }
     }
   }
   ```

### Learning Goals

- ✓ Practice extracting route parameters with `req.params`
- ✓ Implement proper error handling with 404 status
- ✓ Practice conditional logic (if/else)
- ✓ Return helpful error information to the client

---

## Exercise 3: Multiple Routes for Different Content Types

### Difficulty: Medium-Hard ⭐⭐⭐

### Objective

Create a complete mini-API with multiple routes for managing "articles" or "blog posts". Include routes for:
- GET all articles
- GET one article by ID
- POST to create a new article
- GET with filtering (by category or status)

### Instructions

1. Create a simple in-memory "database" for articles
2. Create these routes:
   - `GET /api/articles` - Returns all articles
   - `GET /api/articles/:id` - Returns one article by ID
   - `POST /api/articles` - Creates a new article from request body
   - `GET /api/articles?category=tech` - Returns filtered articles
3. Articles should have: `id`, `title`, `content`, `category`, `published` (boolean), `createdAt`
4. When posting a new article, generate a unique ID and timestamp
5. Return appropriate status codes (200 for success, 201 for created, 404 for not found, 400 for bad request)

### Hints

- Create the articles "database" as an object or array
- Use a counter variable to generate unique IDs for new articles
- Remember to use `app.use(express.json())` middleware (should already be there)
- Check request body validation before creating
- Filter articles using `.filter()` method
- Test POST requests with curl or Postman, not a browser

### Solution

Add these routes after the existing article/blog-related endpoints (or create a new section):

```javascript
/**
 * ROUTE SECTION: ARTICLES API
 * Purpose: Demonstrate a complete CRUD-like mini-API for blog articles
 * Features:
 * - Get all articles
 * - Get article by ID
 * - Create new article
 * - Filter articles by category
 */

// Simple in-memory article store
let articles = [
  {
    id: 1,
    title: 'Getting Started with Express',
    content: 'Learn the basics of Express.js and build your first server.',
    category: 'tutorial',
    published: true,
    author: 'Alice Johnson',
    views: 1250,
    createdAt: '2024-02-20T10:00:00.000Z'
  },
  {
    id: 2,
    title: 'Understanding Middleware',
    content: 'Deep dive into how middleware works and when to use it.',
    category: 'tutorial',
    published: true,
    author: 'Bob Smith',
    views: 890,
    createdAt: '2024-02-21T14:30:00.000Z'
  },
  {
    id: 3,
    title: 'Building RESTful APIs',
    content: 'Best practices for designing REST APIs with Express.',
    category: 'best-practices',
    published: true,
    author: 'Charlie Brown',
    views: 2100,
    createdAt: '2024-02-22T09:15:00.000Z'
  },
  {
    id: 4,
    title: 'Common Express Mistakes',
    content: 'Avoid these pitfalls when building Express applications.',
    category: 'tutorial',
    published: false,
    author: 'Diana Prince',
    views: 0,
    createdAt: '2024-02-23T16:45:00.000Z'
  }
];

// Variable to track the next article ID
let nextArticleId = 5;

/**
 * ROUTE: GET /api/articles
 * Purpose: Retrieve all articles with optional filtering
 *
 * Query parameters:
 * - category: Filter by category (tutorial, best-practices, news, etc.)
 * - published: Filter by published status (true/false)
 * - limit: Maximum number of articles to return (default: all)
 *
 * Examples:
 * - GET /api/articles -> All articles
 * - GET /api/articles?category=tutorial -> Only tutorials
 * - GET /api/articles?published=true -> Only published articles
 * - GET /api/articles?category=tutorial&published=true -> Both filters
 */
app.get('/api/articles', (req, res) => {
  // Get query parameters
  const category = req.query.category;
  const published = req.query.published;
  const limit = req.query.limit ? parseInt(req.query.limit) : null;

  // Start with all articles
  let result = articles;

  // Filter by category if specified
  if (category) {
    result = result.filter(article => article.category === category);
  }

  // Filter by published status if specified
  if (published !== undefined) {
    const isPublished = published === 'true'; // Convert string to boolean
    result = result.filter(article => article.published === isPublished);
  }

  // Apply limit if specified
  if (limit) {
    result = result.slice(0, limit);
  }

  res.json({
    success: true,
    message: 'Articles retrieved successfully',
    count: result.length,
    filters: {
      category: category || 'none',
      published: published || 'all',
      limit: limit || 'unlimited'
    },
    articles: result
  });
});

/**
 * ROUTE: GET /api/articles/:id
 * Purpose: Retrieve a single article by ID
 *
 * Example:
 * - GET /api/articles/1 -> Returns article with ID 1
 * - GET /api/articles/999 -> Returns 404 error
 */
app.get('/api/articles/:id', (req, res) => {
  const articleId = parseInt(req.params.id);

  // Find the article
  const article = articles.find(a => a.id === articleId);

  if (article) {
    res.json({
      success: true,
      message: `Article with ID ${articleId} found`,
      article: article
    });
  } else {
    res.status(404).json({
      success: false,
      error: `Article with ID ${articleId} not found`,
      availableIds: articles.map(a => a.id)
    });
  }
});

/**
 * ROUTE: POST /api/articles
 * Purpose: Create a new article
 *
 * Request body should contain:
 * {
 *   "title": "Article Title",
 *   "content": "Article content...",
 *   "category": "tutorial",
 *   "author": "Author Name",
 *   "published": false
 * }
 *
 * Returns: The created article with auto-generated ID and timestamp
 *
 * Example curl:
 * curl -X POST http://localhost:3000/api/articles \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "title": "My New Article",
 *     "content": "Great content here",
 *     "category": "tutorial",
 *     "author": "Me",
 *     "published": false
 *   }'
 */
app.post('/api/articles', (req, res) => {
  // Extract data from request body
  const { title, content, category, author, published } = req.body;

  // Validate required fields
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      error: 'Missing required fields',
      required: ['title', 'content'],
      provided: Object.keys(req.body)
    });
  }

  // Validate that category and author are not empty strings
  if (category === '' || author === '') {
    return res.status(400).json({
      success: false,
      error: 'Field cannot be empty string',
      fields: { category, author }
    });
  }

  // Create new article object with auto-generated ID and timestamp
  const newArticle = {
    id: nextArticleId++,  // Auto-increment ID
    title: title,
    content: content,
    category: category || 'uncategorized',  // Default category
    author: author || 'Anonymous',          // Default author
    published: published === true,          // Default to false
    views: 0,                                // New articles start with 0 views
    createdAt: new Date().toISOString()     // Current timestamp
  };

  // Add to articles array
  articles.push(newArticle);

  // Return 201 Created status with the new article
  res.status(201).json({
    success: true,
    message: 'Article created successfully',
    article: newArticle
  });
});

/**
 * ROUTE: DELETE /api/articles/:id (BONUS - not required)
 * Purpose: Delete an article by ID
 *
 * Example:
 * curl -X DELETE http://localhost:3000/api/articles/2
 */
app.delete('/api/articles/:id', (req, res) => {
  const articleId = parseInt(req.params.id);

  // Find the index of the article
  const index = articles.findIndex(a => a.id === articleId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `Article with ID ${articleId} not found`
    });
  }

  // Remove the article
  const deletedArticle = articles.splice(index, 1)[0];

  res.json({
    success: true,
    message: `Article ${articleId} deleted`,
    deletedArticle: deletedArticle
  });
});
```

### Testing Your Solution

**Test 1: Get all articles**
```bash
curl http://localhost:3000/api/articles
```

**Test 2: Filter by category**
```bash
curl http://localhost:3000/api/articles?category=tutorial
```

**Test 3: Filter by published status**
```bash
curl http://localhost:3000/api/articles?published=true
```

**Test 4: Get single article**
```bash
curl http://localhost:3000/api/articles/1
```

**Test 5: Create new article**
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My First Article",
    "content": "This is great content",
    "category": "tutorial",
    "author": "John Doe"
  }'
```

**Test 6: Invalid article ID**
```bash
curl http://localhost:3000/api/articles/999
```

**Test 7: Missing required field**
```bash
curl -X POST http://localhost:3000/api/articles \
  -H "Content-Type: application/json" \
  -d '{"title": "No Content Article"}'
```

### Learning Goals

- ✓ Practice creating multiple related routes
- ✓ Implement filtering with query parameters
- ✓ Handle POST requests with validation
- ✓ Use appropriate HTTP status codes (200, 201, 400, 404)
- ✓ Manage in-memory data with arrays and objects
- ✓ Practice JSON request/response handling

---

## Exercise 4: Build a Simple Todo API

### Difficulty: Hard ⭐⭐⭐⭐

### Objective

Create a complete Todo API with full GET/POST functionality. This exercises all concepts:
- Multiple routes
- Route parameters
- Query parameters
- Request parsing
- Error handling
- Status codes
- Data validation

### Instructions

1. Create a Todo management API with these endpoints:
   - `GET /api/todos` - Get all todos with optional filtering
   - `GET /api/todos/:id` - Get one todo by ID
   - `POST /api/todos` - Create a new todo
   - `PATCH /api/todos/:id` - Update a todo (mark as complete)
   - `DELETE /api/todos/:id` - Delete a todo

2. Each todo should have:
   - `id` (auto-generated)
   - `title` (required, string)
   - `description` (optional, string)
   - `completed` (boolean, default false)
   - `priority` (string: 'low', 'medium', 'high', default 'medium')
   - `dueDate` (optional, ISO date string)
   - `createdAt` (auto-generated timestamp)
   - `tags` (optional, array of strings)

3. Implement filtering:
   - `?completed=true` - Show only completed todos
   - `?priority=high` - Show only high priority todos
   - `?sort=dueDate` - Sort by due date
   - `?limit=5` - Limit results to 5 items

4. Validation:
   - Title is required
   - Status codes: 200 (success), 201 (created), 400 (bad request), 404 (not found)

### Hints

- Use `app.get()`, `app.post()`, `app.patch()`, and `app.delete()`
- Keep todos in an array or object
- Validate before creating or updating
- Use `findIndex()` to find and update todos
- Use `.filter()` and `.sort()` for advanced filtering
- Test with curl or Postman since you'll need POST/PATCH/DELETE

### Solution

Here's the complete Todo API implementation. Add this entire section to your server.js:

```javascript
/**
 * ROUTE SECTION: TODO API
 * Purpose: Complete CRUD API for managing todos
 * Features:
 * - Get all todos with filtering and sorting
 * - Get single todo
 * - Create new todo
 * - Update todo status
 * - Delete todo
 */

// In-memory todos store
let todos = [
  {
    id: 1,
    title: 'Learn Express basics',
    description: 'Complete the Express fundamentals lesson',
    completed: true,
    priority: 'high',
    dueDate: '2024-02-25',
    createdAt: '2024-02-20T08:00:00.000Z',
    tags: ['learning', 'express', 'backend']
  },
  {
    id: 2,
    title: 'Build first API',
    description: 'Create a simple REST API with Express',
    completed: false,
    priority: 'high',
    dueDate: '2024-02-28',
    createdAt: '2024-02-20T09:30:00.000Z',
    tags: ['project', 'api', 'express']
  },
  {
    id: 3,
    title: 'Add database support',
    description: 'Integrate MongoDB or PostgreSQL',
    completed: false,
    priority: 'medium',
    dueDate: '2024-03-10',
    createdAt: '2024-02-21T10:00:00.000Z',
    tags: ['database', 'mongodb']
  },
  {
    id: 4,
    title: 'Deploy to production',
    description: 'Deploy API to Heroku or AWS',
    completed: false,
    priority: 'low',
    dueDate: null,
    createdAt: '2024-02-22T14:00:00.000Z',
    tags: ['deployment', 'devops']
  }
];

let nextTodoId = 5;

/**
 * ROUTE: GET /api/todos
 * Purpose: Get all todos with advanced filtering and sorting
 *
 * Query parameters:
 * - completed: true/false - Filter by completion status
 * - priority: low/medium/high - Filter by priority
 * - tag: tagname - Filter by tag
 * - sort: title/dueDate/createdAt/priority - Sort by field
 * - limit: number - Limit results
 * - search: keyword - Search in title and description
 *
 * Examples:
 * GET /api/todos - All todos
 * GET /api/todos?completed=false - Only incomplete
 * GET /api/todos?priority=high - Only high priority
 * GET /api/todos?completed=false&priority=high - Both filters
 * GET /api/todos?sort=dueDate&limit=5 - Sorted by due date, max 5
 * GET /api/todos?search=express - Search for "express"
 */
app.get('/api/todos', (req, res) => {
  const completed = req.query.completed;
  const priority = req.query.priority;
  const tag = req.query.tag;
  const sort = req.query.sort || 'createdAt';
  const limit = req.query.limit ? parseInt(req.query.limit) : null;
  const search = req.query.search;

  // Start with all todos
  let result = [...todos];

  // Filter by completion status
  if (completed !== undefined) {
    const isCompleted = completed === 'true';
    result = result.filter(t => t.completed === isCompleted);
  }

  // Filter by priority
  if (priority) {
    result = result.filter(t => t.priority === priority);
  }

  // Filter by tag
  if (tag) {
    result = result.filter(t => t.tags && t.tags.includes(tag));
  }

  // Search in title and description
  if (search) {
    result = result.filter(t =>
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      (t.description && t.description.toLowerCase().includes(search.toLowerCase()))
    );
  }

  // Sort results
  if (sort === 'title') {
    result.sort((a, b) => a.title.localeCompare(b.title));
  } else if (sort === 'dueDate') {
    result.sort((a, b) => {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return new Date(a.dueDate) - new Date(b.dueDate);
    });
  } else if (sort === 'priority') {
    const priorityOrder = { 'high': 1, 'medium': 2, 'low': 3 };
    result.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
  } else {
    // Default: sort by createdAt
    result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  // Apply limit
  if (limit) {
    result = result.slice(0, limit);
  }

  res.json({
    success: true,
    message: 'Todos retrieved successfully',
    count: result.length,
    total: todos.length,
    filters: {
      completed: completed || 'all',
      priority: priority || 'all',
      tag: tag || 'none',
      search: search || 'none',
      sortBy: sort,
      limit: limit || 'unlimited'
    },
    todos: result
  });
});

/**
 * ROUTE: GET /api/todos/:id
 * Purpose: Get a single todo by ID
 *
 * Example:
 * GET /api/todos/1 -> Returns the first todo
 */
app.get('/api/todos/:id', (req, res) => {
  const todoId = parseInt(req.params.id);

  const todo = todos.find(t => t.id === todoId);

  if (todo) {
    res.json({
      success: true,
      message: `Todo with ID ${todoId} found`,
      todo: todo
    });
  } else {
    res.status(404).json({
      success: false,
      error: `Todo with ID ${todoId} not found`,
      availableIds: todos.map(t => t.id)
    });
  }
});

/**
 * ROUTE: POST /api/todos
 * Purpose: Create a new todo
 *
 * Request body should contain:
 * {
 *   "title": "Do something",
 *   "description": "Optional description",
 *   "priority": "high",
 *   "dueDate": "2024-03-15",
 *   "tags": ["work", "important"]
 * }
 *
 * Required: title
 * Optional: description, priority, dueDate, tags
 *
 * Returns: The created todo with auto-generated ID
 *
 * Example curl:
 * curl -X POST http://localhost:3000/api/todos \
 *   -H "Content-Type: application/json" \
 *   -d '{
 *     "title": "New todo",
 *     "priority": "high",
 *     "tags": ["important"]
 *   }'
 */
app.post('/api/todos', (req, res) => {
  // Get data from request body
  const { title, description, priority, dueDate, tags } = req.body;

  // Validate required fields
  if (!title || title.trim() === '') {
    return res.status(400).json({
      success: false,
      error: 'Title is required and cannot be empty'
    });
  }

  // Validate priority if provided
  if (priority && !['low', 'medium', 'high'].includes(priority)) {
    return res.status(400).json({
      success: false,
      error: 'Priority must be: low, medium, or high',
      received: priority
    });
  }

  // Create new todo
  const newTodo = {
    id: nextTodoId++,
    title: title.trim(),
    description: description || null,
    completed: false,
    priority: priority || 'medium',
    dueDate: dueDate || null,
    createdAt: new Date().toISOString(),
    tags: Array.isArray(tags) ? tags : []
  };

  // Add to todos
  todos.push(newTodo);

  // Return 201 Created status
  res.status(201).json({
    success: true,
    message: 'Todo created successfully',
    todo: newTodo
  });
});

/**
 * ROUTE: PATCH /api/todos/:id
 * Purpose: Update a todo (mark as complete, change priority, etc.)
 *
 * Request body can contain any updatable fields:
 * {
 *   "completed": true,
 *   "priority": "low",
 *   "description": "Updated description"
 * }
 *
 * Example curl:
 * curl -X PATCH http://localhost:3000/api/todos/1 \
 *   -H "Content-Type: application/json" \
 *   -d '{"completed": true}'
 */
app.patch('/api/todos/:id', (req, res) => {
  const todoId = parseInt(req.params.id);

  // Find the todo
  const todo = todos.find(t => t.id === todoId);

  if (!todo) {
    return res.status(404).json({
      success: false,
      error: `Todo with ID ${todoId} not found`
    });
  }

  // Update allowed fields
  const allowedUpdates = ['title', 'description', 'completed', 'priority', 'dueDate', 'tags'];

  Object.keys(req.body).forEach(key => {
    if (allowedUpdates.includes(key)) {
      // Validate priority
      if (key === 'priority' && !['low', 'medium', 'high'].includes(req.body[key])) {
        throw new Error('Priority must be: low, medium, or high');
      }

      todo[key] = req.body[key];
    }
  });

  res.json({
    success: true,
    message: `Todo ${todoId} updated successfully`,
    todo: todo
  });
});

/**
 * ROUTE: DELETE /api/todos/:id
 * Purpose: Delete a todo
 *
 * Example curl:
 * curl -X DELETE http://localhost:3000/api/todos/1
 */
app.delete('/api/todos/:id', (req, res) => {
  const todoId = parseInt(req.params.id);

  // Find the index
  const index = todos.findIndex(t => t.id === todoId);

  if (index === -1) {
    return res.status(404).json({
      success: false,
      error: `Todo with ID ${todoId} not found`
    });
  }

  // Remove the todo
  const deletedTodo = todos.splice(index, 1)[0];

  res.json({
    success: true,
    message: `Todo ${todoId} deleted successfully`,
    deletedTodo: deletedTodo
  });
});
```

### Testing Your Solution

**Test 1: Get all todos**
```bash
curl http://localhost:3000/api/todos
```

**Test 2: Filter by completion status**
```bash
curl http://localhost:3000/api/todos?completed=false
```

**Test 3: Filter by priority**
```bash
curl http://localhost:3000/api/todos?priority=high
```

**Test 4: Multiple filters**
```bash
curl http://localhost:3000/api/todos?completed=false&priority=high
```

**Test 5: Sort by due date with limit**
```bash
curl http://localhost:3000/api/todos?sort=dueDate&limit=3
```

**Test 6: Search functionality**
```bash
curl http://localhost:3000/api/todos?search=express
```

**Test 7: Get single todo**
```bash
curl http://localhost:3000/api/todos/1
```

**Test 8: Create new todo**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "My new todo",
    "priority": "high",
    "dueDate": "2024-03-20",
    "tags": ["urgent", "work"]
  }'
```

**Test 9: Mark todo as complete**
```bash
curl -X PATCH http://localhost:3000/api/todos/1 \
  -H "Content-Type: application/json" \
  -d '{"completed": true}'
```

**Test 10: Delete a todo**
```bash
curl -X DELETE http://localhost:3000/api/todos/2
```

**Test 11: Invalid ID**
```bash
curl http://localhost:3000/api/todos/999
```

**Test 12: Missing required field**
```bash
curl -X POST http://localhost:3000/api/todos \
  -H "Content-Type: application/json" \
  -d '{"priority": "high"}'
```

### Learning Goals

- ✓ Master all CRUD operations (Create, Read, Update, Delete)
- ✓ Implement complex filtering and sorting
- ✓ Handle POST, PATCH, and DELETE methods
- ✓ Validate input thoroughly
- ✓ Use appropriate HTTP status codes
- ✓ Build a professional-grade API endpoint
- ✓ Practice array methods like find(), filter(), findIndex()

---

## Challenge Questions

After completing all exercises, answer these questions to deepen your understanding:

1. **Why is the order of routes important?** (Hint: think about the catch-all route)

2. **What happens if you forget to call `next()` in middleware?**

3. **Why do we need `app.use(express.json())` before POST routes?**

4. **What's the difference between `req.params`, `req.query`, and `req.body`?**

5. **When would you use status code 201 instead of 200?**

6. **How could you add authentication to the Todo API?**

7. **Why should query parameters be optional (have defaults)?**

8. **What would happen if two routes matched the same path?**

---

## Debugging Tips

If something isn't working:

1. **Check your logs**: Look at the console output from `node server.js`
2. **Restart the server**: Changes to server.js require restarting
3. **Use Postman or curl**: Makes testing easier than a browser
4. **Check status codes**: Make sure you're returning the right codes
5. **Verify JSON format**: Use `JSON.stringify()` to check object structure
6. **Test one thing at a time**: Don't add multiple features at once
7. **Read error messages carefully**: They tell you what's wrong
8. **Use `console.log()`**: Print variables to see their values

---

## Congratulations!

You've now completed all four exercises! You understand:

- ✅ Creating routes
- ✅ Handling GET and POST requests
- ✅ Extracting parameters from URLs
- ✅ Filtering and sorting data
- ✅ Validating user input
- ✅ Returning appropriate HTTP status codes
- ✅ Building complete REST APIs

**Next Steps:**
1. Explore the actual database integration with MongoDB or PostgreSQL
2. Add user authentication and authorization
3. Deploy your API to a cloud platform
4. Learn about error handling and logging
5. Study security best practices

Keep practicing and building! The more you code, the better you get.

