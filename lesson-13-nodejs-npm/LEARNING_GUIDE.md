# Learning Guide: Node.js & NPM Fundamentals

This guide walks you through every concept in Lesson 13 step by step.

## Table of Contents

1. What is Node.js
2. NPM and package.json
3. require() and module.exports
4. File System Operations
5. Core Modules (fs, path, process)
6. Creating Custom Modules
7. Module Patterns and Best Practices
8. npm Scripts

---

## Step 1: What is Node.js?

### JavaScript Outside the Browser

Traditionally, JavaScript only ran in web browsers. Node.js changes that:

```
Browser JavaScript:
- DOM manipulation
- Event handling
- Fetch requests
- Can access localStorage

Node.js JavaScript:
- File system access
- Network protocols
- Operating system access
- No DOM (that's frontend)
```

### The Event-Driven, Non-Blocking I/O Model

Node.js is built on an event-driven architecture:

```
Traditional Blocking Model:
Request 1 -----> Wait for File Read -----> Send Response
Request 2 (WAITS) -----> After Request 1 completes

Node.js Non-Blocking Model:
Request 1 -----> Start File Read (callback registered)
Request 2 -----> Start File Read (callback registered)
Request 3 -----> Send Response
(Responses return as data is ready, not in order)
```

This makes Node.js extremely efficient for I/O-heavy applications.

### When to Use Node.js

**Great for:**
- REST APIs and web services
- Real-time applications (WebSockets, chat)
- Streaming data applications
- Command-line tools
- Build tools and automation

**Not ideal for:**
- CPU-intensive computations (image processing, machine learning)
- Heavy mathematical calculations
- Graphics rendering

### Installation and Version Check

```bash
# Download from nodejs.org
# After installation, verify:
node --version    # Check Node.js version
npm --version     # Check npm version
```

---

## Step 2: NPM and package.json

### What is NPM?

NPM stands for **Node Package Manager**. It has three main parts:

1. **The Registry**: A repository of ~2 million packages at npmjs.com
2. **The CLI Tool**: Command-line interface (`npm` command)
3. **The Website**: npmjs.com for browsing packages

### The package.json File

`package.json` is a JSON file that describes your project. It's the center of every Node.js project.

### Minimal package.json

```json
{
  "name": "my-app",
  "version": "1.0.0"
}
```

### Full package.json Example

```json
{
  "name": "lesson-13-nodejs-npm",
  "version": "1.0.0",
  "description": "Learning Node.js and NPM fundamentals",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js",
    "test": "node src/index.js"
  },
  "keywords": ["nodejs", "npm", "tutorial"],
  "author": "Student",
  "license": "MIT"
}
```

### Key Fields

| Field | Purpose | Example |
|-------|---------|---------|
| name | Unique project identifier | "my-awesome-app" |
| version | Semantic versioning (MAJOR.MINOR.PATCH) | "1.0.0" |
| description | What the project does | "A real-time chat app" |
| main | Entry point file | "src/index.js" |
| scripts | Commands to run | { "start": "node src/index.js" } |
| keywords | Search terms | ["node", "express", "api"] |
| author | Project author | "John Doe" |
| license | Open source license | "MIT" |
| dependencies | Production packages you need | { "express": "^4.18.0" } |
| devDependencies | Packages only for development | { "jest": "^28.0.0" } |

### Semantic Versioning (MAJOR.MINOR.PATCH)

```
1.2.3
│ │ └─ PATCH: Bug fixes (1.2.0 → 1.2.1)
│ └─── MINOR: New features, backwards compatible (1.2.0 → 1.3.0)
└───── MAJOR: Breaking changes (1.0.0 → 2.0.0)

Rules:
- Break API = increment MAJOR
- Add feature compatibly = increment MINOR
- Bug fix = increment PATCH

Version specifiers in package.json:
"^1.2.3" = 1.2.3, 1.2.4, 1.3.0, 1.9.9 (allow MINOR/PATCH changes)
"~1.2.3" = 1.2.3, 1.2.4, 1.2.9 (allow only PATCH changes)
"1.2.3"  = exactly 1.2.3 (no flexibility)
"*"      = any version
```

