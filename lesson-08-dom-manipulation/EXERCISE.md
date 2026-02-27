# Lesson 8: Exercises - DOM Manipulation Basics

This file contains practice exercises for DOM manipulation. Work through them in order, starting with Easy exercises, then Medium, then Hard.

Each exercise begins with requirements and example HTML/setup. Try to solve it before looking at the solution.

---

## Exercise 1: Select and Modify Text Content (Easy)

### Objective
Practice selecting elements and modifying their text content using various methods.

### Requirements

1. **Task 1.1:** Select the element with ID "greeting" and change its text to "Hello, JavaScript!"
2. **Task 1.2:** Select ALL elements with class "item" and log their text content to the console
3. **Task 1.3:** Select the first paragraph and change its text to "This text was changed by JavaScript"

### Setup HTML

```html
<div id="greeting">Original greeting text</div>

<ul>
    <li class="item">Item 1</li>
    <li class="item">Item 2</li>
    <li class="item">Item 3</li>
</ul>

<p>This is a paragraph</p>
```

### Your Solution

Write your code here. Try to solve it before looking at the answer!

```javascript
// Task 1.1: Select element with ID and change text
// (Your code here)

// Task 1.2: Select all items and log their text
// (Your code here)

// Task 1.3: Select first paragraph and change text
// (Your code here)
```

### Solution

```javascript
// Task 1.1: Using getElementById
const greeting = document.getElementById('greeting');
greeting.textContent = 'Hello, JavaScript!';

// Task 1.2: Using querySelectorAll
const items = document.querySelectorAll('.item');
items.forEach((item, index) => {
    console.log(`Item ${index + 1}: ${item.textContent}`);
});

// Task 1.3: Using querySelector
const firstPara = document.querySelector('p');
firstPara.textContent = 'This text was changed by JavaScript';
```

### Explanation

- **getElementById:** Returns one element with the specified ID
- **querySelectorAll:** Returns all elements matching the selector (as a NodeList)
- **forEach:** Iterates through each element in the NodeList
- **querySelector:** Returns the first element matching the selector

### Try This Challenge

Modify the code to:
1. Change multiple elements with different methods
2. Log the original text before changing it
3. Count how many items were changed

---

## Exercise 2: Add and Remove Classes (Easy)

### Objective
Learn to manipulate CSS classes to change element styling.

### Requirements

1. **Task 2.1:** Add class "highlight" to the element with ID "special"
2. **Task 2.2:** Remove class "disabled" from all buttons
3. **Task 2.3:** Toggle class "active" on the element with ID "toggle-me" when a button is clicked

### Setup HTML and CSS

```html
<style>
    .highlight {
        background-color: yellow;
        font-weight: bold;
    }
    .disabled {
        opacity: 0.5;
        cursor: not-allowed;
    }
    .active {
        background-color: green;
        color: white;
    }
</style>

<div id="special">This will be highlighted</div>

<button class="disabled">Button 1</button>
<button class="disabled">Button 2</button>

<div id="toggle-me">Click the button to toggle my style</div>
<button id="toggle-button">Toggle Active</button>
```

### Your Solution

```javascript
// Task 2.1: Add highlight class
// (Your code here)

// Task 2.2: Remove disabled class from all buttons
// (Your code here)

// Task 2.3: Toggle active class on button click
// (Your code here)
```

### Solution

```javascript
// Task 2.1: Add a class
const special = document.getElementById('special');
special.classList.add('highlight');

// Task 2.2: Remove a class from multiple elements
const buttons = document.querySelectorAll('button.disabled');
buttons.forEach(button => {
    button.classList.remove('disabled');
});

// Task 2.3: Toggle class on click
const toggleMe = document.getElementById('toggle-me');
const toggleButton = document.getElementById('toggle-button');

toggleButton.addEventListener('click', () => {
    toggleMe.classList.toggle('active');
});
```

### Explanation

- **classList.add():** Adds a class without removing other classes
- **classList.remove():** Removes a class from an element
- **classList.toggle():** Adds class if missing, removes if present
- **addEventListener:** Responds to button clicks

