# Lesson 8: Learning Guide - DOM Manipulation Basics

## Complete Step-by-Step Tutorial

This guide walks you through DOM manipulation from the ground up. Read each step carefully, try the examples, and experiment with the code.

---

## Step 1: What is the DOM?

### Definition

The **Document Object Model (DOM)** is a programming interface that treats an HTML document as a tree structure. Each element, attribute, and piece of text becomes an object that JavaScript can interact with.

### The DOM Tree

When you write HTML:
```html
<html>
  <body>
    <div id="container">
      <p>Hello World</p>
      <button id="myButton">Click me</button>
    </div>
  </body>
</html>
```

The browser creates a tree structure:
```
Document
├── html
│   └── body
│       └── div#container
│           ├── p (text: "Hello World")
│           └── button#myButton (text: "Click me")
```

Each box in this tree is a **node**. Elements are nodes, text is nodes, comments are nodes. Everything is a node!

### Why Learn the DOM?

The DOM is how you:
- Respond to user interactions (clicks, typing, etc.)
- Update page content without reloading
- Build interactive applications
- Create engaging user experiences
- Validate form input
- Build single-page applications

### The Window and Document Objects

Two key global objects:
```javascript
// window: The global scope in browsers
window.alert('Hello');
window.setTimeout(() => {}, 1000);

// document: The DOM root - what we'll use most
document.getElementById('myId');
document.querySelector('.myClass');
```

---

## Step 2: Selecting Elements

Before you can modify an element, you must **select** it first. There are 5 main ways to do this.

### Method 1: getElementById()

Select a single element by its unique ID.

```javascript
// HTML: <div id="header"></div>
const element = document.getElementById('header');
console.log(element); // <div id="header"></div>
```

**Characteristics:**
- ✅ Fastest selection method
- ✅ IDs must be unique (guaranteed one result)
- ✅ Returns the element or `null`
- ✅ Simple and clear intent

**When to use:** Finding a specific unique element

### Method 2: querySelector()

Select the **first** element matching a CSS selector.

```javascript
// By class name
const el1 = document.querySelector('.highlight');

// By ID
const el2 = document.querySelector('#header');

// By tag
const el3 = document.querySelector('p');

// By attribute
const el4 = document.querySelector('[data-role="admin"]');

// Combining selectors
const el5 = document.querySelector('div.container > p.text-primary');
```

**Characteristics:**
- ✅ Flexible CSS selectors
- ✅ Returns first match or `null`
- ✅ Works with any selector valid in CSS
- ⚠️ Only returns one element (first match)

**When to use:** When you want to select one element with flexibility

### Method 3: querySelectorAll()

Select **all** elements matching a selector.

```javascript
// Select all paragraphs
const allPs = document.querySelectorAll('p');
console.log(allPs.length); // number of <p> tags

// Select all items with class
const items = document.querySelectorAll('.list-item');

// Iterate through results
items.forEach((item, index) => {
    console.log(`Item ${index}: ${item.textContent}`);
});
```

