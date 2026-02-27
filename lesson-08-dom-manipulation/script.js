/**
 * LESSON 8: DOM MANIPULATION BASICS
 *
 * This script demonstrates all the fundamental DOM manipulation techniques in JavaScript.
 * Each section shows how to select, modify, create, and traverse DOM elements.
 *
 * Check the browser console (F12) to see detailed console.log() output for each operation.
 */

console.log("=== LESSON 8: DOM MANIPULATION BASICS ===");
console.log("This script demonstrates DOM selection, modification, creation, and traversal");
console.log("Open the browser console to see detailed output\n");

// ============================================================================
// SECTION 1: SELECTION METHODS
// ============================================================================

console.log("\n--- SECTION 1: SELECTION METHODS ---\n");

/**
 * METHOD 1: document.getElementById()
 *
 * Selects a single element by its ID attribute.
 * Returns the element or null if not found.
 * This is the fastest selection method since IDs must be unique.
 *
 * Syntax: document.getElementById('idName')
 */

console.log("1. getElementById() - Select by unique ID");
const uniqueElement = document.getElementById('uniqueElement');
console.log("Selected element with id='uniqueElement':");
console.log(uniqueElement);
console.log("Element content:", uniqueElement.textContent);
console.log("---\n");

// Add click handler to demonstrate
const btnSelectById = document.getElementById('btnSelectById');
btnSelectById.addEventListener('click', function() {
    console.log("User clicked 'Select by ID' button");
    uniqueElement.style.backgroundColor = '#ffffcc';
    console.log("Background color changed to #ffffcc");
    setTimeout(function() {
        uniqueElement.style.backgroundColor = '';
    }, 2000);
});

// ============================================================================

/**
 * METHOD 2: document.querySelector()
 *
 * Selects the FIRST element matching a CSS selector.
 * Can use: element names, classes, IDs, attributes, or complex selectors
 * Returns the element or null if not found.
 *
 * Syntax: document.querySelector('selector')
 * Examples:
 *   - querySelector('p') - first <p> tag
 *   - querySelector('.classname') - first element with class
 *   - querySelector('#idname') - element with ID (same as getElementById)
 *   - querySelector('[data-attr="value"]') - element with attribute
 */

console.log("2. querySelector() - Select first element matching CSS selector");
const primaryText = document.querySelector('.text-primary');
console.log("Selected first element with class='text-primary':");
console.log(primaryText);
console.log("Element tag name:", primaryText.tagName);
console.log("Element class:", primaryText.className);
console.log("---\n");

// ============================================================================

/**
 * METHOD 3: document.querySelectorAll()
 *
 * Selects ALL elements matching a CSS selector.
 * Returns a NodeList (array-like object with forEach method).
 * More flexible than getElementsByClassName/getElementsByTagName.
 *
 * Syntax: document.querySelectorAll('selector')
 */

console.log("3. querySelectorAll() - Select ALL elements matching selector");
const listItems = document.querySelectorAll('.list-item');
console.log("Selected all elements with class='list-item':");
console.log(`Found ${listItems.length} items`);
console.log("NodeList:", listItems);

// Iterate through NodeList
console.log("Content of each item:");
listItems.forEach((item, index) => {
    console.log(`  [${index}] ${item.textContent}`);
});
console.log("---\n");

// ============================================================================

/**
 * METHOD 4: document.getElementsByClassName()
 *
 * Selects all elements with a specific class name.
 * Returns an HTMLCollection (live collection - updates automatically).
 * HTMLCollection is NOT a true array, but you can use for...of or convert to array.
 *
 * Syntax: document.getElementsByClassName('className')
 *
 * Difference from querySelectorAll:
 *   - HTMLCollection (live) vs NodeList (static)
 *   - Only accepts class names, not complex selectors
 *   - Generally slower than querySelectorAll for modern browsers
 */

console.log("4. getElementsByClassName() - Select by class name");
const highlightedBoxes = document.getElementsByClassName('highlighted-box');
console.log("Selected all elements with class='highlighted-box':");
console.log(`Found ${highlightedBoxes.length} elements`);
console.log("Type:", highlightedBoxes.constructor.name, "(Live HTMLCollection)");

// Convert HTMLCollection to Array for easier manipulation
const boxArray = Array.from(highlightedBoxes);
console.log("Converted to array:");
boxArray.forEach((box, index) => {
    console.log(`  Box ${index + 1}: ${box.textContent.trim()}`);
});
console.log("---\n");

// ============================================================================

/**
 * METHOD 5: document.getElementsByTagName()
 *
 * Selects all elements with a specific tag name.
 * Returns an HTMLCollection (live collection).
 * Useful for selecting all paragraphs, all buttons, all divs, etc.
 *
 * Syntax: document.getElementsByTagName('tagName')
 * Examples:
 *   - getElementsByTagName('p') - all paragraphs
 *   - getElementsByTagName('button') - all buttons
 *   - getElementsByTagName('*') - all elements (every element on page)
 */

console.log("5. getElementsByTagName() - Select by tag name");
// Select all <p> tags in the document
const allParagraphs = document.getElementsByTagName('p');
console.log("Selected all <p> tags in the document:");
console.log(`Found ${allParagraphs.length} paragraphs`);
console.log("Type:", allParagraphs.constructor.name, "(Live HTMLCollection)");

// Show first 3 paragraphs as examples
console.log("First 3 paragraphs:");
for (let i = 0; i < Math.min(3, allParagraphs.length); i++) {
    console.log(`  [${i}] ${allParagraphs[i].textContent.substring(0, 50)}...`);
}
console.log("---\n");

