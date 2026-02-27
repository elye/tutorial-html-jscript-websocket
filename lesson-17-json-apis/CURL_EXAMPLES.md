# curl Examples - Testing the REST API

This guide shows how to test the Student Management API using `curl` from the command line.

## What is curl?

`curl` is a command-line tool for making HTTP requests. It's perfect for testing APIs without a web browser.

- Download: https://curl.se/download.html
- Already installed on macOS and Linux
- Available on Windows via Windows Subsystem for Linux (WSL) or direct installation

## Basic curl Syntax

```bash
curl [OPTIONS] [URL]

# Common options:
-X METHOD      # Specify HTTP method (GET, POST, PUT, DELETE)
-H "Header"    # Add a header
-d "data"      # Send data in request body
-i             # Show response headers
-s             # Silent mode
-w "%{http_code}\n"  # Show HTTP status code
```

## Verify curl is installed

```bash
curl --version
```

## Starting the Server

Before testing, start the API server:

```bash
cd lesson-17-json-apis
npm install
npm start

# Output should show:
# Server running on http://localhost:3000
```

## GET Requests - Retrieve Data

### Get All Students

**Request:**
```bash
curl -X GET http://localhost:3000/api/students
```

**What it does**: Retrieves a list of all students

**Response Example:**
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
    },
    {
      "id": 2,
      "name": "Bob Smith",
      "email": "bob@example.com",
      "age": 21,
      "grade": "B",
      "enrollmentDate": "2024-02-01"
    }
  ]
}
```

### Get All Students - Pretty Print JSON

**Request:**
```bash
# Using jq to format JSON nicely (requires: npm install -g jq)
curl -s http://localhost:3000/api/students | jq '.'

# Or use Python (usually pre-installed)
curl -s http://localhost:3000/api/students | python -m json.tool
```

### Get Specific Student (ID = 1)

**Request:**
```bash
curl -X GET http://localhost:3000/api/students/1
```

**Response Example:**
```json
{
  "success": true,
  "message": "Student retrieved successfully",
  "data": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 20,
    "grade": "A",
    "enrollmentDate": "2024-01-15"
  }
}
```

### Get Specific Student - With Status Code

**Request:**
```bash
curl -w "\nHTTP Status: %{http_code}\n" -X GET http://localhost:3000/api/students/1
```

**Output:**
```bash
{"success":true,"message":"Student retrieved successfully",...}
HTTP Status: 200
```

### Get Non-existent Student (404 Error)

**Request:**
```bash
curl -X GET http://localhost:3000/api/students/999
```

**Response Example (404):**
```json
{
  "success": false,
  "message": "Student with ID 999 not found"
}
```

### Get Student with Invalid ID Format

**Request:**
```bash
curl -X GET http://localhost:3000/api/students/abc
```

**Response Example (400):**
```json
{
  "success": false,
  "message": "Student ID must be a valid number"
}
```

## POST Requests - Create Data

### Create a New Student

**Request:**
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john@example.com",
    "age": 20,
    "grade": "B"
  }'
```

**Explanation:**
- `-X POST`: Use POST method (for creating)
- `-H "Content-Type: application/json"`: Tell server we're sending JSON
- `-d '{...}'`: The JSON data to send

**Response Example (201 Created):**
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

### Create Student - With Status Code

**Request:**
```bash
curl -w "\nHTTP Status: %{http_code}\n" -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Jane Doe",
    "email": "jane@example.com",
    "age": 21,
    "grade": "A"
  }'
```

**Expected Status**: 201 (Created)

### Create Student - Missing Required Field

**Request:**
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john@example.com"
  }'
```

**Response Example (400 Bad Request):**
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

### Create Student - Invalid Email

**Request:**
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "invalid-email",
    "age": 20,
    "grade": "B"
  }'
```

**Response Example (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation failed. Please check your input.",
  "errors": [
    "Email must be a valid email address"
  ]
}
```

### Create Student - Invalid Age

**Request:**
```bash
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "email": "john@example.com",
    "age": 150,
    "grade": "B"
  }'
```

**Response Example (400 Bad Request):**
```json
{
  "success": false,
  "message": "Validation failed. Please check your input.",
  "errors": [
    "Age must be a valid number between 1 and 130"
  ]
}
```

### Create Multiple Students

```bash
# Create first student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Student1","email":"s1@example.com","age":20,"grade":"A"}'

# Create second student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Student2","email":"s2@example.com","age":21,"grade":"B"}'

# Create third student
curl -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{"name":"Student3","email":"s3@example.com","age":19,"grade":"A"}'
```

## PUT Requests - Update Data

### Update Student - Change Grade

**Request:**
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "grade": "A+"
  }'
```

**What it does**: Updates student 1's grade to "A+"

**Response Example (200 OK):**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 1,
    "name": "Alice Johnson",
    "email": "alice@example.com",
    "age": 20,
    "grade": "A+",
    "enrollmentDate": "2024-01-15"
  }
}
```

### Update Student - Multiple Fields

**Request:**
```bash
curl -X PUT http://localhost:3000/api/students/2 \
  -H "Content-Type: application/json" \
  -d '{
    "grade": "A-",
    "age": 22
  }'
```

**What it does**: Updates student 2's grade to "A-" and age to 22

**Response Example:**
```json
{
  "success": true,
  "message": "Student updated successfully",
  "data": {
    "id": 2,
    "name": "Bob Smith",
    "email": "bob@example.com",
    "age": 22,
    "grade": "A-",
    "enrollmentDate": "2024-02-01"
  }
}
```

### Update Student - All Fields

**Request:**
```bash
curl -X PUT http://localhost:3000/api/students/3 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Charles Davis",
    "email": "charles@example.com",
    "age": 20,
    "grade": "B+"
  }'