### Installing Packages

```bash
# Install dependencies from package.json
npm install

# Install a specific package
npm install express

# Install as development dependency only
npm install --save-dev jest

# Install globally (available from command line anywhere)
npm install -g nodemon

# Shorthand
npm i              # Same as npm install
npm i -D jest      # Same as npm install --save-dev jest
npm i -g webpack   # Same as npm install -g
```

### npm Scripts

Scripts in package.json are shortcuts for commands:

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "test": "jest",
    "build": "webpack"
  }
}
```

Run with:
```bash
npm start          # Runs: node src/index.js
npm run dev        # Runs: nodemon src/index.js
npm test           # Runs: jest
npm run build      # Runs: webpack
```

Note: `npm start` and `npm test` don't need `run`, others do.

---

## Step 3: require() and module.exports

### The Module System

Node.js uses CommonJS modules. Every file is a separate module with its own scope.

### require() - Loading Modules

`require()` loads a module and returns its exports.

```javascript
// Load a core module
const fs = require('fs');

// Load a local module
const calculator = require('./modules/calculator');
const { add, subtract } = require('./modules/calculator');

// Load a package from node_modules
const express = require('express');
```

### Understanding require()

When you call `require('./modules/calculator')`, Node.js:

1. Looks for `calculator.js` in `./modules/`
2. Reads and executes the entire file
3. Returns the value of `module.exports` from that file
4. Caches the result (subsequent requires return cached version)

```javascript
// calculator.js
console.log('Calculator module loaded!'); // Runs once

function add(a, b) {
  return a + b;
}

module.exports = { add };
```

```javascript
// index.js
require('./calculator');     // Prints: "Calculator module loaded!"
require('./calculator');     // Does NOT print (cached)
require('./calculator');     // Does NOT print (cached)
```

### module.exports - Exporting Code

`module.exports` is an object that defines what other files can access from your module.

```javascript
// Option 1: Export an object with properties
module.exports = {
  add: function(a, b) { return a + b; },
  subtract: function(a, b) { return a - b; }
};

// Option 2: Export a single function
module.exports = function(a, b) {
  return a + b;
};

// Option 3: Export an object and add properties later
module.exports = {};
module.exports.add = function(a, b) { return a + b; };
module.exports.subtract = function(a, b) { return a - b; };

// Option 4: Using module.exports.property (equivalent to above)
exports.add = function(a, b) { return a + b; };
exports.subtract = function(a, b) { return a - b; };
```

### All Modules Are Isolated

Each module has its own scope. Variables don't leak between modules:

```javascript
// module1.js
const name = 'Module 1';
module.exports = { name };

// module2.js
const name = 'Module 2';
module.exports = { name };

// index.js
const mod1 = require('./module1');
const mod2 = require('./module2');
console.log(mod1.name); // 'Module 1'
console.log(mod2.name); // 'Module 2'
console.log(name);      // ReferenceError: name is not defined
```

### Special Variables in Every Module

```javascript
// __dirname - Directory containing the current file
console.log(__dirname);
// Output: /Users/student/project/src/modules

// __filename - Full path to the current file
console.log(__filename);
// Output: /Users/student/project/src/modules/calculator.js

// module - The module object
console.log(module);
// { exports: {...}, ...other properties... }

// module.exports - What gets exported
console.log(module.exports);
// { add, subtract, multiply, divide }

// require - The function to load modules
console.log(typeof require);
// 'function'
```

---

## Step 4: File System Operations

### The fs Module

The `fs` (File System) module allows you to read, write, and manipulate files.

### WARNING: Sync vs Async

This lesson uses **synchronous** operations for learning. In **production**, always use **asynchronous** operations.

```javascript
// Synchronous - BLOCKS execution (main thread waits)
const data = fs.readFileSync('file.txt', 'utf8');
console.log(data);

