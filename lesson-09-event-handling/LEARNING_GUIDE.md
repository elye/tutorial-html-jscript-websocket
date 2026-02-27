# Learning Guide: Event Handling & User Interaction

## Table of Contents
1. [What are Events?](#what-are-events)
2. [addEventListener vs onclick](#addeventlistener-vs-onclick)
3. [Event Object and Properties](#event-object-and-properties)
4. [preventDefault() and stopPropagation()](#preventdefault-and-stoppropagation)
5. [Event Delegation Pattern](#event-delegation-pattern)
6. [Keyboard Events](#keyboard-events)
7. [Mouse Events](#mouse-events)
8. [Form Events](#form-events)
9. [Common Event Patterns](#common-event-patterns)
10. [Event Bubbling vs Capturing](#event-bubbling-vs-capturing)
11. [Common Mistakes](#common-mistakes)

---

## What are Events?

### Understanding Events

Events are actions or occurrences that happen in the browser. When a user interacts with a webpage, various events are triggered:

- **User clicks a button** → `click` event
- **User types in an input** → `input` event
- **User submits a form** → `submit` event
- **Page finishes loading** → `load` event
- **Mouse moves over element** → `mousemove` event

### Why Events Matter

Events are the bridge between user actions and application responses. Without events, websites would be static and non-interactive.

```html
<button id="myBtn">Click me!</button>
```

```javascript
// When user clicks the button, we want to respond
// This is done through events
const btn = document.getElementById('myBtn');

btn.addEventListener('click', () => {
    console.log('Button was clicked!');
});
```

### Event Flow

When something happens on a page:
1. Browser detects the action (e.g., click)
2. Browser creates an `Event` object with details
3. JavaScript code listening for that event responds
4. Event object contains information about what happened

---

## addEventListener vs onclick

### The Old Way: onclick

```html
<!-- Inline onclick attribute -->
<button onclick="handleClick()">Click me</button>

<!-- Element property -->
<script>
    const btn = document.getElementById('myBtn');
    btn.onclick = function() {
        console.log('Clicked!');
    };
</script>
```

**Problems with onclick:**
- Can only attach one listener per event type
- Mixes HTML and JavaScript (bad practice)
- Harder to remove listeners
- Less flexible

### The Modern Way: addEventListener()

```javascript
const btn = document.getElementById('myBtn');

// Add click event listener
btn.addEventListener('click', () => {
    console.log('Button clicked!');
});

// Can add multiple listeners to same event
btn.addEventListener('click', () => {
    console.log('Another handler for same click!');
});

// Both handlers will execute when clicked
```

**Advantages of addEventListener():**
- Can attach multiple listeners to same event
- Keeps HTML clean (separation of concerns)
- Easier to remove listeners
- More control and flexibility
- Standard way across all browsers

### Why Use addEventListener()?

```javascript
// Good practice: addEventListener()
element.addEventListener('click', handler);

// Bad practice: inline onclick
element.onclick = handler;  // Replaces previous listener!
```

When you use `element.onclick = handler`, it overwrites any previous onclick listener. With `addEventListener()`, you can add as many listeners as you want.

---

## Event Object and Properties

### What is the Event Object?

When an event occurs, the browser creates an `Event` object containing all information about what happened. This object is automatically passed to your event handler.

```javascript
element.addEventListener('click', (event) => {
    // 'event' is the Event object
    // It contains information about the click
    console.log(event);
});
```

### Common Event Properties

#### Universal Properties (All Events)

```javascript
element.addEventListener('click', (event) => {
    // Event type - what kind of event is this?
    event.type;  // 'click', 'input', 'submit', etc.

    // The element that triggered the event
    event.target;  // The clicked button, typed input, etc.

    // The element that the listener is attached to
    event.currentTarget;  // Usually same as target

    // Does this event bubble up?
    event.bubbles;  // true or false

    // Can preventDefault() be called?
    event.cancelable;  // true or false

    // When did the event occur?
    event.timeStamp;  // Milliseconds since page loaded
});
```

#### Keyboard Event Properties

```javascript
document.addEventListener('keydown', (event) => {
    // Which key was pressed?
    event.key;  // 'a', 'Enter', 'Shift', 'ArrowUp', etc.

    // Physical key position (same for all keyboards)
    event.code;  // 'KeyA', 'Enter', 'ShiftLeft', 'ArrowUp', etc.

    // Deprecated but still used - numeric code
    event.keyCode;  // 65 for 'a', 13 for 'Enter', etc.

    // Are modifier keys currently pressed?
    event.ctrlKey;   // true if Ctrl is held
    event.shiftKey;  // true if Shift is held
    event.altKey;    // true if Alt is held

    // Is key being held down (auto-repeat)?
    event.repeat;  // true if auto-repeating
});
```

#### Mouse Event Properties

```javascript
element.addEventListener('click', (event) => {
    // Mouse position relative to browser window (viewport)
    event.clientX;  // Horizontal position in pixels
    event.clientY;  // Vertical position in pixels

    // Mouse position relative to entire page
    event.pageX;  // Horizontal position in page
    event.pageY;  // Vertical position in page

    // Mouse position relative to the target element
    event.offsetX;  // Horizontal offset from element
    event.offsetY;  // Vertical offset from element

    // Which mouse button was pressed?
    event.button;  // 0=left, 1=middle, 2=right

    // Which buttons are currently pressed?
    event.buttons;  // Bitmask of pressed buttons
});
```

### Practical Example

```javascript
const input = document.getElementById('myInput');

input.addEventListener('input', (event) => {
    // Get the text the user typed
    const userText = event.target.value;

    // Do something with the text
    console.log(`User typed: ${userText}`);

    // The input element itself
    console.log(`Element: ${event.target.tagName}`);  // INPUT

    // Type of event
    console.log(`Event type: ${event.type}`);  // 'input'
});
```

---

## preventDefault() and stopPropagation()

### preventDefault() - Stop Default Behavior

Some elements have default behaviors. For example:
- Form submits and reloads the page
- Links navigate to a new page
- Right-click shows context menu

`preventDefault()` stops these default behaviors.

```javascript
// Example 1: Prevent form submission
const form = document.getElementById('myForm');
form.addEventListener('submit', (event) => {
    // Stop the form from submitting and reloading page
    event.preventDefault();

    // Now we can handle form data ourselves
    const formData = new FormData(form);
    console.log('Form submitted with:', formData);
});

// Example 2: Prevent link navigation
const link = document.getElementById('myLink');
link.addEventListener('click', (event) => {
    event.preventDefault();
    console.log('Link click prevented!');
    // Do something else instead of navigating
});

// Example 3: Prevent right-click context menu
document.addEventListener('contextmenu', (event) => {
    event.preventDefault();
    console.log('Context menu disabled!');
});
```

### When to Use preventDefault()

Use `preventDefault()` when you want custom behavior instead of the browser default:
- Submit form with AJAX instead of page reload
- Add custom link behavior
- Capture keyboard shortcuts
- Disable right-click menu

### stopPropagation() - Stop Event Bubbling

Events bubble up through parent elements. `stopPropagation()` stops this bubbling.

```javascript
// HTML Structure:
// <div id="outer">
//   <div id="middle">
//     <div id="inner"></div>
//   </div>
// </div>

const outer = document.getElementById('outer');
const middle = document.getElementById('middle');
const inner = document.getElementById('inner');

// Without stopPropagation(), clicking inner fires all three handlers
outer.addEventListener('click', () => console.log('Outer clicked'));
middle.addEventListener('click', () => console.log('Middle clicked'));
inner.addEventListener('click', () => console.log('Inner clicked'));

// With stopPropagation() on inner:
inner.addEventListener('click', (event) => {
    console.log('Inner clicked');
    event.stopPropagation();  // Stops bubbling to middle and outer
});
```

### preventDefault() vs stopPropagation()

These do completely different things:

```javascript
element.addEventListener('click', (event) => {
    // preventDefault() stops default action (form submit, link nav, etc.)
    // Doesn't affect bubbling
    event.preventDefault();

    // stopPropagation() stops event bubbling to parents
    // Doesn't affect default action
    event.stopPropagation();

    // stopImmediatePropagation() does both AND prevents other handlers
    event.stopImmediatePropagation();
});
```

---

## Event Delegation Pattern

### The Problem: Too Many Listeners

```javascript
// BAD: Adding listener to each item
const items = document.querySelectorAll('.item');
items.forEach(item => {
    item.addEventListener('click', handleItemClick);  // 100 listeners!
});

// If you add more items dynamically, they won't have listeners
const newItem = document.createElement('div');
newItem.className = 'item';
container.appendChild(newItem);
// This new item won't have the click listener!
```

### The Solution: Event Delegation

Instead of listening on each item, listen on the parent and check the target.

```javascript
// GOOD: One listener on parent handles all children
const container = document.getElementById('itemContainer');

container.addEventListener('click', (event) => {
    // Check if clicked element is an item
    if (event.target.classList.contains('item')) {
        handleItemClick(event);
    }
});

// New items added later will still work!
const newItem = document.createElement('div');
newItem.className = 'item';
container.appendChild(newItem);
// This new item will trigger the parent's listener
```

### Why Event Delegation?

**Benefits:**
1. **Performance** - One listener instead of many
2. **Simplicity** - Less code to manage
3. **Dynamic elements** - Works with elements added later
4. **Easier cleanup** - Remove one listener instead of many

### Practical Example: Todo List

```html
<ul id="todoList">
    <li class="todo-item" data-id="1">
        Learn JavaScript
        <button class="delete-btn">Delete</button>
    </li>
    <li class="todo-item" data-id="2">
        Build a project
        <button class="delete-btn">Delete</button>
    </li>
</ul>
```

```javascript
const todoList = document.getElementById('todoList');

// One listener on the list handles both items
todoList.addEventListener('click', (event) => {
    // Check what was actually clicked
    if (event.target.classList.contains('delete-btn')) {
        // Delete button was clicked
        const todoItem = event.target.closest('.todo-item');
        const todoId = todoItem.getAttribute('data-id');
        console.log(`Delete todo ${todoId}`);
        todoItem.remove();
    }

    if (event.target.classList.contains('todo-item')) {
        // Item itself was clicked
        console.log(`Todo selected: ${event.target.textContent}`);
    }
});

// Add new todo dynamically
function addTodo(text) {
    const li = document.createElement('li');
    li.className = 'todo-item';
    li.innerHTML = `
        ${text}
        <button class="delete-btn">Delete</button>
    `;
    todoList.appendChild(li);
    // No need to add listeners! Parent listener handles it
}
```

### Event Delegation with closest()

The `closest()` method finds the nearest parent matching a selector:

```javascript
// HTML: <div class="card"><button>Click me</button></div>

document.addEventListener('click', (event) => {
    // Find nearest parent with .card class
    const card = event.target.closest('.card');

    if (card) {
        console.log('Click was inside a card:', card);
    }
});
```

---

## Keyboard Events

### Types of Keyboard Events

```javascript
document.addEventListener('keydown', handler);   // Key pressed
document.addEventListener('keyup', handler);     // Key released
document.addEventListener('keypress', handler);  // Character typed (deprecated)
```

### Key Property

The `event.key` property tells you which key was pressed:

```javascript
document.addEventListener('keydown', (event) => {
    // Regular characters
    event.key === 'a';           // Letter 'a'
    event.key === '5';           // Number '5'

    // Special keys
    event.key === 'Enter';       // Return/Enter
    event.key === 'Escape';      // Esc key
    event.key === 'Tab';         // Tab key
    event.key === 'Backspace';   // Backspace key
    event.key === ' ';           // Spacebar
    event.key === 'ArrowUp';     // Arrow keys
    event.key === 'ArrowDown';
    event.key === 'ArrowLeft';
    event.key === 'ArrowRight';
    event.key === 'Shift';       // Modifier key
    event.key === 'Control';     // Ctrl key
    event.key === 'Alt';         // Alt key
});
```

### Detecting Modifier Keys

```javascript
document.addEventListener('keydown', (event) => {
    // Check if Ctrl is held while pressing another key
    if (event.ctrlKey && event.key === 's') {
        event.preventDefault();
        console.log('Ctrl+S - save!');
    }

    // Check if Shift is held
    if (event.shiftKey && event.key === 'ArrowUp') {
        console.log('Shift+Up Arrow');
    }

    // Check if Alt is held
    if (event.altKey) {
        console.log('Alt key is pressed');
    }
});
```

### Practical Example: Keyboard Shortcuts

```javascript
// Implement custom keyboard shortcuts
document.addEventListener('keydown', (event) => {
    // Ctrl+Enter to submit form
    if (event.ctrlKey && event.key === 'Enter') {
        event.preventDefault();
        submitForm();
    }

    // Esc to close modal
    if (event.key === 'Escape') {
        closeModal();
    }

    // NumberPad 1-9 for quick navigation
    if (event.key >= '1' && event.key <= '9') {
        const menuItem = document.querySelector(`[data-num="${event.key}"]`);
        if (menuItem) {
            menuItem.click();
        }
    }
});
```

### keydown vs keyup vs keypress

```javascript
element.addEventListener('keydown', (event) => {
    // Fires when key is pressed (before character appears)
    // Includes special keys (arrows, delete, etc.)
    console.log('keydown:', event.key);
});

element.addEventListener('keyup', (event) => {
    // Fires when key is released
    // Good for detecting when user stops typing
    console.log('keyup:', event.key);
});

element.addEventListener('keypress', (event) => {
    // DEPRECATED - only fires for character keys
    // Doesn't fire for backspace, arrows, etc.
    // Avoid using this
    console.log('keypress:', event.key);
});
```

---

## Mouse Events

### Common Mouse Events

```javascript
element.addEventListener('click', handler);       // Single click
element.addEventListener('dblclick', handler);    // Double click
element.addEventListener('mousedown', handler);   // Button pressed
element.addEventListener('mouseup', handler);     // Button released
element.addEventListener('mousemove', handler);   // Move over element
element.addEventListener('mouseover', handler);   // Enter element (bubbles)
element.addEventListener('mouseout', handler);    // Leave element (bubbles)
element.addEventListener('mouseenter', handler);  // Enter element (no bubble)
element.addEventListener('mouseleave', handler);  // Leave element (no bubble)
element.addEventListener('mousewheel', handler);  // Scroll wheel
```

### Mouse Position

```javascript
element.addEventListener('click', (event) => {
    // Position relative to viewport (visible window)
    event.clientX;  // Horizontal distance from left edge of window
    event.clientY;  // Vertical distance from top of window

    // Position relative to entire page (including scroll)
    event.pageX;    // Horizontal distance from left edge of page
    event.pageY;    // Vertical distance from top of page

    // Position relative to the target element
    event.offsetX;  // Horizontal distance from left of element
    event.offsetY;  // Vertical distance from top of element
});
```

### Mouse Button Detection

```javascript
element.addEventListener('click', (event) => {
    // Which button was clicked?
    if (event.button === 0) {
        console.log('Left click');
    } else if (event.button === 1) {
        console.log('Middle click');
    } else if (event.button === 2) {
        console.log('Right click');
    }
});

// To detect right-click specifically:
element.addEventListener('contextmenu', (event) => {
    event.preventDefault();  // Disable context menu
    console.log('Right-click detected at:', event.clientX, event.clientY);
});
```

### mouseover vs mouseenter

```javascript
// mouseover - BUBBLES (fires for nested elements too)
element.addEventListener('mouseover', () => {
    console.log('Mouse over');
});

// mouseenter - NO BUBBLE (only fires for this element)
element.addEventListener('mouseenter', () => {
    console.log('Mouse enter');
});

// When moving from element to child element:
// - mouseover fires on child (bubbles)
// - mouseenter doesn't fire (no bubble)
```

### Practical Example: Tooltip

```html
<div class="tooltip-trigger">Hover me</div>
<div class="tooltip" style="display: none;">This is a tooltip</div>
```

```javascript
const trigger = document.querySelector('.tooltip-trigger');
const tooltip = document.querySelector('.tooltip');

trigger.addEventListener('mouseenter', () => {
    tooltip.style.display = 'block';
});

trigger.addEventListener('mouseleave', () => {
    tooltip.style.display = 'none';
});
```

---

## Form Events

### Common Form Events

```javascript
// Fires when user changes input value/state
input.addEventListener('input', handler);

// Fires when field loses focus (after user leaves)
input.addEventListener('change', handler);

// Fires when field receives focus
input.addEventListener('focus', handler);

// Fires when field loses focus
input.addEventListener('blur', handler);

// Fires when form is submitted
form.addEventListener('submit', handler);

// Fires when form reset button is clicked
form.addEventListener('reset', handler);
```

### Real-time Validation Example

```html
<form id="myForm">
    <input type="text" id="username" placeholder="Username" minlength="3">
    <span class="error"></span>
    <button type="submit">Submit</button>
</form>
```

```javascript
const input = document.getElementById('username');
const errorSpan = document.querySelector('.error');

// Show error in real-time as user types
input.addEventListener('input', (event) => {
    const value = event.target.value;

    if (value.length < 3) {
        errorSpan.textContent = 'Username must be at least 3 characters';
    } else {
        errorSpan.textContent = '';
    }
});

// Validate when field loses focus
input.addEventListener('blur', (event) => {
    if (event.target.value.length < 3) {
        input.style.borderColor = 'red';
    }
});

// Clear error when field gets focus
input.addEventListener('focus', () => {
    errorSpan.textContent = '';
    input.style.borderColor = '';
});
```

### Form Submission with ValidationExample

```javascript
const form = document.getElementById('myForm');

form.addEventListener('submit', (event) => {
    // Get form data
    const username = document.getElementById('username').value;
    const email = document.getElementById('email').value;

    // Validate
    if (!username || !email) {
        event.preventDefault();  // Stop form submission
        alert('Please fill in all fields');
        return;
    }

    // If validation passes, form submits normally
    console.log('Form is valid, submitting...');
});

form.addEventListener('reset', () => {
    console.log('Form was reset');
});
```

### input vs change Events

```javascript
const input = document.getElementById('myInput');

// input: Fires on every keystroke
input.addEventListener('input', () => {
    console.log('User is typing:', input.value);
});

// change: Fires only when user leaves field
input.addEventListener('change', () => {
    console.log('Final value:', input.value);
});
```

---

## Common Event Patterns

### Pattern 1: Debouncing

Debouncing delays action until user stops doing something (e.g., stops typing).

```javascript
// Use case: Save text to server after user stops typing

const textarea = document.getElementById('textarea');
let saveTimeout;

textarea.addEventListener('input', (event) => {
    // Clear the previous timeout
    clearTimeout(saveTimeout);

    // Set new timeout (only runs if no input for 1 second)
    saveTimeout = setTimeout(() => {
        saveToServer(event.target.value);
        console.log('Auto-saved!');
    }, 1000);
});
```

### Pattern 2: Real-time Filtering

Filter displayed items as user types.

```javascript
const searchInput = document.getElementById('search');
const items = document.querySelectorAll('.item');

searchInput.addEventListener('input', (event) => {
    const searchTerm = event.target.value.toLowerCase();

    items.forEach(item => {
        const itemText = item.textContent.toLowerCase();

        if (itemText.includes(searchTerm)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
});
```

### Pattern 3: Conditional Event Handling

Only handle event if certain conditions are met.

```javascript
const enableCheckbox = document.getElementById('enableFeature');
const feature = document.getElementById('feature');

enableCheckbox.addEventListener('change', (event) => {
    if (event.target.checked) {
        // Enable the feature
        feature.addEventListener('click', handleFeatureClick);
    } else {
        // Disable the feature
        feature.removeEventListener('click', handleFeatureClick);
    }
});

function handleFeatureClick() {
    console.log('Feature clicked');
}
```

### Pattern 4: Event Filtering

Handle specific children in delegated events.

```javascript
list.addEventListener('click', (event) => {
    // Only handle clicks on .delete-btn, not entire list
    if (!event.target.classList.contains('delete-btn')) {
        return;
    }

    // Handle delete
    const item = event.target.closest('.list-item');
    item.remove();
});
```

---

## Event Bubbling vs Capturing

### Event Propagation Phases

When an event occurs, it goes through three phases:

1. **Capturing Phase**: Event goes DOWN from root to target
2. **Target Phase**: Event reaches the target element
3. **Bubbling Phase**: Event goes UP from target to root

```html
<div id="outer">          <!-- Phase 1: Capturing, Phase 3: Bubbling -->
    <div id="middle">      <!-- Phase 1: Capturing, Phase 3: Bubbling -->
        <button id="btn">Click</button>  <!-- Phase 2: Target -->
    </div>
</div>
```

```javascript
// By default, listeners respond during bubbling phase
document.addEventListener('click', () => {
    console.log('Document: Bubbling phase');
});

// To listen during capturing phase, use third parameter: true
document.addEventListener('click', () => {
    console.log('Document: Capturing phase');
}, true);  // true = capturing phase
```

### Event Bubbling (Default)

```javascript
outer.addEventListener('click', () => console.log('1. Outer'));
middle.addEventListener('click', () => console.log('2. Middle'));
btn.addEventListener('click', () => console.log('3. Button'));

// When button is clicked:
// Output:
// 3. Button
// 2. Middle (event bubbles up)
// 1. Outer (event bubbles up more)
```

### Event Capturing

```javascript
outer.addEventListener('click', () => console.log('1. Outer'), true);   // capturing
middle.addEventListener('click', () => console.log('2. Middle'), true); // capturing
btn.addEventListener('click', () => console.log('3. Button'));          // bubbling

// When button is clicked:
// Output:
// 1. Outer (capturing phase)
// 2. Middle (capturing phase)
// 3. Button (target and bubbling)
```

### Controlling Propagation

```javascript
btn.addEventListener('click', (event) => {
    console.log('Button clicked');

    // Stop event from bubbling to parent
    event.stopPropagation();

    // This prevents outer and middle click handlers from firing
});
```

---

## Common Mistakes

### Mistake 1: Can't Remove Listener Without Function Reference

```javascript
// WRONG: Will fail because function reference is lost
element.addEventListener('click', () => {
    console.log('Clicked');
});

element.removeEventListener('click', () => {
    console.log('Clicked');
});  // Doesn't work! Different function instance

// CORRECT: Save reference
const handler = () => console.log('Clicked');
element.addEventListener('click', handler);
element.removeEventListener('click', handler);  // Works!
```

### Mistake 2: Using onclick Instead of addEventListener()

```javascript
// BAD: Overwrites previous listener
btn.onclick = handler1;
btn.onclick = handler2;  // handler1 is lost!

// GOOD: Both handlers execute
btn.addEventListener('click', handler1);
btn.addEventListener('click', handler2);
```

### Mistake 3: Forgetting preventDefault()

```javascript
// WRONG: Form still submits
form.addEventListener('submit', (event) => {
    // validate...
    console.log('Form validated');
});

// CORRECT: Prevent default form submission
form.addEventListener('submit', (event) => {
    event.preventDefault();  // Stops page reload
    // Can now handle form data with JavaScript
    validateAndSubmitWithAJAX();
});
```

### Mistake 4: Confusing event.target and event.currentTarget

```javascript
// HTML: <div id="parent"><button id="child">Click</button></div>

parent.addEventListener('click', (event) => {
    event.target;        // The actual clicked element (button)
    event.currentTarget;  // The element with the listener (div)

    // These are different!
});
```

### Mistake 5: Adding Too Many Listeners

```javascript
// WRONG: 100 listeners (bad performance)
items.forEach(item => {
    item.addEventListener('click', handler);
});

// CORRECT: 1 listener using delegation
container.addEventListener('click', (event) => {
    if (event.target.classList.contains('item')) {
        handler(event);
    }
});
```

---

## Summary

### Key Points to Remember

✓ Use `addEventListener()` for attaching event handlers
✓ The Event object contains all information about what happened
✓ Use `event.target` to see which element was clicked
✓ Use `preventDefault()` to stop default behavior
✓ Use `stopPropagation()` to stop event bubbling
✓ Use event delegation for dynamic elements
✓ Store function references to remove listeners later
✓ Understand event bubbling and the propagation phases
✓ Choose the right event: input vs change, mouseover vs mouseenter
✓ Implement patterns like debouncing for better UX

### Next Steps

1. Try modifying the event handlers in the interactive demo
2. Open the console and watch event logs
3. Experiment with preventDefault() and stopPropagation()
4. Test event delegation with dynamically added elements
5. Complete the exercises in EXERCISE.md

Happy learning!
