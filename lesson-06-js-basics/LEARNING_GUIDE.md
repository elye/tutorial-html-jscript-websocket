# Lesson 6: JavaScript Basics & Variables - Learning Guide

Welcome to the comprehensive learning guide for JavaScript fundamentals! This guide takes you through each concept step-by-step with detailed explanations, examples, and visualizations.

---

## Table of Contents
1. What Are Data Types?
2. Primitive Data Types Deep Dive
3. Reference Types Deep Dive
4. Variable Declaration: const, let, vs var
5. Understanding Scope
6. Hoisting and the Temporal Dead Zone
7. Type Checking and Conversion
8. Best Practices for Variables
9. Common Mistakes and How to Avoid Them
10. Debugging Tips and Troubleshooting

---

## Step 1: What Are Data Types?

### Definition
A **data type** is a classification of data that tells JavaScript what kind of value it is and what operations can be performed on it.

### Why Do Data Types Matter?

Think of data types like containers in a kitchen:
- A **plate** (string) holds text
- A **bowl** (number) holds measurements
- A **container** (object) holds multiple items

Just as you wouldn't use a plate to measure flour, you can't use text to do math calculations. Understanding data types helps you:

1. **Use values correctly** - Know what operations are valid
2. **Avoid bugs** - Prevent operations that don't make sense
3. **Write efficient code** - Use the right type for the job
4. **Understand error messages** - Know why code fails

### Two Categories of Data Types

JavaScript divides all data into two fundamental categories:

#### Category 1: Primitive Types
- Immutable (cannot be changed)
- Stored directly in memory
- When you copy them, you copy the actual value
- There are 7 primitive types

#### Category 2: Reference Types
- Mutable (can be changed)
- Stored as references to memory locations
- When you copy them, you copy the reference
- The main ones are objects and arrays

### Memory Visualization

```
PRIMITIVE TYPE (string "hello"):
┌─────────────────────────────┐
│ Variable 'greeting'         │
│ └─ Value: "hello"           │
└─────────────────────────────┘

REFERENCE TYPE (array [1, 2, 3]):
┌──────────────────┐      ┌─────────────────┐
│ Variable 'nums'  │      │ The actual array│
│ └─ Reference ───┼──→ │ [1, 2, 3]       │
└──────────────────┘      └─────────────────┘
```

---

## Step 2: Primitive Data Types Deep Dive

### 2.1: String Type

A **string** is text data enclosed in quotes.

#### Creating Strings
```javascript
const single = 'Hello';           // Single quotes
const double = "World";           // Double quotes
const template = `Hello, World!`; // Backticks (template literal)
```

#### String Properties and Methods
```javascript
const text = "JavaScript";

// Length property
console.log(text.length);  // 10

// Accessing characters by index (0-based)
console.log(text[0]);      // "J"
console.log(text[9]);      // "t"

// Common methods
console.log(text.toLowerCase());  // "javascript"
console.log(text.toUpperCase());  // "JAVASCRIPT"
```

#### Template Literals (The Recommended Way)
```javascript
const name = "Alice";
const age = 25;

// Old way (concatenation)
const message1 = "My name is " + name + " and I am " + age + " years old.";

// New way (template literals)
const message2 = `My name is ${name} and I am ${age} years old.`;

// Template literals also allow multiline strings
const description = `
    This is a longer description
    that spans multiple lines
    and is much easier to read.
`;
```

#### String Immutability
```javascript
const str = "hello";
str[0] = "H";  // ❌ This doesn't work - strings are immutable
console.log(str);  // Still "hello"

// To "change" a string, you must create a new one
const newStr = "h" + str.substring(1); // "hello"
// Or
const newStr2 = str.toUpperCase();  // "HELLO"
```

### 2.2: Number Type

A **number** represents numeric values, including integers and decimals.

#### Different Number Values
```javascript
const integer = 42;
const decimal = 3.14;
const negative = -10;
const verySmall = 0.00001;
const veryLarge = 1000000;

// Scientific notation
const scientific = 1.5e10;  // 1.5 × 10^10 = 15000000000

// Special number values
const infinity = Infinity;
const negInfinity = -Infinity;
const notANumber = NaN;  // Means "Not a Number"
```

#### Why NaN Exists
```javascript
// Operations that don't make sense return NaN
console.log("hello" * 2);      // NaN
console.log(0 / 0);            // NaN
console.log(Math.sqrt(-1));    // NaN

// Check for NaN using isNaN() or Number.isNaN()
const result = "hello" * 2;
console.log(isNaN(result));    // true
```