// ============================================================================
// SECTION 2: ELEMENT MODIFICATION
// ============================================================================

console.log("\n--- SECTION 2: ELEMENT MODIFICATION ---\n");

/**
 * PROPERTY 1: textContent
 *
 * Gets or sets the text content of an element.
 * ONLY affects text - HTML tags are treated as plain text.
 * Does NOT parse HTML markup.
 * Safer than innerHTML from a security perspective.
 *
 * Syntax: element.textContent = 'new text'
 * Returns: String containing all text content of the element and its descendants
 */

console.log("1. textContent - Get and set text content (no HTML parsing)");
const originalText = document.getElementById('originalText');
console.log("Original text:", originalText.textContent);

const btnChangeText = document.getElementById('btnChangeText');
btnChangeText.addEventListener('click', function() {
    console.log("Changing textContent...");
    // Setting textContent with HTML tags - they are treated as literal text
    originalText.textContent = "New text content. If I type <strong>HTML</strong>, it shows as literal text, not rendered.";
    console.log("New textContent:", originalText.textContent);
});

const btnResetText = document.getElementById('btnResetText');
btnResetText.addEventListener('click', function() {
    console.log("Resetting textContent to original");
    originalText.textContent = "This is the original text content. It contains NO HTML tags.";
});
console.log("---\n");

// ============================================================================

/**
 * PROPERTY 2: innerHTML
 *
 * Gets or sets the HTML content of an element.
 * PARSES and renders HTML markup.
 * Allows creating complex HTML structures dynamically.
 *
 * ⚠️ SECURITY WARNING: Only use innerHTML with trusted content!
 * If you use it with user input, you're vulnerable to XSS (Cross-Site Scripting) attacks.
 * Malicious users could inject scripts or modify page content.
 * Better to use textContent for user input or sanitize HTML first.
 *
 * Syntax: element.innerHTML = '<span>HTML content</span>'
 * Returns: String containing the HTML markup inside the element
 */

console.log("2. innerHTML - Get and set HTML content (parses markup)");
console.warn("SECURITY WARNING: innerHTML can execute scripts if used with untrusted content!");
const htmlContent = document.getElementById('htmlContent');
console.log("Original innerHTML:", htmlContent.innerHTML);

const btnChangeHTML = document.getElementById('btnChangeHTML');
btnChangeHTML.addEventListener('click', function() {
    console.log("Changing innerHTML...");
    htmlContent.innerHTML = `
        <p style="color: blue;">New HTML Content</p>
        <span style="font-weight: bold;">This HTML is parsed and rendered</span>
        <ul><li>New list item 1</li><li>New list item 2</li></ul>
    `;
    console.log("New innerHTML set successfully");
    console.log("innerHTML:", htmlContent.innerHTML);
});

const btnResetHTML = document.getElementById('btnResetHTML');
btnResetHTML.addEventListener('click', function() {
    console.log("Resetting innerHTML to original");
    htmlContent.innerHTML = `
        <p>Original Content</p>
        <span>Original Span</span>
    `;
});
console.log("---\n");

// ============================================================================

/**
 * PROPERTY 3: innerText vs textContent
 *
 * Both get/set text content, but with a key difference:
 *
 * textContent:
 *   - Returns ALL text content, including hidden text
 *   - Faster performance
 *   - Returns text from all descendants
 *
 * innerText:
 *   - Returns only VISIBLE text (respects display: none, visibility: hidden)
 *   - Slower (requires layout calculation)
 *   - Returns text as a user would see it
 *
 * Syntax: element.textContent or element.innerText
 */

console.log("3. innerText vs textContent");
const hiddenText = document.getElementById('hiddenText');
console.log("Element has text and is hidden with CSS (display: none)");
console.log("textContent (shows hidden text):", hiddenText.textContent);
console.log("innerText (shows only visible):", hiddenText.innerText);
console.log("Note: innerText was empty because the element is hidden\n");

const btnCompareText = document.getElementById('btnCompareText');
btnCompareText.addEventListener('click', function() {
    console.log("Comparing textContent and innerText:");
    console.log("textContent:", hiddenText.textContent);
    console.log("innerText:", hiddenText.innerText);
    // They differ because innerText respects visibility
});
console.log("---\n");

// ============================================================================

/**
 * METHODS: getAttribute(), setAttribute(), removeAttribute()
 *
 * getAttribute(attributeName):
 *   - Gets the value of an attribute
 *   - Returns the value as a string, or null if not found
 *
 * setAttribute(attributeName, newValue):
 *   - Sets the value of an attribute
 *   - Creates the attribute if it doesn't exist
 *   - Always converts value to string
 *
 * removeAttribute(attributeName):
 *   - Removes an attribute completely
 *   - Deletes the entire attribute, not just clears it
 */

console.log("4. getAttribute(), setAttribute(), removeAttribute()");
const exampleInput = document.getElementById('exampleInput');
console.log("Input element:", exampleInput);
console.log("Current attributes:");
console.log("  placeholder:", exampleInput.getAttribute('placeholder'));
console.log("  type:", exampleInput.getAttribute('type'));
console.log("  data-custom:", exampleInput.getAttribute('data-custom'));

const btnGetAttrs = document.getElementById('btnGetAttrs');
btnGetAttrs.addEventListener('click', function() {
    console.log("Getting all attributes:");
    // Use element.attributes to get all attributes as a NamedNodeMap
    const attrs = exampleInput.attributes;
    console.log("Total attributes:", attrs.length);
    for (let i = 0; i < attrs.length; i++) {
        const attr = attrs[i];
        console.log(`  ${attr.name}: ${attr.value}`);
    }
});
console.log("---\n");

