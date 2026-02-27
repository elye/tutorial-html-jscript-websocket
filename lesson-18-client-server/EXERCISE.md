# Lesson 18: Exercises - Client-Server Communication

Practice building full-stack applications with these progressively challenging exercises. Each exercise includes starter code, requirements, and complete working solutions.

---

## Exercise 1: Connect Frontend to Simple GET Endpoint

**Difficulty: Easy**
**Estimated Time: 15-20 minutes**

### Objectives
- Understand how to fetch data from a backend API
- Use async/await with the Fetch API
- Handle API responses

### Requirements

1. Create a simple function that fetches all tasks from `/api/tasks`
2. Log the response to the console
3. Display the results on the page
4. Handle any errors gracefully

### Starter Code

```javascript
// In public/app.js

// TODO: Create a function to fetch tasks from the backend
async function loadTasks() {
    // 1. Make a GET request to /api/tasks
    // 2. Wait for the response
    // 3. Parse the response as JSON
    // 4. Log the tasks to console
    // 5. Handle any errors
}

// TODO: Call this function when the page loads
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});
```

### Solution

```javascript
// Complete solution for app.js

async function loadTasks() {
    try {
        // Make GET request to the server
        const response = await fetch('http://localhost:3000/api/tasks');

        // Check if response was successful
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse the JSON response
        const data = await response.json();

        // Log the results
        console.log('Tasks loaded:', data);

        // Display the count
        console.log(`Total tasks: ${data.data.length}`);

    } catch (error) {
        // Handle any errors
        console.error('Error loading tasks:', error);
    }
}

// Call when page loads
document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});
```

### Testing

1. Start the server: `npm start`
2. Open browser console (F12)
3. Navigate to `http://localhost:3000`
4. In console, you should see:
   ```
   Tasks loaded: {success: true, data: Array(3), ...}
   Total tasks: 3
   ```

### What You Learned
- Making GET requests with Fetch API
- Using async/await syntax
- Parsing JSON responses
- Error handling with try-catch

---

## Exercise 2: Display Data in Table/List

**Difficulty: Easy**
**Estimated Time: 20-25 minutes**

### Objectives
- Take API response data
- Create DOM elements for each item
- Display list on the page

### Requirements

1. Load tasks from `/api/tasks`
2. For each task, create and display:
   - Task title (bold)
   - Task description
   - Priority (with color coding)
3. Display in a list format
4. Show "No tasks" message if list is empty

### Starter Code

```javascript
// In public/app.js

async function loadTasks() {
    try {
        const response = await fetch('http://localhost:3000/api/tasks');
        const data = await response.json();

        // TODO: Call function to render tasks
        renderTasks(data.data);

    } catch (error) {
        console.error('Error loading tasks:', error);
    }
}

function renderTasks(tasks) {
    // TODO: Get the container element
    // TODO: Clear any existing content
    // TODO: Check if tasks array is empty
    // TODO: If empty, show "No tasks" message
    // TODO: If not empty, loop through tasks and create elements
    // TODO: For each task:
    //   - Create a div with class "task-card"
    //   - Add title (h3)
    //   - Add description (p)
    //   - Add priority (span with dynamic color)
    //   - Append to container
}

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});
```

### Solution

```javascript
async function loadTasks() {
    try {
        const response = await fetch('http://localhost:3000/api/tasks');
        const data = await response.json();

        renderTasks(data.data);

    } catch (error) {
        console.error('Error:', error);
    }
}

function renderTasks(tasks) {
    // Get the container
    const container = document.getElementById('tasksContainer');

    // Clear existing content
    container.innerHTML = '';

    // Check if empty
    if (tasks.length === 0) {
        container.innerHTML = '<p class="empty-message">No tasks yet</p>';
        return;
    }

    // Create a card for each task
    tasks.forEach(task => {
        // Create main div
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-card';

        // Determine priority color
        let priorityColor = 'gray';
        if (task.priority === 'High') priorityColor = 'red';
        if (task.priority === 'Medium') priorityColor = 'orange';
        if (task.priority === 'Low') priorityColor = 'green';

        // Build HTML content
        taskDiv.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <span style="color: ${priorityColor}; font-weight: bold;">
                ${task.priority}
            </span>
        `;

        // Add to container
        container.appendChild(taskDiv);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
});
```

### Testing

1. Start server: `npm start`
2. Open `http://localhost:3000`
3. You should see all 3 tasks displayed with:
   - Titles in bold
   - Descriptions
   - Color-coded priority levels

