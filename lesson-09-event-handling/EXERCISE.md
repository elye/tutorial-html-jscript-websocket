# Exercises: Event Handling & User Interaction

Complete these exercises to master JavaScript event handling. Start with easy exercises and progress to harder ones. Each exercise includes hints and a complete solution.

## Exercise 1: Simple Click Counter (EASY)

### Objective
Create a counter that increments on button click. This teaches the basics of `addEventListener()` and DOM manipulation.

### Instructions

1. Create an HTML file with:
   - A display element showing the current count
   - An "Increment" button
   - A "Reset" button
   - A "Decrement" button (optional)

2. Create JavaScript to:
   - Attach click event listeners to buttons
   - Update the counter value when buttons are clicked
   - Log each click to console
   - Display the current count

### HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Exercise 1: Click Counter</title>
    <style>
        body { font-family: Arial; text-align: center; padding: 40px; }
        .counter { font-size: 48px; color: blue; margin: 20px; }
        button { padding: 10px 20px; margin: 5px; font-size: 16px; }
    </style>
</head>
<body>
    <h1>Click Counter</h1>
    <div class="counter" id="count">0</div>
    <button id="increment">Increment</button>
    <button id="decrement">Decrement</button>
    <button id="reset">Reset</button>
    <p id="info">Click a button to start</p>

    <script>
        // Your JavaScript code goes here
    </script>
</body>
</html>
```

### Hints

- Use `querySelector()` or `getElementById()` to get DOM elements
- Store the counter value in a variable
- Use `addEventListener('click', ...)` to attach listeners
- Update `element.textContent` to display new count
- Use `console.log()` to log events

### Expected Output

```
Count increases when Increment is clicked
Count decreases when Decrement is clicked
Count resets to 0 when Reset is clicked
Console shows events like: "Increment clicked"
```

### Solution

```javascript
let count = 0;

const countDisplay = document.getElementById('count');
const infoDisplay = document.getElementById('info');
const incrementBtn = document.getElementById('increment');
const decrementBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

// Increment button
incrementBtn.addEventListener('click', (event) => {
    count++;
    countDisplay.textContent = count;
    infoDisplay.textContent = `Incremented to ${count}`;
    console.log('Increment button clicked', { count, timestamp: new Date().toLocaleTimeString() });
});

// Decrement button
decrementBtn.addEventListener('click', (event) => {
    count--;
    countDisplay.textContent = count;
    infoDisplay.textContent = `Decremented to ${count}`;
    console.log('Decrement button clicked', { count, timestamp: new Date().toLocaleTimeString() });
});

// Reset button
resetBtn.addEventListener('click', (event) => {
    console.log(`Resetting counter from ${count} to 0`);
    count = 0;
    countDisplay.textContent = count;
    infoDisplay.textContent = 'Counter reset to 0';
    console.log('Reset button clicked');
});

// Log initial load
console.log('Counter app loaded and ready');
```

---

## Exercise 2: Keyboard Event Logger (EASY)

### Objective
Create an input field that logs all keyboard events. This teaches keyboard event handling and the event object.

### Instructions

1. Create an HTML file with:
   - A text input field
   - A display area showing event information
   - A clear button to reset logs

2. Create JavaScript to:
   - Listen for keydown, keyup, and keypress events
   - Log which key was pressed (event.key)
   - Log modifier keys (ctrl, shift, alt)
   - Display a list of recent events
   - Include event details in log

### HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Exercise 2: Keyboard Logger</title>
    <style>
        body { font-family: Arial; padding: 20px; }
        input { padding: 10px; font-size: 16px; width: 300px; }
        .log { border: 1px solid #ccc; padding: 10px; margin-top: 20px; max-height: 300px; overflow-y: auto; background: #f5f5f5; }
        .log-entry { padding: 5px; border-bottom: 1px solid #ddd; font-family: monospace; }
        button { padding: 10px 20px; margin-top: 10px; }
    </style>
</head>
<body>
    <h1>Keyboard Event Logger</h1>
    <input type="text" id="keyInput" placeholder="Type here...">
    <button id="clearBtn">Clear Log</button>

    <div class="log" id="eventLog">
        <p class="log-entry">Type to see events...</p>
    </div>

    <script>
        // Your JavaScript code goes here
    </script>
</body>
</html>
```

