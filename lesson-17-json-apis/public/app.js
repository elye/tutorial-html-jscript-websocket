/**
 * public/app.js
 *
 * Frontend JavaScript for testing the REST API
 * Handles all CRUD operations and user interactions
 *
 * Key Features:
 * - Fetch all students
 * - Fetch single student
 * - Create new student
 * - Update existing student
 * - Delete student
 * - Display responses
 * - Error handling
 * - Loading states
 */

// ====================================================================
// CONFIGURATION
// ====================================================================

/**
 * Base URL for the API
 * All requests will be made to this endpoint
 */
const API_BASE_URL = '/api';

/**
 * Endpoint for students resource
 */
const STUDENTS_ENDPOINT = `${API_BASE_URL}/students`;

// ====================================================================
// DOM ELEMENTS - CACHED REFERENCES
// ====================================================================

/**
 * Cache DOM elements to avoid repeated querySelector calls
 * This improves performance and makes the code cleaner
 */

// Buttons
const btnGetAll = document.getElementById('btnGetAll');
const btnGetOne = document.getElementById('btnGetOne');
const btnDelete = document.getElementById('btnDelete');
const btnClearResponse = document.getElementById('btnClearResponse');

// Forms
const formCreate = document.getElementById('formCreate');
const formUpdate = document.getElementById('formUpdate');

// Input fields - GET
const getStudentId = document.getElementById('getStudentId');

// Input fields - CREATE
const studentName = document.getElementById('studentName');
const studentEmail = document.getElementById('studentEmail');
const studentAge = document.getElementById('studentAge');
const studentGrade = document.getElementById('studentGrade');

// Input fields - UPDATE
const updateStudentId = document.getElementById('updateStudentId');
const updateStudentName = document.getElementById('updateStudentName');
const updateStudentEmail = document.getElementById('updateStudentEmail');
const updateStudentAge = document.getElementById('updateStudentAge');
const updateStudentGrade = document.getElementById('updateStudentGrade');

// Input fields - DELETE
const deleteStudentId = document.getElementById('deleteStudentId');

// Display elements
const response = document.getElementById('response');
const responseStatus = document.getElementById('responseStatus');
const responseTime = document.getElementById('responseTime');
const status = document.getElementById('status');
const statusMessage = document.getElementById('statusMessage');

// ====================================================================
// EVENT LISTENERS - SETUP
// ====================================================================

/**
 * Set up event listeners when the page loads
 * This ensures all interactions are handled properly
 */
document.addEventListener('DOMContentLoaded', () => {
  // GET all students
  btnGetAll.addEventListener('click', handleGetAll);

  // GET single student
  btnGetOne.addEventListener('click', handleGetOne);

  // CREATE student
  formCreate.addEventListener('submit', handleCreate);

  // UPDATE student
  formUpdate.addEventListener('submit', handleUpdate);

  // DELETE student
  btnDelete.addEventListener('click', handleDelete);

  // Clear response
  btnClearResponse.addEventListener('click', clearResponse);

  // Allow Enter key to submit individual input fields
  getStudentId.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleGetOne();
  });

  deleteStudentId.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') handleDelete();
  });

  console.log('Event listeners initialized');
});

// ====================================================================
// GET HANDLERS
// ====================================================================

/**
 * Handle GET all students request
 * Fetches all students from the API
 */
async function handleGetAll() {
  try {
    // Show loading state
    setLoading('Fetching all students...');

    // Make API request
    const startTime = performance.now();
    const response = await fetch(STUDENTS_ENDPOINT);
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);

    // Parse response
    const data = await response.json();

    // Display response
    displayResponse(data, response.status, duration);

    // Update status
    if (response.ok) {
      setSuccess(`Successfully retrieved ${data.count || 0} students`);
    } else {
      setError(data.message || 'Failed to retrieve students');
    }

  } catch (error) {
    // Handle network or parsing errors
    setError(`Error: ${error.message}`);
    displayError(error);
  }
}

/**
 * Handle GET single student request
 * Fetches a specific student by ID
 */
