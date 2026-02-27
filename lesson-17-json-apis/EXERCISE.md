# Lesson 17: REST API Exercises

Complete these exercises to master REST APIs and CRUD operations. Each exercise builds on previous knowledge.

## Exercise 1: GET Endpoints (Easy)

### Objective
Learn how to build GET endpoints to retrieve data from an API.

### Requirements
- Create a GET endpoint to retrieve all students
- Create a GET endpoint to retrieve a single student by ID
- Display student data in the response
- Handle the case where a student doesn't exist (404)

### Instructions

#### Part A: Get All Students

1. Open `routes/api.js`
2. Create a route handler for `GET /api/students`
3. Retrieve all students from the store
4. Return a JSON response with status 200

**Your code should:**
```javascript
// Hint: You already have this implemented
router.get('/students', (req, res) => {
  // Get all students from store
  // Send JSON response with status 200
});
```

#### Part B: Get One Student

1. Create a route handler for `GET /api/students/:id`
2. Extract the ID from URL parameters using `req.params.id`
3. Validate that ID is provided and is a number
4. Retrieve the student from store
5. Return 200 if found, 404 if not found

**Test Cases:**
```bash
# Should work
GET /api/students/1
GET /api/students/2
GET /api/students/3

# Should return 404
GET /api/students/999

# Should return 400 (bad request)
GET /api/students/abc
GET /api/students
```

### Testing

#### Using the Web UI
1. Go to http://localhost:3000
2. Test "GET All Students" button
3. Enter an ID and test "Get Student" button
4. Try with invalid IDs

#### Using curl
```bash
# Get all students
curl -X GET http://localhost:3000/api/students

# Get specific student
curl -X GET http://localhost:3000/api/students/1
curl -X GET http://localhost:3000/api/students/999

# Get with invalid ID
curl -X GET http://localhost:3000/api/students/abc
```

#### Using Fetch (JavaScript)
```javascript
// Get all students
fetch('/api/students')
  .then(res => res.json())
  .then(data => console.log(data));

// Get one student
fetch('/api/students/1')
  .then(res => res.json())
  .then(data => console.log(data));
```

### Success Criteria
- [ ] GET `/api/students` returns all students with status 200
- [ ] GET `/api/students/1` returns a single student with status 200
- [ ] Invalid student ID returns status 404
- [ ] Invalid ID format returns status 400
- [ ] Responses follow the consistent JSON format

---

## Exercise 2: POST Endpoint (Easy)

### Objective
Learn how to create new resources using POST requests.

### Requirements
- Create a POST endpoint to add new students
- Validate all required fields
- Generate a unique ID
- Return status 201 Created with the new student
- Return clear error messages for invalid data

### Instructions

#### Part A: Create Basic POST Handler

1. Create a route handler for `POST /api/students`
2. Extract student data from `req.body`
3. Validate the data using store's `validateStudentData()`
4. Return 400 if validation fails with error list
5. Create the student using `store.createStudent()`
6. Return 201 with the new student

**Your code should:**
```javascript
router.post('/students', (req, res) => {
  try {
    // Get data from request body
    const studentData = req.body;

    // Validate the data
    // If invalid, return 400

    // Create the student
    // Return 201 with new student
  } catch (error) {
    // Handle errors
  }
});
```

#### Part B: Implement Client-Side Form

1. Open `public/app.js`
2. Create `handleCreate()` function (already implemented)
3. Get form values
4. Send POST request with JSON body
5. Display response to user

### Testing

#### Valid Creation
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Smith",
    "email": "jane@example.com",
    "age": 20,
    "grade": "A"
  }'
```

**Expected Response (201 Created):**
```json
{
  "success": true,
  "message": "Student created successfully",
  "data": {
    "id": 5,
    "name": "Jane Smith",
    "email": "jane@example.com",
    "age": 20,
    "grade": "A",
    "enrollmentDate": "2024-02-26"
  }
}
```

#### Invalid Data - Missing Fields
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com"
  }'
```

**Expected Response (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation failed. Please check your input.",
  "errors": [
    "Age is required",
    "Grade is required"
  ]
}
```

#### Invalid Data - Bad Email
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "invalid-email",
    "age": 20,
    "grade": "A"
  }'
```

#### Invalid Data - Bad Age
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 150,
    "grade": "A"
  }'