// ============================================================================

/**
 * setAttribute EXAMPLE
 */

console.log("5. setAttribute - Modify attributes");
const demoImage = document.getElementById('demoImage');
console.log("Original image attributes:");
console.log("  src:", demoImage.getAttribute('src'));
console.log("  alt:", demoImage.getAttribute('alt'));

const btnSetAttrs = document.getElementById('btnSetAttrs');
btnSetAttrs.addEventListener('click', function() {
    console.log("Setting new attributes using setAttribute()...");
    // Change the src attribute
    demoImage.setAttribute('src', 'https://via.placeholder.com/200/FF6B6B/FFFFFF?text=Modified');
    // Change the alt attribute
    demoImage.setAttribute('alt', 'Modified Image');
    // Add a new title attribute
    demoImage.setAttribute('title', 'This is a tooltip');
    // Modify data attribute
    demoImage.setAttribute('data-original', 'changed');
    console.log("Attributes modified successfully");
    console.log("New src:", demoImage.getAttribute('src'));
});

const btnResetAttrs = document.getElementById('btnResetAttrs');
btnResetAttrs.addEventListener('click', function() {
    console.log("Resetting attributes...");
    demoImage.setAttribute('src', 'https://via.placeholder.com/150');
    demoImage.setAttribute('alt', 'Placeholder Image');
    demoImage.removeAttribute('title');
    demoImage.setAttribute('data-original', 'original');
    console.log("Attributes reset to original");
});
console.log("---\n");

// ============================================================================

/**
 * removeAttribute EXAMPLE
 */

console.log("6. removeAttribute - Remove attributes");
const btnWithAttrs = document.getElementById('btnWithAttrs');
console.log("Button element:", btnWithAttrs);
console.log("Current attributes:");
console.log("  disabled:", btnWithAttrs.getAttribute('disabled'));
console.log("  title:", btnWithAttrs.getAttribute('title'));
console.log("  data-info:", btnWithAttrs.getAttribute('data-info'));

const btnRemoveAttrs = document.getElementById('btnRemoveAttrs');
btnRemoveAttrs.addEventListener('click', function() {
    console.log("Removing attributes with removeAttribute()...");
    btnWithAttrs.removeAttribute('disabled');
    btnWithAttrs.removeAttribute('title');
    btnWithAttrs.removeAttribute('data-info');
    console.log("Attributes removed successfully");
    console.log("Button is now enabled and has no title attribute");
});

const btnRestoreAttrs = document.getElementById('btnRestoreAttrs');
btnRestoreAttrs.addEventListener('click', function() {
    console.log("Restoring attributes...");
    btnWithAttrs.setAttribute('disabled', 'disabled');
    btnWithAttrs.setAttribute('title', 'This button is disabled');
    btnWithAttrs.setAttribute('data-info', 'Remove me');
    console.log("Attributes restored");
});
console.log("---\n");

// ============================================================================

/**
 * PROPERTY: classList
 *
 * classList is a DOMTokenList object containing all CSS classes of an element.
 * Provides methods to add, remove, and toggle classes without replacing them all.
 *
 * Methods:
 *   - classList.add(class1, class2, ...) - adds one or more classes
 *   - classList.remove(class1, class2, ...) - removes one or more classes
 *   - classList.toggle(className) - adds if missing, removes if present
 *   - classList.contains(className) - checks if class exists
 *   - classList.replace(oldClass, newClass) - replaces a class
 *
 * Better than manipulating className string directly because:
 *   - You won't accidentally remove other classes
 *   - The code is clearer and more maintainable
 *   - Methods return useful values (true/false for add, remove)
 */

console.log("7. classList.add() - Add CSS classes");
const addClassBox = document.getElementById('addClassBox');
console.log("Element:", addClassBox);
console.log("Initial classes:", addClassBox.className);
console.log("Class list:", Array.from(addClassBox.classList));

const btnAddClass = document.getElementById('btnAddClass');
btnAddClass.addEventListener('click', function() {
    console.log("Adding classes with classList.add()...");
    addClassBox.classList.add('highlight');
    console.log("  Added 'highlight' class");
    addClassBox.classList.add('enlarged');
    console.log("  Added 'enlarged' class");
    addClassBox.classList.add('rounded');
    console.log("  Added 'rounded' class");
    console.log("New classes:", Array.from(addClassBox.classList));
});

const btnRemoveAddedClasses = document.getElementById('btnRemoveAddedClasses');
btnRemoveAddedClasses.addEventListener('click', function() {
    console.log("Removing added classes...");
    addClassBox.classList.remove('highlight', 'enlarged', 'rounded');
    console.log("Classes removed, back to:", Array.from(addClassBox.classList));
});
console.log("---\n");

// ============================================================================

/**
 * classList.remove() EXAMPLE
 */

console.log("8. classList.remove() - Remove CSS classes");
const removeClassBox = document.getElementById('removeClassBox');
console.log("Element:", removeClassBox);
console.log("Initial classes:", Array.from(removeClassBox.classList));

const btnRemoveClass = document.getElementById('btnRemoveClass');
btnRemoveClass.addEventListener('click', function() {
    console.log("Removing specific classes...");
    removeClassBox.classList.remove('highlight');
    console.log("  Removed 'highlight' class");
    removeClassBox.classList.remove('enlarged');
    console.log("  Removed 'enlarged' class");
    console.log("Remaining classes:", Array.from(removeClassBox.classList));
});