async function handleGetOne() {
  try {
    // Validate input
    const id = getStudentId.value.trim();

    if (!id) {
      setError('Please enter a student ID');
      return;
    }

    if (isNaN(id)) {
      setError('Student ID must be a number');
      return;
    }

    // Show loading state
    setLoading(`Fetching student ${id}...`);

    // Make API request
    const startTime = performance.now();
    const response = await fetch(`${STUDENTS_ENDPOINT}/${id}`);
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);

    // Parse response
    const data = await response.json();

    // Display response
    displayResponse(data, response.status, duration);

    // Update status
    if (response.ok) {
      setSuccess(`Successfully retrieved student ${id}`);
    } else if (response.status === 404) {
      setError(`Student ${id} not found`);
    } else {
      setError(data.message || 'Failed to retrieve student');
    }

  } catch (error) {
    // Handle network or parsing errors
    setError(`Error: ${error.message}`);
    displayError(error);
  }
}

// ====================================================================
// POST HANDLER - CREATE
// ====================================================================

/**
 * Handle POST request to create a new student
 * Validates form data before sending to API
 */
async function handleCreate(e) {
  try {
    // Prevent form submission default behavior
    e.preventDefault();

    // Get form values
    const studentData = {
      name: studentName.value.trim(),
      email: studentEmail.value.trim(),
      age: parseInt(studentAge.value),
      grade: studentGrade.value.trim()
    };

    // Validate form data
    if (!studentData.name || !studentData.email || !studentData.age || !studentData.grade) {
      setError('All fields are required');
      return;
    }

    if (studentData.age < 1 || studentData.age > 130) {
      setError('Age must be between 1 and 130');
      return;
    }

    if (!isValidEmail(studentData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Show loading state
    setLoading('Creating student...');

    // Make API request
    const startTime = performance.now();
    const response = await fetch(STUDENTS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(studentData)
    });
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);

    // Parse response
    const data = await response.json();

    // Display response
    displayResponse(data, response.status, duration);

    // Update status
    if (response.ok) {
      setSuccess(`Student created successfully (ID: ${data.data?.id})`);
      // Clear form
      formCreate.reset();
    } else {
      setError(data.message || 'Failed to create student');
    }

  } catch (error) {
    // Handle network or parsing errors
    setError(`Error: ${error.message}`);
    displayError(error);
  }
}

// ====================================================================
// PUT HANDLER - UPDATE
// ====================================================================

/**
 * Handle PUT request to update an existing student
 * Only updates fields that have values
 */
