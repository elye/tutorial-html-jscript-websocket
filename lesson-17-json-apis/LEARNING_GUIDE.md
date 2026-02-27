# Lesson 17: REST API Learning Guide - Step by Step

This guide walks you through building and understanding RESTful APIs with CRUD operations. Each step builds on the previous one.

## Step 1: Understanding REST Principles

### What is REST?

REST (Representational State Transfer) is an architectural style for building web services. Instead of calling arbitrary functions, REST APIs use standard HTTP methods to manipulate resources.

### Core Concepts

**Resources**: Everything is modeled as a resource. In our case, students are resources.
- Each resource has a unique identifier (ID)
- Resources can be created, read, updated, or deleted
- Resources are described using JSON

**URLs (Uniform Resource Locators)**: Clean, descriptive paths identify resources
```
/api/students           - The students collection
/api/students/1         - A specific student (ID 1)
/api/students/1/grades  - Related data for student 1
```

**HTTP Methods**: Different HTTP verbs indicate the type of operation
```
GET    - Retrieve data (safe, idempotent)
POST   - Create data (create new ID, return 201)
PUT    - Replace/update data (typically idempotent)
DELETE - Remove data (typically idempotent)
```

**Stateless**: Each request is independent
- Server doesn't store client session information
- All needed info comes with the request
- Better scalability and reliability

### Example: Library REST API

```
Resource: Books

GET /api/books              # Get all books
GET /api/books/1            # Get book with ID 1
POST /api/books             # Add a new book
PUT /api/books/1            # Update book 1
DELETE /api/books/1         # Delete book 1
```

## Step 2: CRUD Operations Deep Dive

### CREATE (POST)

**Purpose**: Add new data to the database

**HTTP Method**: POST (creates new, gets new ID)

**URL**: `/api/students` (always the collection, not a specific item)

**Request**:
```bash
POST /api/students HTTP/1.1
Host: localhost:3000
Content-Type: application/json

{
  "name": "John Smith",
  "email": "john@example.com",
  "age": 20,
  "grade": "B"
}
```

**Response** (201 Created):
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "id": 5,
    "name": "John Smith",
    "email": "john@example.com",
    "age": 20,
    "grade": "B",
    "enrollmentDate": "2024-02-26"
  }
}
```

**Key Points**:
- Returns 201 Created (not 200)
- Includes the created resource with new ID
- Server generates the ID, not the client

### READ (GET)

**Purpose**: Retrieve existing data from the database

**HTTP Method**: GET (safe, doesn't modify data)

**Two Types**:

#### Read All
```bash
GET /api/students HTTP/1.1

# Response: array of all students
```

#### Read One
```bash
GET /api/students/1 HTTP/1.1

# Response: single student object
```

**Key Points**:
- Returns 200 OK if found
- Returns 404 Not Found if resource doesn't exist
- No request body (data in URL)
- Safe operation (doesn't change data)

### UPDATE (PUT)

**Purpose**: Modify existing data

**HTTP Method**: PUT (idempotent, safe to repeat)

**URL**: `/api/students/:id` (must include ID of what to update)

**Request**:
```bash
PUT /api/students/1 HTTP/1.1
Content-Type: application/json

{
  "grade": "A-",
  "age": 21
}
```

**Response** (200 OK):
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 21,
    "grade": "A-",
    "enrollmentDate": "2024-01-15"
  }
}
```

**Key Points**:
- Returns 200 OK
- Returns 404 if resource doesn't exist
- Only updates provided fields
- Only modifiable for existing resources

### DELETE

**Purpose**: Permanently remove data

**HTTP Method**: DELETE (idempotent, safe to repeat)

**URL**: `/api/students/:id` (must include ID of what to delete)

**Request**:
```bash
DELETE /api/students/1 HTTP/1.1
```

**Response** (200 OK or 204 No Content):
```json
{
  "success": true,
  "message": "Student with ID 1 deleted successfully"
}
```

**Key Points**:
- Returns 200 OK or 204 No Content
- Returns 404 if resource doesn't exist
- Both request and response have no body (or minimal body)
- Action is irreversible

## Step 3: Building GET Endpoints

### Get All Students

In `routes/api.js`:

