# Web Development Mastery: 25-Lesson Progression Plan
## From HTML/CSS to WebSockets

**Framework Choice**: Node.js + Express (Backend), Vanilla JavaScript (Frontend)
**Project Structure**: Each lesson has its own standalone project folder
**Code Quality**: Extensive comments, clear documentation, runnable exercises

---

## PHASE 1: FUNDAMENTALS (Lessons 1-5)
### Goal: Master HTML, CSS, and basic DOM manipulation

### Lesson 1: HTML Basics & Document Structure
**Duration**: Standalone lesson
**Project Name**: `lesson-01-html-basics`
**Learning Outcomes**:
- Understand HTML document structure (DOCTYPE, html, head, body)
- Create semantic HTML document with proper tags
- Understand element relationships (nested, siblings, parent-child)
- Build a personal profile webpage

**Project Requirements**:
- Single `index.html` file
- No CSS or JavaScript initially
- Semantic HTML5 elements (header, nav, main, article, footer)
- Forms with various input types
- Lists, tables, and multimedia elements
- Well-commented HTML explaining each section
- README with step-by-step learning guide

**Deliverable Structure**:
```
lesson-01-html-basics/
├── index.html
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 2: CSS Styling Fundamentals
**Duration**: Standalone lesson
**Project Name**: `lesson-02-css-basics`
**Learning Outcomes**:
- Understand CSS selectors (element, class, ID, attribute)
- Apply styling to HTML elements
- Understand box model (margin, padding, border, content)
- Create visually appealing layouts with CSS

**Project Requirements**:
- HTML file from lesson 1 (copied and expanded)
- External CSS file (`styles.css`)
- Demonstrate selectors: element, class, ID, multiple, combinator
- Apply colors, fonts, sizing
- Box model demonstrations with visual examples
- No layout frameworks
- Extensive comments explaining CSS properties and their effects
- README with CSS concepts explained

**Deliverable Structure**:
```
lesson-02-css-basics/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 3: CSS Layout & Positioning
**Duration**: Standalone lesson
**Project Name**: `lesson-03-css-layout`
**Learning Outcomes**:
- Master CSS positioning (static, relative, absolute, fixed)
- Understand Flexbox layout model
- Create responsive designs with media queries
- Build multi-column layouts

**Project Requirements**:
- Create a magazine-style website layout
- Demonstrate all positioning types
- Implement Flexbox for component layout
- Add media queries for mobile, tablet, desktop
- No CSS frameworks (pure CSS)
- Well-commented code explaining flexbox properties
- Visual demonstrations of layout concepts

**Deliverable Structure**:
```
lesson-03-css-layout/
├── index.html
├── styles.css
├── assets/
│   └── sample-images.html
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 4: CSS Grid & Advanced Layouts
**Duration**: Standalone lesson
**Project Name**: `lesson-04-css-grid`
**Learning Outcomes**:
- Master CSS Grid layout system
- Create complex responsive grid layouts
- Combine Grid with Flexbox
- Build complete page layouts using Grid

**Project Requirements**:
- Build a dashboard-style layout using CSS Grid
- Demonstrate grid properties: grid-template-columns, grid-template-rows, gaps
- Create responsive grids that work on all screen sizes
- Combine Grid and Flexbox appropriately
- Extensive comments explaining grid concepts
- No frameworks, pure CSS
- Visual guide showing grid structure

**Deliverable Structure**:
```
lesson-04-css-grid/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 5: HTML Forms & Accessibility
**Duration**: Standalone lesson
**Project Name**: `lesson-05-forms-accessibility`
**Learning Outcomes**:
- Create complex HTML forms with proper structure
- Understand form validation concepts
- Implement accessibility (ARIA labels, semantic HTML)
- Build user-friendly form interfaces

**Project Requirements**:
- Create a multi-step form (contact, registration, survey)
- Proper form structure with fieldset and legend
- Accessible form labels with proper associations
- Semantic HTML for screen readers
- CSS styling for form states (focus, hover, disabled)
- Comments explaining accessibility practices
- README covering form best practices

