/**
 * ============================================================================
 * LESSON 13: Node.js & NPM Fundamentals - Main Entry Point
 * ============================================================================
 * This is the main file of our Node.js application. It demonstrates:
 * 1. require() - importing modules
 * 2. Core modules - fs, path, process
 * 3. Custom modules - calculator, fileHandler
 * 4. File system operations
 * 5. Process information
 * ============================================================================
 */

// ============================================================================
// SECTION 1: IMPORTING MODULES USING require()
// ============================================================================
// In Node.js, we use require() to import modules. There are 3 types:
// 1. Core modules (built-in): fs, path, process, http, etc.
// 2. Third-party modules: installed via npm (not used here)
// 3. Local modules: files we created in our project

console.log('\n========== LESSON 13: Node.js & NPM Fundamentals ==========\n');

// Import core modules
const fs = require('fs');        // File System module - for reading/writing files
const path = require('path');    // Path module - for working with file paths
const process = require('process'); // Process module - info about the running process

// Import our custom modules using relative paths
const calculator = require('./modules/calculator');
const fileHandler = require('./modules/fileHandler');

// ============================================================================
// SECTION 2: DEMONSTRATING CALCULATOR MODULE
// ============================================================================
console.log('--- CALCULATOR MODULE DEMO ---\n');

// Our calculator module has these functions: add, subtract, multiply, divide, power
// We can use them like this:

const num1 = 10;
const num2 = 5;

const sum = calculator.add(num1, num2);
console.log(`${num1} + ${num2} = ${sum}`);

const difference = calculator.subtract(num1, num2);
console.log(`${num1} - ${num2} = ${difference}`);

const product = calculator.multiply(num1, num2);
console.log(`${num1} * ${num2} = ${product}`);

const quotient = calculator.divide(num1, num2);
console.log(`${num1} / ${num2} = ${quotient}`);

const power = calculator.power(num1, 2);
console.log(`${num1} ^ 2 = ${power}`);

// ============================================================================
// SECTION 3: UNDERSTANDING require() AND module.exports
// ============================================================================
console.log('\n--- HOW MODULES WORK ---\n');

// When we require('./modules/calculator'), Node.js:
// 1. Looks for the calculator.js file
// 2. Reads and executes the file
// 3. Returns the value of module.exports
// 4. We can now use all the functions exported from that module

console.log('calculator object contains these functions:');
console.log(Object.keys(calculator));
console.log('');

// ============================================================================
// SECTION 4: WORKING WITH PATHS - path MODULE
// ============================================================================
console.log('--- PATH MODULE DEMO ---\n');

// The path module helps us work with file system paths correctly
// This is important because Windows uses \ and Unix/Mac use /

const currentDir = __dirname; // Special variable: directory of current file
const dataDir = path.join(currentDir, 'data'); // Join path segments properly
const sampleFile = path.join(dataDir, 'sample.txt'); // Build full file path

console.log(`Current directory: ${currentDir}`);
console.log(`Data directory: ${dataDir}`);
console.log(`Sample file path: ${sampleFile}`);
console.log(`File basename: ${path.basename(sampleFile)}`);
console.log(`File directory: ${path.dirname(sampleFile)}`);
console.log(`File extension: ${path.extname(sampleFile)}`);
console.log('');

// ============================================================================
// SECTION 5: PROCESS MODULE - INFORMATION ABOUT THE RUNNING PROCESS
// ============================================================================
console.log('--- PROCESS MODULE DEMO ---\n');

// process.cwd() - Current Working Directory
console.log(`Working directory: ${process.cwd()}`);

// process.platform - What operating system is this running on?
console.log(`Platform: ${process.platform}`); // 'darwin' for Mac, 'win32' for Windows, 'linux' for Linux

// process.version - Which version of Node.js is running?
console.log(`Node.js version: ${process.version}`);

// process.argv - Command line arguments passed to this script
console.log(`Command line arguments: ${process.argv}`);

// process.env - Environment variables
console.log(`User home directory: ${process.env.HOME}`);

console.log('');

// ============================================================================
// SECTION 6: FILE SYSTEM OPERATIONS - fs AND fileHandler MODULES
// ============================================================================
console.log('--- FILE SYSTEM OPERATIONS ---\n');

// First, let's check if our sample file exists
const fileExistsAlready = fileHandler.fileExists(sampleFile);
console.log(`Sample file exists: ${fileExistsAlready}`);

if (fileExistsAlready) {
  // If the file exists, read and display its contents
  console.log('\nReading sample.txt:');
  const sampleContent = fileHandler.readFile(sampleFile);
  console.log('--- Content ---');
  console.log(sampleContent);
  console.log('--- End ---\n');

  // Get information about the file
  const stats = fileHandler.getFileStats(sampleFile);
  if (stats) {
    console.log(`File size: ${stats.size} bytes`);
    console.log(`Is file: ${stats.isFile}`);
    console.log(`Last modified: ${stats.modified}\n`);
  }
}

// ============================================================================
// SECTION 7: CREATING AND MODIFYING FILES
// ============================================================================
console.log('--- CREATING AND MODIFYING FILES ---\n');

// Create a new file with some data
const outputDir = path.join(currentDir, 'output');

// First, create the output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log(`Created directory: ${outputDir}`);
}

const outputFile = path.join(outputDir, 'results.txt');

// Write initial content to the file
let initialContent = 'Node.js File System Operations Demo\n';
initialContent += '====================================\n\n';
initialContent += `Created on: ${new Date().toLocaleString()}\n`;
initialContent += `Node version: ${process.version}\n\n`;

const writeSuccess = fileHandler.writeFile(outputFile, initialContent);
console.log(`File created: ${writeSuccess}`);

// Append some calculation results to the file
if (writeSuccess) {
  const results = `\n--- Calculation Results ---\n`;
  fileHandler.appendFile(outputFile, results);

  const calcResults =
    `10 + 5 = ${calculator.add(10, 5)}\n` +
    `10 - 5 = ${calculator.subtract(10, 5)}\n` +
    `10 * 5 = ${calculator.multiply(10, 5)}\n` +
    `10 / 5 = ${calculator.divide(10, 5)}\n` +
    `10 ^ 2 = ${calculator.power(10, 2)}\n`;

  fileHandler.appendFile(outputFile, calcResults);
  console.log(`Appended calculation results to: ${outputFile}`);
}

// ============================================================================
// SECTION 8: READING AND PROCESSING THE FILE WE JUST CREATED
// ============================================================================
console.log('\n--- READING GENERATED FILE ---\n');

const fileContent = fileHandler.readFile(outputFile);
if (fileContent) {
  console.log('Generated file content:');
  console.log('--- Start ---');
  console.log(fileContent);
  console.log('--- End ---');
}

// ============================================================================
// SECTION 9: IMPORTANT NODE.JS CONCEPTS SUMMARY
// ============================================================================
console.log('\n--- KEY CONCEPTS SUMMARY ---\n');

const concepts = [
  '1. require() - Import modules (core, npm, or custom)',
  '2. module.exports - Export code for other files to use',
  '3. __dirname - Variable containing current file\'s directory',
  '4. __filename - Variable containing current file\'s full path',
  '5. Core modules - fs, path, process, http, etc.',
  '6. fs module - Read, write, append, delete files',
  '7. path module - Handle file paths correctly across OS',
  '8. process module - Get info about running process',
  '9. Synchronous vs Asynchronous - Sync blocks, async doesn\'t',
  '10. npm scripts - Defined in package.json, run with npm'
];

concepts.forEach(concept => console.log(concept));

console.log('\n========== END OF LESSON 13 ==========\n');
