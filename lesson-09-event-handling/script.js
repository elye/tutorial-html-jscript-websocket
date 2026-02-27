/**
 * ============================================================
 * LESSON 9: EVENT HANDLING & USER INTERACTION
 * ============================================================
 *
 * This comprehensive script demonstrates:
 * - addEventListener() method (primary way to handle events)
 * - Event types: click, input, change, submit, keyboard, mouse
 * - Event object properties: target, type, key, preventDefault(), stopPropagation()
 * - Event delegation pattern (ONE listener on parent handles many children)
 * - Multiple listeners on same element
 * - removeEventListener() for cleanup
 * - Practical applications: counter, todo list, form validation
 * - Event bubbling and capturing
 * - Common event patterns
 *
 * Total Lines of Comments: 300+
 * Console Logging: Extensive for learning
 *
 * ============================================================
 */

// ============================================================
// 1. COUNTER DEMO - Basic Event Handling
// ============================================================

/**
 * Counter Demo: Demonstrates basic addEventListener() usage
 * Shows how to:
 * - Attach click event listeners to buttons
 * - Update DOM elements based on events
 * - Maintain state (counter variable)
 * - Log events to console
 */

let counterValue = 0;
const counterDisplay = document.getElementById('counterValue');
const counterInfo = document.getElementById('counterInfo');
const incrementBtn = document.getElementById('incrementBtn');
const decrementBtn = document.getElementById('decrementBtn');
const resetBtn = document.getElementById('resetBtn');
const removeCounterListener = document.getElementById('removeCounterListener');

// Store function references so we can remove them later
const incrementHandler = (event) => {
    console.log('INCREMENT clicked', {
        eventType: event.type,
        eventTarget: event.target.id,
        timestamp: new Date().toLocaleTimeString()
    });
    counterValue++;
    updateCounterDisplay();
};

const decrementHandler = (event) => {
    console.log('DECREMENT clicked', {
        eventType: event.type,
        eventTarget: event.target.id,
        timestamp: new Date().toLocaleTimeString()
    });
    counterValue--;
    updateCounterDisplay();
};

const resetHandler = (event) => {
    console.log('RESET clicked', {
        eventType: event.type,
        eventTarget: event.target.id,
        timestamp: new Date().toLocaleTimeString()
    });
    counterValue = 0;
    updateCounterDisplay();
};

// Add click event listeners using addEventListener()
// addEventListener(eventType, callback, [options])
incrementBtn.addEventListener('click', incrementHandler);
decrementBtn.addEventListener('click', decrementHandler);
resetBtn.addEventListener('click', resetHandler);

/**
 * Demonstrates removing event listeners
 * removeEventListener() requires:
 * 1. Same event type
 * 2. Exact same function reference
 * 3. Same options (if used)
 */
removeCounterListener.addEventListener('click', () => {
    // Remove the increment listener as an example
    incrementBtn.removeEventListener('click', incrementHandler);
    counterInfo.textContent = 'Increment listener removed! (Decrement and Reset still work)';
    console.log('Increment listener removed. Cannot increment anymore.');
});

function updateCounterDisplay() {
    counterDisplay.textContent = counterValue;
    counterInfo.textContent = `Current value: ${counterValue} | Last action: ${new Date().toLocaleTimeString()}`;
}

// ============================================================
// 2. TODO APP - EVENT DELEGATION PATTERN (ADVANCED)
// ============================================================

/**
 * Event Delegation Pattern:
 * - Instead of adding listeners to EACH todo item, we add ONE listener to the parent
 * - We check event.target to see which child was clicked
 * - This handles dynamic elements automatically
 * - Much more efficient than attaching 100+ listeners!
 */

let todoList = [];
let todoIdCounter = 3;
let currentFilter = 'all';

const todoInput = document.getElementById('todoInput');
const addTodoBtn = document.getElementById('addTodoBtn');
const todoContainer = document.getElementById('todoList');
const totalCount = document.getElementById('totalCount');
const activeCount = document.getElementById('activeCount');
const completedCount = document.getElementById('completedCount');

// ============================================================
// EVENT DELEGATION: Parent listener for TODO items
// ============================================================

/**
 * Single listener on the parent list element handles:
 * - Click on checkbox (toggle complete)
 * - Click on delete button (remove item)
 * - Click on entire item (future interactions)
 *
 * This is efficient because:
 * 1. Only ONE listener is attached
 * 2. Works with dynamically added items
 * 3. Easier to manage and remove
 */