**Deliverable Structure**:
```
lesson-05-forms-accessibility/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

## PHASE 2: JAVASCRIPT FUNDAMENTALS (Lessons 6-12)
### Goal: Master JavaScript syntax, DOM manipulation, and async concepts

### Lesson 6: JavaScript Basics & Variables
**Duration**: Standalone lesson
**Project Name**: `lesson-06-js-basics`
**Learning Outcomes**:
- Understand JavaScript syntax and data types
- Learn variable declaration (let, const, var) and scope
- Understand primitive vs reference types
- Create simple scripts

**Project Requirements**:
- HTML file with embedded script tags
- Demonstrations of all data types (string, number, boolean, null, undefined, object, array)
- Variable declarations with appropriate keyword (prefer const, then let)
- Console logging and debugging
- Extensive comments on scope and hoisting
- README explaining JavaScript fundamentals
- Practice exercises showing output in console

**Deliverable Structure**:
```
lesson-06-js-basics/
├── index.html
├── script.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 7: Functions, Scope & Closures
**Duration**: Standalone lesson
**Project Name**: `lesson-07-functions-closures`
**Learning Outcomes**:
- Create and call functions
- Understand function scope and closure
- Learn arrow functions vs regular functions
- Understand callback functions

**Project Requirements**:
- Demonstrations of function declaration vs expression vs arrow
- Multiple closure examples with clear explanations
- Scope chain illustrations with comments
- Callback function examples
- Simple interactive demo (calculator using functions)
- Well-commented code explaining each concept
- README with visual explanations of closures

**Deliverable Structure**:
```
lesson-07-functions-closures/
├── index.html
├── script.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 8: DOM Manipulation Basics
**Duration**: Standalone lesson
**Project Name**: `lesson-08-dom-manipulation`
**Learning Outcomes**:
- Select DOM elements using various methods
- Modify HTML, text, and attributes
- Create and remove DOM elements
- Understand DOM tree structure

**Project Requirements**:
- HTML page with multiple elements
- JavaScript demonstrating: getElementById, querySelector, querySelectorAll
- Modify textContent, innerHTML, attributes
- Create elements with createElement and appendChild
- Remove elements with removeChild or remove
- Add/remove/toggle CSS classes with classList
- Interactive demo showing live DOM changes
- Extensive comments on DOM API methods
- Console visualization of DOM structure

**Deliverable Structure**:
```
lesson-08-dom-manipulation/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 9: Event Handling & User Interaction
**Duration**: Standalone lesson
**Project Name**: `lesson-09-event-handling`
**Learning Outcomes**:
- Attach event listeners to elements
- Understand event object and event properties
- Implement event delegation
- Handle different event types (click, input, submit, etc.)

**Project Requirements**:
- Various HTML elements for interaction
- Event listeners using addEventListener
- Handle click, input, submit, hover, keyboard events
- Event delegation for dynamic elements
- Demonstrate event.target, event.preventDefault(), event.stopPropagation()
- Build interactive UI component (todo list, counter, form validator)
- Comments explaining event flow and bubbling
- README on event handling best practices

**Deliverable Structure**:
```
lesson-09-event-handling/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 10: Promises & Async/Await
**Duration**: Standalone lesson
**Project Name**: `lesson-10-promises-async`
**Learning Outcomes**:
- Understand asynchronous JavaScript
- Create and consume Promises
- Use async/await syntax
- Handle errors in async code
- Understand Promise.all() and Promise.race()

**Project Requirements**:
- No external dependencies, use simulated async operations
- Demonstrations of Promise creation (new Promise())
- Promise chaining with .then().catch().finally()
- Async/await function syntax
- Multiple promises with Promise.all()
- Error handling with try/catch in async code
- Visual progress indicators for async operations
- Extensive comments explaining async concepts
- README with promise vs async/await comparison
- Console logs showing execution order

**Deliverable Structure**:
```
lesson-10-promises-async/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 11: API Calls with Fetch
**Duration**: Standalone lesson
**Project Name**: `lesson-11-fetch-api`
**Learning Outcomes**:
- Use Fetch API to make HTTP requests
- Handle JSON data from APIs
- Manage loading and error states
- Make GET and POST requests

**Project Requirements**:
- HTML with UI for displaying fetched data
- Use fetch() for GET requests (public API like JSONPlaceholder)
- Parse and display JSON responses
- Handle different response statuses
- Implement loading spinners and error messages
- Make POST requests with request body
- Comprehensive error handling
- Comments explaining request/response cycle
- README with Fetch API reference
- Console logging of network requests

