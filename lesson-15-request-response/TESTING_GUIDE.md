# Testing Guide: Using curl

This guide shows how to test the API using **curl**, a command-line tool for making HTTP requests.

## What is curl?

`curl` is a command-line tool that sends HTTP requests. It's perfect for testing APIs without a browser or GUI tool like Postman.

**Installation**: curl comes pre-installed on macOS and Linux. For Windows, download from https://curl.se/

## Basic curl Syntax

```bash
curl [OPTIONS] URL
```

### Common Options

| Option | Purpose | Example |
|--------|---------|---------|
| `-X METHOD` | Specify HTTP method | `-X POST` |
| `-H "Header: Value"` | Add request header | `-H "Content-Type: application/json"` |
| `-d "data"` | Send request body (POST) | `-d '{"name":"John"}'` |
| `-i` | Include response headers | `-i` |
| `-v` | Verbose (show request/response) | `-v` |
| `-o file` | Save response to file | `-o response.json` |

---

## Route 1: Echo Headers

GET request - see your request headers echoed back.

### Command

```bash
curl http://localhost:3000/api/echo-headers
```

### Output

```json
{
  "message": "This is your request headers echoed back",
  "headersReceived": {
    "host": "localhost:3000",
    "user-agent": "curl/7.68.0",
    "accept": "*/*"
  },
  "method": "GET",
  "url": "/api/echo-headers",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### With Custom Header

```bash
curl -H "X-Custom-Header: HelloWorld" \
  http://localhost:3000/api/echo-headers