// Asynchronous with callback - DOESN'T BLOCK
fs.readFile('file.txt', 'utf8', (error, data) => {
  if (error) throw error;
  console.log(data);
});

// Async with Promises (modern approach)
const data = await fs.promises.readFile('file.txt', 'utf8');
console.log(data);
```

### Common File Operations

#### Reading Files

```javascript
const fs = require('fs');

// Synchronous read
const content = fs.readFileSync('data/sample.txt', 'utf8');
console.log(content);

// Error handling
try {
  const content = fs.readFileSync('nonexistent.txt', 'utf8');
} catch (error) {
  console.error('File not found:', error.message);
}
```

#### Writing Files

```javascript
const fs = require('fs');

// Creates new file or overwrites existing
fs.writeFileSync('output.txt', 'Hello, World!', 'utf8');

// Write with error handling
try {
  fs.writeFileSync('output.txt', 'Content', 'utf8');
  console.log('File written successfully');
} catch (error) {
  console.error('Write error:', error.message);
}
```

#### Appending to Files

```javascript
const fs = require('fs');

// Adds content to end of file (creates if doesn't exist)
fs.appendFileSync('log.txt', 'New log entry\n', 'utf8');
```

#### Checking if Files Exist

```javascript
const fs = require('fs');

// Method 1: fs.existsSync() (legacy)
if (fs.existsSync('file.txt')) {
  console.log('File exists');
}

// Method 2: fs.accessSync() (preferred)
try {
  fs.accessSync('file.txt');
  console.log('File exists');
} catch {
  console.log('File does not exist');
}
```

#### Getting File Information

```javascript
const fs = require('fs');

const stats = fs.statSync('file.txt');

console.log(stats.size);           // File size in bytes
console.log(stats.isFile());       // Is it a file?
console.log(stats.isDirectory());  // Is it a directory?
console.log(stats.mtime);          // Last modified time
console.log(stats.birthtime);      // Created time
```

#### Creating Directories

```javascript
const fs = require('fs');
const path = require('path');

// Create single directory
fs.mkdirSync('output');

// Create directory with parent directories
fs.mkdirSync('output/data/exports', { recursive: true });

// With error handling
try {
  fs.mkdirSync('output/data/exports', { recursive: true });
} catch (error) {
  if (error.code !== 'EEXIST') {
    throw error; // Re-throw if not "directory exists" error
  }
}
```

---

## Step 5: Core Modules (fs, path, process)

### The path Module

The `path` module helps work with file and directory paths in a cross-platform way.

```javascript
const path = require('path');

// Windows uses '\', Unix/Mac use '/'
// path module handles this automatically
```

#### Common path Methods

```javascript
// path.join() - Join path segments correctly
const fullPath = path.join(__dirname, 'data', 'file.txt');
// Windows: C:\Users\student\data\file.txt
// Mac:     /Users/student/data/file.txt

// path.resolve() - Return absolute path
const absPath = path.resolve('data', 'file.txt');

// path.dirname() - Get directory part
path.dirname('/Users/student/data/file.txt'); // '/Users/student/data'

// path.basename() - Get filename part
path.basename('/Users/student/data/file.txt'); // 'file.txt'

// path.extname() - Get file extension
path.extname('document.pdf'); // '.pdf'

// path.parse() - Break path into parts
path.parse('/Users/student/data/file.txt');
// {
//   root: '/',
//   dir: '/Users/student/data',
//   base: 'file.txt',
//   name: 'file',
//   ext: '.txt'
// }

// path.sep - Path separator
console.log(path.sep);  // '\' on Windows, '/' on Unix/Mac
```

### The process Module

The `process` module provides information about the running Node.js process.

```javascript
const process = require('process');
// or just use: process (global object)
```

#### Important process Properties and Methods

```javascript
// process.argv - Command line arguments
console.log(process.argv);
// Output: ['node', 'script.js', 'arg1', 'arg2']
// You can access specific args: process.argv[2], process.argv[3]

