# Lesson Specification Index & Templates

## How to Use This Document

This document contains detailed specifications for each of the 25 lessons. A subagent can take one lesson spec and implement it completely.

Each lesson spec includes:
- Clear learning objectives
- Specific requirements for files and functionality
- Code examples to include
- Testing instructions
- Common pitfalls to avoid

---

## LESSON 1: HTML Basics & Document Structure

### Objective
Create a foundational understanding of HTML document structure and semantic elements.

### Files to Create
```
lesson-01-html-basics/
├── index.html
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html must include**:
- Proper DOCTYPE and html tags
- head section with title, meta tags (charset, viewport)
- Body with semantic structure:
  - header with h1 and nav
  - main with article elements
  - footer with contact info
- Use semantic HTML5: header, nav, main, article, section, footer
- Form with various input types (text, email, password, number, textarea, select, checkbox, radio)
- Unordered and ordered lists
- Table with proper th/td structure
- Image and link elements
- Inline and block elements
- Use of class and id attributes
- Comments explaining each major section's purpose
- At least 2 subsections demonstrating different semantic elements

**Special Notes**:
- No CSS or JavaScript needed
- Focus on proper HTML structure
- Explain why semantic HTML matters
- Show proper nesting and indentation
- Include examples of common HTML patterns

---

## LESSON 2: CSS Styling Fundamentals

### Objective
Master CSS selectors, properties, and the box model.

### Files to Create
```
lesson-02-css-basics/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Reuse/expand lesson 1 HTML structure
- Add multiple class and id attributes for CSS targeting
- Create sections that demonstrate different styling needs
- No inline styles