const btnRestoreRemovedClasses = document.getElementById('btnRestoreRemovedClasses');
btnRestoreRemovedClasses.addEventListener('click', function() {
    console.log("Restoring removed classes...");
    removeClassBox.classList.add('highlight', 'enlarged');
    console.log("Classes restored:", Array.from(removeClassBox.classList));
});
console.log("---\n");

// ============================================================================

/**
 * classList.toggle() EXAMPLE
 *
 * Automatically adds class if missing, removes it if present.
 * Useful for toggle buttons, expanding/collapsing content, dark mode, etc.
 * Returns true if class was added, false if removed.
 */

console.log("9. classList.toggle() - Toggle CSS classes");
const toggleBox = document.getElementById('toggleBox');
const toggleCount = document.getElementById('toggleCount');
let toggleCounter = 0;

console.log("Element:", toggleBox);
console.log("Initial classes:", Array.from(toggleBox.classList));
console.log("classList.contains('active'):", toggleBox.classList.contains('active'));

const btnToggleClass = document.getElementById('btnToggleClass');
btnToggleClass.addEventListener('click', function() {
    const wasAdded = toggleBox.classList.toggle('active');
    toggleCounter++;
    toggleCount.textContent = toggleCounter;

    if (wasAdded) {
        console.log(`Toggle ${toggleCounter}: 'active' class ADDED`);
        console.log("Current classes:", Array.from(toggleBox.classList));
    } else {
        console.log(`Toggle ${toggleCounter}: 'active' class REMOVED`);
        console.log("Current classes:", Array.from(toggleBox.classList));
    }
});
console.log("---\n");

// ============================================================================

/**
 * PROPERTY: element.style
 *
 * Allows direct manipulation of inline styles.
 * Sets the 'style' attribute on the element.
 * Uses camelCase for property names (backgroundColor, not background-color).
 *
 * Syntax: element.style.propertyName = 'value'
 *
 * Common properties:
 *   - backgroundColor, color, fontStyle, fontSize, fontWeight
 *   - width, height, padding, margin, border
 *   - display, opacity, transform, transition
 *   - etc.
 *
 * Note: Always include units (px, em, %, etc) unless the value is unitless (opacity, z-index, etc)
 */

console.log("10. element.style - Set inline styles");
const styledBox = document.getElementById('styledBox');
console.log("Element:", styledBox);
console.log("Initial inline styles:", styledBox.getAttribute('style'));

const btnApplyStyles = document.getElementById('btnApplyStyles');
btnApplyStyles.addEventListener('click', function() {
    console.log("Applying inline styles using element.style...");

    // Set background color
    styledBox.style.backgroundColor = '#FFB6C1';
    console.log("  Set backgroundColor to #FFB6C1");

    // Set text color
    styledBox.style.color = '#000080';
    console.log("  Set color to #000080");

    // Set padding
    styledBox.style.padding = '20px';
    console.log("  Set padding to 20px");

    // Set font size
    styledBox.style.fontSize = '18px';
    console.log("  Set fontSize to 18px");

    console.log("New style attribute:", styledBox.getAttribute('style'));
});

const btnResetStyles = document.getElementById('btnResetStyles');
btnResetStyles.addEventListener('click', function() {
    console.log("Resetting inline styles...");
    styledBox.style.backgroundColor = '';
    styledBox.style.color = '';
    styledBox.style.padding = '';
    styledBox.style.fontSize = '';
    console.log("Styles reset to default");
});
console.log("---\n");

// ============================================================================

/**
 * MULTIPLE STYLE MODIFICATIONS EXAMPLE
 */

console.log("11. Multiple style changes");
const multiStyleBox = document.getElementById('multiStyleBox');

const btnStyleWidth = document.getElementById('btnStyleWidth');
btnStyleWidth.addEventListener('click', function() {
    console.log("Setting width...");
    multiStyleBox.style.width = '300px';
    multiStyleBox.style.border = '2px solid blue';
    console.log("Width set to 300px with blue border");
});

const btnStyleHeight = document.getElementById('btnStyleHeight');
btnStyleHeight.addEventListener('click', function() {
    console.log("Setting height...");
    multiStyleBox.style.height = '150px';
    multiStyleBox.style.borderColor = 'green';
    console.log("Height set to 150px with green border");
});

const btnStyleOpacity = document.getElementById('btnStyleOpacity');
btnStyleOpacity.addEventListener('click', function() {
    console.log("Setting opacity...");
    multiStyleBox.style.opacity = '0.5';
    console.log("Opacity set to 0.5 (50% transparent)");
});

const btnResetMultiStyles = document.getElementById('btnResetMultiStyles');
btnResetMultiStyles.addEventListener('click', function() {
    console.log("Removing all style attributes...");
    multiStyleBox.removeAttribute('style');
    console.log("Styles reset");
});
console.log("---\n");

// ============================================================================

/**
 * ADVANCED STYLE: TRANSFORM
 *
 * CSS transforms allow 2D and 3D transformations.
 * Common transforms:
 *   - rotate(angle) - rotate element
 *   - scale(x, y) - scale up/down
 *   - translate(x, y) - move element
 *   - skew(x, y) - skew element
 *   - perspective() - 3D perspective
 */

console.log("12. Advanced style: CSS Transform");
const transformBox = document.getElementById('transformBox');
let rotationAngle = 0;
let scaleValue = 1;

