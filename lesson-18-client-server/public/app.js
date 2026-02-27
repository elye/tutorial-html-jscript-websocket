/**
 * app.js - Frontend Application Logic
 *
 * This is the client-side JavaScript that demonstrates:
 * - Communication with the backend API
 * - DOM manipulation and updates
 * - Event handling and form submission
 * - Async/await for API requests
 * - Error handling and user feedback
 * - Loading states and animations
 *
 * CLIENT-SERVER COMMUNICATION:
 * 1. JavaScript sends HTTP requests to the server
 * 2. Server processes the request and returns JSON
 * 3. JavaScript updates the DOM with the response
 * 4. User sees the changes reflected in real-time
 */

// ============================================================================
// STATE MANAGEMENT
// ============================================================================

const appState = {
    tasks: [],
    filteredTasks: [],
    editingTaskId: null,
    isLoading: false
};

// ============================================================================
// API CONFIGURATION
// ============================================================================

const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Helper function to make API requests
 * All requests to the backend go through this function
 *
 * @param {string} endpoint - The API endpoint (e.g., '/tasks')
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {Object} data - The request body (for POST, PUT)
 * @returns {Promise} The server response as JSON
 */
async function apiRequest(endpoint, method = 'GET', data = null) {
    try {
        const options = {
            method: method,
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        };

        // If there's data to send (POST, PUT), add it to the request body
        if (data) {
            options.body = JSON.stringify(data);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, options);

        // Handle non-JSON responses
        const text = await response.text();
        const responseData = text ? JSON.parse(text) : {};

        // Check if request was successful
        if (!response.ok) {
            throw new Error(responseData.message || `HTTP Error: ${response.status}`);
        }

        return responseData;
    } catch (error) {
        console.error(`API Request Failed: ${endpoint}`, error);
        throw error;
    }
}

// ============================================================================
// INITIALIZATION
// ============================================================================

/**
 * Initialize the application
 * This runs when the page first loads
 */
async function initializeApp() {
    console.log('Initializing application...');

    // Add event listeners
    setupEventListeners();

    // Load initial data from server
    await loadTasks();

    // Update statistics
    await updateStatistics();

    console.log('Application initialized');
}

/**
 * Set up all event listeners
 */
function setupEventListeners() {
    // Form submission - CREATE new task
    document.getElementById('taskForm').addEventListener('submit', handleFormSubmit);

    // Search functionality
    document.getElementById('searchBtn').addEventListener('click', handleSearch);
    document.getElementById('searchInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSearch();
    });

    // Reset search
    document.getElementById('resetBtn').addEventListener('click', resetSearch);

    // Filter by priority
    document.getElementById('priorityFilter').addEventListener('change', handlePriorityFilter);

    // Modal close button
    document.getElementById('closeModalBtn').addEventListener('click', closeEditModal);
    document.getElementById('cancelEditBtn').addEventListener('click', closeEditModal);

    // Edit form submission
    document.getElementById('editForm').addEventListener('submit', handleEditSubmit);

    // Close modal when clicking outside
    document.getElementById('editModal').addEventListener('click', (e) => {
        if (e.target.id === 'editModal') closeEditModal();
    });
}

// ============================================================================
// READ OPERATIONS
// ============================================================================

/**
 * Fetch all tasks from the server
 * This demonstrates a GET request to retrieve data
 */
async function loadTasks() {
    try {
        showLoading(true);

        // Step 1: Send GET request to /api/tasks
        const response = await apiRequest('/tasks');

        // Step 2: Store the response data in application state
        appState.tasks = response.data || [];
        appState.filteredTasks = [...appState.tasks];

        // Step 3: Update the DOM to display the tasks
        renderTasks(appState.filteredTasks);

        console.log(`Loaded ${appState.tasks.length} tasks from server`);
    } catch (error) {
        showAlert('Error loading tasks: ' + error.message, 'error');
        console.error('Error loading tasks:', error);
    } finally {
        showLoading(false);
    }
}

/**
 * Render tasks to the DOM
 * This demonstrates DOM manipulation with the data from the server
 *
 * @param {Array} tasks - Array of task objects to render
 */