### What You Learned
- DOM manipulation (createElement, appendChild)
- Looping through arrays
- Conditional rendering
- Building dynamic HTML

---

## Exercise 3: Add Item Creation with POST

**Difficulty: Medium**
**Estimated Time: 30-40 minutes**

### Objectives
- Create a form for new items
- Send data to backend with POST
- Handle server response
- Update page without reload

### Requirements

1. Create a form with:
   - Title input (required)
   - Description input (optional)
   - Priority dropdown (Low/Medium/High)
   - Submit button

2. Handle form submission:
   - Get form values
   - Validate title is not empty
   - Send POST request to `/api/tasks`
   - Add new task to page
   - Clear the form
   - Show success/error message

3. Prevent page reload on submit

### Starter Code

```javascript
// In public/app.js

function setupForm() {
    // TODO: Get the form element
    // TODO: Add submit event listener
    // TODO: In handler:
    //   - Prevent default form behavior
    //   - Get input values
    //   - Validate title
    //   - Send POST request
    //   - Handle response
}

async function createTask(taskData) {
    // TODO: Send POST request to /api/tasks
    // TODO: Include taskData in request body
    // TODO: Return the response
}

function showMessage(message, isSuccess) {
    // TODO: Create and show alert
    // TODO: Auto-remove after 5 seconds
}

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupForm();
});
```

### Solution

```javascript
function setupForm() {
    const form = document.getElementById('taskForm');

    form.addEventListener('submit', async (e) => {
        e.preventDefault();  // Don't reload page

        // Get form values
        const title = document.getElementById('taskTitle').value.trim();
        const description = document.getElementById('taskDescription').value.trim();
        const priority = document.getElementById('taskPriority').value;

        // Validate
        if (!title) {
            showMessage('Title is required', false);
            return;
        }

        try {
            // Send to server
            const response = await createTask({
                title: title,
                description: description,
                priority: priority
            });

            if (response.success) {
                // Add to page
                const newTask = response.data;
                appState.tasks.push(newTask);
                renderTasks(appState.tasks);

                // Clear form
                form.reset();

                // Show success
                showMessage(`"${title}" created!`, true);
            }
        } catch (error) {
            showMessage('Error creating task', false);
            console.error('Error:', error);
        }
    });
}

async function createTask(taskData) {
    const response = await fetch('http://localhost:3000/api/tasks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Failed to create task');
    }

    return data;
}

function showMessage(message, isSuccess) {
    // Create alert element
    const alert = document.createElement('div');
    alert.className = isSuccess ? 'alert-success' : 'alert-error';
    alert.textContent = message;

    // Style it
    alert.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${isSuccess ? 'green' : 'red'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
    `;

    // Add to page
    document.body.appendChild(alert);

    // Remove after 5 seconds
    setTimeout(() => alert.remove(), 5000);
}

const appState = { tasks: [] };

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupForm();
});
```

### Testing

1. Start server: `npm start`
2. Open `http://localhost:3000`
3. Fill out the form with:
   - Title: "My New Task"
   - Description: "Testing"
   - Priority: "High"
