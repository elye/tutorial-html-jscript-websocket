/* ========================================================================
   LESSON 15: CLIENT-SIDE - Request/Response Handling

   This script demonstrates:
   - Sending different content types (JSON, form data, text)
   - Handling different response types
   - Error handling and status code checking
   - Extracting and displaying response data
   ======================================================================== */

// ========================================================================
// TAB NAVIGATION
// ========================================================================
// Handle switching between different tabs
document.querySelectorAll('.tab-btn').forEach(button => {
    button.addEventListener('click', function() {
        // Remove active class from all buttons and contents
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));

        // Add active class to clicked button and corresponding content
        this.classList.add('active');
        const tabId = this.dataset.tab;
        document.getElementById(tabId).classList.add('active');
    });
});

// ========================================================================
// UTILITY FUNCTION: Display Response
// ========================================================================
// Format and display response data in the specified element
function displayResponse(elementId, data, status = 200, headers = null) {
    const element = document.getElementById(elementId);

    // Format the response nicely
    let displayText = `Status: ${status}\n`;

    if (headers) {
        displayText += `Content-Type: ${headers['content-type'] || 'unknown'}\n\n`;
    }

    // Pretty print JSON if data is object or JSON string
    if (typeof data === 'object') {
        displayText += JSON.stringify(data, null, 2);
    } else if (typeof data === 'string') {
        try {
            const parsed = JSON.parse(data);
            displayText += JSON.stringify(parsed, null, 2);
        } catch {
            displayText += data;
        }
    }

    element.textContent = displayText;
}

// ========================================================================
// UTILITY FUNCTION: Handle Fetch Errors
// ========================================================================
// Standard error handling for all fetch requests
function handleError(elementId, error) {
    console.error('Fetch error:', error);
    const element = document.getElementById(elementId);
    element.textContent = `Error: ${error.message}`;
}

// ========================================================================
// ROUTE 1: Echo Headers Test
// ========================================================================
// GET /api/echo-headers
// Demonstrates reading request headers
async function testEchoHeaders() {
    console.log('Testing: Echo Headers');
    try {
        // Send GET request with no body
        const response = await fetch('/api/echo-headers', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'X-Custom-Test': 'Hello from client'
            }
        });

        // Read status and content type
        const status = response.status;
        const contentType = response.headers.get('content-type');
        const data = await response.json();

        // Display response
        displayResponse('echo-response', data, status, { 'content-type': contentType });
    } catch (error) {
        handleError('echo-response', error);
    }
}

// ========================================================================
// ROUTE 2: Send JSON Request
// ========================================================================
// POST /api/parse-json
// Demonstrates sending JSON data (application/json)
async function sendJsonRequest() {
    console.log('Testing: Send JSON');

    // Collect form data
    const name = document.getElementById('json-name').value;
    const age = document.getElementById('json-age').value;
    const email = document.getElementById('json-email').value;

    // Validate client-side
    if (!name || !age || !email) {
        displayResponse('json-response', { error: 'Please fill all fields' });
        return;
    }

    try {
        // Create JSON object
        const jsonData = {
            name: name,
            age: parseInt(age),
            email: email,
            timestamp: new Date().toISOString()
        };

        console.log('Sending JSON:', jsonData);

        // Send POST request with JSON content type
        const response = await fetch('/api/parse-json', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            // Convert object to JSON string
            body: JSON.stringify(jsonData)
        });

        // Handle response
        const status = response.status;
        const data = await response.json();

        displayResponse('json-response', data, status, { 'content-type': 'application/json' });

        // Show success/error message
        if (status === 200) {
            console.log('JSON request successful');
        } else {
            console.warn('JSON request had error status:', status);
        }
    } catch (error) {
        handleError('json-response', error);
    }
}

// ========================================================================
// ROUTE 3: Send Form Data
// ========================================================================
// POST /api/parse-form
// Demonstrates sending form data (application/x-www-form-urlencoded)
async function sendFormData(event) {
    event.preventDefault();
    console.log('Testing: Send Form Data');

    // Get form element
    const form = document.getElementById('form-data');

    // Create FormData object from form element
    // This automatically encodes data as application/x-www-form-urlencoded
    const formData = new FormData(form);

    console.log('Sending form data:');
    for (let [key, value] of formData.entries()) {
        console.log(`  ${key}: ${value}`);
    }

    try {
        // Send POST request
        // Note: Don't set Content-Type header when using FormData
        // Browser will set it automatically
        const response = await fetch('/api/parse-form', {
            method: 'POST',
            body: formData
            // Content-Type is automatically set by browser
        });

        // Handle response
        const status = response.status;
        const data = await response.json();

        displayResponse('form-response', data, status, { 'content-type': 'application/json' });
    } catch (error) {
        handleError('form-response', error);
    }
}

// ========================================================================
// ROUTE 4: Test Query Parameters
// ========================================================================
// GET /api/query-params?name=...&age=...
// Demonstrates sending data via URL query string
async function testQueryParams() {
    console.log('Testing: Query Parameters');

    // Get input values
    const name = document.getElementById('query-name').value;
    const age = document.getElementById('query-age').value;

    if (!name) {
        displayResponse('query-response', { error: 'Please enter a name' });
        return;
    }

    try {
        // Build URL with query string
        // Query params are part of the URL, not the body
        const params = new URLSearchParams({
            name: name,
            age: age
        });

        const url = `/api/query-params?${params.toString()}`;
        console.log('Request URL:', url);

        // Send GET request with query parameters
        const response = await fetch(url, {
            method: 'GET'
        });

        // Handle response
        const status = response.status;
        const data = await response.json();

        displayResponse('query-response', data, status, { 'content-type': 'application/json' });
    } catch (error) {
        handleError('query-response', error);
    }
}