const btnRotate = document.getElementById('btnRotate');
btnRotate.addEventListener('click', function() {
    rotationAngle += 45;
    transformBox.style.transform = `rotate(${rotationAngle}deg)`;
    console.log(`Rotated to ${rotationAngle} degrees`);
});

const btnScale = document.getElementById('btnScale');
btnScale.addEventListener('click', function() {
    scaleValue += 0.1;
    transformBox.style.transform = `rotate(${rotationAngle}deg) scale(${scaleValue})`;
    console.log(`Scaled to ${scaleValue}x`);
});

const btnResetTransform = document.getElementById('btnResetTransform');
btnResetTransform.addEventListener('click', function() {
    rotationAngle = 0;
    scaleValue = 1;
    transformBox.style.transform = 'none';
    console.log("Transform reset to none");
});
console.log("---\n");

// ============================================================================
// SECTION 3: CREATING ELEMENTS
// ============================================================================

console.log("\n--- SECTION 3: CREATING ELEMENTS ---\n");

/**
 * METHOD: document.createElement()
 *
 * Creates a new HTML element in memory (not yet added to the DOM).
 * The element doesn't appear on the page until you add it somewhere.
 * Useful for building complex structures before inserting them.
 *
 * Syntax: document.createElement('tagName')
 */

console.log("1. createElement() - Create new elements");
const elementContainer = document.getElementById('elementContainer');
let elementsCreated = 0;

const btnCreateDiv = document.getElementById('btnCreateDiv');
btnCreateDiv.addEventListener('click', function() {
    console.log("Creating a new <div> element...");
    const newDiv = document.createElement('div');
    elementsCreated++;
    newDiv.textContent = `This is dynamically created div #${elementsCreated}`;
    newDiv.className = 'created-element';
    newDiv.style.backgroundColor = '#e0e0e0';
    newDiv.style.padding = '10px';
    newDiv.style.margin = '5px 0';
    newDiv.style.borderRadius = '5px';
    console.log("New div element created:", newDiv);
    // Now add it to the page with appendChild
});

const btnCreateParagraph = document.getElementById('btnCreateParagraph');
btnCreateParagraph.addEventListener('click', function() {
    console.log("Creating a new <p> element...");
    const newPara = document.createElement('p');
    elementsCreated++;
    newPara.textContent = `This is dynamically created paragraph #${elementsCreated}`;
    newPara.className = 'created-element';
    newPara.style.fontStyle = 'italic';
    newPara.style.color = '#666';
    console.log("New paragraph element created:", newPara);
});

const btnCreateList = document.getElementById('btnCreateList');
btnCreateList.addEventListener('click', function() {
    console.log("Creating a new <li> element...");
    const newItem = document.createElement('li');
    newItem.textContent = `Dynamically created list item`;
    console.log("New list item created:", newItem);
});
console.log("---\n");

// ============================================================================

/**
 * METHOD: appendChild()
 *
 * Adds an element as the last child of a parent element.
 * If the element is already in the DOM, it moves to the new location.
 * Very commonly used for adding dynamically created elements.
 *
 * Syntax: parentElement.appendChild(childElement)
 */

console.log("2. appendChild() - Add element as last child");
const listAppend = document.getElementById('listAppend');
console.log("Parent list:", listAppend);
console.log("Initial children count:", listAppend.children.length);

document.getElementById('btnAppendItem').addEventListener('click', function() {
    console.log("Creating and appending a new item...");
    const newItem = document.createElement('li');
    newItem.textContent = `New item appended at ${new Date().toLocaleTimeString()}`;
    listAppend.appendChild(newItem);
    console.log("Item appended successfully");
    console.log("New children count:", listAppend.children.length);
});

document.getElementById('btnClearAppended').addEventListener('click', function() {
    console.log("Clearing all list items...");
    // Keep only the original two items
    while (listAppend.children.length > 2) {
        listAppend.removeChild(listAppend.lastChild);
    }
    console.log("List cleared to original state");
});
console.log("---\n");

// ============================================================================

/**
 * METHOD: insertBefore()
 *
 * Inserts an element before a specific child element.
 * Allows precise control over where to add elements.
 *
 * Syntax: parentElement.insertBefore(newElement, referenceElement)
 *
 * If referenceElement is null, newElement is added at the end (same as appendChild).
 */

console.log("3. insertBefore() - Insert at specific position");
const listInsert = document.getElementById('listInsert');
const insertTarget = document.getElementById('insertTarget');
console.log("Parent list:", listInsert);
console.log("Target element:", insertTarget);

let insertCounter = 0;
document.getElementById('btnInsertBefore').addEventListener('click', function() {
    console.log("Creating new item and inserting before target...");
    insertCounter++;
    const newItem = document.createElement('li');
    newItem.textContent = `Inserted item #${insertCounter}`;
    // Insert before the target element
    listInsert.insertBefore(newItem, insertTarget);
    console.log("Item inserted successfully before target");
    console.log("List items now:");
    Array.from(listInsert.children).forEach((li, idx) => {
        console.log(`  [${idx}] ${li.textContent}`);
    });
});

document.getElementById('btnResetInsertList').addEventListener('click', function() {
    console.log("Resetting insert list to original state...");
    // Remove all items except the original 3
    while (listInsert.children.length > 3) {
        listInsert.removeChild(listInsert.firstChild);
    }
    insertCounter = 0;
    console.log("List reset");
});
console.log("---\n");

// ============================================================================

/**
 * METHOD: removeChild()
 *
 * Removes a child element from its parent.
 * You must specify which child to remove.
 * Returns the removed element (useful if you want to use it elsewhere).
 *
 * Syntax: parentElement.removeChild(childElement)
 */