```

### Update Student - Non-existent Student

**Request:**
```bash
curl -X PUT http://localhost:3000/api/students/999 \
  -H "Content-Type: application/json" \
  -d '{
    "grade": "A+"
  }'
```

**Response Example (404 Not Found):**
```json
{
  "success": false,
  "message": "Student with ID 999 not found"
}
```

### Update Student - No Fields Provided

**Request:**
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{}'
```

**Response Example (400 Bad Request):**
```json
{
  "success": false,
  "message": "At least one field must be provided to update"
}
```

### Update Student - Invalid Data

**Request:**
```bash
curl -X PUT http://localhost:3000/api/students/1 \
  -H "Content-Type: application/json" \
  -d '{
    "email": "not-a-valid-email",
    "age": 200
  }'
```

**Response Example (400 Bad Request):**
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

## DELETE Requests - Remove Data

### Delete a Student

**Request:**
```bash
curl -X DELETE http://localhost:3000/api/students/5
```

**What it does**: Deletes student with ID 5

**Response Example (200 OK):**
```json
{
  "success": true,
  "message": "Student with ID 5 deleted successfully"
}
```

### Delete Student - With Status Code

**Request:**
```bash
curl -w "\nHTTP Status: %{http_code}\n" -X DELETE http://localhost:3000/api/students/5
```

**Expected Status**: 200 (OK)

### Delete Non-existent Student

**Request:**
```bash
curl -X DELETE http://localhost:3000/api/students/999
```

**Response Example (404 Not Found):**
```json
{
  "success": false,
  "message": "Student with ID 999 not found"
}
```

### Confirm Deletion

**After deleting**, verify it's gone:

```bash
curl -X GET http://localhost:3000/api/students/5
```

**Response will be (404):**
```json
{
  "success": false,
  "message": "Student with ID 5 not found"
}
```

## Complete CRUD Workflow

This example shows a complete Create, Read, Update, Delete cycle:

```bash
#!/bin/bash
# Save as test-api.sh

echo "=== CREATE ==="
CREATE_RESPONSE=$(curl -s -X POST http://localhost:3000/api/students \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test Student",
    "email": "test@example.com",
    "age": 20,
    "grade": "B"
  }')

echo $CREATE_RESPONSE | python -m json.tool

# Extract ID from response (requires jq)
# STUDENT_ID=$(echo $CREATE_RESPONSE | jq '.data.id')

# For this example, assume ID is 5
STUDENT_ID=5

echo -e "\n=== READ ==="
curl -s -X GET http://localhost:3000/api/students/$STUDENT_ID | python -m json.tool

echo -e "\n=== UPDATE ==="
curl -s -X PUT http://localhost:3000/api/students/$STUDENT_ID \
  -H "Content-Type: application/json" \
  -d '{
    "grade": "A"
  }' | python -m json.tool

echo -e "\n=== VERIFY UPDATE ==="
curl -s -X GET http://localhost:3000/api/students/$STUDENT_ID | python -m json.tool

echo -e "\n=== DELETE ==="
curl -s -X DELETE http://localhost:3000/api/students/$STUDENT_ID | python -m json.tool

echo -e "\n=== VERIFY DELETION (should be 404) ==="
curl -w "HTTP Status: %{http_code}\n" -s -X GET http://localhost:3000/api/students/$STUDENT_ID | python -m json.tool
```

Make it executable and run:
```bash
chmod +x test-api.sh
./test-api.sh
```

## Useful curl Options

```bash
# Show response headers
curl -i http://localhost:3000/api/students

# Show request and response (verbose)
curl -v http://localhost:3000/api/students

# Show just status code
curl -w "%{http_code}\n" -o /dev/null -s http://localhost:3000/api/students

# Measure request time
curl -w "Time: %{time_total}s\n" -o /dev/null -s http://localhost:3000/api/students

# Save response to file
curl -o response.json http://localhost:3000/api/students

# Continue even if error
curl -f http://localhost:3000/api/students || echo "Request failed"

# Set custom header
curl -H "X-Custom-Header: value" http://localhost:3000/api/students

# Multiple requests
curl -b cookies.txt http://localhost:3000/api/students
curl -b cookies.txt http://localhost:3000/api/students/1
```

## Tips for Testing APIs

1. **Start simple**: Test GET requests first, then POST, PUT, DELETE
2. **Check status codes**: They tell you if the request succeeded
3. **Validate responses**: Make sure you get expected data back
4. **Test edge cases**: Try invalid IDs, missing fields, bad data
5. **Use pretty print**: Use `jq` or Python to format JSON nicely
6. **Save requests**: Write shell scripts to test common workflows
7. **Document results**: Keep notes on what works and what doesn't

## Troubleshooting

### "Connection refused"
- Make sure server is running: `npm start`
- Check port 3000 is not already in use

### "400 Bad Request"
- Check JSON syntax is valid
- Verify required fields are present
- Check data types (age should be number, not string)

### "404 Not Found"
- Check the endpoint URL is correct
- Verify the resource ID exists
- Check for typos in the URL

### "500 Internal Server Error"
- Check server logs for error details
- Could be unexpected error in code
- Try simpler request to isolate issue

## Postman Alternative

If you prefer a GUI, use Postman:
1. Download from https://www.postman.com/downloads/
2. Create new request
3. Set method (GET, POST, etc.)
4. Enter URL
5. Add headers and body
6. Send and view response

Postman is more user-friendly but curl is faster for quick tests.

---

Now you're ready to test the REST API! Start with simple GET requests and work your way up to complete CRUD workflows.