4. Click "Add Task"
5. You should see:
   - Success message appears
   - New task appears in the list
   - Form clears
   - Next reload shows the task (it's saved in memory)

### What You Learned
- Form event handling
- Form validation
- POST requests with JSON body
- Updating page after server response
- User feedback messages

---

## Exercise 4: Add Edit Functionality with PUT

**Difficulty: Medium-Hard**
**Estimated Time: 40-50 minutes**

### Objectives
- Create edit modal/form
- Send update requests with PUT
- Update page after changes

### Requirements

1. Add edit button to each task
2. On edit click:
   - Show modal with current task data
   - Pre-fill form with existing values
3. On save:
   - Send PUT request to `/api/tasks/:id`
   - Update task in your local list
   - Re-render the page
   - Close modal
   - Show success message

### Starter Code

```javascript
// In public/app.js

function setupEditModal() {
    // TODO: Get modal elements
    // TODO: Add close button handler
    // TODO: Add save button handler
}

function openEditModal(taskId) {
    // TODO: Find task by ID
    // TODO: Get modal form inputs
    // TODO: Fill with current task data
    // TODO: Store taskId for later
    // TODO: Show modal
}

function closeEditModal() {
    // TODO: Hide modal
    // TODO: Clear form
}

async function saveTaskEdit(taskId, updates) {
    // TODO: Send PUT request to /api/tasks/:id
    // TODO: Return response
}

// Add a function to create edit button for each task
// In renderTasks():
//   - Add edit button with onclick="openEditModal(task.id)"
```

### Solution

```javascript
// Modify renderTasks to include edit button
function renderTasks(tasks) {
    const container = document.getElementById('tasksContainer');
    container.innerHTML = '';

    if (tasks.length === 0) {
        container.innerHTML = '<p>No tasks</p>';
        return;
    }

    tasks.forEach(task => {
        const taskDiv = document.createElement('div');
        taskDiv.className = 'task-card';

        taskDiv.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <span style="color: red;">${task.priority}</span>
            <button onclick="openEditModal(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        container.appendChild(taskDiv);
    });
}

function setupEditModal() {
    const closeBtn = document.getElementById('closeModalBtn');
    const saveBtn = document.getElementById('editForm');

    closeBtn.addEventListener('click', closeEditModal);

    saveBtn.addEventListener('submit', async (e) => {
        e.preventDefault();

        const taskId = appState.editingTaskId;
        const title = document.getElementById('editTaskTitle').value;
        const description = document.getElementById('editTaskDescription').value;
        const priority = document.getElementById('editTaskPriority').value;
        const completed = document.getElementById('editTaskCompleted').checked;

        try {
            const response = await saveTaskEdit(taskId, {
                title: title,
                description: description,
                priority: priority,
                completed: completed
            });

            if (response.success) {
                // Update local state
                const index = appState.tasks.findIndex(t => t.id === taskId);
                appState.tasks[index] = response.data;

                // Update page
                renderTasks(appState.tasks);

                // Close modal
                closeEditModal();

                // Show message
                showMessage('Task updated!', true);
            }
        } catch (error) {
            showMessage('Error updating task', false);
        }
    });
}

function openEditModal(taskId) {
    const task = appState.tasks.find(t => t.id === taskId);

    if (!task) {
        showMessage('Task not found', false);
        return;
    }

    // Fill form with current values
    document.getElementById('editTaskTitle').value = task.title;
    document.getElementById('editTaskDescription').value = task.description;
    document.getElementById('editTaskPriority').value = task.priority;
    document.getElementById('editTaskCompleted').checked = task.completed;

    // Store ID for saving
    appState.editingTaskId = taskId;

    // Show modal
    document.getElementById('editModal').style.display = 'block';
}

function closeEditModal() {
    document.getElementById('editModal').style.display = 'none';
    document.getElementById('editForm').reset();
    appState.editingTaskId = null;
}

async function saveTaskEdit(taskId, updates) {
    const response = await fetch(
        `http://localhost:3000/api/tasks/${taskId}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(updates)
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.error || 'Failed to update task');
    }

    return data;
}

const appState = {
    tasks: [],
    editingTaskId: null
};

