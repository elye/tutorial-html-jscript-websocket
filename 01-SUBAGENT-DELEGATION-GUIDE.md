# Subagent Delegation Guide
## How to Implement Each Lesson

**Important**: Each lesson is a STANDALONE project. Do NOT make assumptions about what was created in previous lessons—follow the specifications exactly as given.

---

## Lesson Implementation Checklist

When implementing a lesson, you MUST create:

### 1. README.md (Required for ALL lessons)
**Purpose**: Overview and orientation for the learner

**Template**:
```markdown
# Lesson XX: [Lesson Title]

## 🎯 Learning Objectives
- [Clear, specific learning outcome 1]
- [Clear, specific learning outcome 2]
- [Clear, specific learning outcome 3]

## 📚 Concepts Covered
- [Concept 1]: [1-2 sentence explanation]
- [Concept 2]: [1-2 sentence explanation]

## 🚀 Getting Started

### Prerequisites
- [What should learner know before this lesson]

### How to Run
[Specific instructions for running this lesson]

For **HTML/CSS/JS Lessons**: "Open `index.html` in your browser"
For **Node.js Lessons**: "Run `npm install` then `npm start`"

## 📁 File Descriptions

- **index.html**: [Description of what this file does]
- **styles.css**: [Description]
- **script.js**: [Description]
- [Other files...]

## 🔑 Key Concepts Explained

### [Concept 1]
[Paragraph explaining the concept, with relevance to this lesson]

### [Concept 2]
[Paragraph explaining the concept]

## 💡 Code Walkthroughs

See LEARNING_GUIDE.md for detailed step-by-step code walkthroughs.

## ✅ Testing Your Understanding

Try the exercises in EXERCISE.md to test your understanding.

## 🎓 What's Next?
[Brief teaser of next lesson]
```

### 2. LEARNING_GUIDE.md (Required for ALL lessons)
**Purpose**: Step-by-step walkthrough of the code

**Template**:
```markdown
# Learning Guide: Lesson XX: [Title]

## 📖 Step-by-Step Walkthrough

### Step 1: [What we're learning]
[Paragraph explaining the concept]

**Example Code**:
\`\`\`javascript
// Clear, simple example with comments explaining each line
const example = "code"; // Explanation of this line
console.log(example);   // What will this output?
\`\`\`

**Why we do this**: [Explanation of the purpose]

**Key Points**:
- Point 1
- Point 2
- Point 3

---

### Step 2: [Next concept]
[Paragraph explaining]

[Continue for each major concept in the lesson]

## 🚨 Common Mistakes

### Mistake 1: [Common error description]
**Wrong**:
\`\`\`javascript
incorrect code
\`\`\`

**Why it's wrong**: Explanation

**Right**:
\`\`\`javascript
correct code
\`\`\`

### Mistake 2: [Another common error]

## ❓ How to Debug

If X isn't working, check Y. Look for Z in the console.

## 🔗 Connection to Previous Lessons

This lesson builds on [previous lesson name] by [explanation of how].

## 📚 Further Reading / What's Next

- [Next concept to explore]
- [Alternative approach to try]
```

### 3. EXERCISE.md (Required for ALL lessons)
**Purpose**: Practice exercises with solutions

**Template**:
```markdown
# Exercises: Lesson XX: [Title]

## Exercise 1: [Easy - Basic Understanding]

**Objective**: [What the learner will practice]

**Instructions**:
1. [Step 1]
2. [Step 2]
3. [Step 3]

**Expected Output**:
```
What the browser shows / what the console outputs
```

**Hints**:
- Hint 1: [If stuck, try this]
- Hint 2: [If still stuck, try this]

**Solution**:
```javascript
// Full working solution with comments
```

---

## Exercise 2: [Medium - Application]

**Objective**: [What they'll practice]

**Instructions**:
1. [More complex task]
2. [Building on lesson concepts]
3. [Requires combining multiple ideas]

**Expected Output**:
```
Description of expected result
```

**Hints**:
- [Hints if needed]

**Solution**:
```javascript
// Full working solution
```

---

## Exercise 3: [Hard - Challenge]

**Objective**: [Challenge that extends learning]

**Instructions**:
1. [Task that requires creativity/problem-solving]
2. [Combines multiple concepts]
3. [Might require Googling method names]

**Expected Output**:
```
Description
```

**Hints**:
- [If stuck]

**Solution**:
```javascript
// Full working solution
```

---

## Bonus Challenge (Optional)

**Objective**: [Extra challenge for advanced learners]

**Instructions**:
[Open-ended challenge]

**Ideas**:
- Idea 1
- Idea 2
- Idea 3
```