#### Number Operations
```javascript
const a = 10;
const b = 3;

console.log(a + b);   // 13 (addition)
console.log(a - b);   // 7 (subtraction)
console.log(a * b);   // 30 (multiplication)
console.log(a / b);   // 3.333... (division)
console.log(a % b);   // 1 (modulus/remainder)
console.log(a ** 2);  // 100 (exponentiation)

// Order of operations (PEMDAS)
console.log(2 + 3 * 4);  // 14, not 20 (multiplication first)
console.log((2 + 3) * 4); // 20 (parentheses change order)
```

#### Floating Point Precision Issues
```javascript
// JavaScript uses 64-bit floating point (IEEE 754)
// This can cause precision issues:
console.log(0.1 + 0.2);     // 0.30000000000000004 (not 0.3!)
console.log(0.1 + 0.2 === 0.3);  // false

// When precision matters, be careful with decimals
// (You'll learn about solutions in advanced lessons)
```

### 2.3: Boolean Type

A **boolean** has exactly two values: `true` or `false`.

#### When Booleans Appear
```javascript
// Comparison operations return booleans
console.log(5 > 3);        // true
console.log(5 < 3);        // false
console.log(5 === 5);      // true
console.log(5 === "5");    // false

// Logical operators work with booleans
const rainy = true;
const cold = true;
console.log(rainy && cold);  // true (AND)
console.log(rainy || cold);  // true (OR)
console.log(!rainy);          // false (NOT)
```

#### Boolean Conversions
```javascript
// Some values convert to true
Boolean(1);          // true
Boolean("hello");    // true
Boolean([]);         // true
Boolean({});         // true

// Some values convert to false (falsy values)
Boolean(0);          // false
Boolean("");         // false
Boolean(null);       // false
Boolean(undefined);  // false
Boolean(NaN);        // false
Boolean(false);      // false
```

#### Truth Table for Logical Operators
```javascript
// AND (&&) - true only if both sides are true
true  && true   // true
true  && false  // false
false && true   // false
false && false  // false

// OR (||) - true if at least one side is true
true  || true   // true
true  || false  // true
false || true   // true
false || false  // false

// NOT (!) - inverts the boolean
!true   // false
!false  // true
```

### 2.4: Null Type

**Null** represents "no value" and is assigned intentionally by the programmer.

```javascript
// Assigning null when you want to indicate "no value"
let userPreference = null;  // User hasn't chosen yet

// Check for null
if (userPreference === null) {
    console.log("No preference set");
}

// typeof null is "object" (a famous JavaScript quirk!)
console.log(typeof null);  // "object"

// null is intentional; undefined is automatic
```

### 2.5: Undefined Type

**Undefined** means a variable has been declared but not initialized, or a function doesn't return anything.

```javascript
// Variable declared but not initialized
let x;
console.log(x);  // undefined

// Function with no return statement
function noReturn() {
    // Does something but doesn't return
}
const result = noReturn();
console.log(result);  // undefined

// Missing function parameters
function greet(name) {
    console.log(name);  // If called without argument, name is undefined
}
greet();  // Prints: undefined
```

#### Null vs Undefined

| Aspect | null | undefined |
|--------|------|-----------|
| Meaning | Intentional "no value" | Unintentional "no value" |
| Who assigns it | Programmer | JavaScript automatically |
| typeof result | "object" (quirk!) | "undefined" |
| Comparison | `=== null` | `=== undefined` |

```javascript
let a = null;           // Intentional
let b;                  // Automatic
console.log(a === b);   // false (different things!)
```

### 2.6: Symbol Type (Brief Introduction)

**Symbols** are unique identifiers, useful for advanced programming.

```javascript
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2);  // false - every symbol is unique
console.log(typeof id1);   // "symbol"

// Symbols are often used as unique object keys
const user = {
    [id1]: "Alice",
    name: "Alice"
};
```

**When to use:** Later in your journey when creating libraries or complex applications.

### 2.7: BigInt Type (Brief Introduction)

**BigInt** is for very large numbers beyond JavaScript's normal number limit.

```javascript
const maxNumber = 9007199254740991;  // Largest safe regular number
const huge = 12345678901234567890n;  // BigInt (note the 'n')

console.log(typeof huge);  // "bigint"

// Regular numbers lose precision when too large
const regular = 12345678901234567890;
console.log(regular);  // 12345678901234567000 (wrong!)

const big = 12345678901234567890n;
console.log(big);      // 12345678901234567890n (correct!)
```