function renderTasks(tasks = appState.filteredTasks) {
    const container = document.getElementById('tasksContainer');

    // Clear existing tasks
    container.innerHTML = '';

    // If no tasks, show empty state
    if (tasks.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📭</div>
                <p class="empty-state-text">No tasks yet. Create one to get started!</p>
            </div>
        `;
        return;
    }

    // Create a card for each task
    tasks.forEach(task => {
        const taskCard = createTaskElement(task);
        container.appendChild(taskCard);
    });
}

/**
 * Create a DOM element for a single task
 *
 * @param {Object} task - Task data object
 * @returns {HTMLElement} The task card element
 */
function createTaskElement(task) {
    const taskDiv = document.createElement('div');
    taskDiv.className = `task-card ${task.completed ? 'completed' : ''}`;
    taskDiv.id = `task-${task.id}`;
    taskDiv.setAttribute('data-task-id', task.id);

    // Format the creation date
    const createdDate = new Date(task.createdAt).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric'
    });

    // Create task status badge
    const statusBadge = task.completed
        ? '<span class="task-status completed">✓ Completed</span>'
        : '<span class="task-status pending">⏱ Pending</span>';

    // Build the task HTML
    taskDiv.innerHTML = `
        <div class="task-header">
            <div class="task-info">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                ${task.description ? `<p class="task-description">${escapeHtml(task.description)}</p>` : ''}
                <div class="task-meta">
                    <span class="priority-badge ${task.priority.toLowerCase()}">${task.priority}</span>
                    <span class="task-date">Created: ${createdDate}</span>
                    ${statusBadge}
                </div>
            </div>
            <div class="task-actions">
                <button
                    class="task-action-btn edit"
                    onclick="openEditModal(${task.id})"
                    title="Edit task"
                    aria-label="Edit task"
                >
                    ✏️ Edit
                </button>
                <button
                    class="task-action-btn complete"
                    onclick="toggleTaskCompletion(${task.id}, ${!task.completed})"
                    title="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}"
                    aria-label="${task.completed ? 'Mark as incomplete' : 'Mark as complete'}"
                >
                    ${task.completed ? '↩️ Undo' : '✓ Complete'}
                </button>
                <button
                    class="task-action-btn delete"
                    onclick="deleteTask(${task.id})"
                    title="Delete task"
                    aria-label="Delete task"
                >
                    🗑️ Delete
                </button>
            </div>
        </div>
    `;

    return taskDiv;
}

/**
 * Update statistics displayed in the header
 */
async function updateStatistics() {
    try {
        const response = await apiRequest('/statistics');
        const stats = response.data;

        document.getElementById('statTotal').textContent = stats.total;
        document.getElementById('statCompleted').textContent = stats.completed;
        document.getElementById('statPending').textContent = stats.pending;
        document.getElementById('statHighPriority').textContent = stats.highPriority;
    } catch (error) {
        console.error('Error updating statistics:', error);
    }
}

// ============================================================================
// CREATE OPERATIONS
// ============================================================================

/**
 * Handle form submission to create a new task
 * This demonstrates a POST request to send data to the server
 */
async function handleFormSubmit(e) {
    e.preventDefault();

    // Get form values
    const title = document.getElementById('taskTitle').value.trim();
    const description = document.getElementById('taskDescription').value.trim();
    const priority = document.getElementById('taskPriority').value;

    // Validate form
    if (!title) {
        showAlert('Task title is required', 'error');
        return;
    }

    try {
        showLoading(true);

        // Step 1: Send POST request to /api/tasks with the form data
        const response = await apiRequest('/tasks', 'POST', {
            title: title,
            description: description,
            priority: priority
        });

        // Step 2: Check if creation was successful
        if (!response.success) {
            throw new Error(response.message);
        }

        // Step 3: Add the new task to our local state
        const newTask = response.data;
        appState.tasks.push(newTask);
        appState.filteredTasks = [...appState.tasks];

        // Step 4: Update the DOM
        renderTasks(appState.filteredTasks);

        // Step 5: Clear the form
        document.getElementById('taskForm').reset();

        // Step 6: Show success message
        showAlert(`Task "${title}" created successfully!`, 'success');

        // Update statistics
        await updateStatistics();

        console.log('Task created:', newTask);
    } catch (error) {
        showAlert('Error creating task: ' + error.message, 'error');
        console.error('Error creating task:', error);
    } finally {
        showLoading(false);
    }
}

// ============================================================================
// UPDATE OPERATIONS
// ============================================================================

/**
 * Open the edit modal for a specific task
 *
 * @param {number} taskId - The ID of the task to edit
 */
function openEditModal(taskId) {
    const task = appState.tasks.find(t => t.id === taskId);

    if (!task) {
        showAlert('Task not found', 'error');
        return;
    }

    // Populate modal form with task data
    appState.editingTaskId = taskId;
    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskDescription').value = task.description;
    document.getElementById('editTaskPriority').value = task.priority;
    document.getElementById('editTaskCompleted').checked = task.completed;

    // Show the modal
    document.getElementById('editModal').classList.remove('hidden');
}

/**
 * Close the edit modal
 */
function closeEditModal() {
    document.getElementById('editModal').classList.add('hidden');
    appState.editingTaskId = null;
    document.getElementById('editForm').reset();
}

/**
 * Handle edit form submission
 * This demonstrates a PUT request to update data on the server
 */
async function handleEditSubmit(e) {
    e.preventDefault();

    const taskId = appState.editingTaskId;

    if (!taskId) {
        showAlert('No task selected for editing', 'error');
        return;
    }

    // Get updated values from form
    const title = document.getElementById('editTaskTitle').value.trim();
    const description = document.getElementById('editTaskDescription').value.trim();
    const priority = document.getElementById('editTaskPriority').value;
    const completed = document.getElementById('editTaskCompleted').checked;

    if (!title) {
        showAlert('Task title is required', 'error');
        return;
    }

    try {
        showLoading(true);

        // Step 1: Send PUT request to /api/tasks/:id with updated data
        const response = await apiRequest(`/tasks/${taskId}`, 'PUT', {
            title: title,
            description: description,
            priority: priority,
            completed: completed
        });

        // Step 2: Check if update was successful
        if (!response.success) {
            throw new Error(response.message);
        }

        // Step 3: Update the task in our local state
        const updatedTask = response.data;
        const taskIndex = appState.tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            appState.tasks[taskIndex] = updatedTask;
            appState.filteredTasks = appState.filteredTasks.map(t =>
                t.id === taskId ? updatedTask : t
            );
        }

        // Step 4: Update the DOM
        renderTasks(appState.filteredTasks);

        // Step 5: Close the modal
        closeEditModal();

        // Step 6: Show success message
        showAlert('Task updated successfully!', 'success');

        // Update statistics
        await updateStatistics();

        console.log('Task updated:', updatedTask);
    } catch (error) {
        showAlert('Error updating task: ' + error.message, 'error');
        console.error('Error updating task:', error);
    } finally {
        showLoading(false);
    }
}

/**
 * Toggle task completion status
 * This demonstrates a PUT request to update a specific field
 *
 * @param {number} taskId - The ID of the task
 * @param {boolean} completed - The new completion status
 */
async function toggleTaskCompletion(taskId, completed) {
    try {
        showLoading(true);

        // Send PUT request to update only the completion status
        const response = await apiRequest(`/tasks/${taskId}`, 'PUT', {
            completed: completed
        });

        if (!response.success) {
            throw new Error(response.message);
        }

        // Update local state
        const updatedTask = response.data;
        const taskIndex = appState.tasks.findIndex(t => t.id === taskId);
        if (taskIndex !== -1) {
            appState.tasks[taskIndex] = updatedTask;
            appState.filteredTasks = appState.filteredTasks.map(t =>
                t.id === taskId ? updatedTask : t
            );
        }

        // Update DOM
        renderTasks(appState.filteredTasks);

        // Update statistics
        await updateStatistics();

        const status = completed ? 'completed' : 'incomplete';
        showAlert(`Task marked as ${status}`, 'success');

        console.log('Task completion updated:', updatedTask);
    } catch (error) {
        showAlert('Error updating task: ' + error.message, 'error');
        console.error('Error updating task:', error);
    } finally {
        showLoading(false);
    }
}

// ============================================================================
// DELETE OPERATIONS
// ============================================================================

/**
 * Delete a task
 * This demonstrates a DELETE request to remove data from the server
 *
 * @param {number} taskId - The ID of the task to delete
 */
async function deleteTask(taskId) {
    // Confirm deletion with user
    if (!confirm('Are you sure you want to delete this task?')) {
        return;
    }

    try {
        showLoading(true);

        // Step 1: Send DELETE request to /api/tasks/:id
        const response = await apiRequest(`/tasks/${taskId}`, 'DELETE');

        // Step 2: Check if deletion was successful
        if (!response.success) {
            throw new Error(response.message);
        }

        // Step 3: Remove the task from our local state
        appState.tasks = appState.tasks.filter(t => t.id !== taskId);
        appState.filteredTasks = appState.filteredTasks.filter(t => t.id !== taskId);

        // Step 4: Update the DOM
        renderTasks(appState.filteredTasks);

        // Step 5: Show success message
        showAlert('Task deleted successfully', 'success');

        // Update statistics
        await updateStatistics();

        console.log('Task deleted:', taskId);
    } catch (error) {
        showAlert('Error deleting task: ' + error.message, 'error');
        console.error('Error deleting task:', error);
    } finally {
        showLoading(false);
    }
}

// ============================================================================
// SEARCH AND FILTER OPERATIONS
// ============================================================================

/**
 * Handle search functionality
 */
async function handleSearch() {
    const searchTerm = document.getElementById('searchInput').value.trim();

    if (!searchTerm) {
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
        return;
    }

    try {
        showLoading(true);

        // Send search request to server
        const response = await apiRequest(`/search?q=${encodeURIComponent(searchTerm)}`);

        if (!response.success) {
            throw new Error(response.message);
        }

        // Update filtered tasks
        appState.filteredTasks = response.data;

        // Render the filtered results
        renderTasks(appState.filteredTasks);

        showAlert(`Found ${response.count} task(s)`, 'success');
        console.log('Search results:', appState.filteredTasks);
    } catch (error) {
        showAlert('Error searching tasks: ' + error.message, 'error');
        console.error('Error searching tasks:', error);
    } finally {
        showLoading(false);
    }
}

/**
 * Reset search to show all tasks
 */
function resetSearch() {
    document.getElementById('searchInput').value = '';
    document.getElementById('priorityFilter').value = '';
    appState.filteredTasks = [...appState.tasks];
    renderTasks(appState.filteredTasks);
    showAlert('Search reset', 'success');
}

/**
 * Handle priority filter
 */
async function handlePriorityFilter(e) {
    const priority = e.target.value;

    if (!priority) {
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
        return;
    }

    try {
        showLoading(true);

        // Send filter request to server
        const response = await apiRequest(`/filter/priority/${priority}`);

        if (!response.success) {
            throw new Error(response.message);
        }

        // Update filtered tasks
        appState.filteredTasks = response.data;

        // Render the filtered results
        renderTasks(appState.filteredTasks);

        showAlert(`Filtered by ${priority} priority`, 'success');
    } catch (error) {
        showAlert('Error filtering tasks: ' + error.message, 'error');
        console.error('Error filtering tasks:', error);
    } finally {
        showLoading(false);
    }
}

// ============================================================================
// UI HELPER FUNCTIONS
// ============================================================================

/**
 * Show or hide the loading indicator
 *
 * @param {boolean} show - Whether to show the loading indicator
 */
function showLoading(show) {
    const indicator = document.getElementById('loadingIndicator');
    if (show) {
        indicator.classList.remove('hidden');
        appState.isLoading = true;
    } else {
        indicator.classList.add('hidden');
        appState.isLoading = false;
    }
}

/**
 * Display an alert message to the user
 *
 * @param {string} message - The message to display
 * @param {string} type - The alert type: 'success', 'error', 'warning'
 */
function showAlert(message, type = 'success') {
    const container = document.getElementById('alertContainer');

    const alertDiv = document.createElement('div');
    alertDiv.className = `alert ${type}`;

    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠'
    };

    alertDiv.innerHTML = `
        <span class="alert-icon">${icons[type]}</span>
        <span class="alert-message">${message}</span>
        <button class="alert-close" onclick="this.parentElement.remove()">✕</button>
    `;

    container.appendChild(alertDiv);

    // Auto-remove alert after 5 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 5000);
}

/**
 * Escape HTML special characters to prevent XSS attacks
 *
 * @param {string} text - The text to escape
 * @returns {string} The escaped text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================================
// APPLICATION START
// ============================================================================

/**
 * Start the application when the page loads
 */
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Content Loaded');
    initializeApp();
});

/**
 * Handle page visibility changes
 * Reload data when user returns to the page
 */
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
        console.log('Page is now visible, refreshing data...');
        loadTasks();
        updateStatistics();
    }
});