// process.cwd() - Current working directory
console.log(process.cwd());
// Output: /Users/student/my-project

// process.chdir() - Change working directory
process.chdir('/Users/student');
console.log(process.cwd()); // Now: /Users/student

// process.env - Environment variables
console.log(process.env.NODE_ENV);   // 'development'
console.log(process.env.HOME);       // User home directory
console.log(process.env.PATH);       // System PATH

// Set environment variables
process.env.API_KEY = 'secret123';
console.log(process.env.API_KEY);    // 'secret123'

// process.version - Node.js version
console.log(process.version);        // 'v18.12.0'

// process.platform - Operating system
console.log(process.platform);       // 'darwin' (Mac), 'win32' (Windows), 'linux'

// process.arch - CPU architecture
console.log(process.arch);           // 'arm64' or 'x64'

// process.exit() - Exit the process
process.exit(0);     // Exit with success (0)
process.exit(1);     // Exit with error (non-zero)

// process.pid - Process ID
console.log(process.pid);            // 12345

// process.uptime() - How long process has been running
console.log(process.uptime());       // Seconds since start
```

#### Using process.argv for CLI Arguments

```javascript
// script.js
console.log(process.argv);

// Run: node script.js hello 123 --flag
// Output: ['node', '/path/to/script.js', 'hello', '123', '--flag']

// Access arguments:
const arg1 = process.argv[2];  // 'hello'
const arg2 = process.argv[3];  // '123'
const arg3 = process.argv[4];  // '--flag'
```

---

## Step 6: Creating Custom Modules

### Module Structure

```javascript
// math-module.js

// Step 1: Define your functions
function add(a, b) {
  console.log(`Adding ${a} + ${b}`);
  return a + b;
}

function subtract(a, b) {
  console.log(`Subtracting ${a} - ${b}`);
  return a - b;
}

// Step 2: Export what you want to share
module.exports = {
  add,
  subtract
};
```

### Using Your Module

```javascript
// app.js

// Step 1: Require the module
const math = require('./math-module');

// Step 2: Use the exported functions
math.add(5, 3);          // Prints: Adding 5 + 3, returns 8
math.subtract(10, 4);    // Prints: Subtracting 10 - 4, returns 6
```

### Organizing Larger Modules

For complex functionality, organize your module:

```javascript
// modules/user.js

// Private functions (not exported)
function validateEmail(email) {
  return email.includes('@');
}

// Public functions (exported)
function createUser(username, email) {
  if (!validateEmail(email)) {
    throw new Error('Invalid email');
  }
  return { username, email, createdAt: new Date() };
}

function deleteUser(userId) {
  // Delete logic
  return true;
}

// Only these are available to other modules
module.exports = {
  createUser,
  deleteUser
};
```

### Module Caching

Node.js caches modules. The code runs only the first time:

```javascript
// logger.js
console.log('Logger initialized');

module.exports = {
  log: (msg) => console.log(msg)
};
```

```javascript
// app.js
require('./logger');      // Prints: "Logger initialized"
require('./logger');      // Nothing printed (cached)
require('./logger');      // Nothing printed (cached)
```

---

## Step 7: Module Patterns and Best Practices

### Pattern 1: Function Exports

Export a single function as the main export:

```javascript
// stringify.js
module.exports = function stringify(obj) {
  return JSON.stringify(obj);
};

// Usage:
const stringify = require('./stringify');
stringify({ name: 'John' });
```

### Pattern 2: Object with Methods

Export an object with related functions:

```javascript
// database.js
module.exports = {
  connect: function(host) { /* ... */ },
  query: function(sql) { /* ... */ },
  disconnect: function() { /* ... */ }
};

// Usage:
const db = require('./database');
db.connect('localhost');
db.query('SELECT * FROM users');
db.disconnect();
```

### Pattern 3: Destructuring

Import only what you need:

```javascript
// calculator.js
module.exports = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b
};