**Characteristics:**
- ✅ Returns all matching elements (as a NodeList)
- ✅ NodeList is array-like, supports forEach()
- ✅ Static collection (doesn't update if DOM changes)
- ✅ Returns empty NodeList if no matches

**Important:** querySelectorAll returns a static NodeList. If you add or remove elements after selection, the collection doesn't update.

**When to use:** When you need to work with multiple elements at once

### Method 4: getElementsByClassName()

Select all elements with a specific class name.

```javascript
// HTML: <p class="text"></p>
const elements = document.getElementsByClassName('text');
console.log(elements.length); // number of elements with class="text"
```

**Characteristics:**
- ⚠️ Returns a live HTMLCollection
- ⚠️ Only accepts class names, not complex selectors
- ✅ Updates automatically if DOM changes
- ✅ Slightly faster than querySelectorAll in some browsers

**Important:** HTMLCollection is **live**. If you modify the DOM, the collection updates automatically. This can cause unexpected behavior!

```javascript
// ⚠️ CAREFUL WITH LIVE COLLECTIONS:
const elements = document.getElementsByClassName('item');

// Be careful iterating and removing!
// Removing items changes the collection
for (let i = 0; i < elements.length; i++) {
    elements[i].remove(); // Problem: length changes!
}

// Better: Convert to array first
Array.from(elements).forEach(el => el.remove());
```

**When to use:** Only when you specifically need a live collection (rare)

### Method 5: getElementsByTagName()

Select all elements with a specific tag name.

```javascript
// Select all <p> tags
const paragraphs = document.getElementsByTagName('p');

// Select all <button> tags
const buttons = document.getElementsByTagName('button');

// Select everything
const everything = document.getElementsByTagName('*');
```

**Characteristics:**
- ⚠️ Returns a live HTMLCollection
- ✅ Good for selecting all of one type
- ✅ Updates automatically if DOM changes
- ⚠️ Same live collection issues as getElementsByClassName

**When to use:** When you want all elements of a type (and rarely)

### Comparison: Which Method to Use?

```javascript
// Need unique element? Use getElementById
const header = document.getElementById('header');

// Need first element matching selector? Use querySelector
const button = document.querySelector('.primary-button');

// Need all elements matching selector? Use querySelectorAll
const items = document.querySelectorAll('.list-item');

// Avoid getElementBy* methods - use querySelector methods instead!
```

**Best Practice:** Prefer `querySelector` and `querySelectorAll`. They're more flexible, more consistent, and are the modern standard.

---

## Step 3: Modifying Text Content

Now that you can select elements, let's change what they display.

### Property: textContent

Set or get the text content of an element.

```javascript
const element = document.getElementById('greeting');

// Get current text
console.log(element.textContent);

// Set new text
element.textContent = 'Hello, World!';

// Text with HTML characters
element.textContent = 'You owe me <$5>';
// Displays literally: "You owe me <$5>"
// HTML tags are NOT parsed
```

**Characteristics:**
- ✅ Sets only plain text
- ✅ HTML tags are treated as literal characters
- ✅ Safe to use with user input (no XSS vulnerability)
- ✅ Removes all child elements and replaces with text

**Key Point:** textContent does NOT parse HTML. If you write `<strong>bold</strong>`, it will display literally as text.

### Property: innerHTML

Set or get the HTML content of an element.

```javascript
const element = document.getElementById('content');

// Get current HTML (including tags)
console.log(element.innerHTML);
// Output: <p>Hello</p><p>World</p>

// Set HTML (tags are parsed and rendered)
element.innerHTML = '<p>New <strong>content</strong></p>';
// Now the element contains: <p>New <strong>content</strong></p>
// The <strong> tag is rendered as actual bold text
```

**Characteristics:**
- ⚠️ Parses and renders HTML markup
- ✅ Allows building complex HTML structures
- ⚠️ SECURITY RISK with untrusted input (XSS)
- ✅ Very useful with trusted content

### ⚠️ SECURITY: innerHTML and XSS Attacks

**Cross-Site Scripting (XSS)** is one of the most common web vulnerabilities.

```javascript
// ❌ DANGEROUS if userInput comes from user:
const userInput = '<img src=x onerror="alert(\'hacked\')">';
document.getElementById('output').innerHTML = userInput;
// The script will execute! Alert appears on screen.

// ✅ SAFE with innerHTML if content is trusted:
const template = '<div class="highlight">';
element.innerHTML = template;

// ✅ SAFE with user input using textContent:
element.textContent = userInput;
// Displays literally, script doesn't execute
```

**Rule:**
- Use `innerHTML` only with content you trust (templates, hardcoded HTML)
- Use `textContent` for user input to prevent XSS attacks
- If you must use `innerHTML` with user input, sanitize it first (use a library)

### Property: innerText

Get visible text only (respects CSS visibility).

```javascript
<div id="container">
    <p style="display: none;">Hidden text</p>
    <p>Visible text</p>
</div>

const container = document.getElementById('container');
console.log(container.textContent);  // Returns both: "Hidden textVisible text"
console.log(container.innerText);    // Returns only: "Visible text"
```

**Characteristics:**
- ✅ Returns only visible text (respects CSS)
- ⚠️ Slower (requires calculating layout)
- ⚠️ Less consistent across browsers
- ✅ Useful when you need user-visible content only

**Best Practice:** Use `textContent` for better performance. Use `innerText` only when you specifically need visibility-aware behavior.

### Comparison

```javascript
// Given this HTML:
<div id="test" style="display: none;">
    <p>Hello</p>
    <!-- Comment -->
    <p>World</p>
</div>

const el = document.getElementById('test');

// textContent: All text, including hidden
el.textContent;  // "HelloWorld" (plus whitespace)

// innerText: Only visible text
el.innerText;    // "" (empty - element is hidden)

// innerHTML: Raw HTML
el.innerHTML;    // '<p>Hello</p>\n    <!-- Comment -->\n    <p>World</p>'
```

---

## Step 4: Modifying Attributes

Attributes are extra information on elements: `id`, `src`, `href`, `data-*`, etc.

### Method: getAttribute()

Get an attribute value.

```javascript
const link = document.querySelector('a');

// Get href attribute
const url = link.getAttribute('href');
console.log(url); // "https://example.com"

// Get data attribute
const id = link.getAttribute('data-id');
console.log(id); // Undefined if not present, or the value

// Get any attribute
const title = link.getAttribute('title');
```

**Returns:**
- The attribute value (as a string)
- `null` if the attribute doesn't exist
- Always a string, even if the attribute is numeric

### Method: setAttribute()

Set an attribute value.

```javascript
const image = document.querySelector('img');

// Set src attribute
image.setAttribute('src', '/new-image.jpg');

// Set alt text
image.setAttribute('alt', 'Description of image');

// Set custom data attribute
image.setAttribute('data-category', 'nature');

// setAttribute always treats value as string
image.setAttribute('width', '300');
```

**Characteristics:**
- ✅ Creates attribute if it doesn't exist
- ✅ Overwrites existing value
- ✅ Works with any attribute
- ✅ Always converts value to string

### Method: removeAttribute()

Remove an attribute completely.

```javascript
const button = document.querySelector('button');

// Remove disabled attribute
button.removeAttribute('disabled');
// Now the button is enabled!

// Remove data attribute
button.removeAttribute('data-info');

// Remove any attribute
image.removeAttribute('title');
```

**Important:** removeAttribute removes the entire attribute, not just clears the value.

### Example: Working with Data Attributes

HTML5 data attributes store custom data:

```javascript
// HTML: <div data-user-id="123" data-role="admin"></div>
const div = document.querySelector('div');

// Get data attributes
const userId = div.getAttribute('data-user-id');
const role = div.getAttribute('data-role');

// Set data attributes
div.setAttribute('data-status', 'active');

// There's also a modern API:
div.dataset.userId;    // "123"
div.dataset.role;      // "admin"
div.dataset.status = 'inactive'; // Set value
```

---

## Step 5: Modifying Classes with classList

CSS classes control styling. The `classList` API makes adding/removing classes easy.

### Method: classList.add()

Add one or more classes.

```javascript
const box = document.querySelector('.box');

// Add single class
box.classList.add('highlight');

// Add multiple classes at once
box.classList.add('active', 'pulse', 'wide');
```

**Important:** classList.add() doesn't remove other classes. It just adds the new ones.

```javascript
// HTML: <div class="box red"></div>

const el = document.querySelector('div');
el.classList.add('blue');

// Result: <div class="box red blue"></div>
// All classes are there!
```

### Method: classList.remove()

Remove one or more classes.

```javascript
const box = document.querySelector('.box');

// Remove single class
box.classList.remove('highlight');

// Remove multiple classes
box.classList.remove('active', 'pulse', 'wide');
```

**Doesn't affect other classes:**

```javascript
// HTML: <div class="box red blue"></div>

const el = document.querySelector('div');
el.classList.remove('red');

// Result: <div class="box blue"></div>
// Other classes stay!
```

### Method: classList.toggle()

Add class if missing, remove if present.

```javascript
const button = document.querySelector('button');

// Click to toggle highlighted state
button.addEventListener('click', () => {
    button.classList.toggle('highlighted');
});

// Now each click alternates between highlighted and not
```

**Return value:**
- `true` if class was added
- `false` if class was removed

```javascript
const box = document.querySelector('.box');

const wasAdded = box.classList.toggle('active');
if (wasAdded) {
    console.log('Class was added');
} else {
    console.log('Class was removed');
}
```

### Method: classList.contains()

Check if an element has a class.

```javascript
const box = document.querySelector('.box');

if (box.classList.contains('highlight')) {
    console.log('Already highlighted');
} else {
    box.classList.add('highlight');
}
```

### Why classList is Better

**Without classList (old way):**
```javascript
// ❌ Problem: Accidentally removes other classes
element.className = 'highlight'; // Removes all existing classes!

// ❌ Problem: Error-prone string manipulation
const classes = element.className.split(' ');
classes.push('new-class');
element.className = classes.join(' ');
```

**With classList (modern way):**
```javascript
// ✅ Simple and clear
element.classList.add('highlight');
element.classList.remove('old-class');
element.classList.toggle('active');
```

---

## Step 6: Creating New Elements

Build the page dynamically!

### Method: document.createElement()

Create a new element in memory (not yet on the page).

```javascript
// Create elements
const newDiv = document.createElement('div');
const newButton = document.createElement('button');
const newList = document.createElement('ul');

// Elements are created but not visible until added to page
```

### Method: appendChild()

Add an element as the last child.

```javascript
const container = document.getElementById('container');
const newParagraph = document.createElement('p');
newParagraph.textContent = 'New content';

// Add to page
container.appendChild(newParagraph);
// The paragraph is now visible!
```

### Method: insertBefore()

Add an element before a specific element.

```javascript
const list = document.querySelector('ul');
const firstItem = list.querySelector('li');
const newItem = document.createElement('li');
newItem.textContent = 'First item';

// Insert before first item
list.insertBefore(newItem, firstItem);
// newItem is now the first item in the list
```

### Building Complex HTML

```javascript
// Create structure
const article = document.createElement('article');
const title = document.createElement('h2');
title.textContent = 'Article Title';
const content = document.createElement('p');
content.textContent = 'Article content here';

// Build the structure
article.appendChild(title);
article.appendChild(content);

// Add to page
document.body.appendChild(article);
```

Better approach with innerHTML:

```javascript
const article = document.createElement('article');
article.innerHTML = `
    <h2>Article Title</h2>
    <p>Article content here</p>
`;

document.body.appendChild(article);
```

---

## Step 7: Removing Elements

Delete elements from the page.

### Method: removeChild()

Remove a specific child from a parent.

```javascript
const parent = document.getElementById('container');
const child = document.getElementById('item');

parent.removeChild(child);
// The item is removed from the parent
```

### Method: remove()

Remove an element directly (more intuitive).

```javascript
const element = document.getElementById('item');

element.remove();
// Element is removed from the page
```

**Preferred:** Use `remove()` - it's simpler and more intuitive.

### Removing Multiple Elements

```javascript
// Wrong: Collection changes as you remove
const items = document.querySelectorAll('.item');
items.forEach(item => item.remove()); // ✅ Works (forEach handles changes)

// Wrong with for loop:
for (let i = 0; i < items.length; i++) {
    items[i].remove(); // ⚠️ Might skip items
}

// Safe approach if needed:
while (container.firstChild) {
    container.removeChild(container.firstChild);
}
```

---

## Step 8: DOM Traversal

Navigate the tree structure of the DOM.

### Property: parentElement

Access the parent element.

```javascript
const child = document.querySelector('p');
const parent = child.parentElement;
console.log(parent); // The <div> containing the <p>
```

Move up the tree:

```javascript
const element = document.querySelector('span');
console.log(element.parentElement);           // Direct parent
console.log(element.parentElement.parentElement); // Grandparent
```

### Property: children

Get immediate element children (not including text nodes).

```javascript
const container = document.querySelector('.container');

// Get all direct children (elements only)
for (let i = 0; i < container.children.length; i++) {
    console.log(container.children[i]);
}

// Or with forEach after converting
Array.from(container.children).forEach(child => {
    console.log(child);
});
```

### Property: childNodes

Get all child nodes including text and comments.

```javascript
const container = document.querySelector('.container');

// All nodes: elements, text nodes, comments
container.childNodes.forEach(node => {
    if (node.nodeType === 1) {
        console.log('Element:', node);
    } else if (node.nodeType === 3) {
        console.log('Text node:', node.textContent);
    }
});

// Node types:
// 1 = Element
// 3 = Text
// 8 = Comment
// 9 = Document
```

### Scoped querySelector()

Search within a specific element only.

```javascript
// Search whole page
const firstPara = document.querySelector('p');

// Search within a specific element
const container = document.querySelector('.container');
const paraInContainer = container.querySelector('p');

// Different results!
```

### Sibling Navigation

```javascript
const item = document.querySelector('.current');

// Next sibling
const next = item.nextElementSibling;

// Previous sibling
const prev = item.previousElementSibling;

// All siblings
const parent = item.parentElement;
Array.from(parent.children).forEach(sibling => {
    console.log(sibling);
});
```

### Walking the Tree

```javascript
// Start at an element, move to parent
let current = document.querySelector('span');
while (current) {
    console.log(current.tagName);
    current = current.parentElement;
}

// Moves from <span> up to <div> up to <body> up to <html>
```

---

## Common Mistakes to Avoid

### Mistake 1: Forgetting to Select First

```javascript
// ❌ WRONG
element.textContent = 'Hello'; // element is undefined!

// ✅ RIGHT
const element = document.getElementById('my-id');
element.textContent = 'Hello';
```

### Mistake 2: Using innerHTML with User Input

```javascript
// ❌ DANGEROUS
const userText = getUserInput();
document.getElementById('output').innerHTML = userText;
// If userText contains scripts, they execute!

// ✅ SAFE
document.getElementById('output').textContent = userText;
// Scripts are displayed as text, not executed
```

### Mistake 3: Confusing textContent and innerHTML

```javascript
// ❌ WRONG TOOL
element.innerHTML = 'User input'; // If input has HTML chars, parsed

// ✅ RIGHT TOOL
element.textContent = userInput; // Always safe
```

### Mistake 4: Modifying className Instead of Using classList

```javascript
// ❌ OLD WAY (bad)
element.className = 'new-class'; // Removes all other classes!

// ✅ NEW WAY (good)
element.classList.add('new-class'); // Keeps other classes
```

### Mistake 5: Not Checking if Elements Exist

```javascript
// ❌ CRASHES if element not found
document.getElementById('missing').textContent = 'Hi'; // Error!

// ✅ CHECK FIRST
const element = document.getElementById('missing');
if (element) {
    element.textContent = 'Hi';
}

// Or use optional chaining
document.getElementById('missing')?.textContent = 'Hi';
```

---

## Security Considerations

### XSS (Cross-Site Scripting)

**What it is:** Attacker injects malicious scripts into your page.

```javascript
// Attacker provides this as input:
const evil = '<img src=x onerror="stealCookies()">';

// If you use innerHTML with untrusted input:
element.innerHTML = evil;
// The stealCookies() function executes!
```

**Prevention:**
1. Use `textContent` for user input
2. Sanitize HTML if you must use `innerHTML`
3. Use libraries like DOMPurify for HTMLsanitization
4. Never trust user input

```javascript
// ✅ SAFE APPROACH
function displayUserComment(comment) {
    const div = document.createElement('div');
    div.textContent = comment; // Always safe
    container.appendChild(div);
}
```

---

## Performance Tips

### Avoid Repeated DOM Access

```javascript
// ❌ Slow: Searches DOM every time
for (let i = 0; i < 1000; i++) {
    document.getElementById('counter').textContent = i;
}

// ✅ Fast: Store reference
const counter = document.getElementById('counter');
for (let i = 0; i < 1000; i++) {
    counter.textContent = i;
}
```

### Batch DOM Operations

```javascript
// ❌ Slow: Many updates
const container = document.getElementById('container');
for (let i = 0; i < 100; i++) {
    const item = document.createElement('div');
    item.textContent = `Item ${i}`;
    container.appendChild(item); // Repaints every iteration
}

// ✅ Fast: Build first, add once
const fragment = document.createDocumentFragment();
for (let i = 0; i < 100; i++) {
    const item = document.createElement('div');
    item.textContent = `Item ${i}`;
    fragment.appendChild(item);
}
container.appendChild(fragment); // Single repaint
```

---

## Summary

### Key Takeaways

1. **Selection:** Use `querySelector` and `querySelectorAll` instead of `getElementBy*`
2. **Content:** Use `textContent` for safety, `innerHTML` for trusted HTML
3. **Attributes:** Use `getAttribute`, `setAttribute`, `removeAttribute`
4. **Classes:** Use `classList.add()`, `.remove()`, `.toggle()`
5. **Creation:** Use `createElement()` and `appendChild()`
6. **Removal:** Use `remove()` or `removeChild()`
7. **Traversal:** Use `parentElement`, `children`, `querySelector()`
8. **Security:** Always use `textContent` with user input

### The DOM is Powerful

With these techniques, you can:
- Build dynamic interfaces
- Respond to user actions
- Create engaging experiences
- Build single-page applications
- Manipulate page content in real-time

**Master these fundamentals and you'll be able to build almost anything on the web!**