// ========================================================================
// ROUTE 5: Test Route Parameters
// ========================================================================
// GET /api/user/:id/:action
// Demonstrates sending data via URL path pattern
async function testRouteParams() {
    console.log('Testing: Route Parameters');

    // Get input values
    const userId = document.getElementById('user-id').value;
    const action = document.getElementById('user-action').value;

    if (!userId) {
        displayResponse('route-response', { error: 'Please enter user ID' });
        return;
    }

    try {
        // Build URL with route parameters
        // Parameters are part of the path, not query string
        const url = `/api/user/${encodeURIComponent(userId)}/${encodeURIComponent(action)}`;
        console.log('Request URL:', url);

        // Send GET request
        const response = await fetch(url, {
            method: 'GET'
        });

        // Handle response
        const status = response.status;
        const data = await response.json();

        displayResponse('route-response', data, status, { 'content-type': 'application/json' });
    } catch (error) {
        handleError('route-response', error);
    }
}

// ========================================================================
// ROUTE 6: HTML Response Test
// ========================================================================
// GET /api/html-response
// Demonstrates handling HTML responses (not JSON)
async function testHtmlResponse() {
    console.log('Testing: HTML Response');
    try {
        // Send GET request
        const response = await fetch('/api/html-response');

        // Read as text (not JSON)
        const status = response.status;
        const contentType = response.headers.get('content-type');
        const html = await response.text();

        // Display the HTML response
        displayResponse('html-response', html, status, { 'content-type': contentType });
        console.log('HTML response received');
    } catch (error) {
        handleError('html-response', error);
    }
}

// ========================================================================
// ROUTE 7: Text Response Test
// ========================================================================
// GET /api/text-response
// Demonstrates handling plain text responses
async function testTextResponse() {
    console.log('Testing: Text Response');
    try {
        // Send GET request
        const response = await fetch('/api/text-response');

        // Read as text
        const status = response.status;
        const contentType = response.headers.get('content-type');
        const text = await response.text();

        // Display the text response
        displayResponse('text-response', text, status, { 'content-type': contentType });
        console.log('Text response received');
    } catch (error) {
        handleError('text-response', error);
    }
}

// ========================================================================
// FILE DOWNLOAD
// ========================================================================
// GET /api/download-sample
// Demonstrates handling file downloads
function downloadFile() {
    console.log('Downloading file...');

    // Create a temporary link element
    const link = document.createElement('a');
    link.href = '/api/download-sample';
    link.download = 'sample-data.json';

    // Trigger download by clicking the link
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    console.log('Download started');
}

// ========================================================================
// GENERIC ENDPOINT TESTER
// ========================================================================
// Test different endpoints dynamically
async function testEndpoint(endpoint, type) {
    console.log(`Testing endpoint: ${endpoint} (type: ${type})`);

    try {
        let response;

        // Different request types
        if (type === 'get') {
            response = await fetch(endpoint, { method: 'GET' });
        } else if (type === 'post-json') {
            response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ test: 'data', value: 123 })
            });
        } else if (type === 'post-form') {
            response = await fetch(endpoint, {
                method: 'POST',
                body: new FormData(Object.assign(document.createElement('form'), {
                    innerHTML: '<input name="username" value="testuser">'
                }))
            });
        } else if (type === 'post-text') {
            response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain' },
                body: 'This is plain text data'
            });
        } else if (type === 'post-create') {
            response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name: 'New Resource', description: 'Test resource' })
            });
        } else if (type === 'post-validate') {
            response = await fetch(endpoint, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: 'test@example.com', age: 25, password: 'SecurePass123' })
            });
        } else if (type === 'post-complete') {
            response = await fetch(endpoint + '?timestamp=true', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ test: 'complete flow', data: [1, 2, 3] })
            });
        }

        // Handle response
        const status = response.status;
        const contentType = response.headers.get('content-type') || 'unknown';

        // Determine how to read response
        let data;
        if (contentType.includes('application/json')) {
            data = await response.json();
        } else if (contentType.includes('text/html')) {
            data = await response.text();
        } else {
            data = await response.text();
        }

        // Display response
        displayResponse('endpoint-response', data, status, { 'content-type': contentType });
    } catch (error) {
        handleError('endpoint-response', error);
    }
}

// ========================================================================
// INITIALIZATION
// ========================================================================
// Log that the script has loaded
console.log('Client.js loaded - HTTP Request/Response Handler ready');
console.log('Available test functions:');
console.log('- testEchoHeaders()');
console.log('- sendJsonRequest()');
console.log('- sendFormData(event)');
console.log('- testQueryParams()');
console.log('- testRouteParams()');
console.log('- testHtmlResponse()');
console.log('- testTextResponse()');
console.log('- downloadFile()');
console.log('- testEndpoint(endpoint, type)');