**When to use:** When working with cryptography, very large financial numbers, or database IDs. Not common for beginners.

---

## Step 3: Reference Types Deep Dive

### 3.1: Objects

An **object** is a collection of related data and functionality (key-value pairs).

#### Creating Objects
```javascript
// Object literal notation (most common)
const person = {
    name: "Alice",
    age: 30,
    city: "New York",
    hobbies: ["reading", "gaming"]
};

// Empty object
const empty = {};

// Object with computed keys
const key = "dynamicKey";
const obj = {
    [key]: "value"
};
```

#### Accessing Object Properties

```javascript
const person = { name: "Alice", age: 30 };

// Dot notation (most common)
console.log(person.name);      // "Alice"
person.age = 31;               // Modify property

// Bracket notation (when key is dynamic or has spaces)
console.log(person["name"]);   // "Alice"
const prop = "age";
console.log(person[prop]);     // 30

// Accessing non-existent property returns undefined
console.log(person.email);     // undefined
```

#### Object Methods (Functions Inside Objects)

```javascript
const calculator = {
    x: 5,
    y: 3,
    add: function() {
        return this.x + this.y;
    },
    // Modern shorthand syntax
    subtract() {
        return this.x - this.y;
    }
};

console.log(calculator.add());      // 8
console.log(calculator.subtract()); // 2
// (Don't worry about 'this' - that's a later lesson!)
```

#### Nested Objects

```javascript
const user = {
    name: "Bob",
    contact: {
        email: "bob@example.com",
        phone: "555-1234"
    },
    hobbies: ["coding", "reading"]
};

// Accessing nested data
console.log(user.contact.email);         // "bob@example.com"
console.log(user.contact["phone"]);      // "555-1234"
console.log(user.hobbies[0]);            // "coding"
```

#### Objects Are Mutable

```javascript
const person = { name: "Alice", age: 30 };

// Can modify properties
person.age = 31;

// Can add new properties
person.email = "alice@example.com";

// Can delete properties
delete person.email;

// But with const, you can't reassign the variable
// person = { };  // ❌ Error!
```

### 3.2: Arrays

An **array** is an ordered collection of values accessed by numeric index.

#### Creating Arrays
```javascript
// Array literal notation
const colors = ["red", "green", "blue"];

// Empty array
const empty = [];

// Array with different types
const mixed = [1, "hello", true, null, {key: "value"}];

// Array constructor (avoid for beginners)
const numbers = new Array(1, 2, 3);
```

#### Accessing Array Elements
```javascript
const fruits = ["apple", "banana", "orange"];

// Index starts at 0
console.log(fruits[0]);  // "apple"
console.log(fruits[1]);  // "banana"
console.log(fruits[2]);  // "orange"

// Last element
console.log(fruits[fruits.length - 1]);  // "orange"

// Out of bounds returns undefined
console.log(fruits[10]);  // undefined
```

#### Array Properties and Methods

```javascript
const colors = ["red", "green", "blue"];

// Length property
console.log(colors.length);  // 3

// Add to end
colors.push("yellow");
console.log(colors);         // ["red", "green", "blue", "yellow"]

// Remove from end
colors.pop();
console.log(colors);         // ["red", "green", "blue"]

// Add to beginning
colors.unshift("purple");
console.log(colors);         // ["purple", "red", "green", "blue"]

// Remove from beginning
colors.shift();
console.log(colors);         // ["red", "green", "blue"]

// Find index of element
console.log(colors.indexOf("green"));  // 1

// Check if element exists
console.log(colors.includes("red"));   // true
```

#### Arrays Are Mutable

```javascript
const numbers = [1, 2, 3];

// Modify elements
numbers[0] = 10;
console.log(numbers);  // [10, 2, 3]

// Add elements
numbers[3] = 4;
console.log(numbers);  // [10, 2, 3, 4]

// But with const, you can't reassign
// numbers = [];  // ❌ Error!
```

#### Nested Arrays

```javascript
const matrix = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
];

console.log(matrix[0]);      // [1, 2, 3]
console.log(matrix[0][1]);   // 2
console.log(matrix[2][2]);   // 9
```

#### Arrays vs Objects