### 4. Code Files (Required for ALL lessons)

**Rules for Code Comments**:
- EVERY function must have a comment
- EVERY complex operation must have inline comments
- Comments should explain "why" not just "what"
- At the top of each file: comment block explaining file purpose
- Comments should be helpful to beginners
- Use // for inline comments, /* */ for multiline

**Example Good Comment Style**:
```javascript
/*
 * This file contains all the functions for managing the shopping cart.
 * It handles adding items, removing items, and calculating totals.
 */

// Helper function to calculate tax on a total amount
// We use 0.08 because the tax rate is 8%
function calculateTax(subtotal) {
  return subtotal * 0.08;
}

// Main function to handle when user clicks "Add to Cart"
// Takes the product ID and adds it to the cart array
function addToCart(productId) {
  // Find the product details first
  const product = findProductById(productId);

  // Add the product to our cart (we'll explain this in the next lesson)
  cart.push(product);

  // Update the UI to show the new cart
  updateCartDisplay();
}
```

---

## Lesson-Specific Templates

### HTML/CSS/JS Lessons (1-12)

**Required Files**:
- `index.html` - Main HTML file with semantic structure
- `styles.css` - External stylesheet (if applicable)
- `script.js` - External JavaScript file (if applicable)
- `README.md`
- `LEARNING_GUIDE.md`
- `EXERCISE.md`

**HTML/CSS/JS Lessons - Execution Method**:
```
"To run this lesson: Open index.html in your web browser.
You can open the Developer Console (F12 or Cmd+Option+I) to see
console.log() output and any errors."
```

**Example project.json is NOT needed for lessons 1-12**

### Node.js Lessons (13+)

**Required Files**:
- `package.json` - Project manifest with dependencies
- `server.js` or `index.js` - Main server file
- `public/index.html` - Frontend HTML
- `public/styles.css` - Frontend styles
- `public/client.js` - Frontend JavaScript
- `README.md`
- `LEARNING_GUIDE.md`
- `EXERCISE.md`
- Additional files as specified in lesson plan (routes/, utils/, data/, etc.)

**package.json Template**:
```json
{
  "name": "lesson-XX-name",
  "version": "1.0.0",
  "description": "Learning [topic]",
  "main": "server.js",
  "scripts": {
    "start": "node server.js",
    "dev": "node server.js"
  },
  "dependencies": {
    "express": "^4.18.2"
  }
}
```

Note: Add `ws` package for WebSocket lessons (19+)

**Server Setup Template**:
```javascript
/*
 * This is the main server file for Lesson XX: [Title]
 *
 * It creates an Express server that:
 * - Serves static files from the public/ folder
 * - Handles GET/POST requests
 * - [Specific functionality for this lesson]
 */

const express = require('express');
const path = require('path');

// Create the Express application
const app = express();

// Explain each middleware/setup line
app.use(express.json());                              // Parse JSON request bodies
app.use(express.static(path.join(__dirname, 'public'))); // Serve files from public/

// Root route - sends the index.html file
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// [Additional routes and handlers as per lesson spec]

// Start the server on port 3000
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
  console.log('Press Ctrl+C to stop the server');
});
```

**Node Lessons - Execution Method**:
```
"To run this lesson:
1. npm install (install dependencies)
2. npm start (start the server)
3. Open http://localhost:3000 in your browser
4. Press Ctrl+C in terminal to stop the server"
```

---

## Code Quality Checklist for Subagents

Before submitting a lesson, verify:

