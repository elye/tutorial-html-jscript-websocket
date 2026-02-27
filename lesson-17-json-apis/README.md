# Lesson 17: Handling JSON Data & APIs - RESTful CRUD Operations

Learn how to build RESTful APIs with Create, Read, Update, and Delete (CRUD) operations using Express.js and JSON.

## Learning Objectives

After completing this lesson, you will understand:

1. **REST Principles**: What REST (Representational State Transfer) is and why it's important
2. **CRUD Operations**: How to Create, Read, Update, and Delete data via HTTP requests
3. **HTTP Methods**: Proper use of GET, POST, PUT, and DELETE methods
4. **HTTP Status Codes**: Correct status codes for different scenarios (200, 201, 400, 404, 500)
5. **Request/Response Format**: How to structure JSON requests and responses consistently
6. **Data Validation**: Validating user input before storing data
7. **Error Handling**: Properly handling and reporting errors to clients
8. **API Design**: Best practices for designing clean, intuitive APIs

## What is a REST API?

REST (Representational State Transfer) is an architectural style for designing networked applications. A REST API uses HTTP requests to perform CRUD operations on resources.

### Key Principles

1. **Resources**: Data is modeled as resources (e.g., students, products, users)
2. **URLs**: Resources are identified by URLs (e.g., `/api/students`)
3. **HTTP Methods**: Operations are defined by HTTP methods (GET, POST, PUT, DELETE)
4. **Stateless**: Each request contains all information needed; the server doesn't store client context
5. **JSON**: Data is exchanged in JSON format (human-readable, language-independent)

## CRUD Operations Explained

### CREATE (POST)
- **Method**: POST
- **Endpoint**: `/api/students`
- **Purpose**: Add a new resource to the database
- **Status Code**: 201 Created (or 200 OK)
- **Request Body**: Contains the data for the new resource
- **Response**: The created resource with its new ID

**Example:**
```bash
POST /api/students
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "age": 20,
  "grade": "A"
}
```

### READ (GET)
- **Method**: GET
- **Endpoints**:
  - `/api/students` - Get all resources
  - `/api/students/:id` - Get a specific resource
- **Purpose**: Retrieve data from the database
- **Status Code**: 200 OK
- **No Request Body**: Data is passed via URL or query parameters
- **Response**: The requested resource(s)

**Example:**
```bash
GET /api/students
GET /api/students/1
```

### UPDATE (PUT)
- **Method**: PUT
- **Endpoint**: `/api/students/:id`
- **Purpose**: Modify an existing resource
- **Status Code**: 200 OK
- **Request Body**: Contains the fields to update
- **Response**: The updated resource
- **Note**: Only provided fields should be updated (partial update)

**Example:**
```bash
PUT /api/students/1
Content-Type: application/json

{
  "grade": "A+",
  "age": 21
}
```

### DELETE
- **Method**: DELETE
- **Endpoint**: `/api/students/:id`
- **Purpose**: Remove a resource from the database
- **Status Code**: 204 No Content (or 200 OK with message)
- **No Request/Response Body**: Just confirms deletion
- **Danger**: This action is irreversible

**Example:**
```bash
DELETE /api/students/1
```

## HTTP Methods Reference

| Method | Purpose | Safe | Idempotent | Body |
|--------|---------|------|-----------|------|
| GET | Retrieve data | Yes | Yes | No |
| POST | Create new | No | No | Yes |
| PUT | Replace/Update | No | Yes | Yes |
| DELETE | Remove | No | Yes | No |
| PATCH | Partial update | No | No | Yes |

- **Safe**: Request doesn't modify data on the server
- **Idempotent**: Multiple identical requests have same effect as one request
- **Body**: Whether the request can have a message body

## HTTP Status Codes

### Success Codes (2xx)
- **200 OK**: Request succeeded (GET, PUT, DELETE)
- **201 Created**: Resource created successfully (POST)
- **204 No Content**: Request succeeded but no content to return (DELETE)

### Client Error Codes (4xx)
- **400 Bad Request**: Invalid input or missing required fields
- **404 Not Found**: Resource doesn't exist
- **409 Conflict**: Resource already exists or conflict with existing data

### Server Error Codes (5xx)
- **500 Internal Server Error**: Unexpected server error

## Request/Response Format

This API uses a consistent JSON format for all responses:

### Success Response
```json
{
  "success": true,
  "message": "Descriptive message about the operation",
  "data": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com"
  }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Description of what went wrong",
  "errors": ["Error 1", "Error 2"]
}
```

## Project Structure

```
lesson-17-json-apis/
├── package.json              # Project dependencies
├── server.js                 # Main Express server
├── data/
│   └── store.js             # In-memory data storage & functions
├── routes/
│   └── api.js               # API route definitions
└── public/
    ├── index.html           # Web UI for testing
    ├── styles.css           # Styling
    └── app.js               # Frontend JavaScript
```

## Getting Started

### 1. Install Dependencies
```bash
cd lesson-17-json-apis
npm install
```