### Try This Challenge

Enhance the code to:
1. Add multiple classes at once with `classList.add('class1', 'class2')`
2. Check if an element has a class using `classList.contains()`
3. Display the current classes in the console

---

## Exercise 3: Create and Append Elements (Medium)

### Objective
Build HTML dynamically using JavaScript.

### Requirements

1. **Task 3.1:** Create a list (using createElement) with 5 items and add it to the page
2. **Task 3.2:** When a button is clicked, add a new paragraph to a container
3. **Task 3.3:** Create a table with 3 rows and 3 columns and insert it into the page

### Setup HTML

```html
<div id="container">
    <h3>My List Will Go Here</h3>
</div>

<button id="add-paragraph">Add Paragraph</button>
<div id="paragraphs"></div>

<div id="table-container">
    <h3>My Table Will Go Here</h3>
</div>
```

### Your Solution

```javascript
// Task 3.1: Create and append a list
// (Your code here)

// Task 3.2: Add paragraph on button click
// (Your code here)

// Task 3.3: Create and insert a table
// (Your code here)
```

### Solution

```javascript
// Task 3.1: Create a list with items
const container = document.getElementById('container');
const list = document.createElement('ul');

for (let i = 1; i <= 5; i++) {
    const item = document.createElement('li');
    item.textContent = `Item ${i}`;
    list.appendChild(item);
}

container.appendChild(list);

// Task 3.2: Add paragraph on button click
let paraCount = 0;
const addButton = document.getElementById('add-paragraph');
const paraCont = document.getElementById('paragraphs');

addButton.addEventListener('click', () => {
    paraCount++;
    const para = document.createElement('p');
    para.textContent = `This is paragraph number ${paraCount}`;
    para.style.backgroundColor = '#f0f0f0';
    para.style.padding = '10px';
    para.style.margin = '5px 0';
    paraCont.appendChild(para);
});

// Task 3.3: Create and insert a table
const tableContainer = document.getElementById('table-container');
const table = document.createElement('table');
table.style.border = '1px solid black';

for (let row = 0; row < 3; row++) {
    const tr = document.createElement('tr');

    for (let col = 0; col < 3; col++) {
        const td = document.createElement('td');
        td.textContent = `Row ${row + 1}, Col ${col + 1}`;
        td.style.border = '1px solid black';
        td.style.padding = '10px';
        tr.appendChild(td);
    }

    table.appendChild(tr);
}

tableContainer.appendChild(table);
```

### Explanation

- **createElement():** Creates a new element in memory
- **appendChild():** Adds an element as the last child
- **Loops:** Used to create multiple similar elements
- **style property:** Sets inline CSS styles

### Try This Challenge

Make it more advanced:
1. Add a delete button to each paragraph
2. Use innerHTML instead of creating individual elements
3. Add alternating row colors to the table using classes

---

## Exercise 4: Build a Todo List (Hard)

### Objective
Build a complete, functional todo list application using DOM manipulation.

### Requirements

1. **Feature 1:** Display existing todos (use sample data)
2. **Feature 2:** Add new todos by typing text and clicking a button
3. **Feature 3:** Mark todos as complete (toggle a "done" class)
4. **Feature 4:** Delete individual todos
5. **Feature 5:** Clear all todos with one button
6. **Feature 6:** Display count of completed vs total todos

### Setup HTML

