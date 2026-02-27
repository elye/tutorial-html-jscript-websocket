/**
 * data/store.js
 *
 * In-memory data storage for the REST API.
 * In a real application, this would be a database.
 *
 * This module provides:
 * - Initial sample data
 * - Functions to manipulate the data
 * - Simulates database operations
 */

// ====================================================================
// INITIAL DATA STORAGE
// ====================================================================
// We're using an in-memory array to store student data.
// In production, you would use a real database (MongoDB, PostgreSQL, MySQL).
// The data persists only while the server is running.

let students = [
  {
    id: 1,
    name: 'Alice Johnson',
    email: 'alice@example.com',
    age: 20,
    grade: 'A',
    enrollmentDate: '2024-01-15'
  },
  {
    id: 2,
    name: 'Bob Smith',
    email: 'bob@example.com',
    age: 21,
    grade: 'B',
    enrollmentDate: '2024-02-01'
  },
  {
    id: 3,
    name: 'Charlie Davis',
    email: 'charlie@example.com',
    age: 19,
    grade: 'A',
    enrollmentDate: '2024-01-20'
  },
  {
    id: 4,
    name: 'Diana Wilson',
    email: 'diana@example.com',
    age: 20,
    grade: 'B+',
    enrollmentDate: '2024-02-10'
  }
];

// Counter for generating new IDs
// When creating a new student, we'll use this counter and increment it
let nextId = 5;

// ====================================================================
// DATA RETRIEVAL FUNCTIONS
// ====================================================================

/**
 * Get all students
 * @returns {Array} Array of all students
 */
function getAllStudents() {
  // Return a copy of the array to prevent external modifications
  return students.slice();
}

/**
 * Get a single student by ID
 * @param {number} id - The student ID
 * @returns {Object|null} The student object or null if not found
 */
function getStudentById(id) {
  // Find the student with the matching ID
  // find() returns the first element that matches the condition
  return students.find(student => student.id === parseInt(id)) || null;
}

// ====================================================================
// DATA CREATION FUNCTIONS
// ====================================================================

/**
 * Create a new student
 * @param {Object} studentData - The student data object
 * @param {string} studentData.name - Student's full name
 * @param {string} studentData.email - Student's email address
 * @param {number} studentData.age - Student's age
 * @param {string} studentData.grade - Student's current grade
 * @returns {Object} The newly created student with an ID
 */
function createStudent(studentData) {
  // Create a new student object with the provided data
  // Assign a unique ID using the nextId counter
  const newStudent = {
    id: nextId++,
    name: studentData.name,
    email: studentData.email,
    age: studentData.age,
    grade: studentData.grade,
    enrollmentDate: new Date().toISOString().split('T')[0]
  };

  // Add the new student to our array
  students.push(newStudent);

  // Return the created student
  return newStudent;
}

// ====================================================================
// DATA UPDATE FUNCTIONS
// ====================================================================

/**
 * Update an existing student
 * @param {number} id - The student ID
 * @param {Object} updates - Object containing fields to update
 * @returns {Object|null} The updated student or null if not found
 */
function updateStudent(id, updates) {
  // Find the index of the student to update
  const index = students.findIndex(student => student.id === parseInt(id));

  // If student not found, return null
  if (index === -1) {
    return null;
  }

  // Update the student object with new values
  // Only update fields that are provided in the updates object
  students[index] = {
    ...students[index],
    ...updates,
    id: students[index].id // Ensure ID doesn't change
  };

  // Return the updated student
  return students[index];
}

// ====================================================================
// DATA DELETION FUNCTIONS
// ====================================================================

/**
 * Delete a student by ID
 * @param {number} id - The student ID
 * @returns {boolean} true if deleted, false if not found
 */
function deleteStudent(id) {
  // Find the index of the student to delete
  const index = students.findIndex(student => student.id === parseInt(id));

  // If student not found, return false
  if (index === -1) {
    return false;
  }

  // Remove the student from the array
  // splice() modifies the array in place
  students.splice(index, 1);

  // Return true to indicate successful deletion
  return true;
}

// ====================================================================
// VALIDATION FUNCTIONS
// ====================================================================

/**
 * Validate student data
 * @param {Object} studentData - The data to validate
 * @returns {Object} { valid: boolean, errors: Array }
 */
function validateStudentData(studentData) {
  const errors = [];

  // Check if required fields are present
  if (!studentData.name || studentData.name.trim() === '') {
    errors.push('Name is required');
  }

  if (!studentData.email || studentData.email.trim() === '') {
    errors.push('Email is required');
  } else if (!isValidEmail(studentData.email)) {
    errors.push('Email must be a valid email address');
  }

  if (studentData.age === undefined || studentData.age === null) {
    errors.push('Age is required');
  } else if (isNaN(studentData.age) || studentData.age < 1 || studentData.age > 130) {
    errors.push('Age must be a valid number between 1 and 130');
  }

  if (!studentData.grade || studentData.grade.trim() === '') {
    errors.push('Grade is required');
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Helper function to validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} true if valid email format
 */
function isValidEmail(email) {
  // Simple email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ====================================================================
// UTILITY FUNCTIONS
// ====================================================================

/**
 * Check if a student exists by ID
 * @param {number} id - The student ID
 * @returns {boolean} true if student exists
 */
function studentExists(id) {
  return students.some(student => student.id === parseInt(id));
}

/**
 * Reset the store to initial state (useful for testing)
 */
function resetStore() {
  students = [
    {
      id: 1,
      name: 'Alice Johnson',
      email: 'alice@example.com',
      age: 20,
      grade: 'A',
      enrollmentDate: '2024-01-15'
    },
    {
      id: 2,
      name: 'Bob Smith',
      email: 'bob@example.com',
      age: 21,
      grade: 'B',
      enrollmentDate: '2024-02-01'
    },
    {
      id: 3,
      name: 'Charlie Davis',
      email: 'charlie@example.com',
      age: 19,
      grade: 'A',
      enrollmentDate: '2024-01-20'
    },
    {
      id: 4,
      name: 'Diana Wilson',
      email: 'diana@example.com',
      age: 20,
      grade: 'B+',
      enrollmentDate: '2024-02-10'
    }
  ];
  nextId = 5;
}

// ====================================================================
// MODULE EXPORTS
// ====================================================================
// Export all functions so they can be used in routes/api.js

module.exports = {
  // Read operations
  getAllStudents,
  getStudentById,

  // Create operations
  createStudent,

  // Update operations
  updateStudent,

  // Delete operations
  deleteStudent,

  // Validation
  validateStudentData,

  // Utilities
  studentExists,
  resetStore
};