```javascript
// Use arrays for ordered lists
const shoppingList = ["milk", "eggs", "bread"];

// Use objects for named properties
const person = {
    name: "Alice",
    age: 30,
    email: "alice@example.com"
};

// Arrays have numeric indices
console.log(shoppingList[0]);  // "milk"

// Objects have named keys
console.log(person.name);      // "Alice"
```

---

## Step 4: Variable Declaration: const, let, vs var

### Comparison Table

| Feature | const | let | var |
|---------|-------|-----|-----|
| Can reassign | ❌ No | ✅ Yes | ✅ Yes |
| Block scoped | ✅ Yes | ✅ Yes | ❌ No (function scoped) |
| Hoisted initialized | ❌ TDZ | ❌ TDZ | ✅ undefined |
| Can redeclare | ❌ No | ❌ No | ✅ Yes |
| Recommended | ✅ USE THIS | Use when needed | ❌ AVOID |

### 4.1: const - Default Choice

**Use `const` for everything by default.**

```javascript
const name = "Alice";
const age = 30;
const isActive = true;

// Attempting to reassign causes an error
// name = "Bob";  // ❌ TypeError: Assignment to constant variable
```

#### When const Works with Objects and Arrays

```javascript
// const prevents reassignment, NOT modification
const person = { name: "Alice" };
person.name = "Bob";  // ✅ This works
// person = { };  // ❌ This doesn't work

const numbers = [1, 2, 3];
numbers.push(4);  // ✅ This works
// numbers = [];  // ❌ This doesn't work
```

#### Benefits of const

1. **Prevents accidents** - Can't accidentally change a variable
2. **Shows intent** - Readers know this value won't change
3. **Better for tools** - Linters can optimize code with const
4. **Safer refactoring** - If code changes a const, you'll get an error

```javascript
function calculateTotal(items) {
    const itemCount = items.length;  // Won't change
    const price = 29.99;             // Won't change
    return itemCount * price;
}
```

### 4.2: let - When Reassignment Is Needed

**Use `let` only when you must reassign the variable.**

```javascript
let counter = 0;
counter++;        // ✅ Works
counter += 5;     // ✅ Works

let total = 0;
for (let item of items) {
    total += item;  // ✅ Reassignment is necessary here
}
```

#### Real-World Example

```javascript
let score = 0;

function addPoints(points) {
    score += points;  // Need to reassign score
}

function resetScore() {
    score = 0;  // Need to reassign score
}

addPoints(10);     // score = 10
addPoints(5);      // score = 15
resetScore();      // score = 0
```

### 4.3: var - Never Use in Modern JavaScript

**Avoid `var` entirely in modern JavaScript.**

```javascript
// ❌ DON'T DO THIS
var user = "Alice";

// Problems will become clear with scope and hoisting
```

#### Why var Is Problematic

**Problem 1: Function scope instead of block scope**

```javascript
// With var (function scope):
if (true) {
    var x = 1;
}
console.log(x);  // 1 (x leaked out!)

// With let (block scope):
if (true) {
    let y = 1;
}
console.log(y);  // Error: y is not defined (correct!)
```

**Problem 2: Hoisting initializes to undefined**

```javascript
console.log(varValue);  // undefined (should be error!)
var varValue = 5;

console.log(letValue);  // Error: Cannot access before initialization
let letValue = 5;
```

**Problem 3: Can be redeclared**

```javascript
var x = 1;
var x = 2;  // No error (confusing!)

let y = 1;
let y = 2;  // Error: Identifier 'y' has already been declared
```

---

## Step 5: Understanding Scope

### Definition
**Scope** is the region where a variable is accessible. Variables outside their scope cannot be accessed.

### 5.1: Global Scope

Variables declared outside all functions and blocks have global scope.

```javascript
const globalVar = "I'm global";
let globalLet = "Also global";

function accessGlobal() {
    console.log(globalVar);  // ✅ Accessible
    console.log(globalLet);  // ✅ Accessible
}

if (true) {
    console.log(globalVar);  // ✅ Accessible
}
```

#### Window Object (In Browsers)

```javascript
// In the browser, global variables become properties of window
// (This is a quirk that happens mainly with var, not const/let)
var globalVar = "value";
console.log(window.globalVar);  // "value"

const myConst = "value";
console.log(window.myConst);    // undefined (const/let don't do this)
```

#### Global Scope Issues

```javascript
// ❌ Polluting global scope is bad
var user = "Alice";
var password = "secret123";

// ✅ Better: Use objects to organize
const app = {
    user: "Alice",
    password: "secret123"
};
```

