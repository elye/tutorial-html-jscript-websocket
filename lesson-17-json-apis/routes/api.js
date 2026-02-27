/**
 * routes/api.js
 *
 * REST API route definitions for CRUD operations.
 * All endpoints are prefixed with /api (defined in server.js as app.use('/api', apiRouter))
 *
 * Endpoints defined:
 * - GET /api/students - Get all students
 * - GET /api/students/:id - Get a specific student
 * - POST /api/students - Create a new student
 * - PUT /api/students/:id - Update a student
 * - DELETE /api/students/:id - Delete a student
 */

const express = require('express');
const router = express.Router();
const store = require('../data/store');

// ====================================================================
// MIDDLEWARE SETUP
// ====================================================================

/**
 * Middleware to parse JSON request bodies
 * This is important for POST and PUT requests that contain JSON data
 */
router.use(express.json());

// ====================================================================
// GET ENDPOINTS - RETRIEVE DATA
// ====================================================================

/**
 * GET /api/students
 *
 * Retrieve all students from the database.
 * This is a READ operation.
 *
 * Response:
 * - Status 200 OK
 * - Returns an array of all students
 * - Format: { success: true, data: [...] }
 *
 * Example:
 * GET http://localhost:3000/api/students
 */
router.get('/students', (req, res) => {
  try {
    // Get all students from the store
    const students = store.getAllStudents();

    // Send successful response with all students
    res.status(200).json({
      success: true,
      message: 'Students retrieved successfully',
      count: students.length,
      data: students
    });
  } catch (error) {
    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: 'Error retrieving students',
      error: error.message
    });
  }
});

/**
 * GET /api/students/:id
 *
 * Retrieve a single student by their ID.
 * This demonstrates:
 * - URL parameters (req.params.id)
 * - Validation (checking if student exists)
 * - 404 Not Found responses
 * - Proper status codes
 *
 * Parameters:
 * - id (URL parameter): The student's ID
 *
 * Response:
 * - Status 200 OK if found
 * - Status 404 Not Found if student doesn't exist
 *
 * Example:
 * GET http://localhost:3000/api/students/1
 */
router.get('/students/:id', (req, res) => {
  try {
    // Extract the ID from URL parameters
    const { id } = req.params;

    // Validate that ID is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Student ID is required'
      });
    }

    // Validate that ID is a number
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Student ID must be a valid number'
      });
    }

    // Try to find the student
    const student = store.getStudentById(id);

    // If student not found, return 404
    if (!student) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    // Return the student with 200 OK status
    res.status(200).json({
      success: true,
      message: 'Student retrieved successfully',
      data: student
    });

  } catch (error) {
    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: 'Error retrieving student',
      error: error.message
    });
  }
});

// ====================================================================
// POST ENDPOINT - CREATE DATA
// ====================================================================

/**
 * POST /api/students
 *
 * Create a new student.
 * This demonstrates:
 * - Accepting JSON request body with req.body
 * - Data validation
 * - Sending 201 Created status
 * - Returning the created resource
 *
 * Request body (JSON):
 * {
 *   "name": "John Doe",
 *   "email": "john@example.com",
 *   "age": 20,
 *   "grade": "A"
 * }
 *
 * Response:
 * - Status 201 Created if successful
 * - Status 400 Bad Request if validation fails
 * - Returns the created student with its new ID
 *
 * Example:
 * POST http://localhost:3000/api/students
 * Content-Type: application/json
 *
 * {
 *   "name": "Jessica Lee",
 *   "email": "jessica@example.com",
 *   "age": 20,
 *   "grade": "A-"
 * }
 */
router.post('/students', (req, res) => {
  try {
    // Get the request body
    // This should contain the student data sent by the client
    const studentData = req.body;

    // Validate the student data before creating
    const validation = store.validateStudentData(studentData);

    // If validation fails, return 400 Bad Request
    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: validation.errors
      });
    }

    // All validation passed, create the new student
    const newStudent = store.createStudent(studentData);

    // Return 201 Created status with the created student
    res.status(201).json({
      success: true,
      message: 'Student created successfully',
      data: newStudent
    });

  } catch (error) {
    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: 'Error creating student',
      error: error.message
    });
  }
});

// ====================================================================
// PUT ENDPOINT - UPDATE DATA
// ====================================================================