**Deliverable Structure**:
```
lesson-11-fetch-api/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 12: Working with Arrays & Objects
**Duration**: Standalone lesson
**Project Name**: `lesson-12-arrays-objects`
**Learning Outcomes**:
- Master array methods (map, filter, reduce, forEach)
- Work with object properties and methods
- Understand destructuring syntax
- Manipulate complex data structures

**Project Requirements**:
- Comprehensive demonstrations of array methods
- Filter, map, reduce, find, some, every, includes
- Object manipulation and property access
- Destructuring arrays and objects
- Spread operator usage
- Built interactive data visualization (table, list from array data)
- Comments explaining each array method's purpose
- Performance demonstrations (when to use which method)
- README with array method decision tree

**Deliverable Structure**:
```
lesson-12-arrays-objects/
├── index.html
├── script.js
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

## PHASE 3: BACK-END FOUNDATIONS (Lessons 13-18)
### Goal: Build server applications with Node.js and Express

### Lesson 13: Node.js & NPM Fundamentals
**Duration**: Standalone lesson
**Project Name**: `lesson-13-nodejs-npm`
**Learning Outcomes**:
- Understand Node.js runtime and modules
- Create and use npm packages
- Understand package.json and dependencies
- Create simple Node.js scripts

**Project Requirements**:
- Initialize npm project with package.json
- Install and use npm packages
- Create custom Node.js modules (require/module.exports)
- Run scripts defined in package.json
- No framework - just Node.js core modules
- Read/write files using fs module
- Console logging and debugging
- Comprehensive README on Node.js concepts
- LEARNING_GUIDE on npm workflow

**Deliverable Structure**:
```
lesson-13-nodejs-npm/
├── package.json
├── src/
│   ├── index.js
│   └── modules/
│       ├── fileHandler.js
│       └── calculator.js
├── data/
│   └── sample.txt
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 14: Express Basics & Server Setup
**Duration**: Standalone lesson
**Project Name**: `lesson-14-express-basics`
**Learning Outcomes**:
- Create an Express server
- Define routes and route handlers
- Understand HTTP methods (GET, POST, PUT, DELETE)
- Serve static files
- Understand middleware concept

**Project Requirements**:
- Package.json with Express dependency
- Create Express app with listen on port 3000
- Define basic routes (GET, POST)
- Serve HTML file as home page
- Serve static files (CSS, JS, images)
- Middleware for logging requests
- Route parameters (e.g., /user/:id)
- Query parameters handling
- Extensive comments on Express concepts
- README explaining routing and middleware
- Can be tested with browser or curl

**Deliverable Structure**:
```
lesson-14-express-basics/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 15: Request & Response Handling
**Duration**: Standalone lesson
**Project Name**: `lesson-15-request-response`
**Learning Outcomes**:
- Understand HTTP request/response cycle
- Parse different content types (JSON, form data)
- Send different response types (HTML, JSON, files)
- Handle request headers and query parameters
- Implement proper HTTP status codes

**Project Requirements**:
- Express server handling multiple content types
- Parse form data (application/x-www-form-urlencoded)
- Parse JSON (application/json)
- Return HTML, JSON, and plain text responses
- Access headers and query parameters
- Set response status codes (200, 201, 404, 500, etc.)
- Send files (downloads)
- Redirect responses
- Comments explaining request/response details
- Postman-ready API for testing
- README with HTTP concepts

**Deliverable Structure**:
```
lesson-15-request-response/
├── package.json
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

---

### Lesson 16: Express Middleware & Error Handling
**Duration**: Standalone lesson
**Project Name**: `lesson-16-middleware-errors`
**Learning Outcomes**:
- Create and use custom middleware
- Understand middleware execution order
- Implement error handling middleware
- Use built-in Express middleware
- Implement logging and validation middleware

**Project Requirements**:
- Custom middleware for logging
- Custom middleware for authentication (simple token check)
- Request validation middleware
- Error handling middleware (try-catch and error handler)
- Proper HTTP error responses
- Comments explaining middleware concept and order
- Demonstrations of different middleware types
- README with middleware patterns
- Error handling best practices

**Deliverable Structure**:
```
lesson-16-middleware-errors/
├── package.json
├── server.js
├── middleware/
│   ├── logger.js
│   ├── authCheck.js
│   ├── errorHandler.js
│   └── validator.js
├── public/
│   ├── index.html
│   └── client.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 17: Handling JSON Data & APIs
**Duration**: Standalone lesson
**Project Name**: `lesson-17-json-apis`
**Learning Outcomes**:
- Create RESTful API endpoints
- Work with in-memory data storage
- Implement CRUD operations (Create, Read, Update, Delete)
- Return proper JSON responses
- Understand REST principles