### 5.2: Function Scope

Variables declared inside a function are only accessible within that function.

```javascript
function greet() {
    const localVar = "Hello";
    console.log(localVar);  // ✅ Works inside function
}

greet();
console.log(localVar);  // ❌ Error: localVar is not defined
```

#### Accessing Outer Scope from Functions

Functions can access variables in their outer scope:

```javascript
const outer = "I'm in outer scope";

function inner() {
    console.log(outer);  // ✅ Can access outer
    const inner = "I'm in inner scope";
}

inner();
console.log(inner);  // ❌ Error: inner is not defined
```

#### Scope Chain

```javascript
const global = "global";

function level1() {
    const var1 = "level 1";

    function level2() {
        const var2 = "level 2";

        function level3() {
            const var3 = "level 3";
            console.log(var3);     // ✅ Own scope
            console.log(var2);     // ✅ Parent scope
            console.log(var1);     // ✅ Grandparent scope
            console.log(global);   // ✅ Global scope
        }
        level3();
    }
    level2();
}
level1();
```

### 5.3: Block Scope

Code blocks (if, for, while, {}) create block scope with `let` and `const`.

```javascript
// Block created by if statement
if (true) {
    const blockVar = "I'm in a block";
    console.log(blockVar);  // ✅ Works inside block
}
console.log(blockVar);  // ❌ Error: not defined outside block
```

#### Block Scope with Loops

```javascript
// ✅ Correct: let creates new i for each iteration
for (let i = 0; i < 3; i++) {
    console.log(i);
}
console.log(i);  // ❌ Error: i is not defined

// ❌ Wrong: var leaks out of loop
for (var j = 0; j < 3; j++) {
    console.log(j);
}
console.log(j);  // 3 (j leaked out!)
```

#### Block Scope with Curly Braces

```javascript
{
    const scoped = "Only here";
    console.log(scoped);  // ✅ Works
}
console.log(scoped);  // ❌ Error: not defined
```

### Scope Visualization

```
┌─────────────────────────────────────────────────────┐
│ GLOBAL SCOPE                                        │
│ const global = "global";                            │
│                                                     │
│ ┌────────────────────────────────────────────────┐  │
│ │ FUNCTION SCOPE (outer)                         │  │
│ │ const var1 = "level 1";                        │  │
│ │                                                │  │
│ │ ┌──────────────────────────────────────────┐   │  │
│ │ │ FUNCTION SCOPE (level2)                 │   │  │
│ │ │ const var2 = "level 2";                 │   │  │
│ │ │                                          │   │  │
│ │ │ ┌────────────────────────────────────┐   │   │  │
│ │ │ │ FUNCTION SCOPE (level3)           │   │   │  │
│ │ │ │ const var3 = "level 3";           │   │   │  │
│ │ │ │ Can access: var3, var2, var1, global
│ │ │ └────────────────────────────────────┘   │   │  │
│ │ └──────────────────────────────────────────┘   │  │
│ └────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

---

## Step 6: Hoisting and the Temporal Dead Zone

### What Is Hoisting?

**Hoisting** means JavaScript moves variable declarations to the top of their scope before execution. The behavior differs between `const`/`let` and `var`.

### 6.1: How JavaScript Interprets Your Code

JavaScript processes code in two phases:
1. **Creation phase** - Variable declarations are "hoisted"
2. **Execution phase** - Code runs line by line

```javascript
// What you write:
console.log(x);
const x = 5;

// How JavaScript interprets it (conceptually):
// 1. Declaration is hoisted (but not initialized)
// 2. console.log(x) executes
// 3. x = 5 executes
```

### 6.2: Temporal Dead Zone (TDZ)

**Temporal Dead Zone** is the space between hoisting and when a variable is initialized.

```javascript
// TDZ starts here ↓
console.log(x);  // ❌ ReferenceError: Cannot access 'x' before initialization
const x = 5;     // ← TDZ ends here
console.log(x);  // ✅ 5
```

```javascript
// This works because let is hoisted but not in TDZ yet
function example() {
    if (true) {
        // TDZ starts for x
        console.log(x);  // ❌ Error - x is in TDZ
        const x = 5;     // ← TDZ ends here
        console.log(x);  // ✅ 5
    }
}
```

### 6.3: var Hoisting (The Problem)

With `var`, hoisting initializes the variable to `undefined`:

```javascript
console.log(age);    // undefined (hoisted and initialized!)
var age = 25;
console.log(age);    // 25