// Usage - import everything:
const calc = require('./calculator');
calc.add(5, 3);

// Usage - import specific functions:
const { add, subtract } = require('./calculator');
add(5, 3);
subtract(10, 5); // multiply is not available
```

### Pattern 4: Class-Based Modules

```javascript
// User.js
class User {
  constructor(name, email) {
    this.name = name;
    this.email = email;
  }

  describe() {
    return `${this.name} (${this.email})`;
  }
}

module.exports = User;

// Usage:
const User = require('./User');
const john = new User('John', 'john@example.com');
console.log(john.describe()); // 'John (john@example.com)'
```

### Best Practices

1. **Single Responsibility**: Each module should do one thing well
2. **Meaningful Names**: Use clear, descriptive module names
3. **Minimize Dependencies**: Don't require unnecessarily
4. **Document Exports**: Comment what your module exports
5. **Error Handling**: Always handle potential errors
6. **Consistent Style**: Use consistent patterns across modules

---

## Step 8: npm Scripts

### What are npm Scripts?

Scripts in `package.json` are commands you can run with `npm run`:

```json
{
  "name": "my-app",
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "test": "jest",
    "build": "webpack",
    "clean": "rm -rf dist"
  }
}
```

### Running Scripts

```bash
# For "start" and "test", you can skip "run"
npm start
npm test

# For others, use "run"
npm run dev
npm run build
npm run clean
```

### Useful Script Examples

```json
{
  "scripts": {
    "start": "node src/index.js",
    "dev": "nodemon src/index.js",
    "dev:debug": "node --inspect-brk src/index.js",
    "test": "jest --coverage",
    "test:watch": "jest --watch",
    "build": "webpack",
    "build:prod": "webpack --mode production",
    "lint": "eslint src/",
    "format": "prettier --write src/",
    "deploy": "npm run test && npm run build",
    "clean": "rm -rf dist node_modules"
  }
}
```

### Chaining Commands

Run multiple commands with `&&` (only if previous succeeds):

```json
{
  "scripts": {
    "deploy": "npm run lint && npm run test && npm run build"
  }
}
```

---

## Common Mistakes and How to Avoid Them

### Mistake 1: Wrong require() Path

```javascript
// WRONG - relative path missing ./
const calc = require('modules/calculator');

// CORRECT
const calc = require('./modules/calculator');

// WRONG - absolute path doesn't work in local modules
const calc = require('/modules/calculator');

// CORRECT
const calc = require('./modules/calculator');
```

### Mistake 2: Forgetting module.exports

```javascript
// calculator.js
function add(a, b) {
  return a + b;
}
// WRONG - nothing is exported!

// CORRECT
module.exports = {
  add
};
```

### Mistake 3: Synchronous File Operations in Production

```javascript
// WRONG - blocks the entire server
app.get('/file', (req, res) => {
  const data = fs.readFileSync('large-file.txt', 'utf8');
  res.send(data);
});

// CORRECT - non-blocking
app.get('/file', async (req, res) => {
  const data = await fs.promises.readFile('large-file.txt', 'utf8');
  res.send(data);
});
```

### Mistake 4: Not Creating Directories Before Writing Files

```javascript
// WRONG - fails if output/ doesn't exist
fs.writeFileSync('output/results.txt', 'data');

// CORRECT - create directory first
if (!fs.existsSync('output')) {
  fs.mkdirSync('output', { recursive: true });
}
fs.writeFileSync('output/results.txt', 'data');

// OR use path.join() with proper directory structure
const path = require('path');
const outputPath = path.join(__dirname, 'output', 'results.txt');
fs.writeFileSync(outputPath, 'data');
```

---

## Summary

You now understand:
- What Node.js is and why it's important
- How NPM and package.json work
- How to use require() and module.exports
- File system operations with fs module
- Core modules: fs, path, process
- Creating and organizing custom modules
- Best practices for module development
- How to use npm scripts

These fundamentals are essential before moving to web frameworks like Express.js and real-time applications with WebSockets!