### 2. Start the Server
```bash
npm start
```

### 3. Open in Browser
```
http://localhost:3000
```

### 4. Test the API
Use the web interface or curl commands to test all endpoints.

## API Endpoints

```
GET    /api/students      - Get all students
GET    /api/students/:id  - Get a specific student
POST   /api/students      - Create a new student
PUT    /api/students/:id  - Update a student
DELETE /api/students/:id  - Delete a student
```

## Data Validation

All endpoints validate incoming data:

**Student Data Requirements:**
- `name` (required): Non-empty string
- `email` (required): Valid email format
- `age` (required): Number between 1 and 130
- `grade` (required): Non-empty string

Invalid data returns `400 Bad Request` with specific error messages.

## Response Examples

### Get All Students (200 OK)
```json
{
  "success": true,
  "message": "Students retrieved successfully",
  "count": 4,
  "data": [
    {
      "id": 1,
      "name": "Alice Johnson",
      "email": "alice@example.com",
      "age": 20,
      "grade": "A",
      "enrollmentDate": "2024-01-15"
    }
  ]
}
```

### Create Student (201 Created)
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "id": 5,
    "name": "New Student",
    "email": "new@example.com",
    "age": 19,
    "grade": "B",
    "enrollmentDate": "2024-02-26"
  }
}
```

### Student Not Found (404 Not Found)
```json
{
  "success": false,
  "message": "Student with ID 999 not found"
}
```

### Validation Error (400 Bad Request)
```json
{
  "success": false,
  "message": "Validation failed. Please check your input.",
  "errors": [
    "Email must be a valid email address",
    "Age must be a valid number between 1 and 130"
  ]
}
```

## Best Practices

1. **Use Appropriate HTTP Methods**: GET for retrieval, POST for creation, PUT for updates, DELETE for removal
2. **Use Correct Status Codes**: Help clients understand what happened
3. **Validate Input**: Always check user input before processing
4. **Return Consistent Format**: Use the same response structure for all endpoints
5. **Include Error Details**: Provide clear messages about what went wrong
6. **Use Meaningful URLs**: Resources should be identifiable from the URL
7. **Handle Edge Cases**: Check if resources exist before updating or deleting
8. **Log Activities**: Keep track of requests for debugging and monitoring

## Testing the API

### Using the Web Interface
1. Open `http://localhost:3000`
2. Use the forms to test each operation
3. View responses in real-time

### Using curl
```bash
# Get all students
curl -X GET http://localhost:3000/api/students

# Get specific student
curl -X GET http://localhost:3000/api/students/1

# Create student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","age":20,"grade":"A"}'

# Update student
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"grade":"A+"}'

# Delete student
curl -X DELETE http://localhost:3000/api/students/1
```

### Using JavaScript/Fetch
```javascript
// Get all students
fetch('/api/students')
  .then(res => res.json())
  .then(data => console.log(data));

// Create student
fetch('/api/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'John',
    email: 'john@test.com',
    age: 20,
    grade: 'A'
  })
})
.then(res => res.json())
.then(data => console.log(data));
```

## Common Mistakes to Avoid

1. **Wrong HTTP Method**: Using POST for retrieving data (should be GET)
2. **Missing Status Codes**: All responses should have appropriate status codes
3. **Inconsistent Response Format**: Different endpoints returning different formats
4. **No Input Validation**: Not checking if required fields are present
5. **Not Handling Errors**: Ignoring edge cases like non-existent resources
6. **Sensitive Data in URLs**: Putting passwords or sensitive data in URL parameters
7. **Not Using Error Messages**: Just returning true/false without explaining why
8. **Hardcoding URLs**: Using absolute URLs instead of relative URLs

## Key Takeaways

- REST APIs use HTTP methods to perform CRUD operations
- Each endpoint serves a specific purpose (Create, Read, Update, Delete)
- HTTP status codes communicate request outcomes to clients
- Consistent response format makes APIs easier to use
- Input validation prevents invalid data from entering the system
- Proper error handling helps clients understand what went wrong
- RESTful design makes APIs predictable and easy to learn

## Next Steps

1. Extend the API with new features (search, filtering, pagination)
2. Add authentication to protect endpoints
3. Implement a real database (MongoDB, PostgreSQL)
4. Add more comprehensive error handling
5. Create API documentation with Swagger
6. Deploy the API to a cloud service
7. Add unit tests for all endpoints
8. Implement rate limiting and security measures

## Resources

- [REST API Best Practices](https://restfulapi.net/)
- [HTTP Status Codes](https://httpwg.org/specs/rfc9110.html)
- [Express.js Documentation](https://expressjs.com/)
- [JSON API Specification](https://jsonapi.org/)
- [OWASP API Security](https://owasp.org/www-project-api-security/)

---

**Created**: Lesson 17: Handling JSON Data & APIs
**Topic**: RESTful CRUD Operations with Express.js
**Difficulty**: Intermediate