```

### Success Criteria
- [ ] POST `/api/students` with valid data returns 201 Created
- [ ] New student has a unique ID
- [ ] Missing required fields returns 400 with error messages
- [ ] Invalid email returns 400 with specific error
- [ ] Invalid age returns 400 with specific error
- [ ] Response includes the newly created student

---

## Exercise 3: PUT and DELETE Endpoints (Medium)

### Objective
Learn how to update and delete resources.

### Requirements
- Create a PUT endpoint to update students
- Create a DELETE endpoint to remove students
- Validate that resource exists before updating/deleting
- Handle partial updates (only update provided fields)
- Return appropriate status codes

### Instructions

#### Part A: PUT Endpoint (Update)

1. Create a route handler for `PUT /api/students/:id`
2. Extract ID from URL and data from body
3. Validate ID exists (return 404 if not)
4. Validate update data using partial validation
5. Update the student
6. Return 200 with updated student

**Test Case - Valid Update:**
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"grade": "A+", "age": 21}'
```

**Test Case - Non-existent Student:**
```bash
curl -X PUT http://localhost:3000/api/students/999 \
  -H "Content-Type: application/json" \
  -d '{"grade": "A+"}'
```

**Expected Response (404):**
```json
{
  "success": false,
  "message": "Student with ID 999 not found"
}
```

#### Part B: DELETE Endpoint

1. Create a route handler for `DELETE /api/students/:id`
2. Extract ID from URL
3. Validate ID exists (return 404 if not)
4. Delete the student
5. Return 200 with success message

**Test Case - Valid Delete:**
```bash
curl -X DELETE http://localhost:3000/api/students/5
```

**Expected Response (200):**
```json
{
  "success": true,
  "message": "Student with ID 5 deleted successfully"
}
```

**Test Case - Non-existent Student:**
```bash
curl -X DELETE http://localhost:3000/api/students/999
```

**Expected Response (404):**
```json
{
  "success": false,
  "message": "Student with ID 999 not found"
}
```

### Partial Update Rules

A PUT request can include some or all fields:

```bash
# Update only grade
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{"grade": "A+"}'

# This should:
# - Keep name, email, age the same
# - Update grade to "A+"
# - Not require other fields
```

### Testing

#### Via curl
```bash
# Create a student to test
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "email": "test@example.com",
    "age": 20,
    "grade": "C"
  }'

# Update the grade (replace 5 with actual ID)
curl -X PUT http://localhost:3000/api/students/5 \
  -H "Content-Type: application/json" \
  -d '{"grade": "A"}'

# Verify the update
curl -X GET http://localhost:3000/api/students/5

# Delete the student
curl -X DELETE http://localhost:3000/api/students/5

# Verify deletion (should return 404)
curl -X GET http://localhost:3000/api/students/5
```

#### Via Web UI
1. Go to http://localhost:3000
2. Create a new student using the form
3. Note the returned ID
4. Fill in the "Update Student" form with that ID
5. Update some fields
6. Fill in the "Delete Student" form with that ID
7. Delete the student

### Success Criteria
- [ ] PUT `/api/students/:id` with valid data returns 200
- [ ] PUT can update partial fields
- [ ] PUT non-existent ID returns 404
- [ ] PUT with invalid data returns 400
- [ ] DELETE `/api/students/:id` returns 200
- [ ] DELETE non-existent ID returns 404
- [ ] After deletion, GET returns 404

---

## Exercise 4: Complete CRUD API (Hard)

### Objective
Build a complete CRUD API from scratch with advanced features.

### Requirements
- Implement all CRUD operations (Create, Read, Update, Delete)
- Add comprehensive error handling
- Implement detailed validation
- Add logging for all requests
- Write client-side code to test all operations
- Document all endpoints

### Instructions

#### Part A: Server Implementation

This is mostly already implemented. Your task:

1. **Verify all endpoints work** (you already have this)
2. **Add request logging** - log all API requests with method, URL, status
3. **Add request validation middleware** - ensure Content-Type is correct
4. **Add CORS headers** if you want to test from other origins

```javascript
// Add logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});
```

#### Part B: Frontend Implementation

Create an advanced testing interface:

1. **Dashboard showing all students** - auto-refresh every 5 seconds
2. **Search/filter** - filter students by name or grade
3. **Inline editing** - double-click to edit a field
4. **Real-time validation** - show errors as user types
5. **Pagination** - show 5 students per page

#### Part C: Error Scenarios

Test all error scenarios:

1. **Missing fields** - POST without name
2. **Invalid email** - email without @
3. **Invalid age** - age > 130 or < 1
4. **Non-existent ID** - get/update/delete ID that doesn't exist
5. **Invalid ID format** - use letters instead of numbers
6. **Server errors** - simulate an error condition