**Project Requirements**:
- Express API with multiple endpoints
- In-memory array/object for data storage
- GET endpoints (list all, get by ID with route params)
- POST endpoint to create new data
- PUT endpoint to update data
- DELETE endpoint to remove data
- Proper HTTP methods and status codes
- Request validation
- Comments explaining REST principles and CRUD
- JSON responses with consistent structure
- README with API documentation
- Test all endpoints with curl commands provided

**Deliverable Structure**:
```
lesson-17-json-apis/
├── package.json
├── server.js
├── data/
│   └── store.js
├── routes/
│   └── api.js
├── README.md
├── LEARNING_GUIDE.md
├── EXERCISE.md
└── CURL_EXAMPLES.md
```

---

### Lesson 18: Client-Server Communication
**Duration**: Standalone lesson
**Project Name**: `lesson-18-client-server`
**Learning Outcomes**:
- Build complete client-server application
- Make fetch requests from frontend
- Display server responses in UI
- Handle UI state based on server data
- Implement form submission to server

**Project Requirements**:
- Frontend HTML/CSS/JS with form and display area
- Backend Express API (from lesson 17 pattern)
- Frontend fetches data from backend on load
- Form submission sends data to server
- Display server responses in the DOM
- Loading and error states
- Comments on both frontend and backend
- FrontendJS making proper fetch calls (GET, POST, PUT, DELETE)
- Display data in formatted tables/lists
- README with full setup and testing instructions

**Deliverable Structure**:
```
lesson-18-client-server/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── data/
│   └── dataStore.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

## PHASE 4: WEBSOCKETS & REAL-TIME (Lessons 19-25)
### Goal: Implement real-time communication with WebSockets

### Lesson 19: WebSocket Fundamentals
**Duration**: Standalone lesson
**Project Name**: `lesson-19-websocket-basics`
**Learning Outcomes**:
- Understand WebSocket protocol and advantages
- Create WebSocket server with ws library
- Connect to WebSocket server from browser
- Send and receive messages
- Understand event-based communication

**Project Requirements**:
- Express server with ws library for WebSocket support
- WebSocket endpoint that accepts connections
- Handle connection, message, and disconnection events
- Browser client connects to WebSocket
- Send messages from server to client
- Send messages from client to server
- Display received messages in UI
- Extensive comments on WebSocket protocol
- Console logging of WebSocket events
- Comparison document: HTTP polling vs WebSockets
- README explaining WebSocket advantages
- Test with multiple browser tabs

**Deliverable Structure**:
```
lesson-19-websocket-basics/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── client.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 20: Real-Time Chat Application
**Duration**: Standalone lesson
**Project Name**: `lesson-20-websocket-chat`
**Learning Outcomes**:
- Build a chat application with WebSockets
- Broadcast messages to multiple clients
- Track connected users
- Handle user join/leave notifications
- Implement message formatting and timestamps

**Project Requirements**:
- WebSocket server managing multiple connections
- Store connected users list
- Broadcast messages to all connected clients
- User join and leave notifications
- Display message timestamps
- User list display
- Simple message formatting
- Comments on connection management
- Comments on broadcasting logic
- Scalability notes for future improvements
- README with setup and usage
- Test with multiple browser instances