// JavaScript treats it like:
// var age = undefined;  // Hoisted and initialized
// console.log(age);
// age = 25;
// console.log(age);
```

### 6.4: Function Hoisting

Function declarations are fully hoisted:

```javascript
sayHello();  // ✅ Works! Can call before declaration

function sayHello() {
    console.log("Hello!");
}

// Function expressions are NOT hoisted
sayGoodbye();  // ❌ Error: sayGoodbye is not a function

const sayGoodbye = function() {
    console.log("Goodbye!");
};
```

### Summary: Hoisting Behavior

| Declaration | Hoisted? | Initialized? | Accessible Before? |
|-------------|----------|--------------|-------------------|
| const | ✅ | ❌ | ❌ (TDZ) |
| let | ✅ | ❌ | ❌ (TDZ) |
| var | ✅ | ✅ (undefined) | ✅ (undefined) |
| function | ✅ | ✅ | ✅ |

---

## Step 7: Type Checking and Conversion

### 7.1: The typeof Operator

The **typeof** operator returns a string indicating the type of a value.

```javascript
typeof "hello"           // "string"
typeof 42               // "number"
typeof true             // "boolean"
typeof undefined        // "undefined"
typeof null             // "object" (famous quirk!)
typeof Symbol()         // "symbol"
typeof 123n             // "bigint"
typeof {}               // "object"
typeof []               // "object" (arrays are objects!)
typeof function(){}     // "function"
```

#### Using typeof for Safe Access

```javascript
// Check if a variable exists before using it
if (typeof someVar !== 'undefined') {
    console.log(someVar);
}

// Check type before operating
function process(value) {
    if (typeof value === 'string') {
        console.log("Processing string: " + value);
    } else if (typeof value === 'number') {
        console.log("Processing number: " + value * 2);
    }
}
```

### 7.2: Array Detection

Since `typeof []` returns `"object"`, use `Array.isArray()`:

```javascript
typeof [1, 2, 3];        // "object"
Array.isArray([1, 2, 3]); // true
Array.isArray({});        // false

// Safe processing of arrays
const data = getUserData();  // Could be array or object
if (Array.isArray(data)) {
    data.forEach(item => console.log(item));
} else {
    console.log(data);
}
```

### 7.3: The instanceof Operator

**instanceof** checks if an object is an instance of a constructor:

```javascript
[] instanceof Array      // true
{} instanceof Object     // true
[] instanceof Object     // true (arrays are objects)
"hello" instanceof String // false (primitive, not object)
new String("hello") instanceof String // true
```

### 7.4: Type Coercion

JavaScript automatically converts types in some situations:

#### String Coercion
```javascript
"5" + 3         // "53" (number becomes string)
"Hello" + 5     // "Hello5"
5 + 3 + "5"     // "85" (left to right: 5+3=8, then 8+"5"="85")
```

#### Number Coercion
```javascript
"5" - 2         // 3 (string becomes number)
"5" * 2         // 10
"5" / 2         // 2.5
"5" > 3         // true (comparison coerces)
```

#### Boolean Coercion
```javascript
if ("hello") { }        // true (non-empty string)
if ("") { }             // false (empty string)
if (0) { }              // false
if (1) { }              // true
if (null) { }           // false
if (undefined) { }      // false
```

### 7.5: Loose vs Strict Equality

```javascript
// Loose equality (==) - coerces types
5 == "5"            // true
0 == false          // true
null == undefined   // true
"" == false         // true

// Strict equality (===) - no coercion
5 === "5"           // false
0 === false         // false
null === undefined  // false
"" === false        // false
```

#### Which Should You Use?

**Always use strict equality (===)** as it's more predictable:

```javascript
// ✅ Always use this
if (value === 5) { }
if (value === true) { }

// ❌ Avoid this (coercion is confusing)
if (value == 5) { }
if (value == true) { }
```

---

## Step 8: Best Practices for Variables

### 1. Use const by Default
```javascript
// ✅ Good
const name = "Alice";
const age = 30;
const isActive = true;

// ❌ Bad
let name = "Alice";
let age = 30;
let isActive = true;
```

### 2. Use let Only When Reassignment Is Necessary
```javascript
// ✅ Good
let counter = 0;
while (counter < 10) {
    counter++;
}