```javascript
/**
 * GET /api/students
 * Retrieve all students
 */
router.get('/students', (req, res) => {
  try {
    // Get data from store
    const students = store.getAllStudents();

    // Send response
    res.status(200).json({
      success: true,
      message: 'Students retrieved successfully',
      count: students.length,
      data: students
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving students',
      error: error.message
    });
  }
});
```

**Flow**:
1. Express parses HTTP GET request
2. Handler function called with request (req) and response (res) objects
3. Get data from store
4. Format as JSON
5. Send response with status 200

### Get Single Student

```javascript
/**
 * GET /api/students/:id
 * Retrieve a specific student by ID
 */
router.get('/students/:id', (req, res) => {
  try {
    const { id } = req.params;  // Get ID from URL

    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Valid student ID is required'
      });
    }

    // Find student
    const student = store.getStudentById(id);

    // If not found, return 404
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    // Return student
    res.status(200).json({
      success: true,
      message: 'Student retrieved successfully',
      data: student
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error retrieving student',
      error: error.message
    });
  }
});
```

**Key Concepts**:
- `req.params` contains URL parameters (`:id`)
- Validate input before using it
- Return 404 for non-existent resources
- Wrap in try/catch for unexpected errors

## Step 4: Building POST Endpoint (Create)

```javascript
/**
 * POST /api/students
 * Create a new student
 */
router.post('/students', (req, res) => {
  try {
    // Get data from request body
    const studentData = req.body;

    // Validate the data
    const validation = store.validateStudentData(studentData);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    // Create the student
    const newStudent = store.createStudent(studentData);

    // Return 201 Created with the new student
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: newStudent
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating student',
      error: error.message
    });
  }
});
```

**Key Concepts**:
- `req.body` contains the request body (needs `express.json()` middleware)
- Validation before processing prevents bad data
- Return 201 Created status
- Return the created resource with new ID

**Validation Example** (in data/store.js):
```javascript
function validateStudentData(data) {
  const errors = [];

  if (!data.name || data.name.trim() === '') {
    errors.push('Name is required');
  }

  if (!data.email || !isValidEmail(data.email)) {
    errors.push('Valid email is required');
  }

  if (!data.age || data.age < 1 || data.age > 130) {
    errors.push('Age must be between 1 and 130');
  }

  if (!data.grade || data.grade.trim() === '') {
    errors.push('Grade is required');
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}
```

## Step 5: Building PUT Endpoint (Update)

```javascript
/**
 * PUT /api/students/:id
 * Update an existing student
 */
router.put('/students/:id', (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Valid student ID is required'
      });
    }

    // Check if student exists
    if (!store.studentExists(id)) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    // Check if at least one field is provided
    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one field must be provided'
      });
    }

    // Validate update data (partial validation)
    const validation = validatePartialData(updateData);
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: validation.errors
      });
    }

    // Update the student
    const updated = store.updateStudent(id, updateData);

    // Return updated student
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: updated
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    });
  }
});
```

**Key Concepts**:
- Check if resource exists before updating
- Validate updated fields
- Allow partial updates (only provided fields)
- Return the updated resource

## Step 6: Building DELETE Endpoint

```javascript
/**
 * DELETE /api/students/:id
 * Delete a student
 */
router.delete('/students/:id', (req, res) => {
  try {
    const { id } = req.params;

    // Validate ID
    if (!id || isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Valid student ID is required'
      });
    }

    // Check if student exists
    if (!store.studentExists(id)) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    // Delete the student
    store.deleteStudent(id);

    // Return success
    res.status(200).json({
      success: true,
      message: `Student with ID ${id} deleted successfully`
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    });
  }
});
```

**Key Concepts**:
- Check if resource exists before deleting
- Confirm successful deletion
- Return minimal response (or 204 No Content)
- Action is permanent

## Step 7: Understanding HTTP Status Codes

Status codes tell the client what happened:

### 2xx Success Codes

| Code | Name | When to Use |
|------|------|------------|
| 200 | OK | GET, PUT, DELETE successful |
| 201 | Created | POST successful (resource created) |
| 204 | No Content | Successful with no response body |

### 4xx Client Error Codes