console.log("4. removeChild() - Remove specific child");
const listRemove = document.getElementById('listRemove');
console.log("List with items to remove:", listRemove);
console.log("Initial items:");
Array.from(listRemove.children).forEach((li, idx) => {
    console.log(`  [${idx}] ${li.textContent}`);
});

document.getElementById('btnRemoveFirst').addEventListener('click', function() {
    console.log("Removing first item with removeChild()...");
    if (listRemove.firstChild) {
        const removed = listRemove.removeChild(listRemove.firstChild);
        console.log("Removed:", removed.textContent);
        console.log("Remaining items count:", listRemove.children.length);
    }
});

document.getElementById('btnRemoveLast').addEventListener('click', function() {
    console.log("Removing last item with removeChild()...");
    if (listRemove.lastChild) {
        const removed = listRemove.removeChild(listRemove.lastChild);
        console.log("Removed:", removed.textContent);
        console.log("Remaining items count:", listRemove.children.length);
    }
});

document.getElementById('btnResetRemoveList').addEventListener('click', function() {
    console.log("Resetting remove list...");
    listRemove.innerHTML = `
        <li id="item1">Item 1</li>
        <li id="item2">Item 2</li>
        <li id="item3">Item 3</li>
        <li id="item4">Item 4</li>
    `;
    console.log("List reset to original state");
});
console.log("---\n");

// ============================================================================

/**
 * METHOD: remove()
 *
 * Removes an element directly (doesn't need a parent reference).
 * Newer method than removeChild() - more convenient.
 * Only works on the element itself, not from parent.
 *
 * Syntax: element.remove()
 */

console.log("5. remove() - Remove element directly");
const removableItems = document.querySelectorAll('.removable-item');
console.log("Removable items found:", removableItems.length);

// Add click handlers to remove buttons
document.querySelectorAll('.btn-remove').forEach((btn, index) => {
    btn.addEventListener('click', function() {
        console.log(`Remove button clicked for item ${index + 1}`);
        // Find parent and remove it
        const parent = btn.closest('.removable-item');
        console.log("Removing element:", parent);
        parent.remove();
        console.log("Element removed from DOM");
    });
});

document.getElementById('btnResetRemovable').addEventListener('click', function() {
    console.log("Resetting removable items...");
    const container = document.querySelector('main');
    // Note: In real scenario, would need to properly restore
    location.reload(); // Simple reset for demo
});
console.log("---\n");

// ============================================================================

/**
 * METHOD: replaceChild()
 *
 * Replaces one child element with another.
 * Removes the old element and inserts the new one in its place.
 *
 * Syntax: parentElement.replaceChild(newElement, oldElement)
 */

console.log("6. replaceChild() - Replace element with new one");
const listReplace = document.getElementById('listReplace');
const replaceMe = document.getElementById('replaceMe');
console.log("Parent list:", listReplace);
console.log("Element to replace:", replaceMe);

document.getElementById('btnReplace').addEventListener('click', function() {
    console.log("Creating replacement element...");
    const newItem = document.createElement('li');
    newItem.textContent = 'Replacement Content - Old item was replaced!';
    newItem.style.color = '#0066cc';
    newItem.style.fontWeight = 'bold';

    console.log("Replacing old item with new item using replaceChild()...");
    listReplace.replaceChild(newItem, replaceMe);
    replaceMe = newItem; // Update reference
    console.log("Item replaced successfully");
});

document.getElementById('btnResetReplaceList').addEventListener('click', function() {
    console.log("Resetting replace list to original...");
    listReplace.innerHTML = `
        <li id="replaceMe">Old Content</li>
        <li>Item 2</li>
        <li>Item 3</li>
    `;
    replaceMe = document.getElementById('replaceMe');
    console.log("List reset");
});
console.log("---\n");

// ============================================================================
// SECTION 4: DOM TRAVERSAL
// ============================================================================

console.log("\n--- SECTION 4: DOM TRAVERSAL ---\n");

/**
 * PROPERTY: parentElement
 *
 * Returns the parent element of a node.
 * Returns null if the element has no parent (or is the document element).
 * Useful for moving up the DOM tree.
 *
 * Related properties:
 *   - parentNode - more general (can be text node, comment, etc)
 *   - parentElement - always returns an element (null if none)
 *
 * Syntax: element.parentElement
 */

console.log("1. parentElement - Access parent node");
const childParagraph = document.getElementById('childParagraph');
console.log("Child element:", childParagraph);
console.log("Parent element:", childParagraph.parentElement);
console.log("Parent tag name:", childParagraph.parentElement.tagName);
console.log("Parent ID:", childParagraph.parentElement.id);

document.getElementById('btnFindParent').addEventListener('click', function() {
    console.log("Finding parent element...");
    const parent = childParagraph.parentElement;
    const parentName = document.getElementById('parentName');
    parentName.textContent = parent.id || parent.className || parent.tagName;

    // Highlight the parent
    parent.style.backgroundColor = '#ffff99';
    parent.style.border = '3px solid red';
    console.log("Parent highlighted:", parent);
});

document.getElementById('btnResetParent').addEventListener('click', function() {
    console.log("Resetting parent highlight...");
    const parent = childParagraph.parentElement;
    parent.style.backgroundColor = '';
    parent.style.border = '';
    console.log("Highlight removed");
});
console.log("---\n");

// ============================================================================

