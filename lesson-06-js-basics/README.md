# Lesson 6: JavaScript Basics & Variables

## Course Overview
This is **Lesson 6** of a comprehensive 25-lesson JavaScript and Web Development curriculum. This lesson covers the fundamental building blocks of JavaScript: data types, variable declarations, scope, and type checking.

---

## Learning Objectives

After completing this lesson, you will:

1. **Understand all primitive data types** - string, number, boolean, null, undefined, Symbol, and BigInt
2. **Work with reference types** - objects and arrays
3. **Master variable declaration** - know when to use const, let, and why to avoid var
4. **Grasp JavaScript scope** - understand global, function, and block scope
5. **Check variable types** - use typeof and instanceof operators effectively
6. **Apply best practices** - write clear, maintainable JavaScript code

---

## What is JavaScript?

JavaScript is a versatile programming language that powers interactive web applications. It runs in:
- **Web browsers** (Chrome, Firefox, Safari, Edge) - what we're using in this lesson
- **Web servers** (Node.js) - for backend development
- **Desktop applications** (Electron)
- **Mobile apps** (React Native)

Originally created for the browser, JavaScript has become one of the most popular programming languages worldwide. This lesson teaches you the foundation upon which all JavaScript applications are built.

---

## Key Concepts

### 1. Data Types
JavaScript has two categories of data types:

**Primitive Types** (7 total):
- `string` - Text values like `"Hello"`
- `number` - Any numeric value like `42` or `3.14`
- `boolean` - Either `true` or `false`
- `null` - Intentional "no value"
- `undefined` - Automatic "no value" when uninitialized
- `Symbol` - Unique identifiers (advanced)
- `BigInt` - Very large numbers (advanced)

**Reference Types**:
- `object` - Collections of key-value pairs
- `array` - Ordered lists of values

### 2. Variables
Variables are containers for storing values. In JavaScript, you declare variables using:

```javascript
const name = "Alice";      // Preferred - cannot be reassigned
let age = 30;             // When reassignment is needed
var oldStyle = "avoid";   // Don't use in modern JavaScript
```

**Why use const by default?**
- Prevents accidental changes to your variables
- Makes your code intent clear to others
- Reduces bugs caused by unexpected reassignments

### 3. Scope
Scope determines where a variable is accessible:

- **Global Scope** - Accessible everywhere in your code
- **Function Scope** - Only accessible inside a function
- **Block Scope** - Only accessible within `{}` (if/else, loops, etc.)

### 4. Type Checking
JavaScript provides tools to determine a value's type:

```javascript
typeof "hello"     // "string"
typeof 42         // "number"
typeof true       // "boolean"
typeof []         // "object" (arrays appear as objects)
typeof {}         // "object"

// For arrays specifically:
Array.isArray([1, 2, 3])  // true
```

### 5. Type Coercion
JavaScript automatically converts types in certain situations:

```javascript
"3" + 2              // "32" (number coerced to string)
"3" - 2              // 1 (string coerced to number)
true + 1             // 2 (boolean coerced to number)
```

---

## How to Run This Lesson

### Step 1: Open the index.html file
1. Navigate to the lesson folder
2. Double-click `index.html` to open it in your browser
3. You should see a purple-styled web page with lesson information

### Step 2: Open the Browser's Developer Tools Console
To see all the demonstrations, you must open the browser's console:

**Windows/Linux:**
- Press `F12`, or
- Press `Ctrl+Shift+I`, or
- Right-click anywhere → "Inspect" → "Console" tab

**Mac:**
- Press `Cmd+Option+I`, or
- Press `Cmd+Shift+C`, or
- Right-click anywhere → "Inspect" → "Console" tab

### Step 3: Refresh the Page
Press `F5` or `Cmd+R` to refresh the page. All the JavaScript will run automatically and show output in the console.

### Step 4: Read the Console Output
The console will display all demonstrations with:
- Clear section headers
- Variable declarations and their values
- Type information
- Explanatory comments

Take your time reading through everything!

---

## Variable Naming Conventions

When naming variables in JavaScript, follow these conventions:

### camelCase (Recommended for most variables)
Start with lowercase, capitalize the first letter of each subsequent word:
```javascript
const firstName = "John";
const userAge = 25;
const isLoggedIn = true;
```

### SCREAMING_SNAKE_CASE (For constants that never change)
Use all caps with underscores:
```javascript
const MAX_USERS = 100;
const API_URL = "https://api.example.com";
const TAX_RATE = 0.08;
```

### PascalCase (For constructors/classes - used later)
Capitalize the first letter of each word:
```javascript
class UserProfile { }
function CalculateTotal() { }
```

### Rules to follow:
- Use descriptive names that explain what the variable contains
- Avoid single-letter variable names (except in loops)
- Avoid abbreviations unless widely understood
- Don't start variable names with numbers
- Don't use JavaScript reserved words

---

## Detailed Concept Explanations

### Primitive vs Reference Types: What's the Difference?

**Primitives are immutable** - they cannot be changed. When you reassign a primitive, you're creating a new value:
```javascript
let x = 5;
x = 10;  // x now points to 10, not 5
```

**References are mutable** - the object itself can be changed:
```javascript
const person = { name: "Alice" };
person.name = "Bob";  // Changing property is allowed
// person = { };  // Reassigning the variable is NOT allowed
```