**styles.css must include**:
- Element selectors (h1, p, div, etc.)
- Class selectors (.class-name)
- ID selectors (#id-name)
- Attribute selectors (input[type="text"])
- Descendant and child combinators
- Color properties (background-color, color)
- Font properties (font-family, font-size, font-weight)
- Box model (margin, padding, border, width, height)
- Display property (block, inline, inline-block)
- Text properties (text-align, line-height, letter-spacing)
- Pseudo-classes (:hover, :active, :focus)
- Pseudo-elements (::before, ::after) - simple examples
- Comments explaining what each selector targets and why

**Special Notes**:
- Show visual impact of each CSS rule
- Demonstrate box model with clear visual spacing
- Include before/after effects
- Make page look presentable (not ugly, but not fancy)

---

## LESSON 3: CSS Layout & Positioning

### Objective
Master positioning and Flexbox layout systems.

### Files to Create
```
lesson-03-css-layout/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Create a magazine-style layout with header, sidebar, main content, footer
- Multiple content sections
- Navigation menu
- Demonstrate container/child relationships
- Add data attributes for CSS selectors

**styles.css must include**:
- Position property demonstrations:
  - static (default)
  - relative with offset
  - absolute with positioned parent
  - fixed position element
- Flexbox layout:
  - flex on parent containers
  - flex-direction (row, column)
  - justify-content variations
  - align-items variations
  - flex-wrap
  - gap property
- Proper indentation and cascading
- Media queries for responsive:
  - 320px (mobile)
  - 768px (tablet)
  - 1024px (desktop)
- Clear comments explaining what positioning or flexbox does
- Visual feedback (colors, borders) showing layout structure during development

**Special Notes**:
- Show how Flexbox solves layout problems better than floats
- Explain positioning contexts
- Demonstrate mobile-first approach
- Use viewport meta tag for responsive behavior

---

## LESSON 4: CSS Grid & Advanced Layouts

### Objective
Master CSS Grid for complex page layouts.

### Files to Create
```
lesson-04-css-grid/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Create dashboard/portfolio-style layout
- Multiple grid containers with different layouts
- Header that spans multiple columns
- Sidebar and main content area
- Grid items of varying sizes
- Footer spanning full width

**styles.css must include**:
- Basic grid setup with display: grid
- grid-template-columns variations:
  - Fixed widths
  - Fractional units (fr)
  - repeat() function
  - auto-fit for responsive
- grid-template-rows
- grid-gap / gap property
- grid-column and grid-row for item placement
- grid-area for named areas
- Responsive grids using media queries
- Combining Grid with Flexbox
- Line-based placement
- Auto-placement behavior
- Comments explaining grid terminology

**Special Notes**:
- Show grid lines and areas visually
- Demonstrate auto-placement
- Show difference between Grid and Flexbox
- Include responsive grid that changes columns on mobile

---

## LESSON 5: HTML Forms & Accessibility

### Objective
Build accessible, user-friendly forms with proper semantic structure.

### Files to Create
```
lesson-05-forms-accessibility/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html must include**:
- Multi-step form (3+ pages/sections):
  - Contact information form
  - Preferences form
  - Feedback form
- Proper form elements:
  - input with proper types (text, email, password, number, date, range, color, etc.)
  - textarea
  - select with optgroup
  - checkbox and radio groups
  - button types (submit, reset, button)
  - datalist
  - fieldset and legend
- Accessibility features:
  - label elements properly associated with inputs (for/id)
  - aria-label where appropriate
  - aria-describedby for error messages
  - aria-required for required fields
  - Semantic structure (not divs for everything)
  - Proper heading hierarchy
- Comments explaining accessibility attributes

**styles.css must include**:
- Form styling:
  - Input focus states (clear visual feedback)
  - Disabled state styling
  - Error state styling
  - Hover states
  - Placeholder text styling
  - Label styling
- Layout using Flexbox or Grid
- Mobile responsive
- Proper spacing and alignment
- Comments on accessibility-related CSS

**Special Notes**:
- Focus states are CRITICAL for accessibility
- Disabled inputs should look noticeably different
- Error messages should be associated with inputs
- Form should work with keyboard navigation only
- Test with screen reader concepts in mind

---

## LESSON 6: JavaScript Basics & Variables

### Objective
Understand JavaScript syntax, variables, and data types.

### Files to Create
```
lesson-06-js-basics/
├── index.html
├── script.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Basic structure
- Link to script.js
- Single paragraph showing status/output
- Instructions for opening console

**script.js must demonstrate**:
- Variable declarations:
  - const (prefer this)
  - let (use when reassignment needed)
  - var (explain why avoid)
- Primitive types:
  - String (with concatenation and template literals)
  - Number (integer and decimal)
  - Boolean
  - null
  - undefined
  - Symbol (brief mention)
  - BigInt (brief mention)
- Reference types:
  - Object literals
  - Arrays
  - Functions as objects
- typeof operator on each type
- Scope demonstrations:
  - Global scope
  - Function scope
  - Block scope (if statements, loops)
  - Closure example (simple)
- Hoisting behavior with var/let/const
- Extensive console.log() showing outputs
- Comments explaining each type and scope

**Special Notes**:
- Output everything to console.log()
- Don't need visual UI changes yet
- Explain why const is preferred
- Show scope visually with comments/examples
- No functions beyond simple demonstrations

---

## LESSON 7: Functions, Scope & Closures

### Objective
Master function creation, scope, and closure concepts.

### Files to Create
```
lesson-07-functions-closures/
├── index.html
├── script.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Basic structure
- One button if you want interactive demo
- Output area (div or pre)
- Console instructions

**script.js must include**:
- Function types:
  - Function declaration
  - Function expression
  - Arrow functions
  - Anonymous functions
  - IIFE (Immediately Invoked Function Expression)
- Parameters and arguments
- Return values
- Scope demonstrations:
  - Function scope
  - Lexical scope
  - Scope chain
  - Block scope with let/const
- Closure examples:
  - Counter closure
  - Data privacy closure
  - Function factory pattern
- this keyword (basic understanding)
- Callback functions
- Named function expressions
- Default parameters
- Rest parameters (...args)
- Comments explaining scope and closures carefully
- Console output showing execution flow

**Special Notes**:
- Closure is the most important concept here
- Use comments to show scope visually (indentation/nesting)
- Show how closures "remember" variables
- Demonstrate closure benefits (data privacy)
- Simple interactive example if possible

---

## LESSON 8: DOM Manipulation Basics

### Objective
Select and modify DOM elements using JavaScript.

### Files to Create
```
lesson-08-dom-manipulation/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Multiple elements with different selectors:
  - Elements with ids
  - Elements with classes
  - Data attributes
  - Nested elements
- Lists, paragraphs, buttons, divs, etc.
- Comments showing what each element will be used for

**script.js must include**:
- Selection methods:
  - document.getElementById()
  - document.querySelector() and querySelectorAll()
  - document.getElementsByClassName()
  - document.getElementsByTagName()
  - document.querySelectorAll()
- Manipulation methods:
  - textContent property
  - innerHTML property
  - innerText property
  - Attribute methods: getAttribute(), setAttribute(), removeAttribute()
  - classList: add(), remove(), toggle()
  - style property (inline styles)
- Creating elements:
  - document.createElement()
  - appendChild()
  - insertBefore()
  - removeChild()
  - remove()
- DOM tree traversal:
  - parentElement
  - children
  - childNodes
  - querySelector() within elements
- Comments on each method's purpose
- Console logging showing DOM structure
- Visual changes on page as demonstration

**styles.css**:
- Basic styling to make changes visible
- Maybe some classes that get added/removed

**Special Notes**:
- Show DOM structure in comments
- Demonstrate textContent vs innerHTML security
- Use console to show data and DOM structure
- removeClass/addClass important for toggling states

---

## LESSON 9: Event Handling & User Interaction

### Objective
Handle user interactions through events.

### Files to Create
```
lesson-09-event-handling/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Multiple interactive elements:
  - Buttons
  - Text inputs
  - Form
  - Hoverable divs
  - Keyboard input areas
- Different sections demonstrating different events

**script.js must include**:
- Event listener attachment with addEventListener()
- Event types:
  - click
  - input / change
  - submit
  - mouseover / mouseout
  - mouseenter / mouseleave
  - focus / blur
  - keydown / keyup / keypress
  - dblclick
- Event object properties:
  - event.target
  - event.type
  - event.preventDefault()
  - event.stopPropagation()
  - event.key (for keyboard)
- Event delegation:
  - One listener on parent
  - Checking event.target
  - Dynamic element handling
- Multiple listeners on same element
- Removing listeners (optional)
- Interactive demo:
  - Simple counter app
  - Form validator
  - Todo list skeleton
- Comments explaining event flow and bubbling
- Console logging of events

**styles.css**:
- Button hover states
- Active/clicked states
- Input focus states
- Highlight styles for changes

**Special Notes**:
- Event delegation is important pattern
- Show event object in console
- preventDefault() important for forms
- Show event capturing vs bubbling conceptually
- Mouse and keyboard events both

---

## LESSON 10: Promises & Async/Await

### Objective
Understand asynchronous JavaScript with Promises and async/await.

### Files to Create
```
lesson-10-promises-async/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Status display area (showing pending/resolved/rejected)
- Button to trigger async operations
- Progress indicator
- Log display of execution order

**script.js must include**:
- Promise basics:
  - new Promise() constructor
  - resolve and reject
  - then() chains
  - catch() for errors
  - finally()
- Simulated async operations (use setTimeout):
  - Fake API calls
  - Fake data processing
- Promise.all() for multiple promises
- Promise.race() demonstration
- Async/await syntax:
  - Declaring async functions
  - await keyword
  - try/catch with async/await
  - return values from async functions
- Error handling in async code
- Execution order demonstrations (showing asynchronous behavior)
- Comments explaining:
  - What makes code async
  - How promises work
  - How async/await is syntactic sugar
  - Execution order
- Extensive console.log() showing promise states and timing

**styles.css**:
- Visual feedback for pending/resolved/rejected states
- Loading animation
- Color-coded output

**Special Notes**:
- Use setTimeout to simulate async operations
- Show promise states: pending, fulfilled, rejected
- Execution order is critical to understand
- Show how async/await is cleaner than .then() chains
- No actual API calls (keep it simple with setTimeout)
- Error handling in both promise and async/await styles

---

## LESSON 11: API Calls with Fetch

### Objective
Make HTTP requests with Fetch API and handle responses.

### Files to Create
```
lesson-11-fetch-api/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Search/filter interface
- Display area for fetched data (table, cards, or list)
- Loading indicator
- Error message area
- Buttons to trigger different requests

**script.js must include**:
- GET requests using fetch():
  - Basic fetch syntax
  - JSON parsing with .json()
  - Error handling for network issues
- Multiple data sources (use free public APIs):
  - JSONPlaceholder (for posts, users, todos)
  - OpenWeather (if API key available)
  - Or simulate with local data
- Response handling:
  - Check response.ok
  - Different status codes (200, 404, 500)
  - console.log() to show response structure
- POST requests (create resource):
  - Headers
  - Body with JSON.stringify()
  - Request method specification
- Loading states:
  - Show loading before fetch
  - Hide loading after response
  - Disable buttons while loading
- Error handling:
  - Network errors
  - JSON parsing errors
  - 404 responses
  - Display errors to user
- Request/response logging to console
- Comments explaining HTTP and responses
- Real data displayed in organized format

**styles.css**:
- Loading spinner animation
- Error state styles
- Data display formatting (tables, cards)
- Responsive layout

**Special Notes**:
- Use actual public API (JSONPlaceholder is great)
- Show full request/response cycle
- Handle all error cases
- Loading state is important UX
- Comments on JSON format and data structure
- maybe demonstrate both fetch and async/await

---

## LESSON 12: Working with Arrays & Objects

### Objective
Master array methods and object manipulation.

### Files to Create
```
lesson-12-arrays-objects/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**index.html**:
- Data display area (table/list)
- Buttons for different operations
- Input fields for filtering/searching
- Output area for demonstrating array methods

**script.js must include**:
- Array methods:
  - map() - transform elements
  - filter() - select matching elements
  - reduce() - accumulate value
  - find() - get first matching element
  - findIndex() - get index of first match
  - some() - check if any match condition
  - every() - check if all match condition
  - includes() - simple membership check
  - sort() - with custom comparators
  - forEach() vs for...of loops
  - slice() vs splice()
  - concat() and spread operator
- Complex operations combining methods
- Object operations:
  - Object.keys(), Object.values(), Object.entries()
  - Spread operator for objects
  - Destructuring objects
  - Object.assign()
  - Property iteration
- Destructuring:
  - Array destructuring
  - Object destructuring
  - Nested destructuring
  - Default values
- Spread operator:
  - With arrays
  - With objects
  - In function arguments
- Real data example:
  - Array of objects (users, products, etc.)
  - Multiple operations on data
- Comments explaining:
  - When to use which method
  - Callback functions
  - Return types
- Console output showing results

**styles.css**:
- Table/list styling for data display
- Highlight changed rows/items

**Special Notes**:
- Decision tree: when to use map vs filter vs reduce
- Show immutability (don't mutate original)
- Complex chaining example: filter().map().reduce()
- Performance mention (when to use different methods)
- Destructuring makes code cleaner

---

## LESSON 13: Node.js & NPM Fundamentals

### Objective
Understand Node.js runtime and package management.

### Files to Create
```
lesson-13-nodejs-npm/
├── package.json
├── src/
│   ├── index.js
│   ├── modules/
│   │   ├── fileHandler.js
│   │   └── calculator.js
├── data/
│   └── sample.txt
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**package.json**:
- name, version, description
- main entry point (index.js)
- scripts: "start": "node src/index.js"
- No actual dependencies needed (or maybe one simple utility)

**src/index.js must include**:
- Importing modules using require()
- Running Node-specific code:
  - No browser APIs
  - Using Node module system
  - File system operations (fs module)
  - Path module
  - Process module (process.argv)
- Calling functions from custom modules
- Console output
- Comments explaining Node.js concepts

**Custom modules (fileHandler.js, calculator.js)**:
- module.exports usage
- Functions performing operations
- Comments explaining module pattern
- fileHandler: read/write files using fs
- calculator: basic math functions

**Data file (sample.txt)**:
- Simple text data to read and process

**Special Notes**:
- No external dependencies needed
- Use only Node.js core modules (fs, path, process)
- Show how modules work and code reuse
- file operations are important to Node
- Comments explaining CommonJS module system
- Explain why Node.js exists and its purpose

---

## LESSON 14: Express Basics & Server Setup

### Objective
Create a basic Express server with routing.

### Files to Create
```
lesson-14-express-basics/
├── package.json (with express dependency)
├── server.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

### Key Requirements

**package.json**:
- express dependency (^4.18.2)
- script: "start": "node server.js"

**server.js must include**:
- Import express
- Create app = express()
- Middleware:
  - express.json()
  - express.static() for public folder
- Routes:
  - GET / sends index.html
  - GET /about sends text response
  - GET /api/data sends JSON
  - POST /api/echo receives and echoes back
  - GET /api/time returns current time
  - 404 handler for undefined routes
- Route parameters example: GET /:name
- Query parameters example: /search?q=something
- Middleware logging requests
- Server listens on port 3000
- Comments explaining each part
- console.log when server starts

**public/index.html**:
- Form to submit data
- Display area for responses
- Links to test different routes

**public/script.js**:
- Fetch requests to test all endpoints
- Display results

**public/style.css**:
- Basic styling

**Special Notes**:
- Focus on routing concepts
- Middleware execution order important
- Static file serving
- JSON responses
- error handling basic
- Testing with browser and console

---

## LESSON 15: Request & Response Handling

### Objective
Handle different content types and responses.

### Files to Create
```
lesson-15-request-response/
├── package.json (with express)
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── client.js
├── README.md
├── LEARNING_GUIDE.md
├── EXERCISE.md
└── TESTING_GUIDE.md
```

### Key Requirements

**server.js must handle**:
- Parsing different content types:
  - JSON (application/json)
  - Form data (application/x-www-form-urlencoded)
  - Plain text
- Sending different response types:
  - HTML
  - JSON
  - Plain text
  - File downloads
  - Redirects
- Request inspection:
  - req.headers access
  - req.query parameters
  - req.params from route
  - req.body after parsing
- Response status codes:
  - 200 (success)
  - 201 (created)
  - 400 (bad request)
  - 404 (not found)
  - 500 (server error)
- Response methods:
  - res.send() text
  - res.json() JSON object
  - res.sendFile() file
  - res.redirect() redirect
  - res.status().json()
- Headers:
  - Setting content-type
  - Setting custom headers
  - Accessing request headers
- Comments on each response type
- Console logging request details

**public/index.html**:
- Form for sending JSON
- Form for sending form data
- Buttons to test different routes
- Display areas for responses

**public/client.js**:
- Fetch with GET, POST, etc.
- Send JSON
- Send form data
- Handle responses
- Display results

**TESTING_GUIDE.md**:
- How to use curl to test endpoints
- Example curl commands for each route

**Special Notes**:
- Show request/response cycle clearly
- Content-Type headers important
- Status codes guide behavior
- Comments on HTTP concepts
- Both dynamic and file responses

---

Continuing with LESSON 16-25 specifications...

## LESSON 16: Express Middleware & Error Handling

### Key Components
- Custom middleware functions
- Middleware execution order
- Error handling middleware (4 parameters: err, req, res, next)
- Logging middleware
- Authentication middleware (simple token check)
- Error responses with proper status codes

---

## LESSON 17: Handling JSON Data & APIs

### Key Components
- In-memory data storage (array of objects)
- RESTful API endpoints (GET, POST, PUT, DELETE)
- CRUD operations
- Proper HTTP methods
- Request validation
- JSON response formatting

---

## LESSON 18: Client-Server Communication

### Key Components
- Full client-server application
- Frontend makes fetch requests to backend
- Display server responses in DOM
- Form submission to server
- Loading and error states
- Complete data flow from UI to server and back

---

## LESSON 19: WebSocket Fundamentals

### Key Components
- ws library installation
- WebSocket endpoint
- Connection/message/disconnect events
- Two-way communication
- Client connects from browser
- Real-time messaging demonstration

---

## LESSON 20: Real-Time Chat Application

### Key Components
- Multiple client connections
- Broadcasting messages to all
- User join/leave notifications
- User list maintenance
- Message formatting with timestamps
- Comments on scalability
- Test with multiple browser tabs

---

## LESSON 21: Real-Time Notifications System

### Key Components
- Notification types (info, warning, error, success)
- Notification targeting (to specific users or all)
- Notification history
- Dismissed/read functionality
- Admin interface to send notifications
- Real-time UI updates

---

## LESSON 22: Live Data Updates Dashboard

### Key Components
- Server generates metrics data
- Broadcasts updates in real-time
- Dashboard displays live metrics
- Multiple data points updating
- Basic charts (SVG, not external library)
- Efficient DOM updates
- Debouncing/throttling for high-frequency updates

---

## LESSON 23: Collaborative Whiteboard (Multi-User)

### Key Components
- Canvas drawing application
- Simple drawing tools (pen, eraser, clear)
- Drawing state synchronized across clients
- User presence indicators
- Cursor positions of other users
- Comments on sync challenges
- Conflict resolution patterns

---

## LESSON 24: WebSocket with Rooms & Namespaces

### Key Components
- Multiple rooms/channels
- Users join specific rooms
- Messages only to room members
- Room member list
- Join/leave notifications
- Broadcast methods (to all, to room, excluding sender)

---

## LESSON 25: Advanced WebSocket Patterns & Optimization

### Key Components
- Heartbeat/ping-pong mechanism
- Reconnection logic with exponential backoff
- Message queuing during disconnection
- Message acknowledgment system
- Connection status indicator
- Offline/online event handling
- Production considerations documentation

---

## How to Use These Specifications

1. Pick a lesson number (1-25)
2. Read the specification for that lesson
3. Read the MASTER-LESSON-PLAN.md for more context
4. Read the SUBAGENT-DELEGATION-GUIDE.md for quality standards
5. Create all required files following the specification
6. Ensure code is well-commented
7. Test that everything runs
8. Submit the complete lesson folder

All lessons should be standalone, independent projects. Do not assume code from other lessons exists.