/**
 * PROPERTIES: children vs childNodes
 *
 * children:
 *   - Returns only ELEMENT nodes
 *   - HTMLCollection (live)
 *   - Excludes text nodes and comments
 *
 * childNodes:
 *   - Returns ALL types of nodes
 *   - NodeList (static or live depending on context)
 *   - Includes text nodes (whitespace), comments, elements
 *
 * Syntax: element.children or element.childNodes
 */

console.log("2. children vs childNodes");
const traversalContainer = document.getElementById('traversalContainer');
console.log("Container element:", traversalContainer);
console.log("children.length (elements only):", traversalContainer.children.length);
console.log("childNodes.length (all nodes):", traversalContainer.childNodes.length);

console.log("children (elements only):");
Array.from(traversalContainer.children).forEach((child, idx) => {
    console.log(`  [${idx}] <${child.tagName}> ${child.textContent.substring(0, 30)}`);
});

document.getElementById('btnShowChildren').addEventListener('click', function() {
    console.log("=== CHILDREN (Elements Only) ===");
    const children = traversalContainer.children;
    console.log("Total children count:", children.length);
    Array.from(children).forEach((child, idx) => {
        console.log(`  [${idx}] <${child.tagName}> "${child.textContent}"`);
    });
});

document.getElementById('btnShowChildNodes').addEventListener('click', function() {
    console.log("=== CHILDNODES (All Nodes) ===");
    const childNodes = traversalContainer.childNodes;
    console.log("Total childNodes count:", childNodes.length);
    childNodes.forEach((node, idx) => {
        if (node.nodeType === 1) { // Element node
            console.log(`  [${idx}] <${node.tagName}> (Element)`);
        } else if (node.nodeType === 3) { // Text node
            const text = node.textContent.trim();
            if (text) {
                console.log(`  [${idx}] TextNode: "${text}"`);
            } else {
                console.log(`  [${idx}] TextNode: (whitespace)`);
            }
        } else if (node.nodeType === 8) { // Comment
            console.log(`  [${idx}] Comment: ${node.textContent}`);
        }
    });
});
console.log("---\n");

// ============================================================================

/**
 * SCOPED querySelector() - querySelector Within Elements
 *
 * querySelector() and querySelectorAll() can be called on any element,
 * not just the document object.
 * This limits the search to descendants of that element.
 * Useful for finding elements within a specific container.
 *
 * Syntax: element.querySelector('selector')
 */

console.log("3. querySelector() within specific elements");
const scopedContainer = document.getElementById('scopedContainer');
const scopedContainer2 = document.getElementById('scopedContainer2');
console.log("Container 1:", scopedContainer);
console.log("Container 2:", scopedContainer2);

// Create store original styles
let originalBg1 = null, originalBg2 = null;

document.getElementById('btnScopedSearch').addEventListener('click', function() {
    console.log("Searching for .special-text within scopedContainer only...");

    // Search limited to scopedContainer
    const specialInContainer1 = scopedContainer.querySelector('.special-text');
    console.log("Found in container 1:", specialInContainer1);
    console.log("Text:", specialInContainer1.textContent);

    // Highlight it
    originalBg1 = specialInContainer1.style.backgroundColor;
    specialInContainer1.style.backgroundColor = '#ffcccc';

    // Show that container 2 is not affected
    const specialInContainer2 = scopedContainer2.querySelector('.special-text');
    console.log("Even though container 2 has same class, we only found one");
    console.log("Container 2's special text is NOT highlighted");
});

document.getElementById('btnResetScoped').addEventListener('click', function() {
    console.log("Resetting scoped search...");
    const special1 = scopedContainer.querySelector('.special-text');
    special1.style.backgroundColor = originalBg1 || '';
    console.log("Highlight removed");
});
console.log("---\n");

// ============================================================================

/**
 * SIBLING NAVIGATION
 *
 * nextElementSibling:
 *   - Returns the next element at the same tree level
 *   - null if there is no next element
 *
 * previousElementSibling:
 *   - Returns the previous element at the same tree level
 *   - null if there is no previous element
 *
 * Useful for navigating lists, tables, or any sibling elements.
 */

console.log("4. Sibling Navigation - nextElementSibling and previousElementSibling");
const sib2 = document.getElementById('sib2');
console.log("Target sibling (sib2):", sib2);
console.log("Previous sibling:", sib2.previousElementSibling);
console.log("Next sibling:", sib2.nextElementSibling);

document.getElementById('btnNextSibling').addEventListener('click', function() {
    console.log("Finding next sibling...");
    const next = sib2.nextElementSibling;
    if (next) {
        console.log("Next sibling found:", next);
        console.log("Text:", next.textContent);
        next.style.backgroundColor = '#ccffcc';
    } else {
        console.log("No next sibling");
    }
});

document.getElementById('btnPrevSibling').addEventListener('click', function() {
    console.log("Finding previous sibling...");
    const prev = sib2.previousElementSibling;
    if (prev) {
        console.log("Previous sibling found:", prev);
        console.log("Text:", prev.textContent);
        prev.style.backgroundColor = '#ccccff';
    } else {
        console.log("No previous sibling");
    }
});

document.getElementById('btnResetSibling').addEventListener('click', function() {
    console.log("Resetting sibling styles...");
    if (sib2.nextElementSibling) {
        sib2.nextElementSibling.style.backgroundColor = '';
    }
    if (sib2.previousElementSibling) {
        sib2.previousElementSibling.style.backgroundColor = '';
    }
    console.log("Styles reset");
});
console.log("---\n");

// ============================================================================