| Code | Name | When to Use |
|------|------|------------|
| 400 | Bad Request | Invalid input, missing required fields |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Resource already exists |

### 5xx Server Error Codes

| Code | Name | When to Use |
|------|------|------------|
| 500 | Internal Server Error | Unexpected server error |

### Why Status Codes Matter

```javascript
// Client sees status code and knows outcome
fetch('/api/students/1')
  .then(res => {
    if (res.status === 200) {
      return res.json(); // Success
    } else if (res.status === 404) {
      throw new Error('Student not found'); // Handle 404
    } else if (res.status === 500) {
      throw new Error('Server error'); // Handle 500
    }
  });
```

## Step 8: Error Handling Best Practices

### 1. Validate Early
```javascript
// Validate BEFORE processing
if (!data.email) {
  return res.status(400).json({
    success: false,
    errors: ['Email is required']
  });
}
```

### 2. Check Existence First
```javascript
// Check BEFORE accessing
if (!store.studentExists(id)) {
  return res.status(404).json({
    success: false,
    message: 'Student not found'
  });
}
```

### 3. Provide Clear Error Messages
```javascript
// GOOD: Specific error message
"Age must be between 1 and 130"

// BAD: Vague error message
"Invalid age"
```

### 4. Use Try-Catch for Unexpected Errors
```javascript
try {
  // Main logic
} catch (error) {
  res.status(500).json({
    success: false,
    message: 'Server error',
    error: error.message // For debugging
  });
}
```

### 5. Consistent Response Format
```javascript
// All success responses
{
  "success": true,
  "message": "...",
  "data": { ... }
}

// All error responses
{
  "success": false,
  "message": "...",
  "errors": [ ... ]
}
```

## Common Mistakes to Avoid

### Mistake 1: Wrong HTTP Methods
```javascript
// WRONG: Using POST to retrieve
router.post('/students/1', (req, res) => { /* ... */ });

// RIGHT: Using GET to retrieve
router.get('/students/1', (req, res) => { /* ... */ });
```

### Mistake 2: Missing Status Codes
```javascript
// WRONG: Always returns 200
res.json({ success: true, data: newStudent });

// RIGHT: Returns 201 for creation
res.status(201).json({ success: true, data: newStudent });
```

### Mistake 3: No Validation
```javascript
// WRONG: Accepting any data
const student = store.createStudent(req.body);

// RIGHT: Validate first
const validation = store.validateStudentData(req.body);
if (!validation.valid) {
  return res.status(400).json({
    success: false,
    errors: validation.errors
  });
}
```

### Mistake 4: Ignoring Edge Cases
```javascript
// WRONG: No check for non-existent ID
const student = store.getStudentById(id); // Could be null
res.json(student); // Sends null to client

// RIGHT: Check before responding
const student = store.getStudentById(id);
if (!student) {
  return res.status(404).json({
    success: false,
    message: 'Student not found'
  });
}
res.json(student);
```

### Mistake 5: Mixing Response Formats
```javascript
// WRONG: Inconsistent format
router.get('/students', (req, res) => {
  res.json(students); // Returns array directly
});

router.get('/students/1', (req, res) => {
  res.json({
    success: true,
    data: student // Returns object with success
  });
});

// RIGHT: Consistent format
router.get('/students', (req, res) => {
  res.json({
    success: true,
    data: students
  });
});

router.get('/students/1', (req, res) => {
  res.json({
    success: true,
    data: student
  });
});
```

## Summary of Key Points

1. **REST uses HTTP methods for operations**: GET (read), POST (create), PUT (update), DELETE (remove)
2. **Status codes matter**: 200 (ok), 201 (created), 400 (bad request), 404 (not found), 500 (error)
3. **Validate input**: Always check data before processing
4. **Format responses consistently**: Same structure for all endpoints
5. **Handle errors gracefully**: Provide clear error messages
6. **Check existence**: Before updating or deleting, verify resource exists
7. **Use appropriate HTTP methods**: Not everything is GET or POST
8. **Make URLs RESTful**: `/api/students` for collection, `/api/students/:id` for item

---

This guide covers the fundamentals of building RESTful APIs. Master these concepts and you'll be able to build clean, predictable APIs that are easy to use and maintain.