/**
 * PUT /api/students/:id
 *
 * Update an existing student's information.
 * This demonstrates:
 * - Updating partial or complete data
 * - Validating that the resource exists
 * - Validating the update data
 * - Returning the updated resource
 *
 * Parameters:
 * - id (URL parameter): The student's ID
 *
 * Request body (JSON):
 * {
 *   "name": "Updated Name",
 *   "email": "updated@example.com",
 *   "age": 21,
 *   "grade": "A+"
 * }
 *
 * Response:
 * - Status 200 OK if successful
 * - Status 400 Bad Request if validation fails
 * - Status 404 Not Found if student doesn't exist
 * - Returns the updated student
 *
 * Example:
 * PUT http://localhost:3000/api/students/1
 * Content-Type: application/json
 *
 * {
 *   "grade": "A+",
 *   "age": 21
 * }
 */
router.put('/students/:id', (req, res) => {
  try {
    // Extract the ID from URL parameters
    const { id } = req.params;

    // Validate that ID is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Student ID is required'
      });
    }

    // Validate that ID is a number
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Student ID must be a valid number'
      });
    }

    // Check if the student exists before updating
    if (!store.studentExists(id)) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    // Get the request body with update data
    const updateData = req.body;

    // Check if update data is provided
    if (!updateData || Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'At least one field must be provided to update'
      });
    }

    // Validate the update data (only validate fields that are being updated)
    // This is a partial validation - only check fields that are provided
    const validation = validatePartialData(updateData);

    if (!validation.valid) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed. Please check your input.',
        errors: validation.errors
      });
    }

    // All validation passed, update the student
    const updatedStudent = store.updateStudent(id, updateData);

    // Return 200 OK with the updated student
    res.status(200).json({
      success: true,
      message: 'Student updated successfully',
      data: updatedStudent
    });

  } catch (error) {
    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: 'Error updating student',
      error: error.message
    });
  }
});

// ====================================================================
// DELETE ENDPOINT - REMOVE DATA
// ====================================================================

/**
 * DELETE /api/students/:id
 *
 * Delete a student from the database.
 * This demonstrates:
 * - Removing a resource by ID
 * - Validating that the resource exists
 * - Using 204 No Content for successful deletion
 * - or returning a success message with 200 OK
 *
 * Parameters:
 * - id (URL parameter): The student's ID
 *
 * Response:
 * - Status 204 No Content if successful (no response body)
 * - Status 404 Not Found if student doesn't exist
 *
 * Example:
 * DELETE http://localhost:3000/api/students/1
 */
router.delete('/students/:id', (req, res) => {
  try {
    // Extract the ID from URL parameters
    const { id } = req.params;

    // Validate that ID is provided
    if (!id) {
      return res.status(400).json({
        success: false,
        message: 'Student ID is required'
      });
    }

    // Validate that ID is a number
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Student ID must be a valid number'
      });
    }

    // Check if the student exists before deleting
    if (!store.studentExists(id)) {
      return res.status(404).json({
        success: false,
        message: `Student with ID ${id} not found`
      });
    }

    // Delete the student
    const deleted = store.deleteStudent(id);

    // If deletion was successful (it should be since we checked existence)
    if (deleted) {
      // Option 1: Return 204 No Content (no response body) - RESTful standard
      // res.status(204).send();

      // Option 2: Return 200 OK with success message (more informative)
      return res.status(200).json({
        success: true,
        message: `Student with ID ${id} deleted successfully`
      });
    }

    // This shouldn't happen due to our validation above, but handle it just in case
    return res.status(500).json({
      success: false,
      message: 'Failed to delete student'
    });

  } catch (error) {
    // Handle unexpected errors
    res.status(500).json({
      success: false,
      message: 'Error deleting student',
      error: error.message
    });
  }
});

// ====================================================================
// HELPER FUNCTIONS
// ====================================================================

/**
 * Validate partial student data (for PUT requests)
 * Only validates fields that are actually being updated
 * @param {Object} data - The data to validate
 * @returns {Object} { valid: boolean, errors: Array }
 */
function validatePartialData(data) {
  const errors = [];

  // Only validate fields that are provided
  if (data.name !== undefined && (data.name === '' || data.name.trim() === '')) {
    errors.push('Name cannot be empty');
  }

  if (data.email !== undefined && (data.email === '' || data.email.trim() === '')) {
    errors.push('Email cannot be empty');
  } else if (data.email !== undefined && !isValidEmail(data.email)) {
    errors.push('Email must be a valid email address');
  }

  if (data.age !== undefined && (isNaN(data.age) || data.age < 1 || data.age > 130)) {
    errors.push('Age must be a valid number between 1 and 130');
  }

  if (data.grade !== undefined && (data.grade === '' || data.grade.trim() === '')) {
    errors.push('Grade cannot be empty');
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Helper to validate email format
 * @param {string} email - The email to validate
 * @returns {boolean} true if valid email format
 */
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ====================================================================
// MODULE EXPORTS
// ====================================================================
// Export the router to be used in server.js

module.exports = router;