// ❌ Unnecessary
const counter = 0;
counter++;  // Error!
```

### 3. Use Descriptive Names
```javascript
// ✅ Good
const userFirstName = "Alice";
const maxLoginAttempts = 3;
const isAuthenticated = true;

// ❌ Poor
const ufn = "Alice";
const max = 3;
const auth = true;
```

### 4. Use camelCase for Variables
```javascript
// ✅ Good
const firstName = "Alice";
const loginCount = 0;
const isUserActive = true;

// ❌ Wrong conventions
const first_name = "Alice";
const FirstName = "Alice";
const firstName = "Alice";  // SCREAMING_SNAKE_CASE is for constants
```

### 5. Group Related Variables
```javascript
// ✅ Good - Using an object to group related data
const user = {
    firstName: "Alice",
    lastName: "Smith",
    email: "alice@example.com",
    age: 30
};

// ❌ Less organized - Too many variables
const firstName = "Alice";
const lastName = "Smith";
const email = "alice@example.com";
const age = 30;
```

### 6. Avoid Global Variables
```javascript
// ❌ Bad - Pollutes global scope
let user = "Alice";
let count = 0;

// ✅ Good - Encapsulate in object or function
const app = {
    user: "Alice",
    count: 0
};

// Or in a function
function initializeApp() {
    const user = "Alice";
    const count = 0;
}
```

### 7. Initialize Variables Near Their Use
```javascript
// ❌ Bad - Variable declared far from where it's used
const name = "Alice";
const age = 30;
const city = "New York";
const email = "alice@example.com";

console.log(name);
console.log(age);
console.log(city);

// Much later in code...
console.log(email);

// ✅ Good - Variables are declared close to usage
function displayUserInfo() {
    const name = "Alice";
    const age = 30;
    console.log(name, age);
}

function sendEmail() {
    const email = "alice@example.com";
    console.log(email);
}
```

### 8. Avoid Reassignment When Possible
```javascript
// ❌ Bad - Reassigning changes meaning
let status = "pending";
console.log(status);
status = "processing";
console.log(status);
status = "complete";
console.log(status);

// ✅ Good - Use different variables
const pendingStatus = "pending";
const processingStatus = "processing";
const completeStatus = "complete";

let currentStatus = pendingStatus;
currentStatus = processingStatus;
currentStatus = completeStatus;

// Or even better - use specific variables
const startStatus = "pending";
const endStatus = "complete";
```

---

## Step 9: Common Mistakes and How to Avoid Them

### Mistake 1: Using var
```javascript
// ❌ WRONG
var username = "alice";

// ✅ CORRECT
const username = "alice";
```
**Why:** var has scope and hoisting issues. const and let are safer.

### Mistake 2: Reassigning const
```javascript
// ❌ WRONG
const user = { name: "Alice" };
user = { name: "Bob" };  // Error!

// ✅ CORRECT
const user = { name: "Alice" };
user.name = "Bob";  // Modifying is allowed
```
**Why:** const prevents reassignment but allows modification of objects/arrays.

### Mistake 3: Forgetting to declare variables
```javascript
// ❌ WRONG
function setup() {
    user = "Alice";  // Creates global variable accidentally
}

// ✅ CORRECT
function setup() {
    const user = "Alice";  // Properly declared
}
```
**Why:** Undeclared variables become global, causing pollution and bugs.

### Mistake 4: Confusing null and undefined
```javascript
// ❌ WRONG
let value = null;
if (value) {  // Both null and undefined fail this check
    console.log("has value");
}

// ✅ CORRECT
let value = null;
if (value !== null && value !== undefined) {
    console.log("has value");
}
```
**Why:** null and undefined are different things with different meanings.

### Mistake 5: Using == instead of ===
```javascript
// ❌ WRONG
if (value == "5") {  // Coercion can cause unexpected behavior
    // This runs if value is 5, "5", true, etc.
}

// ✅ CORRECT
if (value === "5") {  // Strict comparison
    // This only runs if value is exactly the string "5"
}
```
**Why:** Loose equality (==) causes confusing type coercion.

### Mistake 6: Trying to use variables in their TDZ
```javascript
// ❌ WRONG
function test() {
    console.log(x);  // ReferenceError!
    const x = 5;
}

// ✅ CORRECT
function test() {
    const x = 5;
    console.log(x);  // 5
}
```
**Why:** Variables must be declared before use.

### Mistake 7: Shadowing variables (name conflicts)
```javascript
// ❌ CONFUSING
const user = "Alice";