/**
 * COMPLEX TRAVERSAL
 *
 * Navigate from a deeply nested element back up to the root.
 * Use parentElement repeatedly to traverse up the tree.
 * Use classList and attributes to identify elements.
 */

console.log("5. Complex Traversal - Navigate from deep child to root");
const deepChild = document.getElementById('deepChild');
console.log("Starting element (deeply nested):", deepChild);
console.log("Element tag:", deepChild.tagName);

document.getElementById('btnTraverseUp').addEventListener('click', function() {
    console.log("=== TRAVERSING UP THE DOM TREE ===");
    let current = deepChild;
    let level = 0;

    while (current) {
        console.log(`Level ${level}: <${current.tagName}> ` +
                   (current.id ? `#${current.id}` : '') +
                   (current.className ? `.${current.className}` : ''));

        // Highlight the current element
        const originalBg = current.style.backgroundColor;
        current.style.backgroundColor = 'rgba(255, 200, 0, 0.3)';

        // Move to parent after a delay
        setTimeout(() => {
            current.style.backgroundColor = originalBg;
        }, 500 * (level + 1));

        // Move up
        current = current.parentElement;
        level++;
    }
    console.log("Reached the top of the tree!");
});

document.getElementById('btnResetComplex').addEventListener('click', function() {
    console.log("Resetting complex traversal...");
    deepChild.style.backgroundColor = '';
    deepChild.parentElement.style.backgroundColor = '';
    deepChild.parentElement.parentElement.style.backgroundColor = '';
    console.log("Styles reset");
});
console.log("---\n");

// ============================================================================
// SECTION 5: INTERACTIVE DEMOS
// ============================================================================

console.log("\n--- SECTION 5: INTERACTIVE DEMOS ---\n");

/**
 * INTERACTIVE DEMO 1: Dynamic Content Manager
 * Demonstrates creating and adding elements with user input
 */

console.log("Interactive Demo 1: Content Manager");
const contentInput = document.getElementById('contentInput');
let contentCounter = 0;

document.getElementById('btnAddContent').addEventListener('click', function() {
    const text = contentInput.value.trim();
    if (text) {
        console.log(`Adding content: "${text}"`);
        const contentManager = document.getElementById('contentManager');

        // Create new element
        if (contentCounter === 0) {
            // Remove default "No content yet" message
            contentManager.innerHTML = '';
        }

        const newItem = document.createElement('p');
        contentCounter++;
        newItem.textContent = `${contentCounter}. ${text}`;
        newItem.style.padding = '10px';
        newItem.style.marginBottom = '5px';
        newItem.style.backgroundColor = '#f0f0f0';
        newItem.style.borderRadius = '5px';

        contentManager.appendChild(newItem);
        contentInput.value = '';
        console.log("Content added successfully");
    }
});

document.getElementById('btnClearContent').addEventListener('click', function() {
    console.log("Clearing all content...");
    document.getElementById('contentManager').innerHTML = '<p>No content yet</p>';
    contentCounter = 0;
    console.log("Content cleared");
});
console.log("---\n");

/**
 * INTERACTIVE DEMO 2: Class Toggle Demo
 */

console.log("Interactive Demo 2: Class Toggle");
const toggleDemo = document.getElementById('toggleDemo');

document.getElementById('btnToggleDark').addEventListener('click', function() {
    const added = toggleDemo.classList.toggle('dark-mode');
    console.log("Dark mode toggled:", added ? "ON" : "OFF");
});

document.getElementById('btnToggleBorder').addEventListener('click', function() {
    const added = toggleDemo.classList.toggle('bold-border');
    console.log("Bold border toggled:", added ? "ON" : "OFF");
});

document.getElementById('btnToggleShadow').addEventListener('click', function() {
    const added = toggleDemo.classList.toggle('shadow');
    console.log("Shadow toggled:", added ? "ON" : "OFF");
});

document.getElementById('btnResetToggleDemo').addEventListener('click', function() {
    console.log("Resetting toggle demo...");
    toggleDemo.classList.remove('dark-mode', 'bold-border', 'shadow');
    console.log("All classes removed");
});
console.log("---\n");

/**
 * INTERACTIVE DEMO 3: Animation Demo
 */

console.log("Interactive Demo 3: Animation");
const animationBox = document.getElementById('animationBox');

document.getElementById('btnAnimateWidth').addEventListener('click', function() {
    console.log("Animating width...");
    animationBox.style.transition = 'width 0.5s ease';
    animationBox.style.width = '400px';
    setTimeout(() => {
        animationBox.style.width = '';
    }, 2000);
});

document.getElementById('btnAnimateHeight').addEventListener('click', function() {
    console.log("Animating height...");
    animationBox.style.transition = 'height 0.5s ease';
    animationBox.style.height = '200px';
    setTimeout(() => {
        animationBox.style.height = '';
    }, 2000);
});

document.getElementById('btnAnimateOpacity').addEventListener('click', function() {
    console.log("Animating opacity...");
    animationBox.style.transition = 'opacity 1s ease';
    animationBox.style.opacity = '0';
    setTimeout(() => {
        animationBox.style.opacity = '';
    }, 2000);
});

document.getElementById('btnResetAnimation').addEventListener('click', function() {
    console.log("Resetting animation...");
    animationBox.style.transition = '';
    animationBox.style.width = '';
    animationBox.style.height = '';
    animationBox.style.opacity = '';
    console.log("Animation reset");
});

console.log("\n=== END OF DOM MANIPULATION EXAMPLES ===");
console.log("Open browser DevTools to see this console output.");
console.log("Each button interaction will log detailed information.");
