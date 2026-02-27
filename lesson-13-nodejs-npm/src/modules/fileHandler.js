/**
 * ============================================================================
 * File Handler Module - File system operations
 * ============================================================================
 * This module demonstrates how to work with the File System (fs) module
 * in Node.js. It provides functions to read, write, and append to files.
 * ============================================================================
 */

// Import the 'fs' (File System) core module
// This is a synchronous version - in production, you'd use async operations
const fs = require('fs');

/**
 * Reads the entire contents of a file synchronously
 * Note: fs.readFileSync blocks execution until the file is read
 * In production, use fs.promises.readFile() or fs.readFile() for async operations
 *
 * @param {string} filePath - The path to the file to read
 * @returns {string} The contents of the file
 */
function readFile(filePath) {
  try {
    // 'utf8' encoding means the file will be returned as a string (not a Buffer)
    const content = fs.readFileSync(filePath, 'utf8');
    return content;
  } catch (error) {
    // If the file doesn't exist or can't be read, we catch the error
    console.error(`Error reading file ${filePath}:`, error.message);
    return null;
  }
}

/**
 * Writes content to a file (overwrites if the file already exists)
 * Note: fs.writeFileSync blocks execution until the write is complete
 *
 * @param {string} filePath - The path to the file to write
 * @param {string} content - The content to write to the file
 * @returns {boolean} True if successful, false if there was an error
 */
function writeFile(filePath, content) {
  try {
    // 'utf8' encoding means the content will be written as text
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  } catch (error) {
    console.error(`Error writing to file ${filePath}:`, error.message);
    return false;
  }
}

/**
 * Appends content to the end of a file (creates file if it doesn't exist)
 * Note: fs.appendFileSync blocks execution until the write is complete
 *
 * @param {string} filePath - The path to the file to append to
 * @param {string} content - The content to append to the file
 * @returns {boolean} True if successful, false if there was an error
 */
function appendFile(filePath, content) {
  try {
    // This adds the content to the end of the file without removing existing content
    fs.appendFileSync(filePath, content, 'utf8');
    return true;
  } catch (error) {
    console.error(`Error appending to file ${filePath}:`, error.message);
    return false;
  }
}

/**
 * Checks if a file exists
 *
 * @param {string} filePath - The path to check
 * @returns {boolean} True if the file exists, false otherwise
 */
function fileExists(filePath) {
  try {
    fs.accessSync(filePath);
    return true;
  } catch (error) {
    return false;
  }
}

/**
 * Gets information about a file (size, modification time, etc.)
 *
 * @param {string} filePath - The path to the file
 * @returns {object|null} File stats object or null if error
 */
function getFileStats(filePath) {
  try {
    const stats = fs.statSync(filePath);
    return {
      size: stats.size,           // File size in bytes
      isFile: stats.isFile(),     // Is it a file?
      isDirectory: stats.isDirectory(), // Is it a directory?
      created: stats.birthtime,   // When was it created?
      modified: stats.mtime       // When was it last modified?
    };
  } catch (error) {
    console.error(`Error getting stats for ${filePath}:`, error.message);
    return null;
  }
}

/**
 * ============================================================================
 * module.exports - Export all functions from this module
 * ============================================================================
 */
module.exports = {
  readFile,
  writeFile,
  appendFile,
  fileExists,
  getFileStats
};