function setup() {
    const user = "Bob";  // Shadows outer variable
    console.log(user);   // Which user? Confusing!
}

// ✅ BETTER - Use different names
const globalUser = "Alice";

function setup() {
    const localUser = "Bob";
    console.log(localUser);  // Clear which is which
}
```
**Why:** Same names in different scopes confuse readers.

---

## Step 10: Debugging Tips and Troubleshooting

### Use console.log() Effectively
```javascript
const user = { name: "Alice", age: 30 };

// ✅ Good - Shows label and value
console.log("User:", user);
console.log("User name:", user.name);

// ✅ Also good - Multiple arguments
console.log("Name", user.name, "Age", user.age);

// ✅ Good - Log structure with console.table()
console.table(user);
```

### Check Types When Unsure
```javascript
const value = getUserInput();

console.log("Value:", value);
console.log("Type:", typeof value);
console.log("Is array?", Array.isArray(value));

if (typeof value === "string") {
    console.log("Working with string");
} else if (typeof value === "number") {
    console.log("Working with number");
}
```

### Debug Variable Scope Issues
```javascript
const globalVar = "global";

function outer() {
    const outerVar = "outer";
    console.log("In outer, can access:", globalVar, outerVar);

    function inner() {
        const innerVar = "inner";
        console.log("In inner, can access:", globalVar, outerVar, innerVar);
    }

    inner();
    // console.log(innerVar);  // Error - innerVar not accessible here
}

outer();
// console.log(outerVar);  // Error - outerVar not accessible here
```

### Browser DevTools Debugging
```javascript
// Set a breakpoint
const result = calculate();  // Click line number to pause here
console.log(result);

// Conditional breakpoint (right-click line number)
// Only pauses when condition is true
for (let i = 0; i < 100; i++) {
    process(i);  // Could add breakpoint with condition: i === 50
}

// Watch expressions
// In DevTools, add expressions to watch and see their values update
```

### Common Error Messages
```javascript
// ReferenceError: Variable not defined
console.log(unknownVar);  // Variable was never declared

// TypeError: Cannot read property 'x' of undefined
const obj = undefined;
console.log(obj.x);  // obj doesn't have properties

// SyntaxError: Unexpected token
const x = ;  // Missing value

// ReferenceError: Cannot access before initialization
console.log(x);
const x = 5;  // Variable in TDZ
```

---

## Practice Exercises

After each step, try these exercises:

### Exercise 1: Data Types
Identify the type of each value:
```javascript
const a = "hello";
const b = 42;
const c = true;
const d = null;
const e = [1, 2, 3];
const f = { name: "Alice" };

// Use typeof or console.log to check each one
```

### Exercise 2: Variable Declarations
Convert all var and let to const where appropriate:
```javascript
// Rewrite this code using const
var user = "Alice";
var count = 0;
let total = 100;
```

### Exercise 3: Scope
Predict what each console.log outputs:
```javascript
const global = "global";

function outer() {
    const outer = "outer";
    console.log(global);  // What prints?

    function inner() {
        const inner = "inner";
        console.log(outer);  // What prints?
    }
}

// What error do these produce?
console.log(outer);        // Error or value?
console.log(inner);        // Error or value?
```

### Exercise 4: Type Checking
Write a function that determines what type a value is:
```javascript
function identifyType(value) {
    // Return a string describing the type
    // Handle all primitives and reference types
}

identifyType("hello");     // Should return "string"
identifyType(42);          // Should return "number"
identifyType([]);          // Should return "array"
identifyType({});          // Should return "object"
```

---

## Summary

You've learned:

1. **Data types** - What types JavaScript has and why they matter
2. **Primitives** - String, number, boolean, null, undefined, Symbol, BigInt
3. **References** - Objects and arrays
4. **Declarations** - const, let, and why var is problematic
5. **Scope** - Global, function, and block scope
6. **Hoisting** - How variables are moved and the Temporal Dead Zone
7. **Type checking** - typeof, instanceof, and type coercion
8. **Best practices** - How to write clean, maintainable code
9. **Common mistakes** - How to avoid bugs
10. **Debugging** - How to find and fix problems

---

## Next Steps

- Read the README.md for a quick reference
- Complete all exercises in EXERCISE.md
- Open index.html and study the console output in detail
- Move on to Lesson 7: Functions

JavaScript mastery is built on these fundamentals. Take time to truly understand each concept before moving forward!
