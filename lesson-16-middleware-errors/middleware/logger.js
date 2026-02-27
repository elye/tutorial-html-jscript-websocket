/**
 * LOGGER MIDDLEWARE
 *
 * Demonstrates: Basic middleware pattern
 * Purpose: Log all incoming requests
 *
 * Middleware Pattern:
 * - Function with 3 parameters: (req, res, next)
 * - Do something with the request
 * - Call next() to pass control to next middleware/route handler
 * - If you don't call next(), the chain stops and no response is sent
 *
 * Why middleware is powerful:
 * - Runs for requests automatically
 * - Can access and modify req/res
 * - Can make decisions (e.g., continue or error)
 * - Can run before routes execute
 */

function loggerMiddleware(req, res, next) {
  // Get timestamp
  const timestamp = new Date().toISOString();

  // Log request details
  console.log(`
[${timestamp}] ${req.method} ${req.path}
  ├─ Query: ${JSON.stringify(req.query) || '{}'}
  ├─ Has Body: ${!!req.body && Object.keys(req.body).length > 0}
  ├─ Auth Header: ${req.get('authorization') ? 'Present' : 'Missing'}
  └─ IP: ${req.ip}
  `);

  // Optional: Add metadata to request for use in route handlers
  req.arrivedAt = timestamp;

  // CRITICAL: Call next() to pass control to next middleware/route
  // Without this, the request will hang and never get a response!
  next();

  // NOTE: Code after next() runs AFTER the route handler
  // This is useful for cleanup (logging response time, etc.)
  res.on('finish', () => {
    const endTime = new Date().toISOString();
    console.log(`  ✓ Response sent: Status ${res.statusCode}`);
  });
}

export default loggerMiddleware;