todoContainer.addEventListener('click', (event) => {
    console.log('TODO CLICK EVENT', {
        eventType: event.type,
        targetClass: event.target.className,
        targetTag: event.target.tagName
    });

    // Check if the clicked element is a checkbox (toggle complete)
    if (event.target.classList.contains('todo-checkbox')) {
        const todoId = parseInt(event.target.closest('li').getAttribute('data-todo-id'));
        const todo = todoList.find(t => t.id === todoId);
        if (todo) {
            todo.completed = !todo.completed;
            console.log(`TODO ${todoId} completion toggled to: ${todo.completed}`);
        }
        renderTodos();
        updateTodoStats();
    }

    // Check if the clicked element is a delete button
    if (event.target.classList.contains('todo-delete')) {
        const todoId = parseInt(event.target.closest('li').getAttribute('data-todo-id'));
        todoList = todoList.filter(t => t.id !== todoId);
        console.log(`TODO ${todoId} deleted. Remaining todos: ${todoList.length}`);
        renderTodos();
        updateTodoStats();
    }
});

// Event listener for input field (input event - fires on every keystroke)
todoInput.addEventListener('input', (event) => {
    console.log('TODO INPUT EVENT', {
        eventType: event.type,
        currentValue: event.target.value,
        characterCount: event.target.value.length
    });
});

// Event listener for form submission (add todo)
addTodoBtn.addEventListener('click', (event) => {
    console.log('ADD TODO BUTTON clicked', {
        eventType: event.type,
        eventTarget: event.target.id
    });

    const todoText = todoInput.value.trim();
    if (todoText.length > 0) {
        const newTodo = {
            id: todoIdCounter++,
            text: todoText,
            completed: false,
            createdAt: new Date().toLocaleTimeString()
        };
        todoList.push(newTodo);
        console.log('New TODO added:', newTodo);
        todoInput.value = '';
        todoInput.focus();
        renderTodos();
        updateTodoStats();
    } else {
        alert('Please enter a todo!');
    }
});

// Filter buttons - using event delegation on filter buttons
const filterButtons = document.querySelectorAll('.btn-filter');
filterButtons.forEach(btn => {
    btn.addEventListener('click', (event) => {
        console.log('FILTER BUTTON clicked', {
            eventType: event.type,
            filter: event.target.getAttribute('data-filter')
        });

        // Remove active class from all buttons
        filterButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        event.target.classList.add('active');
        currentFilter = event.target.getAttribute('data-filter');
        renderTodos();
    });
});

// Clear completed todos
document.getElementById('clearCompletedBtn').addEventListener('click', (event) => {
    console.log('CLEAR COMPLETED clicked');
    const beforeCount = todoList.length;
    todoList = todoList.filter(t => !t.completed);
    console.log(`Cleared ${beforeCount - todoList.length} completed todos`);
    renderTodos();
    updateTodoStats();
});

// Remove all todos
document.getElementById('removeAllTodosBtn').addEventListener('click', (event) => {
    console.log('REMOVE ALL TODOS clicked');
    if (confirm('Are you sure you want to delete all todos?')) {
        todoList = [];
        renderTodos();
        updateTodoStats();
    }
});

function renderTodos() {
    const filtered = todoList.filter(todo => {
        if (currentFilter === 'active') return !todo.completed;
        if (currentFilter === 'completed') return todo.completed;
        return true;
    });

    todoContainer.innerHTML = filtered.map(todo => `
        <li class="todo-item ${todo.completed ? 'completed' : ''}" data-todo-id="${todo.id}">
            <input type="checkbox" class="todo-checkbox" ${todo.completed ? 'checked' : ''}>
            <span class="todo-text">${escapeHtml(todo.text)}</span>
            <small class="todo-time">${todo.createdAt}</small>
            <button class="todo-delete" title="Delete todo">×</button>
        </li>
    `).join('');
}

function updateTodoStats() {
    totalCount.textContent = todoList.length;
    activeCount.textContent = todoList.filter(t => !t.completed).length;
    completedCount.textContent = todoList.filter(t => t.completed).length;
}

// ============================================================
// 3. FORM VALIDATOR - Multiple Event Types
// ============================================================

/**
 * Form validation demonstrates:
 * - input event (real-time as user types)
 * - change event (when focus leaves field)
 * - blur and focus events (field focus state)
 * - submit event (form submission)
 * - preventDefault() (stop form submission)
 */