document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    setupForm();
    setupEditModal();
});
```

### Testing

1. Add a task first
2. Click edit button on a task
3. Modal opens with current values
4. Change title to "Updated Task"
5. Click save
6. Task should update on the page
7. Refresh page - changes persist

### What You Learned
- Modal management (open/close)
- PUT requests for updates
- Updating local state from server response
- Form pre-population

---

## Exercise 5: Build Complete CRUD Application from Scratch

**Difficulty: Hard**
**Estimated Time: 120 minutes**

### Objectives
- Build a complete application from scratch
- Understand all pieces working together
- Practice all CRUD operations

### Requirements

Build a complete task management application with:

1. **Read (GET)**
   - Load all tasks on page load
   - Display in a nice format
   - Show statistics (total, completed, pending)

2. **Create (POST)**
   - Form to add new tasks
   - Validation
   - Success/error messages

3. **Update (PUT)**
   - Edit existing tasks
   - Mark tasks complete/incomplete
   - Update DOM without reload

4. **Delete (DELETE)**
   - Delete tasks with confirmation
   - Remove from DOM
   - Success message

5. **Search & Filter**
   - Search by title
   - Filter by priority
   - Show count of results

6. **User Feedback**
   - Loading indicators
   - Success/error messages
   - Empty state message

### Full Solution

Here's a complete, minimal implementation:

```html
<!-- public/index.html -->
<!DOCTYPE html>
<html>
<head>
    <title>Task Manager</title>
    <style>
        body {
            font-family: Arial;
            max-width: 800px;
            margin: 0 auto;
            padding: 20px;
        }

        .task-card {
            border: 1px solid #ddd;
            padding: 15px;
            margin: 10px 0;
            border-radius: 5px;
        }

        .form-group {
            margin: 10px 0;
        }

        button {
            padding: 8px 15px;
            margin-right: 5px;
            cursor: pointer;
        }

        .alert {
            padding: 10px;
            margin: 10px 0;
            border-radius: 3px;
        }

        .alert-success {
            background: #d4edda;
            color: #155724;
        }

        .alert-error {
            background: #f8d7da;
            color: #721c24;
        }
    </style>
</head>
<body>
    <h1>Task Manager</h1>

    <div>
        <p>Total: <span id="statTotal">0</span> |
        Completed: <span id="statCompleted">0</span> |
        Pending: <span id="statPending">0</span></p>
    </div>

    <form id="taskForm">
        <div class="form-group">
            <input type="text" id="taskTitle" placeholder="Task title" required>
        </div>
        <div class="form-group">
            <textarea id="taskDescription" placeholder="Description"></textarea>
        </div>
        <div class="form-group">
            <select id="taskPriority">
                <option value="Low">Low</option>
                <option value="Medium" selected>Medium</option>
                <option value="High">High</option>
            </select>
        </div>
        <button type="submit">Add Task</button>
    </form>

    <div id="alertContainer"></div>
    <div id="tasksContainer"></div>

    <script src="app.js"></script>
</body>
</html>
```

```javascript
// public/app.js

const API_BASE_URL = 'http://localhost:3000/api';
const appState = {
    tasks: [],
    filteredTasks: []
};

// ===== INITIALIZATION =====

async function init() {
    document.getElementById('taskForm').addEventListener('submit', createTask);
    await loadTasks();
    updateStats();
}

// ===== READ =====

