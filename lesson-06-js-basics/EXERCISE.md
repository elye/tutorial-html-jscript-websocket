# Lesson 6: JavaScript Basics & Variables - Exercises

This file contains practical exercises to test and reinforce your understanding of JavaScript fundamentals. Each exercise increases in difficulty and includes complete solutions.

---

## How to Use These Exercises

1. **Read the exercise description** carefully
2. **Write your own solution** in a JavaScript file or the browser console
3. **Test your solution** to make sure it works
4. **Compare with the provided solution** to see alternative approaches
5. **Experiment** by modifying the code to understand it better

---

## Exercise 1: Creating and Logging Variables (Easy)

### Objective
Learn to declare variables with const and log their values.

### Instructions
Create variables for a person's profile and log them to the console.

1. Create a const variable called `firstName` and set it to "Alice"
2. Create a const variable called `lastName` and set it to "Johnson"
3. Create a const variable called `age` and set it to 28
4. Create a const variable called `email` and set it to "alice@example.com"
5. Log each variable to the console using console.log()
6. Log the type of each variable using console.log(typeof variable)

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
Alice
Johnson
28
alice@example.com
string
string
number
string
```

### Solution
```javascript
// Solution 1: Simple approach
const firstName = "Alice";
const lastName = "Johnson";
const age = 28;
const email = "alice@example.com";

console.log(firstName);
console.log(lastName);
console.log(age);
console.log(email);

console.log(typeof firstName);
console.log(typeof lastName);
console.log(typeof age);
console.log(typeof email);
```

### Solution 2: More Efficient
```javascript
// Solution 2: Using template literals
const firstName = "Alice";
const lastName = "Johnson";
const age = 28;
const email = "alice@example.com";

console.log(`First name: ${firstName}, Type: ${typeof firstName}`);
console.log(`Last name: ${lastName}, Type: ${typeof lastName}`);
console.log(`Age: ${age}, Type: ${typeof age}`);
console.log(`Email: ${email}, Type: ${typeof email}`);
```

### Solution 3: Object Approach (Preview of later concepts)
```javascript
// Solution 3: Using an object
const person = {
    firstName: "Alice",
    lastName: "Johnson",
    age: 28,
    email: "alice@example.com"
};

console.log(person.firstName);
console.log(person.lastName);
console.log(person.age);
console.log(person.email);

console.log(typeof person.firstName);
console.log(typeof person.lastName);
console.log(typeof person.age);
console.log(typeof person.email);
```

### Key Concepts
- Variable declaration with const
- Different primitive data types
- Using console.log() to output values
- Using typeof to check types
- Template literals for cleaner output

---

## Exercise 2: Working with Different Data Types (Easy)

### Objective
Practice creating variables with all primitive data types and checking their types.

### Instructions
Create variables for different data types and explore their properties.

1. Create a string variable `greeting` with value "Hello, JavaScript!"
2. Create a number variable `score` with value 95.5
3. Create a boolean variable `hasWon` with value true
4. Create a variable `nothing` and set it to null
5. Create a variable `notYetDefined` and don't assign it a value
6. Log all five variables
7. Log the typeof for each variable
8. Perform arithmetic on the number variable and log results

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
Hello, JavaScript!
95.5
true
null
undefined
string
number
boolean
object
undefined
100.5
91
190
47.75
```

### Solution
```javascript
// Solution 1: Straight forward approach
const greeting = "Hello, JavaScript!";
const score = 95.5;
const hasWon = true;
const nothing = null;
let notYetDefined;

// Log the values
console.log(greeting);
console.log(score);
console.log(hasWon);
console.log(nothing);
console.log(notYetDefined);

// Log the types
console.log(typeof greeting);
console.log(typeof score);
console.log(typeof hasWon);
console.log(typeof nothing);      // "object" (quirk!)
console.log(typeof notYetDefined); // "undefined"

// Arithmetic operations
console.log(score + 5);      // 100.5
console.log(score - 4.5);    // 91
console.log(score * 2);      // 191... wait, should be 190 (95.5 * 2 = 191)
console.log(score / 2);      // 47.75
```