**Deliverable Structure**:
```
lesson-20-websocket-chat/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── chat.js
├── utils/
│   └── userManager.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 21: Real-Time Notifications System
**Duration**: Standalone lesson
**Project Name**: `lesson-21-websocket-notifications`
**Learning Outcomes**:
- Send targeted notifications via WebSocket
- Implement notification queuing
- Update UI in real-time
- Handle notification acknowledgment
- Persist notification history

**Project Requirements**:
- WebSocket server for broadcasting notifications
- Different notification types (info, warning, error, success)
- In-memory notification history
- Send notifications from server to specific or all clients
- Notification dismissed/read functionality
- Notification display with auto-fade or manual close
- Comments on notification patterns
- In-memory storage of recent notifications
- Admin interface to send test notifications
- README with notification patterns
- Real-time bell icon animation

**Deliverable Structure**:
```
lesson-21-websocket-notifications/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── notifications.js
├── routes/
│   └── admin.js
├── utils/
│   └── notificationManager.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 22: Live Data Updates Dashboard
**Duration**: Standalone lesson
**Project Name**: `lesson-22-websocket-dashboard`
**Learning Outcomes**:
- Push real-time data updates to clients
- Implement live statistics/metrics
- Create real-time data visualizations
- Handle frequent updates efficiently
- Throttle/debounce server updates

**Project Requirements**:
- Server that generates and broadcasts live metric data
- Dashboard displaying real-time metrics (simulated stats)
- Multiple data points updating simultaneously
- Charts/graphs updating in real-time (use simple SVG or canvas, no charting library)
- Display of current values and historical min/max
- Comments on performance optimization
- Debouncing/throttling implemented where needed
- Efficient DOM updates (only update changed values)
- README explaining real-time dashboard patterns
- Multiple browser instances show same data

**Deliverable Structure**:
```
lesson-22-websocket-dashboard/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── dashboard.js
├── utils/
│   ├── metricsGenerator.js
│   └── dataManager.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 23: Collaborative Whiteboard (Multi-User)
**Duration**: Standalone lesson
**Project Name**: `lesson-23-websocket-collaboration`
**Learning Outcomes**:
- Synchronize drawing state across clients
- Handle concurrent user actions
- Implement user presence/cursors
- Manage drawing events in real-time
- Understand collaborative app patterns

**Project Requirements**:
- Canvas-based drawing application
- Simple drawing tools (pen, eraser, clear)
- All connected users see same drawing in real-time
- User presence indicators with colors
- Real-time cursor positions of other users
- Comments on synchronization challenges
- Simple conflict resolution (last-write-wins)
- Comments on scalability limitations
- README with explanation of challenges in multi-user sync
- Multiple browser tabs showing live sync

**Deliverable Structure**:
```
lesson-23-websocket-collaboration/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── whiteboard.js
├── utils/
│   └── drawingState.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 24: WebSocket with Rooms & Namespaces
**Duration**: Standalone lesson
**Project Name**: `lesson-24-websocket-rooms`
**Learning Outcomes**:
- Organize connections into rooms/channels
- Send messages to specific rooms
- Broadcast to all except sender
- Implement room join/leave functionality
- Understand namespace concept (intro)

**Project Requirements**:
- WebSocket server with room-based messaging
- Multiple rooms (e.g., room-1, room-2, room-3)
- Users can join/leave rooms
- Messages only sent to users in specific room
- Room member list display
- User joins/leaves notifications per room
- Comments on room implementation
- Broadcast methods (to all, to room, to sender only)
- README explaining room patterns
- Test with multiple browser instances in different rooms

**Deliverable Structure**:
```
lesson-24-websocket-rooms/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── rooms.js
├── utils/
│   ├── roomManager.js
│   └── connectionManager.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

### Lesson 25: Advanced WebSocket Patterns & Optimization
**Duration**: Standalone lesson
**Project Name**: `lesson-25-websocket-advanced`
**Learning Outcomes**:
- Implement connection heartbeat/ping-pong
- Handle reconnection logic
- Implement message acknowledgment
- Optimize bandwidth usage
- Graceful degradation to polling

**Project Requirements**:
- WebSocket server with heartbeat mechanism
- Client-side reconnection logic with exponential backoff
- Message queue during disconnection
- Message acknowledgment system (optional delivery confirmation)
- Connection status indicator in UI
- Offline/online event handling
- Comments explaining reliability patterns
- Message format with metadata (ID, timestamp, type)
- Comments on bandwidth optimization
- README with production considerations
- Test disconnection and reconnection scenarios

**Deliverable Structure**:
```
lesson-25-websocket-advanced/
├── package.json
├── server.js
├── public/
│   ├── index.html
│   ├── styles.css
│   └── advanced.js
├── utils/
│   ├── connectionManager.js
│   ├── messageQueue.js
│   └── heartbeat.js
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

