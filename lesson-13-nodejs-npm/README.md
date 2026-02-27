# Lesson 13: Node.js & NPM Fundamentals

Welcome to the first backend lesson! This is your gateway to backend development with Node.js.

## What is Node.js?

**Node.js** is a JavaScript runtime that allows you to run JavaScript outside the browser. It's built on Chrome's V8 JavaScript engine and lets you write full-stack applications.

### Why Learn Node.js?

1. **Single Language**: Write both frontend (JavaScript) and backend code in the same language
2. **Fast & Scalable**: Node.js is non-blocking and perfect for I/O-intensive applications
3. **Large Ecosystem**: NPM has millions of packages to extend functionality
4. **Real-Time Applications**: Perfect for WebSockets, chat apps, live updates
5. **Microservices**: Lightweight and efficient for microservice architectures
6. **Developer Tools**: Many build tools (webpack, gulp, npm scripts) run on Node.js

## Learning Objectives

After completing this lesson, you will understand:

1. **What Node.js is** and how it differs from browser JavaScript
2. **NPM (Node Package Manager)** and the package.json file
3. **require() and module.exports** for code organization
4. **Core modules** like fs (File System), path, and process
5. **File system operations** (reading, writing, appending files)
6. **Custom modules** and how to create reusable code
7. **npm scripts** for automating tasks
8. **Module patterns** and best practices

## Project Structure

```
lesson-13-nodejs-npm/
├── package.json              # Project manifest with scripts
├── src/
│   ├── index.js             # Main entry point - demonstrates Node.js features
│   └── modules/
│       ├── calculator.js     # Custom module with math functions
│       └── fileHandler.js    # Custom module for file operations
├── data/
│   └── sample.txt            # Sample data file
├── output/                   # Created when you run the app
│   └── results.txt           # Generated output file
├── README.md                 # This file
├── LEARNING_GUIDE.md         # Step-by-step concepts
└── EXERCISE.md               # Exercises to practice
```

## How to Run

### Prerequisites
- Node.js installed on your computer (download from nodejs.org)

### Running the Application

```bash
# Navigate to this directory
cd lesson-13-nodejs-npm

# Install dependencies (none needed for this lesson, but good practice)
npm install

# Run the application
npm start

# Or directly with Node
node src/index.js
```

### Expected Output

When you run `npm start`, you'll see:
- Calculations performed by the calculator module
- File system operations in action
- Information about your system (platform, Node version, etc.)
- A new `output/results.txt` file created with sample data
- File content displayed in the console

## What is NPM?

**NPM** (Node Package Manager) is:
- A package manager for JavaScript/Node.js
- A repository of millions of reusable code packages
- A command-line tool for managing project dependencies
- Configured via `package.json` file

### package.json

The `package.json` file is the heart of every Node.js project. It contains:

```json
{
  "name": "lesson-13-nodejs-npm",
  "version": "1.0.0",
  "description": "Learning Node.js and NPM fundamentals",
  "main": "src/index.js",
  "scripts": {
    "start": "node src/index.js"
  }
}
```

- **name**: Project name (lowercase, no spaces)
- **version**: Your project version (follows semantic versioning: MAJOR.MINOR.PATCH)
- **description**: What your project does
- **main**: The entry point file
- **scripts**: Commands you can run with `npm run`

## Understanding Modules

In Node.js, every file is a module. Code is isolated and private by default.

### Creating a Module

```javascript
// calculator.js
function add(a, b) {
  return a + b;
}

module.exports = {
  add
};
```

### Using a Module

```javascript
// index.js
const calculator = require('./calculator.js');
calculator.add(5, 3); // Returns 8
```

## Key Concepts

### require()
The `require()` function loads and executes a module, returning its `module.exports` value.

```javascript
const fs = require('fs');              // Core module
const calculator = require('./modules/calculator');  // Local module
```

### module.exports
Whatever you assign to `module.exports` becomes the public API of your module.

```javascript
module.exports = {
  add,
  subtract,
  multiply
};
```

### __dirname and __filename
Special variables available in every module:
- `__dirname`: The directory containing the current file
- `__filename`: The full path to the current file

### Core Modules Used in This Lesson

1. **fs** (File System)
   - `fs.readFileSync()` - Read file contents
   - `fs.writeFileSync()` - Write to a file
   - `fs.appendFileSync()` - Add content to end of file
   - `fs.statSync()` - Get file information
   - `fs.existsSync()` - Check if file exists

2. **path**
   - `path.join()` - Join path segments correctly
   - `path.dirname()` - Get directory path
   - `path.basename()` - Get filename
   - `path.extname()` - Get file extension

3. **process**
   - `process.cwd()` - Current working directory
   - `process.version` - Node.js version
   - `process.platform` - Operating system
   - `process.argv` - Command line arguments
   - `process.env` - Environment variables

## Important Notes

### Synchronous vs Asynchronous

This lesson uses **synchronous** operations (readFileSync, writeFileSync) for simplicity. In production, always use **asynchronous** operations to avoid blocking the program.

```javascript
// Synchronous - blocks execution
const data = fs.readFileSync('file.txt', 'utf8');

// Asynchronous - doesn't block
fs.readFile('file.txt', 'utf8', (err, data) => {
  // Process data when ready
});

// Modern async/await
const data = await fs.promises.readFile('file.txt', 'utf8');
```

## Next Steps

1. Read through `LEARNING_GUIDE.md` for detailed explanations
2. Run the application and study the output
3. Modify the code and experiment
4. Complete the exercises in `EXERCISE.md`
5. Move on to Lesson 14 (Let's make WebSocket servers in Node.js!)

## Common Commands

```bash
npm install              # Install dependencies from package.json
npm start               # Run the start script
npm run [scriptname]    # Run a custom script
npm init               # Create a new package.json
npm list               # List installed packages
node [filename.js]     # Run a JavaScript file directly
```

## Troubleshooting

### "node: command not found"
- Node.js is not installed. Download and install from nodejs.org

### "Cannot find module 'xyz'"
- The module path is incorrect or the file doesn't exist
- Use relative paths starting with `./ ` for local modules

### "ENOENT: no such file or directory"
- File path is incorrect
- Check that the fs.mkdirSync() call is working
- Use path.join() for cross-platform compatibility

## Additional Resources

- [Node.js Official Documentation](https://nodejs.org/docs/)
- [NPM Documentation](https://docs.npmjs.com/)
- [NPM package registry](https://www.npmjs.com/)
- [CommonJS Modules Specification](https://en.wikipedia.org/wiki/CommonJS)

---

**This is the foundation of backend development.** Master these concepts before moving to web frameworks like Express.js!