When you copy primitives, you get a new value. When you copy references, you get a reference to the same object:
```javascript
let a = 5;
let b = a;        // b gets value 5
b = 10;          // a is still 5, b is 10

const obj1 = { count: 0 };
const obj2 = obj1;    // obj2 references the same object
obj2.count = 5;      // obj1.count is also 5!
```

### Understanding Scope

Scope is like visibility. A variable declared in a scope is only visible within that scope and nested scopes:

```javascript
const global = "I'm accessible everywhere";

function outer() {
    const outer = "Only in outer";

    function inner() {
        const inner = "Only in inner";
        console.log(global);  // ✓ Can access
        console.log(outer);   // ✓ Can access
        console.log(inner);   // ✓ Can access
    }
}
```

### Why const Is Preferred

Using `const` has several benefits:

1. **Prevents bugs** - You can't accidentally reassign a variable
2. **Shows intent** - When others read your code, const means "this won't change"
3. **Encourages good design** - Forces you to plan what should be constant
4. **Works with modern tools** - Linters and formatters understand const better

### Why Avoid var

The `var` keyword has problematic behaviors:

```javascript
// Problem 1: Function scope (leaks out of blocks)
if (true) {
    var x = 1;
}
console.log(x);  // 1 (should be undefined!)

// Problem 2: Hoisting strangeness
console.log(y);  // undefined (not an error!)
var y = 5;

// Problem 3: Can be redeclared
var z = 1;
var z = 2;  // No error, but confusing!
```

---

## Type Coercion Examples

JavaScript automatically converts types when mixing different types:

```javascript
// String concatenation
5 + 3           // 8 (number addition)
"5" + 3         // "53" (string concatenation)
3 + "5"         // "35" (string concatenation)

// Type coercion in comparisons
5 == "5"        // true (loose equality, coerces string to number)
5 === "5"       // false (strict equality, no coercion)

// Falsy values
if ("") { }                    // empty string is falsy
if (0) { }                     // 0 is falsy
if (null) { }                  // null is falsy
if (undefined) { }             // undefined is falsy
if (false) { }                 // false is falsy
if (NaN) { }                   // NaN is falsy

// Everything else is truthy
if ("hello") { }               // truthy
if (42) { }                    // truthy
if (true) { }                  // truthy
```

---

## Files in This Lesson

1. **index.html** - The main lesson page with instructions and styling
2. **script.js** - All demonstrations with 300+ lines of comments
3. **README.md** - This file, providing an overview and reference
4. **LEARNING_GUIDE.md** - Detailed walkthrough of each concept
5. **EXERCISE.md** - Practice exercises to test your understanding

---

## Debugging Tips

### Use console.log() for Everything
```javascript
const x = 5;
console.log("x is:", x);
console.log("Type of x:", typeof x);
```

### Check Values at Different Points
```javascript
const result = process(data);
console.log("After process:", result);
```

### Use the Browser DevTools
- Set breakpoints by clicking line numbers in the Sources tab
- Step through code line-by-line
- Inspect variables during execution
- Use the console to try code snippets

### Read Error Messages Carefully
Error messages tell you:
- What went wrong
- Where it went wrong (file and line number)
- What you might have done wrong

### Test in the Console
You can type JavaScript directly in the console:
```javascript
> const x = 5;
> x + 3
8
```

---

## Connection to Future Lessons

### Lesson 7: Functions
Functions build on variables and scope. You'll learn to organize code and reuse logic.

### Lesson 8: Objects and Arrays
You'll dive deeper into reference types and how to work with collections of data.

### Lesson 9: Control Flow
You'll use booleans and conditions to make decisions in your code.

### Later Lessons
As you progress, you'll use everything from this lesson in more complex applications:
- DOM manipulation (interacting with web pages)
- Events (responding to user actions)
- APIs (communicating with servers)
- Async programming (handling operations that take time)

---

## Common Beginner Mistakes

### Mistake 1: Using var
```javascript
// ❌ Wrong
var x = 5;

// ✓ Right
const x = 5;
```

### Mistake 2: Forgetting to declare variables
```javascript
// ❌ Wrong - creates global variable
user = "John";

// ✓ Right
const user = "John";
```

### Mistake 3: Confusing null and undefined
```javascript
let a;              // undefined (not initialized)
let b = null;       // null (intentionally empty)
// Different meanings!
```

### Mistake 4: Trying to reassign const
```javascript
// ❌ Wrong
const x = 5;
x = 10;  // Error!

// ✓ Right
let x = 5;
x = 10;
```

### Mistake 5: Forgetting scope limitations
```javascript
function outer() {
    const x = 5;
}

console.log(x);  // ❌ Error: x is not defined
```

---

## Practice Strategy

1. **Run the lesson** - Open the HTML file and observe the console output
2. **Read the Learning Guide** - Understand each concept deeply
3. **Do the exercises** - Practice writing code yourself
4. **Experiment** - Create your own variables and test values
5. **Debug** - Use console.log() to check everything

---

## Summary

JavaScript begins with understanding:
- **Data types** - What kinds of values exist (strings, numbers, objects, etc.)
- **Variables** - How to store and name values (const, let)
- **Scope** - Where variables are accessible
- **Type checking** - How to determine what type a value is

These fundamentals are essential for everything that follows. Master them before moving forward!

---

## Next: The Learning Guide

Continue with **LEARNING_GUIDE.md** for a step-by-step walkthrough of each concept, including:
- Detailed explanations with more examples
- Deep dives into each data type
- Scope visualization and examples
- Common pitfalls and how to avoid them
- Debugging strategies

Then practice with **EXERCISE.md** to reinforce your learning!