---

## MASTER FRAMEWORK & SETUP GUIDE

### Chosen Stack
- **Backend**: Node.js with Express.js
- **Frontend**: Vanilla JavaScript (no frameworks)
- **Real-time**: ws library (WebSocket)
- **Static Files**: Express static serving

### Node.js Project Template (All Lessons 13+)
```
lesson-XX-name/
├── package.json          # Dependencies and scripts
├── README.md             # Project overview
├── LEARNING_GUIDE.md     # Step-by-step learning
├── EXERCISE.md           # Exercises and challenges
├── server.js             # Main server file (or index.js)
├── public/               # Client-side files
│   ├── index.html
│   ├── styles.css
│   └── script.js
├── utils/                # Utility modules
├── routes/               # API route definitions (if needed)
├── data/                 # Data storage/management
└── middleware/           # Custom middleware (if needed)
```

### HTML/CSS/JS Project Template (Lessons 1-12)
```
lesson-XX-name/
├── README.md             # Project overview
├── LEARNING_GUIDE.md     # Step-by-step learning
├── EXERCISE.md           # Exercises and challenges
├── index.html            # Main HTML file
├── styles.css            # Stylesheet
├── script.js             # JavaScript file (if applicable)
└── assets/               # Images, data files (if needed)
```

### Documentation Standards for All Lessons

**README.md should include**:
- Project overview and learning objectives
- Concepts explained
- How to run the project
- Files structure explanation
- Key takeaways

**LEARNING_GUIDE.md should include**:
- Step-by-step walkthrough of concepts
- Visual explanations where helpful
- Common mistakes and how to avoid them
- Code examples with explanations
- "Further reading" or "next concepts" section

**EXERCISE.md should include**:
- Small practice exercises (3-5 per lesson)
- Challenges with increasing difficulty
- Hints and solution approaches
- Expected output/behavior

### Code Quality Standards for All Lessons

1. **Comments**:
   - Every function should have a comment explaining what it does
   - Complex logic should have inline comments
   - Explain "why" not just "what"
   - Comment tricky concepts with examples

2. **Variable Names**:
   - Use descriptive names (avoid single letters except for loops/counters)
   - Use camelCase for JavaScript, kebab-case for HTML attributes/CSS
   - Prefix boolean variables with `is` or `has`

3. **Code Structure**:
   - Logical grouping of related code
   - One responsibility per function
   - Keep functions small and focused

4. **Examples**:
   - Show working example in every lesson
   - Interactive demonstrations
   - Console logging of output
   - Visual changes user can see

---

## How to Delegate to Subagents

Each subagent should receive:

1. **Lesson Template** (copy from above)
2. **Detailed Requirements** (as specified in each lesson section)
3. **Clear Deliverables** (files that must be created)
4. **Quality Checklist**:
   - [ ] README.md explains all concepts
   - [ ] LEARNING_GUIDE.md has step-by-step walkthrough
   - [ ] EXERCISE.md has 3-5 progressively harder exercises
   - [ ] Code is comprehensively commented
   - [ ] Project runs without errors
   - [ ] Explanations are clear for beginners
   - [ ] Each file has clear purpose
   - [ ] Instructions for testing/running included

---

## Cross-Lesson Continuity Notes

- **Lessons 1-5**: Static assets, no programming
- **Lessons 6-12**: JavaScript in HTML files, client-side only
- **Lessons 13-18**: Introduction to backend, still separate from frontend
- **Lessons 13-25**: Each has independent backend + simple frontend
- **Lessons 19-25**: WebSocket communication added to previous patterns
- **No prerequisite complexity**: Each lesson is a standalone project

---

## Total Learning Path
- **Weeks 1-2**: HTML & CSS (Lessons 1-5) - Understanding markup and styling
- **Weeks 3-4**: JavaScript Fundamentals (Lessons 6-12) - Programming in browser
- **Weeks 5-6**: Backend Basics (Lessons 13-18) - Server-side programming
- **Weeks 7-8**: Real-time WebSockets (Lessons 19-25) - Advanced communication

This progression takes learners from zero to building a real-time collaborative application.