### Making Multiple Requests

**Complete workflow** - Create, Read, Update, Delete:

```javascript
// 1. Create a student
const createRes = await fetch('/api/students', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    name: 'Test Student',
    email: 'test@example.com',
    age: 20,
    grade: 'A'
  })
});
const createData = await createRes.json();
const studentId = createData.data.id;

// 2. Read the student
const getRes = await fetch(`/api/students/${studentId}`);
const getData = await getRes.json();
console.log('Created student:', getData.data);

// 3. Update the student
const updateRes = await fetch(`/api/students/${studentId}`, {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ grade: 'A+' })
});
const updateData = await updateRes.json();
console.log('Updated student:', updateData.data);

// 4. Delete the student
const deleteRes = await fetch(`/api/students/${studentId}`, {
  method: 'DELETE'
});
const deleteData = await deleteRes.json();
console.log('Delete response:', deleteData);

// 5. Verify deletion (should be 404)
const verifyRes = await fetch(`/api/students/${studentId}`);
console.log('After deletion:', verifyRes.status); // Should be 404
```

### Testing Checklist

**Create Operations:**
- [ ] Create with all valid fields
- [ ] Create with missing name
- [ ] Create with invalid email
- [ ] Create with invalid age
- [ ] Verify new student appears in GET all

**Read Operations:**
- [ ] Get all students returns array
- [ ] Get specific student returns object
- [ ] Get non-existent ID returns 404
- [ ] Get with invalid ID format returns 400

**Update Operations:**
- [ ] Update one field only
- [ ] Update multiple fields
- [ ] Update non-existent ID returns 404
- [ ] Update with invalid email returns 400
- [ ] Update with no fields returns 400

**Delete Operations:**
- [ ] Delete existing student returns 200
- [ ] Delete non-existent ID returns 404
- [ ] After deletion, GET returns 404
- [ ] Subsequent DELETE returns 404

**Response Format:**
- [ ] All responses have "success" field
- [ ] All responses have "message" field
- [ ] Success responses have "data" field
- [ ] Error responses have "errors" field
- [ ] Status codes are correct

### Bonus Challenges

1. **Search feature**: Add `GET /api/students?search=name` to search students
2. **Sorting**: Add `GET /api/students?sort=grade` to sort by grade
3. **Pagination**: Add `GET /api/students?page=1&limit=5`
4. **Filtering**: Add `GET /api/students?grade=A` to filter by grade
5. **Authentication**: Add simple token-based auth to protect endpoints
6. **Rate limiting**: Limit requests to 10 per minute per IP
7. **Database**: Replace in-memory store with MongoDB or PostgreSQL
8. **Tests**: Add unit tests using Jest or Mocha

### Success Criteria
- [ ] All CRUD operations work correctly
- [ ] All error scenarios handled appropriately
- [ ] Consistent response format across all endpoints
- [ ] Proper HTTP status codes used
- [ ] Input validation prevents bad data
- [ ] Frontend testing interface shows results clearly
- [ ] Code is well-commented
- [ ] No console errors or warnings

---

## Cheat Sheet: HTTP Methods

| Operation | Method | URL | Body | Response |
|-----------|--------|-----|------|----------|
| Create | POST | /api/students | {"name": "..."} | 201 + data |
| Read All | GET | /api/students | none | 200 + array |
| Read One | GET | /api/students/1 | none | 200 + object |
| Update | PUT | /api/students/1 | {"grade": "A+"} | 200 + data |
| Delete | DELETE | /api/students/1 | none | 200 |

## Cheat Sheet: Status Codes

| Code | Meaning | When to Use |
|------|---------|------------|
| 200 | OK | Successful read, update, or delete |
| 201 | Created | Successful create |
| 204 | No Content | Successful with no body |
| 400 | Bad Request | Invalid input or validation failed |
| 404 | Not Found | Resource doesn't exist |
| 500 | Error | Unexpected server error |

## Cheat Sheet: Validation Rules

```
Name: Required, non-empty string
Email: Required, valid email format (name@domain.com)
Age: Required, number between 1-130
Grade: Required, non-empty string
```

## Additional Resources

- Postman: Download and use to test APIs professionally
- Thunder Client: VS Code extension for testing APIs
- API Documentation: Document your API for other developers

Good luck! These exercises cover the core concepts of REST APIs. Master these and you'll be able to build professional web services!