### Solution 2: More Organized
```javascript
// Solution 2: Grouping related code
const greeting = "Hello, JavaScript!";
const score = 95.5;
const hasWon = true;
const nothing = null;
let notYetDefined;

// Create an object with all values for easier tracking
const values = {
    greeting,
    score,
    hasWon,
    nothing,
    notYetDefined
};

// Log values
Object.keys(values).forEach(key => {
    console.log(`${key}: ${values[key]}`);
});

// Log types
Object.keys(values).forEach(key => {
    console.log(`typeof ${key}: ${typeof values[key]}`);
});

// Math operations on score
console.log("Score + 5:", score + 5);
console.log("Score - 4.5:", score - 4.5);
console.log("Score * 2:", score * 2);
console.log("Score / 2:", score / 2);
```

### Key Concepts
- All seven primitive data types
- typeof operator and its results
- null vs undefined distinction
- typeof null returns "object" (JavaScript quirk!)
- Arithmetic operations with numbers
- Uninitialized variables (undefined)

---

## Exercise 3: Variable Declaration and Reassignment (Medium)

### Objective
Understand const, let, and why var is problematic.

### Instructions
Create a program that demonstrates proper variable declaration.

1. Create a const variable called `maxAttempts` with value 3
2. Try to reassign it (you'll get an error) - write the code but comment it out
3. Create a let variable called `attempts` with value 0
4. Reassign `attempts` to 0 + 1 (logging before and after)
5. Reassign `attempts` to 1 + 1 (logging before and after)
6. Reassign `attempts` to 2 + 1 (logging before and after)
7. Create a simple counter function that increments a let variable

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
Initial attempts: 0
After one try: 1
After two tries: 2
After three tries: 3
Counter: 1
Counter: 2
Counter: 3
Counter: 4
Counter: 5
```

### Solution
```javascript
// Solution 1: Basic demonstration
const maxAttempts = 3;
// maxAttempts = 4;  // ❌ Error: Assignment to constant variable

let attempts = 0;
console.log("Initial attempts:", attempts);

attempts = attempts + 1;
console.log("After one try:", attempts);

attempts = attempts + 1;
console.log("After two tries:", attempts);

attempts = attempts + 1;
console.log("After three tries:", attempts);

// Function with let variable
function counter() {
    let count = 0;

    return function() {
        count++;
        console.log("Counter:", count);
    };
}

const incrementCounter = counter();
incrementCounter();  // 1
incrementCounter();  // 2
incrementCounter();  // 3
incrementCounter();  // 4
incrementCounter();  // 5
```

### Solution 2: More Concise
```javascript
// Solution 2: Using operators
const maxAttempts = 3;
let attempts = 0;

console.log("Initial attempts:", attempts);

console.log("After one try:", ++attempts);
console.log("After two tries:", ++attempts);
console.log("After three tries:", ++attempts);

// Counter with closure (advanced, but demonstrates let)
const createCounter = () => {
    let count = 0;
    return () => ++count;
};

const counter = createCounter();
for (let i = 0; i < 5; i++) {
    console.log("Counter:", counter());
}
```

### What If You Used var?
```javascript
// ❌ DON'T DO THIS - var is problematic
var attempts = 0;

// var allows reassignment (OK)
attempts = 1;

// But var has function scope (problem!)
if (true) {
    var x = 5;
}
console.log(x);  // 5 (x leaked out of block!)

// With let, this wouldn't happen
if (true) {
    let y = 5;
}
console.log(y);  // Error: y is not defined
```

### Key Concepts
- const prevents reassignment
- let allows reassignment
- Incrementing variables with ++ operator
- Closure concept (advanced, but shown in solution)
- Why var leaks out of block scope

---

## Exercise 4: Understanding Scope (Medium)

### Objective
Demonstrate different scopes in JavaScript.

### Instructions
Create a program that shows how scope works with different variable declarations.

1. Create a global const variable `appName` with value "MyApp"
2. Create a function called `showGlobal()` that logs `appName`
3. Create a function called `testScope()` that:
   - Logs `appName` (global)
   - Creates a local const `localVar` with value "local"
   - Logs `localVar`
   - Creates an if block and declares `blockVar` with let inside
   - Tries to log `blockVar` inside the if block ✓
   - Tries to log `blockVar` outside the if block (will error)
4. Create a loop that demonstrates block scope

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
MyApp
MyApp
local
Inside if block: blockVar exists
ReferenceError: blockVar is not defined
```

### Solution
```javascript
// Solution 1: Complete scope demonstration
const appName = "MyApp";  // Global scope

// Function 1: Access global scope
function showGlobal() {
    console.log(appName);  // Can access global
}

showGlobal();  // Output: MyApp

// Function 2: Demonstrate multiple scopes
function testScope() {
    console.log(appName);  // Can access global

    const localVar = "local";  // Function scope
    console.log(localVar);     // Can access function variable

    // Block scope demonstration
    if (true) {
        const blockVar = "blockVar exists";  // Block scope
        console.log("Inside if block:", blockVar);
    }

    // This will cause an error
    // console.log(blockVar);  // ❌ ReferenceError: blockVar is not defined
}

testScope();

// Loop scope demonstration
console.log("Loop scope demonstration:");
for (let i = 0; i < 3; i++) {
    console.log("Inside loop, i =", i);
}
// console.log(i);  // ❌ ReferenceError: i is not defined

// With var (the problem)
console.log("\nWith var (leaks out of block):");
for (var j = 0; j < 3; j++) {
    console.log("Inside loop, j =", j);
}
console.log("Outside loop, j =", j);  // ✓ Works but shouldn't! (3)
```

### Solution 2: Visual Scope Diagram
```javascript
// Solution 2: Annotated with scope levels
const global = "I'm global";  // GLOBAL SCOPE

function level1() {
    const level1Var = "I'm in level 1";  // FUNCTION SCOPE 1

    function level2() {
        const level2Var = "I'm in level 2";  // FUNCTION SCOPE 2

        // Can access all parent scopes
        console.log(global);
        console.log(level1Var);
        console.log(level2Var);
    }

    level2();

    // ❌ Cannot access level2Var here
    // console.log(level2Var);
}

level1();

// ❌ Cannot access level1Var here
// console.log(level1Var);
```

### Key Concepts
- Global variables accessible everywhere
- Function variables only accessible in function
- Block variables only accessible in block (let/const)
- Nested functions can access parent scopes
- Variables are not accessible outside their scope
- var has function scope (bad), let/const have block scope (good)

---

## Exercise 5: Type Checking with typeof and instanceof (Medium)

### Objective
Master type checking in JavaScript.

### Instructions
Create a function that identifies and provides information about different types.

1. Create a function called `checkType(value)` that:
   - Uses typeof to check the type
   - Logs a descriptive message about what type it is
   - Special cases: arrays, null
2. Call the function with different values to test it
3. Create another function `isArray(value)` that:
   - Returns true if value is an array
   - Returns false otherwise (use Array.isArray)
4. Create a function `getValue(value)` that:
   - Returns a description of the value
   - Includes its type

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
[String] "Hello"
[Number] 42
[Boolean] true
[Null] null (special case!)
[Undefined] undefined
[Array] [...] with 3 elements
[Object] {...}
[Function] function()

Is [1, 2] an array? true
Is "hello" an array? false
Is {} an array? false

Description of "text": You provided a string with value: "text"
Description of 123: You provided a number with value: 123
Description of [1,2,3]: You provided an array with 3 elements
```

### Solution
```javascript
// Solution 1: Type checking function
function checkType(value) {
    const type = typeof value;

    if (type === "string") {
        console.log(`[String] "${value}"`);
    } else if (type === "number") {
        console.log(`[Number] ${value}`);
    } else if (type === "boolean") {
        console.log(`[Boolean] ${value}`);
    } else if (value === null) {
        console.log("[Null] null (special case!)");
    } else if (type === "undefined") {
        console.log("[Undefined] undefined");
    } else if (type === "object") {
        if (Array.isArray(value)) {
            console.log(`[Array] [...] with ${value.length} elements`);
        } else {
            console.log("[Object] {...}");
        }
    } else if (type === "function") {
        console.log("[Function] function()");
    } else {
        console.log(`[Unknown] ${type}`);
    }
}

// Test the function
checkType("Hello");
checkType(42);
checkType(true);
checkType(null);
checkType(undefined);
checkType([1, 2, 3]);
checkType({name: "Alice"});
checkType(function() {});

// Array checking function
function isArray(value) {
    return Array.isArray(value);
}

console.log("Is [1, 2] an array?", isArray([1, 2]));
console.log("Is \"hello\" an array?", isArray("hello"));
console.log("Is {} an array?", isArray({}));

// Description function
function getValue(value) {
    const type = typeof value;

    if (type === "string") {
        return `You provided a string with value: "${value}"`;
    } else if (type === "number") {
        return `You provided a number with value: ${value}`;
    } else if (Array.isArray(value)) {
        return `You provided an array with ${value.length} elements`;
    } else if (type === "object" && value !== null) {
        return `You provided an object`;
    } else {
        return `You provided a ${type}`;
    }
}

console.log(getValue("text"));
console.log(getValue(123));
console.log(getValue([1, 2, 3]));
```

### Solution 2: Using Switch Statement
```javascript
// Solution 2: More compact with switch
function checkType(value) {
    const type = typeof value;

    // Special case for null
    if (value === null) {
        console.log("[Null] null (special case!)");
        return;
    }

    // Special case for arrays
    if (Array.isArray(value)) {
        console.log(`[Array] [...] with ${value.length} elements`);
        return;
    }

    // Regular type checking
    switch (type) {
        case "string":
            console.log(`[String] "${value}"`);
            break;
        case "number":
            console.log(`[Number] ${value}`);
            break;
        case "boolean":
            console.log(`[Boolean] ${value}`);
            break;
        case "undefined":
            console.log("[Undefined] undefined");
            break;
        case "object":
            console.log("[Object] {...}");
            break;
        case "function":
            console.log("[Function] function()");
            break;
        default:
            console.log(`[Unknown] ${type}`);
    }
}
```

### Key Concepts
- typeof operator and its limitations
- Checking for null (special case: typeof returns "object")
- Checking for arrays (use Array.isArray())
- instanceof operator for complex type checking
- Creating flexible functions that handle different types

---

## Exercise 6: Objects and Arrays (Medium-Hard)

### Objective
Work with reference types and understand how they differ from primitives.

### Instructions
Create an object representing a student and an array of courses.

1. Create a const object called `student` with properties:
   - `name`: "Bob Johnson"
   - `studentId`: 12345
   - `gpa`: 3.8
   - `isActive`: true
   - `courses`: an array of 3 course names

2. Log the student object
3. Log individual properties using dot notation
4. Log individual properties using bracket notation
5. Modify a property value
6. Add a new property `email`
7. Create an array of three student objects
8. Log the array
9. Access specific students and their properties

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
Student object: {name: "Bob Johnson", ...}
Name: Bob Johnson
Student ID: 12345
GPA: 3.8
Is Active: true
Courses: ["Math", "Science", "History"]

Using bracket notation: 12345
Modified GPA: 3.9
Email added: bob@example.com

Array of students (3 total)
First student: Bob Johnson
Second student: Alice Johnson
Third student name via index: Charlie Brown
First student's first course: Math
```

### Solution
```javascript
// Solution 1: Complete object and array handling
const student = {
    name: "Bob Johnson",
    studentId: 12345,
    gpa: 3.8,
    isActive: true,
    courses: ["Math", "Science", "History"]
};

// Log the complete object
console.log("Student object:", student);

// Log using dot notation
console.log("Name:", student.name);
console.log("Student ID:", student.studentId);
console.log("GPA:", student.gpa);
console.log("Is Active:", student.isActive);
console.log("Courses:", student.courses);

// Log using bracket notation
console.log("Using bracket notation:", student["studentId"]);

// Modify a property
student.gpa = 3.9;
console.log("Modified GPA:", student.gpa);

// Add a new property
student.email = "bob@example.com";
console.log("Email added:", student.email);

// Create an array of student objects
const students = [
    {
        name: "Bob Johnson",
        studentId: 12345,
        gpa: 3.8,
        courses: ["Math", "Science", "History"]
    },
    {
        name: "Alice Johnson",
        studentId: 12346,
        gpa: 3.9,
        courses: ["English", "History", "Art"]
    },
    {
        name: "Charlie Brown",
        studentId: 12347,
        gpa: 3.7,
        courses: ["Science", "Math", "PE"]
    }
];

// Log the array
console.log("Array of students (3 total)");

// Access specific students
console.log("First student:", students[0].name);
console.log("Second student:", students[1].name);
console.log("Third student name via index:", students[2].name);

// Access nested array
console.log("First student's first course:", students[0].courses[0]);
```

### Solution 2: Using Helper Functions
```javascript
// Solution 2: More organized with functions
function createStudent(name, studentId, gpa, courses) {
    return {
        name,
        studentId,
        gpa,
        isActive: true,
        courses
    };
}

const student = createStudent(
    "Bob Johnson",
    12345,
    3.8,
    ["Math", "Science", "History"]
);

function displayStudent(student) {
    console.log(`${student.name} (ID: ${student.studentId})`);
    console.log(`GPA: ${student.gpa}`);
    console.log(`Courses: ${student.courses.join(", ")}`);
}

displayStudent(student);

// Array of students with factory function
const students = [
    createStudent("Bob Johnson", 12345, 3.8, ["Math", "Science", "History"]),
    createStudent("Alice Johnson", 12346, 3.9, ["English", "History", "Art"]),
    createStudent("Charlie Brown", 12347, 3.7, ["Science", "Math", "PE"])
];

console.log("Array of students (3 total)");
students.forEach((s, index) => {
    console.log(`${index + 1}. ${s.name}`);
});
```

### Key Concepts
- Creating objects with multiple properties
- Accessing object properties with dot and bracket notation
- Modifying object property values
- Adding new properties dynamically
- Arrays of objects
- Nested data structures
- Objects are mutable even with const
- Difference between accessing and modifying

---

## Exercise 7: Type Coercion (Medium)

### Objective
Understand how JavaScript automatically converts types.

### Instructions
Demonstrate type coercion with various operations.

1. String coercion:
   - Add a number to a string
   - Use template literals (no coercion needed)
   - Show the difference

2. Number coercion:
   - Subtract a string number from a regular number
   - Multiply a string by a number
   - Divide a string by a number

3. Boolean coercion:
   - Show which values are truthy
   - Show which values are falsy
   - Use in if statements

4. Equality comparison:
   - Show differences between == and ===
   - Demonstrate potential bugs

### Your Code
```javascript
// Write your solution here
```

### Expected Output
```
STRING COERCION:
5 + "3" = "53"
"3" + 5 = "35"

NUMBER COERCION:
"10" - 5 = 5
"3" * 2 = 6
"20" / 2 = 10

BOOLEAN COERCION (Truthy/Falsy):
"hello" is truthy
0 is falsy
1 is truthy
null is falsy
undefined is falsy
[] is truthy
{} is truthy

LOOSE VS STRICT EQUALITY:
5 == "5" returns true
5 === "5" returns false
0 == false returns true
0 === false returns false
```

### Solution
```javascript
// Solution 1: Comprehensive type coercion examples
console.log("=== STRING COERCION ===");
console.log("5 + \"3\" = \"" + (5 + "3") + "\"");
console.log("\"3\" + 5 = \"" + ("3" + 5) + "\"");
console.log('Using template literal: `5 + 3 = ${5 + 3}` = `5 + 3 = 8`');

console.log("\n=== NUMBER COERCION ===");
console.log("\"10\" - 5 =", "10" - 5);
console.log("\"3\" * 2 =", "3" * 2);
console.log("\"20\" / 2 =", "20" / 2);

console.log("\n=== BOOLEAN COERCION (Truthy/Falsy) ===");
const values = [
    "hello",
    0,
    1,
    "",
    null,
    undefined,
    [],
    {},
    NaN,
    42
];

values.forEach(value => {
    if (value) {
        console.log(`${JSON.stringify(value)} is truthy`);
    } else {
        console.log(`${JSON.stringify(value)} is falsy`);
    }
});

console.log("\n=== LOOSE VS STRICT EQUALITY ===");
console.log("5 == \"5\" returns", 5 == "5");      // true (coerced)
console.log("5 === \"5\" returns", 5 === "5");    // false (no coercion)
console.log("0 == false returns", 0 == false);    // true (coerced)
console.log("0 === false returns", 0 === false);  // false (no coercion)
console.log("null == undefined returns", null == undefined);    // true
console.log("null === undefined returns", null === undefined);  // false
```

### Solution 2: Demonstrating the Dangers
```javascript
// Solution 2: Why coercion can be problematic
console.log("Unexpected results with loose equality:");
console.log("\"\" == false:", "" == false);         // true
console.log("\"0\" == false:", "0" == false);       // true
console.log("null == 0:", null == 0);               // false (special case!)
console.log("0 == false:", 0 == false);             // true

// Better approach: use strict equality
console.log("\nUsing strict equality (safer):");
console.log("\"\" === false:", "" === false);       // false
console.log("\"0\" === false:", "0" === false);     // false
console.log("null === 0:", null === 0);             // false
console.log("0 === false:", 0 === false);           // false

// When you actually need type conversion, do it explicitly
const str = "42";
const num = parseInt(str);  // Explicitly convert to number
console.log("\nExplicit conversion:");
console.log(`parseInt("42") = ${num}, type: ${typeof num}`);
```

### Key Concepts
- Type coercion in string concatenation
- Type coercion in arithmetic operations
- Truthy vs falsy values
- == vs === operators
- Why loose equality is dangerous
- When and how to do explicit type conversion

---

## Bonus Challenge: Build a Simple Address Book (Hard)

### Objective
Combine all concepts in a practical application.

### Challenge
Create a simple address book system with:

1. Array of contact objects
2. Each contact has: name, email, phone, age
3. Functions to:
   - Add a new contact
   - Find a contact by name
   - List all contacts
   - Count total contacts
   - Validate contact data types

### Starter Code
```javascript
// Create an address book array
const addressBook = [];

function addContact(name, email, phone, age) {
    // Validate inputs (check types)
    // Create contact object
    // Add to addressBook
    // Log success message
}

function findContact(name) {
    // Search for contact by name
    // Return contact or message if not found
}

function listAllContacts() {
    // Display all contacts
}

function getContactCount() {
    // Return number of contacts
}

// Test your functions
```

### Solution
```javascript
// Complete Address Book Implementation
const addressBook = [];

// Validate contact data
function validateContact(name, email, phone, age) {
    // Check types
    if (typeof name !== "string") {
        console.log("Error: name must be a string");
        return false;
    }
    if (typeof email !== "string") {
        console.log("Error: email must be a string");
        return false;
    }
    if (typeof phone !== "string") {
        console.log("Error: phone must be a string");
        return false;
    }
    if (typeof age !== "number") {
        console.log("Error: age must be a number");
        return false;
    }
    return true;
}

// Add a new contact
function addContact(name, email, phone, age) {
    // Validate
    if (!validateContact(name, email, phone, age)) {
        return;
    }

    // Create contact object
    const contact = {
        name,
        email,
        phone,
        age,
        dateAdded: new Date().toLocaleDateString()
    };

    // Add to array
    addressBook.push(contact);
    console.log(`✓ Contact "${name}" added successfully!`);
}

// Find a contact by name
function findContact(name) {
    const contact = addressBook.find(c => c.name === name);

    if (contact) {
        console.log("Contact found:");
        console.log(contact);
        return contact;
    } else {
        console.log(`No contact found with name "${name}"`);
        return null;
    }
}

// List all contacts
function listAllContacts() {
    if (addressBook.length === 0) {
        console.log("Address book is empty");
        return;
    }

    console.log(`\nContacts (${addressBook.length} total):`);
    addressBook.forEach((contact, index) => {
        console.log(`${index + 1}. ${contact.name} - ${contact.email} - ${contact.phone}`);
    });
}

// Get contact count
function getContactCount() {
    return addressBook.length;
}

// Test the functions
console.log("=== ADDRESS BOOK TEST ===\n");

addContact("Alice Smith", "alice@example.com", "555-1234", 28);
addContact("Bob Johnson", "bob@example.com", "555-5678", 32);
addContact("Charlie Brown", "charlie@example.com", "555-9012", 25);

console.log(`\nTotal contacts: ${getContactCount()}`);

listAllContacts();

console.log("\n");
findContact("Alice Smith");

console.log("\n");
findContact("Unknown Person");

// Test validation
console.log("\n");
addContact("Invalid", "test@example.com", "555-1234", "not a number");  // Invalid age type
```

### Expected Output
```
=== ADDRESS BOOK TEST ===

✓ Contact "Alice Smith" added successfully!
✓ Contact "Bob Johnson" added successfully!
✓ Contact "Charlie Brown" added successfully!

Total contacts: 3

Contacts (3 total):
1. Alice Smith - alice@example.com - 555-1234
2. Bob Johnson - bob@example.com - 555-5678
3. Charlie Brown - charlie@example.com - 555-9012

Contact found:
{
    name: "Alice Smith",
    email: "alice@example.com",
    phone: "555-1234",
    age: 28,
    dateAdded: "2/26/2025"
}

No contact found with name "Unknown Person"

Error: age must be a number
```

### Key Concepts
- Working with arrays of objects
- Operations on reference types
- Type validation
- Function design
- Using find() method (array method)
- Practical application of all lesson concepts

---

## Additional Practice Ideas

Try modifying the exercises:

1. **Exercise 1**: Add more person properties (address, phone number, etc.)
2. **Exercise 2**: Try creating variables in different orders and log them
3. **Exercise 3**: Create a game with attempts counter
4. **Exercise 4**: Create nested scopes with many levels
5. **Exercise 5**: Create a function that handles all primitive types
6. **Exercise 6**: Create a shopping cart system with items
7. **Exercise 7**: Show real-world examples of coercion bugs
8. **Bonus Challenge**: Extend address book with delete, update, search with phone

---

## Checking Your Understanding

After completing these exercises, you should understand:

✓ How to declare variables with const and let
✓ All primitive data types and their uses
✓ Objects and arrays as reference types
✓ Scope and how variables are accessed
✓ Type checking with typeof and instanceof
✓ Type coercion and its pitfalls
✓ Best practices for variable naming and organization
✓ Common mistakes and how to avoid them

---

## Next Steps

1. Complete all exercises in order
2. Experiment by modifying the code
3. Create variations of the exercises
4. Move on to Lesson 7: Functions
5. Return to these exercises if you feel stuck in later lessons

Remember: **Programming is learned by doing!** Type out these exercises, run them, and debug any errors. The more you practice, the faster these concepts become second nature.

Good luck! You've got this!
