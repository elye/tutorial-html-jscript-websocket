/**
 * ============================================================================
 * Calculator Module - Simple math operations
 * ============================================================================
 * This module demonstrates how to create and export functions in Node.js
 * using module.exports. Each function performs a basic mathematical operation.
 * ============================================================================
 */

/**
 * Adds two numbers together
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The sum of a and b
 */
function add(a, b) {
  return a + b;
}

/**
 * Subtracts the second number from the first
 * @param {number} a - First number (minuend)
 * @param {number} b - Second number (subtrahend)
 * @returns {number} The difference of a and b
 */
function subtract(a, b) {
  return a - b;
}

/**
 * Multiplies two numbers together
 * @param {number} a - First number
 * @param {number} b - Second number
 * @returns {number} The product of a and b
 */
function multiply(a, b) {
  return a * b;
}

/**
 * Divides the first number by the second
 * Note: In production code, you'd want to check for division by zero
 * @param {number} a - First number (dividend)
 * @param {number} b - Second number (divisor)
 * @returns {number} The quotient of a and b
 */
function divide(a, b) {
  // In a production application, you should validate that b is not zero
  if (b === 0) {
    throw new Error('Division by zero is not allowed');
  }
  return a / b;
}

/**
 * Calculates the power of a number (base ^ exponent)
 * @param {number} base - The base number
 * @param {number} exponent - The exponent/power
 * @returns {number} base raised to the power of exponent
 */
function power(base, exponent) {
  return Math.pow(base, exponent);
}

/**
 * ============================================================================
 * module.exports - This is how we EXPORT functions from this module
 * ============================================================================
 * When another file uses require('./calculator'), it gets this object
 * with all these functions attached to it.
 * ============================================================================
 */
module.exports = {
  add,      // Shorthand for add: add
  subtract, // Shorthand for subtract: subtract
  multiply,
  divide,
  power
};