```html
<!DOCTYPE html>
<html>
<head>
    <style>
        .todo-app {
            max-width: 500px;
            margin: 20px auto;
            font-family: Arial;
        }
        .input-section {
            margin-bottom: 20px;
        }
        .input-section input {
            width: 70%;
            padding: 10px;
            font-size: 16px;
        }
        .input-section button {
            padding: 10px 20px;
            font-size: 16px;
        }
        .todo-list {
            list-style: none;
            padding: 0;
        }
        .todo-item {
            display: flex;
            align-items: center;
            padding: 15px;
            border: 1px solid #ddd;
            margin-bottom: 10px;
            border-radius: 5px;
            background-color: #f9f9f9;
        }
        .todo-item.done {
            background-color: #e8f5e9;
            opacity: 0.6;
        }
        .todo-item.done .todo-text {
            text-decoration: line-through;
            color: #999;
        }
        .todo-checkbox {
            width: 20px;
            height: 20px;
            margin-right: 15px;
            cursor: pointer;
        }
        .todo-text {
            flex: 1;
            font-size: 16px;
        }
        .delete-btn {
            background-color: #f44336;
            color: white;
            border: none;
            padding: 5px 10px;
            border-radius: 3px;
            cursor: pointer;
        }
        .delete-btn:hover {
            background-color: #d32f2f;
        }
        .stats {
            background-color: #e3f2fd;
            padding: 15px;
            border-radius: 5px;
            margin-bottom: 20px;
        }
        .clear-btn {
            background-color: #ff9800;
            color: white;
            padding: 10px 20px;
            border: none;
            border-radius: 3px;
            cursor: pointer;
        }
    </style>
</head>
<body>
    <div class="todo-app">
        <h1>My Todo List</h1>

        <div class="stats">
            <p>Total: <span id="total-count">0</span></p>
            <p>Completed: <span id="completed-count">0</span></p>
        </div>

        <div class="input-section">
            <input type="text" id="todo-input" placeholder="Add a new todo...">
            <button id="add-btn">Add</button>
        </div>

        <ul class="todo-list" id="todo-list"></ul>

        <button class="clear-btn" id="clear-btn">Clear All</button>
    </div>
</body>
</html>
```

### Your Solution

Write a complete todo application:

```javascript
// Sample todo data to start with
const initialTodos = [
    'Learn DOM manipulation',
    'Build a todo list',
    'Master JavaScript'
];

// (Your code here)
```

### Solution

```javascript
// Sample todo data to start with
const initialTodos = [
    'Learn DOM manipulation',
    'Build a todo list',
    'Master JavaScript'
];

// Store todos in memory
let todos = [...initialTodos];

// Get references to DOM elements
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');

// Initialize: Display initial todos
function render() {
    // Clear the list
    todoList.innerHTML = '';

    // Add each todo
    todos.forEach((todo, index) => {
        // Create list item
        const li = document.createElement('li');
        li.className = 'todo-item';
        li.id = `todo-${index}`;

        // Create checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed || false;

        // Create text span
        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text || todo;

        // Create delete button
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';

        // Add events
        checkbox.addEventListener('change', () => toggleTodo(index));
        deleteBtn.addEventListener('click', () => deleteTodo(index));

        // Check if done to add class
        if (todo.completed) {
            li.classList.add('done');
        }

        // Assemble the item
        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);

        // Add to list
        todoList.appendChild(li);
    });

    // Update stats
    updateStats();
}

// Add a new todo
function addTodo() {
    const text = todoInput.value.trim();

    if (text === '') {
        alert('Please enter a todo');
        return;
    }

    // Add to todos array
    todos.push({
        text: text,
        completed: false
    });

    // Clear input
    todoInput.value = '';

    // Re-render
    render();
}

// Toggle todo completion
function toggleTodo(index) {
    if (typeof todos[index] === 'string') {
        // Convert old format to new format
        todos[index] = {
            text: todos[index],
            completed: false
        };
    }

    // Toggle completed
    todos[index].completed = !todos[index].completed;

    // Re-render
    render();
}

// Delete a todo
function deleteTodo(index) {
    todos.splice(index, 1);
    render();
}

// Clear all todos
function clearAll() {
    if (confirm('Are you sure you want to delete all todos?')) {
        todos = [];
        render();
    }
}

// Update statistics
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;

    totalCount.textContent = total;
    completedCount.textContent = completed;
}

// Event listeners for buttons
addBtn.addEventListener('click', addTodo);
clearBtn.addEventListener('click', clearAll);

// Allow pressing Enter to add todo
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Initial render
render();
```

### Explanation

**Key Concepts Used:**