### Hints

- Use `addEventListener('keydown', ...)` for key pressed
- Use `addEventListener('keyup', ...)` for key released
- Access `event.key` to get the key name
- Use `event.ctrlKey`, `event.shiftKey`, `event.altKey` for modifiers
- Create elements dynamically and add to log
- Keep only last 20 entries for performance

### Expected Output

```
Key pressed: a (keydown)
Key pressed: a (keyup)
Key pressed: Enter
Key pressed: Shift+Ctrl+A (with modifiers)
Event log shows each keystroke with timestamp
```

### Solution

```javascript
const keyInput = document.getElementById('keyInput');
const eventLog = document.getElementById('eventLog');
const clearBtn = document.getElementById('clearBtn');

const maxEntries = 20;

function addLogEntry(text) {
    const entry = document.createElement('p');
    entry.className = 'log-entry';
    entry.textContent = `[${new Date().toLocaleTimeString()}] ${text}`;

    // Add to top
    if (eventLog.firstChild.textContent.includes('Type to see')) {
        eventLog.innerHTML = '';
    }
    eventLog.insertBefore(entry, eventLog.firstChild);

    // Remove old entries
    while (eventLog.children.length > maxEntries) {
        eventLog.removeChild(eventLog.lastChild);
    }
}

keyInput.addEventListener('keydown', (event) => {
    const modifiers = [];
    if (event.ctrlKey) modifiers.push('Ctrl');
    if (event.shiftKey) modifiers.push('Shift');
    if (event.altKey) modifiers.push('Alt');

    const modifierText = modifiers.length > 0 ? `${modifiers.join('+')}+` : '';
    const keyText = `${modifierText}${event.key}`;

    addLogEntry(`keydown: ${keyText}`);
    console.log('keydown:', { key: event.key, type: event.type, ...event });
});

keyInput.addEventListener('keyup', (event) => {
    addLogEntry(`keyup: ${event.key}`);
    console.log('keyup:', { key: event.key });
});

keyInput.addEventListener('keypress', (event) => {
    addLogEntry(`keypress: ${event.key} (deprecated event)`);
});

clearBtn.addEventListener('click', () => {
    eventLog.innerHTML = '<p class="log-entry">Log cleared</p>';
    console.log('Log cleared');
});

console.log('Keyboard logger initialized');
```

---

## Exercise 3: Todo List with Event Delegation (MEDIUM)

### Objective
Build a todo app that demonstrates event delegation. Instead of adding listeners to each item, one parent listener handles all items.

### Instructions

1. Create an HTML form with:
   - Input field for new todos
   - Add button
   - List to display todos
   - Each todo with delete button

2. Create JavaScript to:
   - Add new todos when button clicked
   - Use event delegation on the list (one listener for all items)
   - Delete todos when delete button clicked
   - Check off todos as complete
   - Display todo count
   - Log all actions

3. Key requirements:
   - Listen only on parent list, not individual items
   - Use `event.target` to check what was clicked
   - Handle dynamically added todos
   - Prevent form submission default

### HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Exercise 3: Todo List</title>
    <style>
        body { font-family: Arial; max-width: 500px; margin: 50px auto; }
        input { padding: 8px; width: 300px; }
        button { padding: 8px 16px; }
        ul { list-style: none; padding: 0; }
        li { padding: 10px; background: #f5f5f5; margin: 5px 0; border-radius: 4px; display: flex; align-items: center; gap: 10px; }
        li.completed { opacity: 0.5; text-decoration: line-through; }
        input[type="checkbox"] { cursor: pointer; width: 18px; height: 18px; }
        .delete-btn { background: red; color: white; border: none; padding: 5px 10px; cursor: pointer; }
        .delete-btn:hover { background: darkred; }
        .stats { margin: 20px 0; padding: 10px; background: #e3f2fd; border-radius: 4px; }
    </style>
</head>
<body>
    <h1>My Todos</h1>

    <div>
        <input type="text" id="todoInput" placeholder="Enter a new todo...">
        <button id="addBtn">Add Todo</button>
    </div>

    <div class="stats">
        <p>Total: <strong id="totalCount">0</strong></p>
        <p>Completed: <strong id="completedCount">0</strong></p>
    </div>

    <ul id="todoList">
        <!-- Todos will be added here -->
    </ul>

    <script>
        // Your JavaScript code goes here
    </script>
</body>
</html>
```

### Hints

- Use event delegation: one listener on `#todoList`
- Check `event.target.classList.contains()` to see what was clicked
- Use `event.target.closest()` to find the parent todo item
- Store todos in an array for data management
- Update counts after each change
- Use `data-id` attributes to identify items

### Expected Output

```
New todos can be added
Todos can be marked complete with checkbox
Todos can be deleted
Total count updates dynamically
Completed count updates dynamically
Console logs delegation events
Adding new todos after page load still works
```

### Solution

```javascript
let todos = [];
let nextId = 1;

const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');
const totalCount = document.getElementById('totalCount');
const completedCount = document.getElementById('completedCount');

// Add todo function
addBtn.addEventListener('click', (event) => {
    const text = todoInput.value.trim();

    if (text.length === 0) {
        alert('Please enter a todo');
        return;
    }

    const todo = {
        id: nextId++,
        text: text,
        completed: false
    };

    todos.push(todo);
    console.log('Todo added:', todo);

    // Create DOM element
    const li = document.createElement('li');
    li.setAttribute('data-id', todo.id);

    li.innerHTML = `
        <input type="checkbox" class="todo-checkbox">
        <span class="todo-text">${escapeHtml(text)}</span>
        <button class="delete-btn">Delete</button>
    `;

    todoList.appendChild(li);

    // Clear input and update counts
    todoInput.value = '';
    todoInput.focus();
    updateCounts();
});

// EVENT DELEGATION: Single listener on parent for all items
todoList.addEventListener('click', (event) => {
    console.log('Click on todo list:', {
        target: event.target.className,
        type: event.type
    });

    // Check if delete button was clicked
    if (event.target.classList.contains('delete-btn')) {
        const li = event.target.closest('li');
        const id = parseInt(li.getAttribute('data-id'));

        // Remove from array
        todos = todos.filter(t => t.id !== id);
        console.log(`Deleted todo ${id}`);

        // Remove from DOM
        li.remove();
        updateCounts();
    }

    // Check if checkbox was clicked
    if (event.target.classList.contains('todo-checkbox')) {
        const li = event.target.closest('li');
        const id = parseInt(li.getAttribute('data-id'));
        const todo = todos.find(t => t.id === id);

        if (todo) {
            todo.completed = event.target.checked;
            li.classList.toggle('completed');
            console.log(`Todo ${id} completion: ${todo.completed}`);
            updateCounts();
        }
    }
});

function updateCounts() {
    totalCount.textContent = todos.length;
    completedCount.textContent = todos.filter(t => t.completed).length;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Allow Enter key to add todo
todoInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') {
        addBtn.click();
    }
});

console.log('Todo app initialized');
```

---

## Exercise 4: Form Validation with Multiple Events (HARD)

### Objective
Build a comprehensive form validator using multiple event types: input (real-time), blur (when leaving field), and submit (before sending).

### Instructions

1. Create a form with fields:
   - Username (3-20 characters, alphanumeric + underscore)
   - Email (must be valid email format)
   - Password (8+ chars, at least 1 uppercase, 1 lowercase, 1 number)
   - Confirm Password (must match password)
   - Age (18-120)

2. Implement validation:
   - Use `input` event for real-time validation
   - Use `blur` event for final validation when leaving field
   - Use `focus` event to clear error messages
   - Use `submit` event to validate all fields before sending
   - Use `preventDefault()` to stop invalid form submission
   - Show/hide error messages

3. Display:
   - Error message under each field
   - Real-time validation feedback
   - Success message on valid submission

### HTML Template

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Exercise 4: Form Validation</title>
    <style>
        body { font-family: Arial; max-width: 400px; margin: 50px auto; }
        .form-group { margin-bottom: 20px; }
        label { display: block; margin-bottom: 5px; font-weight: bold; }
        input { width: 100%; padding: 8px; border: 2px solid #ccc; border-radius: 4px; }
        input:focus { outline: none; border-color: blue; }
        input.valid { border-color: green; }
        input.invalid { border-color: red; }
        .error { color: red; font-size: 12px; margin-top: 5px; display: none; }
        .error.show { display: block; }
        button { width: 100%; padding: 10px; background: #4CAF50; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; }
        button:hover { background: #45a049; }
        .message { margin-top: 20px; padding: 10px; border-radius: 4px; display: none; }
        .message.error { background: #ffcccc; color: red; display: block; }
        .message.success { background: #ccffcc; color: green; display: block; }
    </style>
</head>
<body>
    <h1>Registration Form</h1>

    <form id="myForm" novalidate>
        <div class="form-group">
            <label for="username">Username (3-20 chars, alphanumeric + underscore)</label>
            <input type="text" id="username" required>
            <div class="error" id="usernameError"></div>
        </div>

        <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" required>
            <div class="error" id="emailError"></div>
        </div>

        <div class="form-group">
            <label for="password">Password (8+ chars, 1 uppercase, 1 lowercase, 1 number)</label>
            <input type="password" id="password" required>
            <div class="error" id="passwordError"></div>
        </div>

        <div class="form-group">
            <label for="confirmPassword">Confirm Password</label>
            <input type="password" id="confirmPassword" required>
            <div class="error" id="confirmPasswordError"></div>
        </div>

        <div class="form-group">
            <label for="age">Age (18-120)</label>
            <input type="number" id="age" required>
            <div class="error" id="ageError"></div>
        </div>

        <button type="submit">Register</button>
    </form>

    <div class="message" id="message"></div>

    <script>
        // Your JavaScript code goes here
    </script>
</body>
</html>
```

### Hints

- Create validation rules object with regex patterns
- Store field references for easy access
- Use `addEventListener('input', ...)` for real-time validation
- Use `addEventListener('blur', ...)` for final field validation
- Use `addEventListener('focus', ...)` to clear errors
- Use `addEventListener('submit', ...)` with `preventDefault()`
- Update input border color based on validity
- Log all validation events

### Expected Output

```
Real-time validation as user types
Error messages appear/disappear
Input borders change color (green=valid, red=invalid)
Form prevents submission if any field invalid
Success message shows on valid submission
All events logged to console
```

### Solution

```javascript
const form = document.getElementById('myForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');
const ageInput = document.getElementById('age');
const messageDiv = document.getElementById('message');

// Validation rules
const rules = {
    username: {
        pattern: /^[a-zA-Z0-9_]{3,20}$/,
        message: 'Username must be 3-20 characters, alphanumeric and underscore only'
    },
    email: {
        pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please enter a valid email address'
    },
    password: {
        pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/,
        message: 'Password must be 8+ characters with uppercase, lowercase, and number'
    },
    confirmPassword: {
        validate: () => confirmPasswordInput.value === passwordInput.value,
        message: 'Passwords do not match'
    },
    age: {
        validate: () => {
            const age = parseInt(ageInput.value);
            return age >= 18 && age <= 120;
        },
        message: 'Age must be between 18 and 120'
    }
};

// Validate function
function validate(fieldName, value) {
    const rule = rules[fieldName];
    const input = document.getElementById(fieldName);
    const error = document.getElementById(`${fieldName}Error`);

    let isValid;

    if (rule.pattern) {
        isValid = rule.pattern.test(value);
    } else if (rule.validate) {
        isValid = rule.validate();
    }

    console.log(`Validating ${fieldName}:`, { value, isValid });

    if (!isValid) {
        error.textContent = rule.message;
        error.classList.add('show');
        input.classList.remove('valid');
        input.classList.add('invalid');
    } else {
        error.textContent = '';
        error.classList.remove('show');
        input.classList.remove('invalid');
        input.classList.add('valid');
    }

    return isValid;
}

// Setup validation for each field
const fields = ['username', 'email', 'password', 'confirmPassword', 'age'];

fields.forEach(fieldName => {
    const input = document.getElementById(fieldName);

    // input event: Real-time validation as user types
    input.addEventListener('input', (event) => {
        console.log(`Input event on ${fieldName}`);
        validate(fieldName, event.target.value);
    });

    // blur event: Validate when leaving field
    input.addEventListener('blur', (event) => {
        console.log(`Blur event on ${fieldName}`);
        validate(fieldName, event.target.value);
    });

    // focus event: Clear error when entering field
    input.addEventListener('focus', () => {
        const error = document.getElementById(`${fieldName}Error`);
        error.classList.remove('show');
    });
});

// Form submit event
form.addEventListener('submit', (event) => {
    console.log('Form submitted');

    // Validate all fields
    const results = fields.map(fieldName => {
        const input = document.getElementById(fieldName);
        return validate(fieldName, input.value);
    });

    const allValid = results.every(result => result === true);

    if (allValid) {
        console.log('All fields valid!');
        event.preventDefault();

        // Show success message
        messageDiv.textContent = 'Registration successful!';
        messageDiv.classList.remove('error');
        messageDiv.classList.add('success');

        // Reset form after 2 seconds
        setTimeout(() => {
            form.reset();
            messageDiv.classList.remove('success');
            document.querySelectorAll('input').forEach(input => {
                input.classList.remove('valid', 'invalid');
            });
            document.querySelectorAll('.error').forEach(error => {
                error.classList.remove('show');
            });
        }, 2000);
    } else {
        console.log('Form has validation errors');
        event.preventDefault();

        messageDiv.textContent = 'Please fix the errors above';
        messageDiv.classList.add('error');
        messageDiv.classList.remove('success');
    }
});

console.log('Form validation initialized');
```

---

## Challenge: Build Your Own

Now that you've completed all exercises, build your own project using event handling:

### Project Ideas

1. **Game: Whack-a-Mole** - Use click events and timers
2. **Image Gallery** - Navigation with keyboard and click events
3. **Drawing App** - Mouse events to draw on canvas
4. **Chat Application** - Input and form events with dynamic messages
5. **Drag and Drop** - Mouse events for dragging elements
6. **Quiz Application** - Click events for answers, form validation for submission
7. **Calculator** - Click events for buttons, keyboard events for shortcuts
8. **Search with Autocomplete** - Input events with filtered results using delegation

### Requirements for Your Project

- Use `addEventListener()` extensively
- Implement event delegation for dynamic elements
- Use at least 5 different event types
- Use `preventDefault()` appropriately
- Log events to console for debugging
- Handle edge cases (empty inputs, invalid data, etc.)
- Test keyboard, mouse, and form events
- Update DOM based on events

### Super Challenge: Advanced Patterns

Implement these advanced concepts:

1. **Debouncing** - Delay action until user stops typing
2. **Throttling** - Limit event handler execution frequency
3. **Event Filtering** - Only handle specific events matching criteria
4. **Custom Events** - Create and dispatch your own events
5. **Event Objects** - Access and log all event properties

---

## Summary

You've now learned:
✓ Basic event handling with addEventListener()
✓ Different event types and when to use them
✓ The event object and its properties
✓ Event delegation pattern for efficiency
✓ Form validation with multiple events
✓ Keyboard and mouse event handling
✓ preventDefault() and stopPropagation()
✓ Real-world patterns like debouncing

Continue practicing and you'll master JavaScript event handling!