async function handleUpdate(e) {
  try {
    // Prevent form submission default behavior
    e.preventDefault();

    // Get form values
    const id = updateStudentId.value.trim();

    if (!id) {
      setError('Student ID is required');
      return;
    }

    if (isNaN(id)) {
      setError('Student ID must be a number');
      return;
    }

    // Build update object - only include fields that have values
    const updateData = {};

    if (updateStudentName.value.trim()) {
      updateData.name = updateStudentName.value.trim();
    }

    if (updateStudentEmail.value.trim()) {
      updateData.email = updateStudentEmail.value.trim();
    }

    if (updateStudentAge.value) {
      updateData.age = parseInt(updateStudentAge.value);
    }

    if (updateStudentGrade.value.trim()) {
      updateData.grade = updateStudentGrade.value.trim();
    }

    // Check if at least one field is provided for update
    if (Object.keys(updateData).length === 0) {
      setError('Please provide at least one field to update');
      return;
    }

    // Validate email if provided
    if (updateData.email && !isValidEmail(updateData.email)) {
      setError('Please enter a valid email address');
      return;
    }

    // Validate age if provided
    if (updateData.age && (updateData.age < 1 || updateData.age > 130)) {
      setError('Age must be between 1 and 130');
      return;
    }

    // Show loading state
    setLoading(`Updating student ${id}...`);

    // Make API request
    const startTime = performance.now();
    const response = await fetch(`${STUDENTS_ENDPOINT}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(updateData)
    });
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);

    // Parse response
    const data = await response.json();

    // Display response
    displayResponse(data, response.status, duration);

    // Update status
    if (response.ok) {
      setSuccess(`Student ${id} updated successfully`);
      // Clear form
      formUpdate.reset();
    } else if (response.status === 404) {
      setError(`Student ${id} not found`);
    } else {
      setError(data.message || 'Failed to update student');
    }

  } catch (error) {
    // Handle network or parsing errors
    setError(`Error: ${error.message}`);
    displayError(error);
  }
}

// ====================================================================
// DELETE HANDLER
// ====================================================================

/**
 * Handle DELETE request to remove a student
 * Asks for confirmation before deleting
 */
async function handleDelete() {
  try {
    // Get the ID to delete
    const id = deleteStudentId.value.trim();

    if (!id) {
      setError('Please enter a student ID');
      return;
    }

    if (isNaN(id)) {
      setError('Student ID must be a number');
      return;
    }

    // Ask for confirmation
    const confirmed = confirm(`Are you sure you want to delete student ${id}? This action cannot be undone.`);

    if (!confirmed) {
      return;
    }

    // Show loading state
    setLoading(`Deleting student ${id}...`);

    // Make API request
    const startTime = performance.now();
    const response = await fetch(`${STUDENTS_ENDPOINT}/${id}`, {
      method: 'DELETE'
    });
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);

    // Parse response
    const data = await response.json();

    // Display response
    displayResponse(data, response.status, duration);

    // Update status
    if (response.ok) {
      setSuccess(`Student ${id} deleted successfully`);
      // Clear input
      deleteStudentId.value = '';
    } else if (response.status === 404) {
      setError(`Student ${id} not found`);
    } else {
      setError(data.message || 'Failed to delete student');
    }

  } catch (error) {
    // Handle network or parsing errors
    setError(`Error: ${error.message}`);
    displayError(error);
  }
}

// ====================================================================
// DISPLAY FUNCTIONS
// ====================================================================

/**
 * Display the API response to the user
 * Formats JSON and shows status code and timing
 *
 * @param {Object} data - The response data
 * @param {number} statusCode - The HTTP status code
 * @param {number} duration - Request duration in milliseconds
 */
function displayResponse(data, statusCode, duration) {
  try {
    // Format JSON with indentation
    const formatted = JSON.stringify(data, null, 2);
    response.textContent = formatted;

    // Update status code display
    responseStatus.textContent = `Status: ${statusCode}`;
    responseStatus.className = statusCode >= 200 && statusCode < 300 ? 'response-status success' : 'response-status error';

    // Update timing display
    responseTime.textContent = `Time: ${duration} ms`;

    // Scroll to response
    response.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

  } catch (error) {
    console.error('Error displaying response:', error);
    response.textContent = 'Error displaying response';
  }
}

/**
 * Display an error in the response area
 * @param {Error} error - The error object
 */
function displayError(error) {
  response.textContent = `Error: ${error.message}\n\nStack: ${error.stack}`;
  responseStatus.textContent = 'Status: Error';
  responseStatus.className = 'response-status error';
}

/**
 * Clear the response display
 */
function clearResponse() {
  response.textContent = 'Response will appear here...';
  responseStatus.textContent = 'Status: --';
  responseTime.textContent = 'Time: -- ms';
  status.className = 'status-indicator idle';
  status.textContent = 'Not Started';
  statusMessage.textContent = '';
}

// ====================================================================
// STATUS INDICATOR FUNCTIONS
// ====================================================================

/**
 * Set loading status
 * @param {string} message - Message to display
 */
function setLoading(message) {
  status.className = 'status-indicator loading';
  status.textContent = 'Loading...';
  statusMessage.textContent = message;
}

/**
 * Set success status
 * @param {string} message - Message to display
 */
function setSuccess(message) {
  status.className = 'status-indicator success';
  status.textContent = 'Success';
  statusMessage.textContent = message;
}

/**
 * Set error status
 * @param {string} message - Message to display
 */
function setError(message) {
  status.className = 'status-indicator error';
  status.textContent = 'Error';
  statusMessage.textContent = message;
}

// ====================================================================
// VALIDATION FUNCTIONS
// ====================================================================

/**
 * Validate email format
 * Uses a simple regex pattern
 *
 * @param {string} email - Email to validate
 * @returns {boolean} true if valid email format
 */
function isValidEmail(email) {
  // Simple email validation regex
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// ====================================================================
// INITIALIZATION
// ====================================================================

console.log('REST API Client loaded and ready');
console.log(`API Base URL: ${API_BASE_URL}`);
console.log(`Students Endpoint: ${STUDENTS_ENDPOINT}`);