1. **Data Structure:** Todos stored as objects with text and completed properties
2. **Rendering:** The `render()` function rebuilds the list from the data
3. **Event Handling:** Each button has click listeners
4. **DOM Manipulation:** Creating elements, adding classes, removing elements
5. **Array Methods:** `forEach`, `filter`, `splice`
6. **Conditional Logic:** Checking if todos are completed

**Important Patterns:**

- **Separation of concerns:** Data (todos array) separate from UI (DOM)
- **Single source of truth:** Array is the source, DOM is the display
- **Re-render on change:** Every update calls `render()` to sync DOM with data
- **Event delegation concepts:** Even though we don't remove old listeners, we rebuild the list

### Try This Challenge

Make it even better:
1. **Persistence:** Save todos to localStorage so they survive page refresh
2. **Filtering:** Add buttons to show "All", "Active", or "Completed" todos
3. **Editing:** Double-click a todo to edit its text
4. **Drag and Drop:** Reorder todos by dragging
5. **Due Dates:** Add due date functionality
6. **Categories:** Organize todos by category

---

## Challenge Solutions - localStorage Version

Here's an enhanced version with localStorage:

```javascript
// Enhanced todo app with localStorage

const initialTodos = [
    { text: 'Learn DOM manipulation', completed: false },
    { text: 'Build a todo list', completed: false }
];

let todos = [];

const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');
const clearBtn = document.getElementById('clear-btn');
const totalCount = document.getElementById('total-count');
const completedCount = document.getElementById('completed-count');

// Load todos from localStorage
function loadTodos() {
    const saved = localStorage.getItem('myTodos');
    if (saved) {
        todos = JSON.parse(saved);
    } else {
        todos = [...initialTodos];
    }
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('myTodos', JSON.stringify(todos));
}

// Render todos
function render() {
    todoList.innerHTML = '';

    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = 'todo-item';
        if (todo.completed) li.classList.add('done');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'todo-checkbox';
        checkbox.checked = todo.completed;
        checkbox.addEventListener('change', () => {
            toggleTodo(index);
        });

        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = todo.text;

        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => {
            deleteTodo(index);
        });

        li.appendChild(checkbox);
        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    updateStats();
}

function addTodo() {
    const text = todoInput.value.trim();
    if (!text) {
        alert('Please enter a todo');
        return;
    }

    todos.push({ text, completed: false });
    todoInput.value = '';

    render();
    saveTodos();
}

function toggleTodo(index) {
    todos[index].completed = !todos[index].completed;
    render();
    saveTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    render();
    saveTodos();
}

function clearAll() {
    if (confirm('Delete all todos?')) {
        todos = [];
        render();
        saveTodos();
    }
}

function updateStats() {
    totalCount.textContent = todos.length;
    completedCount.textContent = todos.filter(t => t.completed).length;
}

addBtn.addEventListener('click', addTodo);
clearBtn.addEventListener('click', clearAll);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Initialize
loadTodos();
render();
```

---

## Summary: What You've Learned

### Exercise 1: Selection
- `getElementById()`, `querySelector()`, `querySelectorAll()`
- Accessing element properties like `textContent`

### Exercise 2: Class Manipulation
- `classList.add()`, `classList.remove()`, `classList.toggle()`
- Responding to user clicks with event listeners

### Exercise 3: Element Creation
- `createElement()` to build elements
- `appendChild()` to add them to the page
- Loops to create multiple elements
- The `style` property for inline CSS

### Exercise 4: Real Application
- Organizing code with functions
- Maintaining data separate from UI
- Re-rendering after changes
- Event handling
- Array methods for data manipulation

---

## Next Steps

After mastering these exercises:

1. **Add localStorage** - Persist data across page reloads
2. **Add animation** - Fade in/out elements with CSS transitions
3. **Add filtering** - Show only active, completed, or all todos
4. **Add categories** - Organize todos by type
5. **Add due dates** - Schedule todos with dates
6. **Build other apps** - Photo gallery, calculator, weather app, etc.

**The skills here are the foundation for all interactive web applications!**