const validationForm = document.getElementById('validationForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const ageInput = document.getElementById('age');
const agreeTermsCheckbox = document.getElementById('agreeTerms');
const formStatus = document.getElementById('formStatus');

// Validation rules object
const validationRules = {
    username: {
        validate: (value) => /^[a-zA-Z0-9_]{3,20}$/.test(value),
        message: 'Username must be 3-20 characters, alphanumeric and underscores only'
    },
    email: {
        validate: (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value),
        message: 'Please enter a valid email address'
    },
    password: {
        validate: (value) => /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(value),
        message: 'Password must be 8+ chars with uppercase, lowercase, and number'
    },
    confirmPassword: {
        validate: (value) => value === passwordInput.value,
        message: 'Passwords do not match'
    },
    age: {
        validate: (value) => value >= 18 && value <= 120,
        message: 'Age must be between 18 and 120'
    }
};

/**
 * input event: Fires as user types real-time
 * change event: Fires after field loses focus
 * blur event: Fires when field loses focus
 * focus event: Fires when field gains focus
 */

// Real-time validation on input
const setupFieldValidation = (inputElement, fieldName) => {
    // input event - fires on every keystroke
    inputElement.addEventListener('input', (event) => {
        console.log(`FORM INPUT: ${fieldName}`, {
            eventType: event.type,
            value: event.target.value,
            timestamp: new Date().toLocaleTimeString()
        });

        validateField(fieldName, event.target.value);
    });

    // blur event - fires when user leaves the field
    inputElement.addEventListener('blur', (event) => {
        console.log(`FORM BLUR: ${fieldName}`, {
            eventType: event.type,
            eventPhase: 'bubbling'
        });
        validateField(fieldName, event.target.value);
    });

    // focus event - fires when user enters the field
    inputElement.addEventListener('focus', (event) => {
        console.log(`FORM FOCUS: ${fieldName}`, {
            eventType: event.type
        });
        clearErrorMessage(fieldName);
    });
};

setupFieldValidation(usernameInput, 'username');
setupFieldValidation(emailInput, 'email');
setupFieldValidation(passwordInput, 'password');
setupFieldValidation(confirmPasswordInput, 'confirmPassword');
setupFieldValidation(ageInput, 'age');

// change event on checkbox
agreeTermsCheckbox.addEventListener('change', (event) => {
    console.log('FORM CHANGE: agreeTerms', {
        eventType: event.type,
        checked: event.target.checked
    });
});

/**
 * submit event: Fires when form is submitted
 * preventDefault(): Stops default form submission behavior (page reload)
 */
validationForm.addEventListener('submit', (event) => {
    console.log('FORM SUBMIT', {
        eventType: event.type,
        defaultAction: 'prevented'
    });

    // CRITICAL: preventDefault stops default form submission
    event.preventDefault();

    // Validate all fields before submitting
    const isValidUsername = validateField('username', usernameInput.value);
    const isValidEmail = validateField('email', emailInput.value);
    const isValidPassword = validateField('password', passwordInput.value);
    const isValidConfirmPassword = validateField('confirmPassword', confirmPasswordInput.value);
    const isValidAge = validateField('age', ageInput.value);

    if (!agreeTermsCheckbox.checked) {
        showErrorMessage('terms', 'You must agree to the terms');
        return;
    }

    if (isValidUsername && isValidEmail && isValidPassword && isValidConfirmPassword && isValidAge) {
        formStatus.innerHTML = '<p class="success-message">Form submitted successfully! ✓</p>';
        console.log('FORM VALIDATION PASSED - All fields valid');

        // Reset form after successful submission (optional)
        setTimeout(() => {
            validationForm.reset();
            clearAllErrorMessages();
            formStatus.innerHTML = '';
        }, 2000);
    } else {
        formStatus.innerHTML = '<p class="error-message">Please fix the errors above</p>';
        console.log('FORM VALIDATION FAILED - Some fields invalid');
    }
});

// reset event - fires when form reset button is clicked
document.getElementById('formResetBtn').addEventListener('click', (event) => {
    console.log('FORM RESET button clicked');
    clearAllErrorMessages();
    formStatus.innerHTML = '';
});

function validateField(fieldName, value) {
    const rules = validationRules[fieldName];
    if (!rules) return true;

    const isValid = rules.validate(value);
    if (!isValid) {
        showErrorMessage(fieldName, rules.message);
        return false;
    } else {
        clearErrorMessage(fieldName);
        return true;
    }
}

function showErrorMessage(fieldName, message) {
    const errorElement = document.getElementById(`${fieldName}Error`);
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
}

function clearErrorMessage(fieldName) {
    const errorElement = document.getElementById(`${fieldName}Error`);
    if (errorElement) {
        errorElement.textContent = '';
        errorElement.style.display = 'none';
    }
}

function clearAllErrorMessages() {
    document.querySelectorAll('.error-message').forEach(el => {
        el.textContent = '';
        el.style.display = 'none';
    });
}

// ============================================================
// 4. EVENT LOGGER - Demonstrating Event Types
// ============================================================

/**
 * This section demonstrates:
 * - keydown event (keyboard key pressed down)
 * - keyup event (keyboard key released)
 * - keypress event (character was typed) [deprecated but still works]
 * - mouseover event (mouse enters element)
 * - mouseout event (mouse leaves element)
 * - dblclick event (double click)
 * - event.key property (which key was pressed)
 */

const loggerInput = document.getElementById('loggerInput');
const interactiveBox = document.getElementById('interactiveBox');
const eventLog = document.getElementById('eventLog');
const startLoggingBtn = document.getElementById('startLogging');
const stopLoggingBtn = document.getElementById('stopLogging');
const clearLogBtn = document.getElementById('clearLog');

let loggingEnabled = false;
const maxLogEntries = 20;

// Add to log (helper function)
function addLogEntry(message) {
    if (!loggingEnabled) return;

    const entry = document.createElement('p');
    entry.className = 'log-entry';
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    eventLog.insertBefore(entry, eventLog.firstChild);

    // Keep only last 20 entries
    while (eventLog.children.length > maxLogEntries) {
        eventLog.removeChild(eventLog.lastChild);
    }
}

// Start/Stop logging buttons
startLoggingBtn.addEventListener('click', () => {
    loggingEnabled = true;
    startLoggingBtn.disabled = true;
    stopLoggingBtn.disabled = false;
    addLogEntry('Logging STARTED ▶');
});

stopLoggingBtn.addEventListener('click', () => {
    loggingEnabled = false;
    startLoggingBtn.disabled = false;
    stopLoggingBtn.disabled = true;
    addLogEntry('Logging STOPPED ⏹');
});

clearLogBtn.addEventListener('click', () => {
    eventLog.innerHTML = '<p class="log-entry">Log cleared</p>';
    addLogEntry('Log cleared');
});

// Keyboard events - keydown, keyup, keypress

/**
 * keydown: Fires when key is pressed down (before character appears)
 * key property: Which key was pressed (e.g., 'a', 'Enter', 'Shift')
 * ctrlKey, shiftKey, altKey: Boolean - are modifier keys pressed?
 * code: Physical key position (e.g., 'KeyA', 'Enter')
 */
loggerInput.addEventListener('keydown', (event) => {
    console.log('KEYDOWN EVENT', {
        eventType: event.type,
        key: event.key,
        code: event.code,
        ctrlKey: event.ctrlKey,
        shiftKey: event.shiftKey,
        altKey: event.altKey
    });

    addLogEntry(`keydown: ${event.key} (code: ${event.code})`);
});

/**
 * keyup: Fires when key is released
 */
loggerInput.addEventListener('keyup', (event) => {
    console.log('KEYUP EVENT', {
        eventType: event.type,
        key: event.key,
        value: event.target.value
    });

    addLogEntry(`keyup: ${event.key}`);
});

/**
 * keypress: Fires for character keys (deprecated, but still in use)
 * Does NOT fire for special keys like Backspace, Enter, etc.
 */
loggerInput.addEventListener('keypress', (event) => {
    console.log('KEYPRESS EVENT', {
        eventType: event.type,
        key: event.key,
        charCode: event.charCode
    });
});

// Mouse events on interactive box

/**
 * mouseover: Fires when mouse moves over element (bubbles)
 * mouseout: Fires when mouse moves out of element (bubbles)
 * mouseenter: Fires when mouse enters element (does NOT bubble)
 * mouseleave: Fires when mouse leaves element (does NOT bubble)
 * mousemove: Fires when mouse moves within element
 */

interactiveBox.addEventListener('mouseover', (event) => {
    console.log('MOUSEOVER EVENT', {
        eventType: event.type,
        bubbles: event.bubbles,
        relatedTarget: event.relatedTarget
    });
    addLogEntry('mouseover event triggered');
});

interactiveBox.addEventListener('mouseout', (event) => {
    console.log('MOUSEOUT EVENT', {
        eventType: event.type,
        bubbles: event.bubbles
    });
    addLogEntry('mouseout event triggered');
});

interactiveBox.addEventListener('mouseenter', (event) => {
    console.log('MOUSEENTER EVENT', {
        eventType: event.type,
        bubbles: event.bubbles
    });
    addLogEntry('mouseenter event (no bubble)');
});

interactiveBox.addEventListener('mouseleave', (event) => {
    console.log('MOUSELEAVE EVENT', {
        eventType: event.type,
        bubbles: event.bubbles
    });
    addLogEntry('mouseleave event (no bubble)');
});

/**
 * click: Single click
 */
interactiveBox.addEventListener('click', (event) => {
    console.log('CLICK EVENT', {
        eventType: event.type,
        clientX: event.clientX,
        clientY: event.clientY,
        button: event.button
    });
    addLogEntry('click event triggered');
});

/**
 * dblclick: Double click (two clicks within short time)
 */
interactiveBox.addEventListener('dblclick', (event) => {
    console.log('DBLCLICK EVENT', {
        eventType: event.type,
        detail: event.detail
    });
    addLogEntry('dblclick event triggered');
});

// ============================================================
// 5. EVENT DELEGATION - Detailed Pattern Demo
// ============================================================

/**
 * Event Delegation Pattern Explained:
 *
 * BAD WAY:
 * items.forEach(item => {
 *     item.addEventListener('click', handler);  // 100 listeners!
 * });
 *
 * GOOD WAY (Delegation):
 * container.addEventListener('click', (e) => {
 *     if (e.target.matches('.item')) {
 *         // Handle click
 *     }
 * });  // Only 1 listener!
 *
 * Benefits:
 * - Fewer listeners = better performance
 * - Works with dynamic elements
 * - Easier to manage listeners
 * - Cleaner code
 */

const delegationContainer = document.getElementById('delegationContainer');
const addItemBtn = document.getElementById('addItemBtn');
const removeLastItemBtn = document.getElementById('removeLastItemBtn');
const itemCount = document.getElementById('itemCount');
const lastAction = document.getElementById('lastAction');

let itemIdCounter = 3;

/**
 * SINGLE EVENT LISTENER using delegation on parent container
 * Handles: delete clicks, edit clicks, item selection with event.target checking
 */
delegationContainer.addEventListener('click', (event) => {
    console.log('DELEGATION CLICK', {
        eventType: event.type,
        targetClass: event.target.className,
        eventBubbles: event.bubbles
    });

    const item = event.target.closest('.delegation-item');
    if (!item) return;

    const itemId = item.getAttribute('data-id');
    const itemText = item.querySelector('.item-text').textContent;

    // Check if delete button was clicked
    if (event.target.classList.contains('btn-delete')) {
        console.log(`DELETED: Item ${itemId} - "${itemText}"`);
        item.remove();
        updateItemCount();
        lastAction.textContent = `Deleted: "${itemText}"`;
    }

    // Check if edit button was clicked
    if (event.target.classList.contains('btn-edit')) {
        console.log(`EDITING: Item ${itemId} - "${itemText}"`);
        const newText = prompt('Edit item:', itemText);
        if (newText && newText.trim()) {
            item.querySelector('.item-text').textContent = newText;
            lastAction.textContent = `Edited: "${newText}"`;
        }
    }

    // Check if item text was double-clicked
    if (event.target.classList.contains('item-text') && event.detail === 2) {
        console.log(`DOUBLE-CLICKED: Item ${itemId}`);
        lastAction.textContent = `Double-clicked: "${itemText}"`;
    }
});

addItemBtn.addEventListener('click', () => {
    const newItem = document.createElement('div');
    newItem.className = 'delegation-item';
    newItem.setAttribute('data-id', itemIdCounter++);
    newItem.innerHTML = `
        <span class="item-text">New Item ${itemIdCounter}</span>
        <button class="btn-delete" title="Delete">Delete</button>
        <button class="btn-edit" title="Edit">Edit</button>
    `;
    delegationContainer.appendChild(newItem);
    updateItemCount();
    lastAction.textContent = `Added: Item ${itemIdCounter}`;
    console.log(`Added new item. Total items: ${delegationContainer.children.length}`);
});

removeLastItemBtn.addEventListener('click', () => {
    const items = delegationContainer.querySelectorAll('.delegation-item');
    if (items.length > 0) {
        const lastItem = items[items.length - 1];
        const text = lastItem.querySelector('.item-text').textContent;
        lastItem.remove();
        updateItemCount();
        lastAction.textContent = `Removed: "${text}"`;
        console.log(`Removed last item. Total items: ${delegationContainer.children.length}`);
    }
});

function updateItemCount() {
    itemCount.textContent = delegationContainer.querySelectorAll('.delegation-item').length;
}

// ============================================================
// 6. EVENT OBJECT PROPERTIES - Detailed Exploration
// ============================================================

/**
 * Event Object properties:
 * - event.type: Type of event (click, keydown, etc.)
 * - event.target: Element that triggered the event
 * - event.currentTarget: Element with the listener attached
 * - event.key: String for keyboard keys
 * - event.keyCode: Number code for key (deprecated but still used)
 * - event.clientX/Y: Mouse position relative to viewport
 * - event.pageX/Y: Mouse position relative to page
 * - event.offsetX/Y: Mouse position relative to target element
 * - event.button: Which mouse button (0=left, 1=middle, 2=right)
 * - event.detail: Extra info (e.g., click count for dblclick)
 * - event.timestamp: When event occurred
 * - event.bubbles: Does event bubble up?
 * - event.cancelable: Can default action be prevented?
 */

const eventTestBtn = document.getElementById('eventTestBtn');
const clickDetails = document.getElementById('clickDetails');
const keyboardInput = document.getElementById('keyboardInput');
const keyDetails = document.getElementById('keyDetails');
const mouseArea = document.getElementById('mouseArea');
const mouseDetails = document.getElementById('mouseDetails');

function formatEventInfo(event) {
    return `
        <strong>Event Type:</strong> ${event.type}<br>
        <strong>Target:</strong> ${event.target.tagName}#${event.target.id || 'no-id'}<br>
        <strong>Current Target:</strong> ${event.currentTarget.tagName}<br>
        <strong>Bubbles:</strong> ${event.bubbles}<br>
        <strong>Cancelable:</strong> ${event.cancelable}<br>
        <strong>Timestamp:</strong> ${new Date(event.timeStamp).toLocaleTimeString()}<br>
    `;
}

// Click event properties
eventTestBtn.addEventListener('click', (event) => {
    console.log('CLICK EVENT DETAILS', event);
    clickDetails.innerHTML = `
        ${formatEventInfo(event)}
        <strong>Button:</strong> ${event.button === 0 ? 'Left' : event.button === 1 ? 'Middle' : 'Right'}<br>
        <strong>Client Position:</strong> X:${event.clientX}, Y:${event.clientY}<br>
        <strong>Page Position:</strong> X:${event.pageX}, Y:${event.pageY}<br>
        <strong>Click Count:</strong> ${event.detail}<br>
    `;
});

// Keyboard event properties
keyboardInput.addEventListener('keydown', (event) => {
    console.log('KEYDOWN EVENT DETAILS', event);
    keyDetails.innerHTML = `
        ${formatEventInfo(event)}
        <strong>Key:</strong> ${event.key}<br>
        <strong>Code:</strong> ${event.code}<br>
        <strong>KeyCode:</strong> ${event.keyCode}<br>
        <strong>Ctrl:</strong> ${event.ctrlKey} | <strong>Shift:</strong> ${event.shiftKey} | <strong>Alt:</strong> ${event.altKey}<br>
        <strong>Repeat:</strong> ${event.repeat}<br>
    `;
});

// Mouse event properties
mouseArea.addEventListener('mousemove', (event) => {
    mouseDetails.innerHTML = `
        ${formatEventInfo(event)}
        <strong>Button:</strong> ${event.buttons === 0 ? 'None' : event.buttons === 1 ? 'Left' : 'Other'}<br>
        <strong>Client Position:</strong> X:${event.clientX}, Y:${event.clientY}<br>
        <strong>Page Position:</strong> X:${event.pageX}, Y:${event.pageY}<br>
        <strong>Offset Position:</strong> X:${event.offsetX}, Y:${event.offsetY}<br>
        <strong>Movement:</strong> X:${event.movementX}, Y:${event.movementY}<br>
    `;
});

// ============================================================
// 7. STOPPAGE & PROPAGATION
// ============================================================

/**
 * Event Propagation has 3 phases:
 * 1. CAPTURING phase: Event goes down from root to target
 * 2. TARGET phase: Event reaches the target element
 * 3. BUBBLING phase: Event goes up from target back to root
 *
 * event.stopPropagation(): Stops event from bubbling up
 * event.preventDefault(): Stops default browser action
 * event.stopImmediatePropagation(): Stops bubble AND other handlers
 */

const preventDefaultCheckbox = document.getElementById('preventDefault');
const propagationForm = document.getElementById('propagationForm');

propagationForm.addEventListener('submit', (event) => {
    console.log('FORM SUBMIT - preventDefault will be called');

    if (preventDefaultCheckbox.checked) {
        event.preventDefault();
        console.log('Form submission prevented! No page reload.');
    } else {
        console.log('Default form action will proceed (page reload)');
    }
});

// Event bubbling demonstration
const outerDiv = document.getElementById('outer');
const middleDiv = document.getElementById('middle');
const innerDiv = document.getElementById('inner');
const stopPropagationCheck = document.getElementById('stopPropagationCheck');
const bubbleLog = document.getElementById('bubbleLog');

const bubbleHandlers = {
    outer: () => { console.log('OUTER DIV CLICKED'); addBubbleLog('Outer div clicked'); },
    middle: () => { console.log('MIDDLE DIV CLICKED'); addBubbleLog('Middle div clicked'); },
    inner: () => { console.log('INNER DIV CLICKED'); addBubbleLog('Inner div clicked'); }
};

function addBubbleLog(message) {
    const entry = document.createElement('p');
    entry.className = 'log-entry';
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${message}`;
    bubbleLog.insertBefore(entry, bubbleLog.firstChild);
    while (bubbleLog.children.length > 10) {
        bubbleLog.removeChild(bubbleLog.lastChild);
    }
}

outerDiv.addEventListener('click', bubbleHandlers.outer);
middleDiv.addEventListener('click', bubbleHandlers.middle);

innerDiv.addEventListener('click', (event) => {
    console.log('INNER DIV CLICKED');
    addBubbleLog('Inner div clicked');

    /**
     * stopPropagation() prevents the event from bubbling up to parent elements
     * Without stopPropagation(): all 3 handlers fire
     * With stopPropagation(): only inner handler fires
     */
    if (stopPropagationCheck.checked) {
        event.stopPropagation();
        console.log('Propagation STOPPED - parents will not be notified');
        addBubbleLog('⚠️ Propagation stopped - parents did not fire');
    }
});

// ============================================================
// 8. MULTIPLE LISTENERS & REMOVAL
// ============================================================

/**
 * You can add multiple listeners to the same element
 * Each listener will fire when the event occurs
 * To remove a listener, you need:
 * 1. The exact same function reference
 * 2. The same event type
 * 3. The same options (if provided)
 */

const multiListenerBtn = document.getElementById('multiListenerBtn');
const addListener1Btn = document.getElementById('addListener1');
const addListener2Btn = document.getElementById('addListener2');
const addListener3Btn = document.getElementById('addListener3');
const removeListener1Btn = document.getElementById('removeListener1');
const removeListener2Btn = document.getElementById('removeListener2');
const removeListener3Btn = document.getElementById('removeListener3');
const removeAllListenersBtn = document.getElementById('removeAllListeners');
const listenersOutput = document.getElementById('listenersOutput');

// Store function references so we can remove them
const listener1 = () => {
    console.log('LISTENER 1 fired');
};

const listener2 = () => {
    console.log('LISTENER 2 fired');
};

const listener3 = () => {
    console.log('LISTENER 3 fired');
};

let activeListeners = [];

function updateListenerStatus() {
    listenersOutput.innerHTML = `<p class="log-entry">Active listeners: ${activeListeners.length}</p>`;
    activeListeners.forEach((name, index) => {
        const entry = document.createElement('p');
        entry.className = 'log-entry';
        entry.textContent = `${index + 1}. ${name}`;
        listenersOutput.appendChild(entry);
    });
}

addListener1Btn.addEventListener('click', () => {
    if (!activeListeners.includes('Listener 1')) {
        multiListenerBtn.addEventListener('click', listener1);
        activeListeners.push('Listener 1');
        console.log('Listener 1 added');
        updateListenerStatus();
    }
});

addListener2Btn.addEventListener('click', () => {
    if (!activeListeners.includes('Listener 2')) {
        multiListenerBtn.addEventListener('click', listener2);
        activeListeners.push('Listener 2');
        console.log('Listener 2 added');
        updateListenerStatus();
    }
});

addListener3Btn.addEventListener('click', () => {
    if (!activeListeners.includes('Listener 3')) {
        multiListenerBtn.addEventListener('click', listener3);
        activeListeners.push('Listener 3');
        console.log('Listener 3 added');
        updateListenerStatus();
    }
});

removeListener1Btn.addEventListener('click', () => {
    multiListenerBtn.removeEventListener('click', listener1);
    activeListeners = activeListeners.filter(l => l !== 'Listener 1');
    console.log('Listener 1 removed');
    updateListenerStatus();
});

removeListener2Btn.addEventListener('click', () => {
    multiListenerBtn.removeEventListener('click', listener2);
    activeListeners = activeListeners.filter(l => l !== 'Listener 2');
    console.log('Listener 2 removed');
    updateListenerStatus();
});

removeListener3Btn.addEventListener('click', () => {
    multiListenerBtn.removeEventListener('click', listener3);
    activeListeners = activeListeners.filter(l => l !== 'Listener 3');
    console.log('Listener 3 removed');
    updateListenerStatus();
});

removeAllListenersBtn.addEventListener('click', () => {
    multiListenerBtn.removeEventListener('click', listener1);
    multiListenerBtn.removeEventListener('click', listener2);
    multiListenerBtn.removeEventListener('click', listener3);
    activeListeners = [];
    console.log('All listeners removed');
    updateListenerStatus();
});

// ============================================================
// 9. COMMON EVENT PATTERNS
// ============================================================

/**
 * Real-world patterns:
 * 1. Debouncing: Wait for user to stop typing before action
 * 2. Throttling: Limit action frequency
 * 3. Event delegation with filtering: Check specific elements
 * 4. Conditional event handling: Only handle if conditions met
 */

// Auto-save with debouncing
const autoSaveArea = document.getElementById('autoSaveArea');
const autoSaveStatus = document.getElementById('autoSaveStatus');

let saveTimeout;

/**
 * DEBOUNCING PATTERN:
 * Delays action until user stops typing (no new keystrokes for X ms)
 */
autoSaveArea.addEventListener('input', (event) => {
    // Clear previous timeout
    clearTimeout(saveTimeout);

    // Set new timeout - only fires if no input for 1 second
    saveTimeout = setTimeout(() => {
        console.log('AUTO-SAVING:', event.target.value);
        autoSaveStatus.textContent = `✓ Saved at ${new Date().toLocaleTimeString()}`;
        autoSaveStatus.style.color = 'green';
    }, 1000);

    // Show "typing" status
    autoSaveStatus.textContent = '⏸ Typing...';
    autoSaveStatus.style.color = 'orange';
});

// Search filter with real-time filtering
const searchInput = document.getElementById('searchInput');
const filterList = document.getElementById('filterList');
const filterItems = filterList.querySelectorAll('.filter-item');

/**
 * REAL-TIME FILTERING PATTERN:
 * Filter displayed items as user searches
 */
searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();
    console.log('SEARCH:', searchTerm);

    filterItems.forEach(item => {
        const itemText = item.getAttribute('data-text').toLowerCase();
        if (itemText.includes(searchTerm)) {
            item.style.display = 'list-item';
        } else {
            item.style.display = 'none';
        }
    });
});

// Conditional event handler
const enableUpdatesCheckbox = document.getElementById('enableUpdates');
const updateArea = document.getElementById('updateArea');

enableUpdatesCheckbox.addEventListener('change', (event) => {
    console.log('UPDATES ENABLED:', event.target.checked);
    const isEnabled = event.target.checked;

    if (isEnabled) {
        updateArea.textContent = '✓ Real-time updates enabled';
        updateArea.style.opacity = '1';
        updateArea.style.backgroundColor = '#c8e6c9';
    } else {
        updateArea.textContent = '✗ Updates disabled - check box to enable';
        updateArea.style.opacity = '0.5';
        updateArea.style.backgroundColor = 'transparent';
    }
});

// ============================================================
// UTILITY FUNCTIONS
// ============================================================

/**
 * HTML escape to prevent XSS attacks when inserting user text
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================================
// INITIALIZATION & LOGGING
// ============================================================

console.log('%c=== LESSON 9: EVENT HANDLING & USER INTERACTION ===', 'color: #2196F3; font-size: 16px; font-weight: bold;');
console.log('%cAll event listeners have been attached. Try interacting with the page!', 'color: #4CAF50; font-size: 12px;');
console.log('%cOpen the console (F12) to see detailed event logs.', 'color: #FF9800; font-size: 12px;');

// Log page load event
window.addEventListener('load', (event) => {
    console.log('PAGE LOAD EVENT', {
        eventType: event.type,
        timeStamp: new Date().toLocaleTimeString()
    });
});

// Log page unload event
window.addEventListener('beforeunload', (event) => {
    console.log('PAGE BEFOREUNLOAD EVENT - User is leaving');
});

// ============================================================
// END OF SCRIPT
// ============================================================