async function loadTasks() {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks`);
        const data = await response.json();
        appState.tasks = data.data;
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
    } catch (error) {
        showAlert('Error loading tasks', 'error');
    }
}

function renderTasks(tasks) {
    const container = document.getElementById('tasksContainer');
    container.innerHTML = '';

    if (tasks.length === 0) {
        container.innerHTML = '<p>No tasks</p>';
        return;
    }

    tasks.forEach(task => {
        const div = document.createElement('div');
        div.className = 'task-card';
        div.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description}</p>
            <p>Priority: <strong>${task.priority}</strong></p>
            <p>Status: ${task.completed ? '✓ Completed' : 'Pending'}</p>
            <button onclick="completeTask(${task.id}, ${!task.completed})">
                ${task.completed ? 'Undo' : 'Complete'}
            </button>
            <button onclick="editTask(${task.id})">Edit</button>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;
        container.appendChild(div);
    });
}

// ===== CREATE =====

async function createTask(e) {
    e.preventDefault();

    const title = document.getElementById('taskTitle').value;
    const description = document.getElementById('taskDescription').value;
    const priority = document.getElementById('taskPriority').value;

    if (!title) {
        showAlert('Title required', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/tasks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title, description, priority })
        });

        const data = await response.json();

        appState.tasks.push(data.data);
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
        document.getElementById('taskForm').reset();
        showAlert('Task created!', 'success');
        updateStats();
    } catch (error) {
        showAlert('Error creating task', 'error');
    }
}

// ===== UPDATE =====

async function completeTask(id, completed) {
    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ completed })
        });

        const data = await response.json();
        const index = appState.tasks.findIndex(t => t.id === id);
        appState.tasks[index] = data.data;
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
        updateStats();
    } catch (error) {
        showAlert('Error updating task', 'error');
    }
}

async function editTask(id) {
    const task = appState.tasks.find(t => t.id === id);
    const title = prompt('Edit title:', task.title);

    if (title === null) return;

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ title })
        });

        const data = await response.json();
        const index = appState.tasks.findIndex(t => t.id === id);
        appState.tasks[index] = data.data;
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
        showAlert('Task updated!', 'success');
    } catch (error) {
        showAlert('Error updating task', 'error');
    }
}

// ===== DELETE =====

async function deleteTask(id) {
    if (!confirm('Delete this task?')) return;

    try {
        const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
            method: 'DELETE'
        });

        const data = await response.json();
        appState.tasks = appState.tasks.filter(t => t.id !== id);
        appState.filteredTasks = [...appState.tasks];
        renderTasks(appState.filteredTasks);
        showAlert('Task deleted!', 'success');
        updateStats();
    } catch (error) {
        showAlert('Error deleting task', 'error');
    }
}

// ===== UTILITIES =====

function updateStats() {
    const total = appState.tasks.length;
    const completed = appState.tasks.filter(t => t.completed).length;
    const pending = total - completed;

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statCompleted').textContent = completed;
    document.getElementById('statPending').textContent = pending;
}

function showAlert(message, type) {
    const container = document.getElementById('alertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${type}`;
    alert.textContent = message;
    container.appendChild(alert);

    setTimeout(() => alert.remove(), 3000);
}

// ===== START =====

document.addEventListener('DOMContentLoaded', init);
```

### Testing

1. Start server: `npm start`
2. Open `http://localhost:3000`
3. Complete workflow:
   - Load page (should show initial tasks)
   - Create new task
   - Edit task title via prompt
   - Mark task complete/incomplete
   - Delete task
   - Watch statistics update

### What You Learned
- Complete CRUD cycle
- How all parts work together
- Error handling throughout
- State synchronization
- User feedback

---

## Summary

These exercises progress from simple to complex:

1. **Exercise 1**: Basic fetching and parsing
2. **Exercise 2**: Displaying dynamic data
3. **Exercise 3**: Sending data to server
4. **Exercise 4**: Updating existing data
5. **Exercise 5**: Putting it all together

By completing all exercises, you've mastered:
- Client-server communication
- All HTTP methods (GET, POST, PUT, DELETE)
- Async/await patterns
- DOM manipulation
- State management
- Error handling
- User feedback

Congratulations! You're now ready to build real full-stack applications! 🎉

---

## Challenge Extensions

Want to go further? Try these:

1. **Add Categories**
   - Add category field to tasks
   - Filter by category
   - Show categories in sidebar

2. **Add Due Dates**
   - Add date picker to form
   - Sort by due date
   - Mark overdue in red

3. **Add Persistence**
   - Save tasks to LocalStorage
   - Sync with server on startup
   - Handle offline mode

4. **Add Users**
   - Implement login
   - Store tasks per user
   - Show user info in header

5. **Deploy**
   - Push to Heroku
   - Connect to real database
   - Share with friends!

Good luck! 🚀