### Structure & Documentation
- [ ] README.md exists and explains concepts clearly
- [ ] LEARNING_GUIDE.md has step-by-step walkthroughs
- [ ] EXERCISE.md has 3+ exercises with solutions
- [ ] All files have clear purpose comments
- [ ] File structure matches specified template

### Code Quality
- [ ] Every function has a comment explaining what it does
- [ ] Complex logic has inline comments explaining "why"
- [ ] Variable names are descriptive (avoid single letters)
- [ ] Code is properly indented and readable
- [ ] No console.log() left from debugging (except where instructional)
- [ ] Code follows the lesson's specific requirements exactly

### Functionality
- [ ] Project runs without errors
- [ ] All features work as specified
- [ ] Console shows expected output
- [ ] No broken links or missing files
- [ ] Instructions are clear and complete

### Learning Value
- [ ] Code is accessible to beginners
- [ ] Comments explain concepts, not just syntax
- [ ] Examples are relevant to learning objectives
- [ ] Exercises match learning level
- [ ] Explanations avoid jargon where possible

---

## How to Write Teaching Comments

### ❌ Bad Comments (Too obvious)
```javascript
// Loop through the array
for (let i = 0; i < array.length; i++) {
  // Print the item
  console.log(array[i]);
}
```

### ✅ Good Comments (Explains why & usage)
```javascript
/*
 * This loop goes through each item in the array one at a time.
 * We use a traditional for loop here (instead of forEach) because
 * we need the index number for some operation.
 *
 * The loop has three parts:
 * 1. let i = 0 - start counting at 0
 * 2. i < array.length - stop when we reach the end
 * 3. i++ - go to the next number each time
 */
for (let i = 0; i < array.length; i++) {
  // This will print: 0, 1, 2, 3... depending on array size
  console.log(array[i]);
}
```

---

## Quick Start: Implementing a Lesson

1. **Read** the lesson specification in 00-MASTER-LESSON-PLAN.md
2. **Create** the folder: `lesson-XX-name`
3. **Create** the required files (README, LEARNING_GUIDE, EXERCISE, code)
4. **Write** code that matches specification exactly
5. **Test** that it runs without errors
6. **Review** against checklist above
7. **Submit** the complete folder

---

## Communication Standards

When implementing a lesson, ensure:
- All text is clear and beginner-friendly
- Avoid jargon without explanation
- Use examples liberally
- Explain the "why" behind concepts
- Provide multiple perspectives on concepts
- Point out common mistakes
- Give hints, not just solutions

---

## Framework Notes for All Lessons

- **No external UI frameworks** (Bootstrap, Tailwind, etc.) - write pure CSS
- **No JavaScript frameworks** (React, Vue, etc.) - vanilla JavaScript
- **For Node.js**: Use only Express for backend, no other frameworks
- **For WebSockets**: Use `ws` library only, no Socket.io
- **Database**: No databases - use in-memory storage only
- **Authentication**: Simple token-based only, no complex auth
- **This keeps focus on learning fundamentals**

---

## File Naming Conventions

- Functions: camelCase (e.g., `handleClick`, `calculateTotal`)
- Classes: PascalCase (e.g., `UserManager`, `DataStore`)
- Constants: UPPER_SNAKE_CASE (e.g., `MAX_ITEMS`, `API_URL`)
- HTML files: kebab-case or index.html (e.g., `data-display.html`)
- CSS files: kebab-case (e.g., `main-styles.css`)
- JS files: camelCase or specific names (e.g., `main.js`, `utils.js`)

---

## Testing Instructions Format

For each lesson, include a section like this:

### Quick Test
```
1. [Step to verify feature X works]
2. [Step to verify feature Y works]
3. [Step to verify feature Z works]

Open browser console (F12) to see console.log() output.
```

---

## Document Format Standards

- Use markdown formatting consistently
- Use code blocks with language specification (javascript, html, css, bash)
- Use ## for major sections
- Use ### for subsections
- Use #### for step-by-step details
- Use **bold** for important terms
- Use `inline code` for variable/function names
- Use emojis sparingly (only in headers as shown above)
- Keep lines under 100 characters where possible

This ensures all lessons are consistent and professional.