```

### Verbose (Show Request & Response)

```bash
curl -v http://localhost:3000/api/echo-headers
```

Output includes:
```
> GET /api/echo-headers HTTP/1.1
> Host: localhost:3000
> User-Agent: curl/7.68.0
> Accept: */*
>
< HTTP/1.1 200 OK
< Content-Type: application/json
< Content-Length: 123
<
{json response}
```

---

## Route 2: Parse JSON

POST request - send JSON data to server.

### Basic JSON Request

```bash
curl -X POST http://localhost:3000/api/parse-json \
  -H "Content-Type: application/json" \
  -d '{"name":"John","age":30,"email":"john@example.com"}'
```

**Explanation**:
- `-X POST` - Use POST method
- `-H "Content-Type: application/json"` - Tell server we're sending JSON
- `-d '...'` - The data to send (JSON string)

### Output (Success)

```json
{
  "status": "success",
  "message": "JSON data received and processed",
  "dataReceived": {
    "name": "John",
    "age": 30,
    "email": "john@example.com"
  },
  "dataType": "object",
  "keysCount": 3,
  "timestamp": "2024-01-15T10:35:00.000Z"
}
```

### Test Validation Error (Missing Data)

```bash
curl -X POST http://localhost:3000/api/parse-json \
  -H "Content-Type: application/json" \
  -d '{}'
```

Output (400 Bad Request):
```json
{
  "error": "Bad Request",
  "message": "No JSON data received. Please send data in JSON format.",
  "example": { "name": "John", "age": 30 }
}
```

### Tips for JSON

**Quote Issues**: In bash, use single quotes for the entire JSON. Inside, double quotes are OK:
```bash
# Good
curl -X POST http://localhost:3000/api/parse-json \
  -d '{"name":"John"}'

# Also good (escaped double quotes)
curl -X POST http://localhost:3000/api/parse-json \
  -d "{\"name\":\"John\"}"

# Bad (unquoted JSON)
curl -X POST http://localhost:3000/api/parse-json \
  -d {name:John}
```

**Complex Data**:
```bash
curl -X POST http://localhost:3000/api/parse-json \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Alice",
    "age": 28,
    "email": "alice@example.com",
    "tags": ["developer", "nodejs"],
    "address": {
      "city": "San Francisco",
      "country": "USA"
    }
  }'
```

---

## Route 3: Parse Form Data

POST request - send HTML form data.

### Basic Form Request

```bash
curl -X POST http://localhost:3000/api/parse-form \
  -d "username=john&email=john@example.com&country=USA"
```

**Explanation**:
- No `-H "Content-Type..."` needed - curl defaults to form data
- `-d "key1=value1&key2=value2"` - Key-value pairs

### Output (Success)

```json
{
  "status": "success",
  "message": "Form data received and processed",
  "formData": {
    "username": "john",
    "email": "john@example.com",
    "country": "USA"
  },
  "username": "john",
  "email": "john@example.com",
  "timestamp": "2024-01-15T10:40:00.000Z"
}
```

### Using --data-urlencode (Safer)

For special characters, use `--data-urlencode`:

```bash
curl -X POST http://localhost:3000/api/parse-form \
  --data-urlencode "username=john@example.com" \
  --data-urlencode "bio=Hello, world! & friends" \
  --data-urlencode "website=https://example.com"
```

This safely handles special characters like `&`, `=`, spaces, etc.

### Multiple Form Fields

```bash
curl -X POST http://localhost:3000/api/parse-form \
  --data-urlencode "name=John Doe" \
  --data-urlencode "email=john@example.com" \
  --data-urlencode "message=Hello & goodbye"
```

---

## Route 4: Parse Plain Text

POST request - send plain text data.

### Basic Text Request

```bash
curl -X POST http://localhost:3000/api/parse-text \
  -H "Content-Type: text/plain" \
  -d "This is plain text content"
```

### Multi-line Text

```bash
curl -X POST http://localhost:3000/api/parse-text \
  -H "Content-Type: text/plain" \
  -d "Line 1
Line 2
Line 3"
```

### From File

```bash
# Send contents of a file as text
curl -X POST http://localhost:3000/api/parse-text \
  -H "Content-Type: text/plain" \
  --data-binary @myfile.txt
```

### Output

```json
{
  "status": "success",
  "message": "Text data received",
  "textLength": 27,
  "textReceived": "This is plain text content",
  "wordCount": 5,
  "timestamp": "2024-01-15T10:45:00.000Z"
}
```

---

## Route 5: Query Parameters

GET request - send data in URL query string.

### Basic Query Parameters

```bash
curl "http://localhost:3000/api/query-params?name=John&age=30"
```

**Note**: Quote the URL when using `?` to prevent shell interpretation.

### Output

```json
{
  "status": "success",
  "message": "Query parameters received",
  "queriesReceived": {
    "name": "John",
    "age": "30"
  },
  "name": "John",
  "age": "30",
  "ageAsNumber": 30,
  "timestamp": "2024-01-15T10:50:00.000Z"
}
```

### Complex Query Parameters

```bash
curl "http://localhost:3000/api/query-params?name=John&age=30&city=SF&country=USA"
```

### Using --data-urlencode

Safer way to build query strings:

```bash
curl "http://localhost:3000/api/query-params" \
  --data-urlencode "name=John" \
  --data-urlencode "age=30" \
  --get
```

The `--get` flag tells curl to append data as query parameters instead of POST body.

---

## Route 6: Route Parameters

GET request - send data in URL path.

### Basic Route Parameters

```bash
curl "http://localhost:3000/api/user/123/details"
```

Route pattern is `/api/user/:id/:action`

### Output (For Details Action)

```json
{
  "status": "success",
  "message": "Retrieved user details",
  "params": {
    "id": "123",
    "action": "details"
  },
  "data": {
    "id": "123",
    "name": "User 123",
    "email": "user123@example.com",
    "status": "active"
  },
  "timestamp": "2024-01-15T10:55:00.000Z"
}
```

### Different Action

```bash
curl "http://localhost:3000/api/user/123/posts"
```

### Multiple Examples

```bash
curl "http://localhost:3000/api/user/1/details"
curl "http://localhost:3000/api/user/2/posts"
curl "http://localhost:3000/api/user/999/details"
```

---

## Route 7: Create Resource (201)

POST request - create a new resource, returns 201 Created.

### Basic Create

```bash
curl -X POST http://localhost:3000/api/create-resource \
  -H "Content-Type: application/json" \
  -d '{
    "name": "New Resource",
    "description": "This is a test resource"
  }'
```

### Output (201 Created)

```json
{
  "status": "created",
  "message": "Resource created successfully",
  "resource": {
    "id": "7284",
    "name": "New Resource",
    "description": "This is a test resource",
    "createdAt": "2024-01-15T10:55:33.000Z"
  },
  "timestamp": "2024-01-15T10:55:33.000Z"
}
```

### Show Response Headers

```bash
curl -i -X POST http://localhost:3000/api/create-resource \
  -H "Content-Type: application/json" \
  -d '{"name":"New Resource"}'
```

Includes the Location header:
```
HTTP/1.1 201 Created
Location: /api/resource/7284
Content-Type: application/json
```

---

## Route 8: Get Resource (404)

GET request - retrieve resource, returns 404 if not found.

### Existing Resource

```bash
curl http://localhost:3000/api/resource/1
```

Output (200):
```json
{
  "status": "success",
  "resource": {
    "id": "1",
    "name": "Resource 1",
    "description": "This is resource number 1",
    "createdAt": "2024-01-15T00:00:00.000Z"
  }
}
```

### Non-existent Resource

```bash
curl http://localhost:3000/api/resource/999
```

Output (404):
```json
{
  "error": "Not Found",
  "message": "Resource with id '999' does not exist",
  "validIds": ["1", "2", "3", "100", "200"]
}
```

### Show Status Code

```bash
curl -i http://localhost:3000/api/resource/999
```

Headers show:
```
HTTP/1.1 404 Not Found
```

---

## Route 9: Validate Data

POST request - validate form data, returns 400 if invalid.

### Valid Data

```bash
curl -X POST http://localhost:3000/api/validate-data \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "age": 25,
    "password": "SecurePassword123"
  }'
```

Output (200):
```json
{
  "status": "success",
  "message": "All validation checks passed",
  "validatedData": {
    "email": "john@example.com",
    "age": 25,
    "password": "SecurePassword123"
  }
}
```

### Invalid Email

```bash
curl -X POST http://localhost:3000/api/validate-data \
  -H "Content-Type: application/json" \
  -d '{
    "email": "invalid",
    "age": 25,
    "password": "SecurePassword123"
  }'
```

Output (400):
```json
{
  "error": "Validation Failed",
  "message": "Data validation failed",
  "errors": [
    "email must be a valid email format"
  ],
  "receivedData": {...}
}
```

### Multiple Validation Errors

```bash
curl -X POST http://localhost:3000/api/validate-data \
  -H "Content-Type: application/json" \
  -d '{
    "email": "bad",
    "age": 10,
    "password": "short"
  }'
```

Output (400):
```json
{
  "error": "Validation Failed",
  "message": "Data validation failed",
  "errors": [
    "email must be a valid email format",
    "age must be 18 or older",
    "password must be at least 8 characters long"
  ]
}
```

---

## Route 10: Download File

GET request - download a file.

### Basic Download

```bash
curl http://localhost:3000/api/download-sample
```

Outputs JSON to console.

### Save to File

```bash
curl http://localhost:3000/api/download-sample -o downloaded-data.json
```

The file is saved as `downloaded-data.json` in current directory.

### With Output Progress

```bash
curl http://localhost:3000/api/download-sample -O
```

The `-O` flag saves with the original filename.

---

## Route 11: Redirects

GET request - demonstrates HTTP redirects (302).

### Follow Redirect

```bash
curl -L http://localhost:3000/api/redirect-example
```

The `-L` flag tells curl to follow redirects automatically.

### Show Redirect Headers

```bash
curl -i http://localhost:3000/api/redirect-example
```

Shows the redirect response:
```
HTTP/1.1 302 Found
Location: /api/echo-headers

(Empty body - client should follow Location)
```

### Don't Follow Redirect

```bash
curl http://localhost:3000/api/redirect-example
```

Without `-L`, shows the 302 response without following.

---

## Route 12: Custom Headers

GET request - see custom response headers.

### Basic Request

```bash
curl http://localhost:3000/api/set-headers-example
```

### Show All Headers

```bash
curl -i http://localhost:3000/api/set-headers-example
```

Output includes:
```
HTTP/1.1 200 OK
X-Custom-Header: This is a custom header
X-Lesson: Lesson 15: Request & Response Handling
X-Timestamp: 2024-01-15T11:00:00.000Z
Cache-Control: no-cache
Content-Type: application/json
```

### Extract Specific Header

```bash
curl -i http://localhost:3000/api/set-headers-example | grep "X-"
```

---

## Route 13: HTML Response

GET request - receive HTML content.

### Basic Request

```bash
curl http://localhost:3000/api/html-response
```

Output:
```html
<!DOCTYPE html>
<html>
  <head>
    <title>API HTML Response</title>
    <style>
      body { font-family: Arial; margin: 20px; }
      .box { border: 1px solid #ccc; padding: 15px; }
    </style>
  </head>
  <body>
    <h1>This is an HTML Response from the API</h1>
    <div class="box">
      <p>This route returns HTML instead of JSON.</p>
      <p>Server can send different content types based on requirements.</p>
      <p>Timestamp: 2024-01-15T11:00:00.000Z</p>
    </div>
  </body>
</html>
```

### Save HTML to File

```bash
curl http://localhost:3000/api/html-response -o response.html
```

Then open in browser:
```bash
open response.html
```

---

## Route 14: Text Response

GET request - receive plain text.

### Basic Request

```bash
curl http://localhost:3000/api/text-response
```

Output:
```
This is a plain text response from the API.

The server can return different content types:
1. application/json (res.json())
2. text/html (res.type('html'); res.send())
3. text/plain (res.type('text/plain'); res.send())
4. application/octet-stream (res.sendFile())

Current time: 2024-01-15T11:01:00.000Z
```

---

## Route 15: Complete Flow

POST request with query parameters - complete request/response inspection.

### With Statistics

```bash
curl -X POST "http://localhost:3000/api/complete-flow?timestamp=true" \
  -H "Content-Type: application/json" \
  -d '{
    "test": "complete flow",
    "data": [1, 2, 3]
  }'
```

### Output

```json
{
  "message": "Complete request/response flow demonstrated",
  "requestInfo": {
    "method": "POST",
    "url": "/api/complete-flow?timestamp=true",
    "path": "/api/complete-flow",
    "headers": {
      "contentType": "application/json",
      "userAgent": "curl/7.68.0",
      "host": "localhost:3000"
    },
    "query": {
      "timestamp": "true"
    },
    "body": {
      "test": "complete flow",
      "data": [1, 2, 3]
    },
    "ip": "::1"
  },
  "responseInfo": {
    "status": 200,
    "statusMessage": "OK",
    "contentType": "application/json",
    "timestamp": "2024-01-15T11:02:00.000Z"
  }
}
```

---

## Advanced curl Tricks

### Save Response to Variable

```bash
response=$(curl -s http://localhost:3000/api/echo-headers)
echo $response
```

### Pretty Print JSON Response

```bash
curl -s http://localhost:3000/api/echo-headers | jq .
```

Requires `jq` install: `brew install jq` (macOS) or `apt-get install jq` (Linux)

### Check HTTP Status Code

```bash
status=$(curl -s -o /dev/null -w "%{http_code}" http://localhost:3000/api/resource/1)
echo "Status: $status"
```

### Test Multiple Endpoints

```bash
for id in 1 2 3 999; do
  echo "Testing resource $id:"
  curl http://localhost:3000/api/resource/$id
  echo ""
done
```

### Measure Response Time

```bash
curl -w "Time: %{time_total}s\n" http://localhost:3000/api/echo-headers
```

### Test with Different Methods

```bash
curl -X GET http://localhost:3000/api/data     # GET
curl -X POST http://localhost:3000/api/data    # POST
curl -X PUT http://localhost:3000/api/data     # PUT
curl -X DELETE http://localhost:3000/api/data  # DELETE
```

---

## Curl Cheat Sheet

| Task | Command |
|------|---------|
| Simple GET | `curl http://example.com` |
| POST with JSON | `curl -X POST -H "Content-Type: application/json" -d '{"key":"value"}' http://example.com` |
| POST with form data | `curl -X POST -d "key=value" http://example.com` |
| Show headers | `curl -i http://example.com` |
| Verbose output | `curl -v http://example.com` |
| Follow redirects | `curl -L http://example.com` |
| Save to file | `curl http://example.com -o filename` |
| Custom header | `curl -H "Header: Value" http://example.com` |
| Query param | `curl "http://example.com?key=value"` |
| Basic auth | `curl -u username:password http://example.com` |
| Bearer token | `curl -H "Authorization: Bearer token" http://example.com` |

---

## Summary

You now know how to:
- Send GET requests
- Send POST requests with JSON
- Send POST requests with form data
- Send POST requests with plain text
- Use query parameters
- Use route parameters
- Handle different response codes
- Download files
- Follow redirects
- View response headers
- Use advanced curl features

Master these curl commands and you can test any API without leaving the terminal!
