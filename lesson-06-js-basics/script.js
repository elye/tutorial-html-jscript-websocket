// ==================================================================================
// LESSON 6: JAVASCRIPT BASICS & VARIABLES
// A comprehensive demonstration of JavaScript fundamentals for beginners
//
// This script demonstrates:
// - All primitive data types (string, number, boolean, null, undefined, Symbol, BigInt)
// - Reference types (objects and arrays)
// - Variable declarations (const, let, var)
// - Scope concepts (global, function, block)
// - Type checking and the typeof operator
// - Hoisting behavior
// - Best practices for writing JavaScript
//
// All output appears in the browser console. Open DevTools to see:
// - Windows/Linux: Press F12 or Ctrl+Shift+I
// - Mac: Press Cmd+Option+I or Cmd+Shift+C
// ==================================================================================


// ==================================================================================
// PART 1: INTRODUCTION AND SETUP
// ==================================================================================

console.log("===============================================================");
console.log("LESSON 6: JAVASCRIPT BASICS & VARIABLES");
console.log("===============================================================");
console.log("Welcome! This lesson teaches you the foundation of JavaScript.");
console.log("All output appears in this console. Read carefully!");
console.log("");


// ==================================================================================
// PART 2: PRIMITIVE DATA TYPES
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 2: PRIMITIVE DATA TYPES");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("Primitive data types are the basic building blocks of JavaScript.");
console.log("There are 7 primitive types: string, number, boolean, null,");
console.log("undefined, Symbol, and BigInt.");
console.log("");
console.log("Key feature: Each primitive value is stored directly in memory.");
console.log("When you copy a primitive, you copy the actual value, not a reference.");
console.log("");

// ==================================================================================
// 2.1: STRING TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.1: STRING TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Strings are text values enclosed in quotes (single, double, or backticks)
const greeting = "Hello, World!";
console.log("String example:", greeting);
console.log("Type of greeting:", typeof greeting);

// Another string example with single quotes
const name = 'Alice';
console.log("Another string:", name);

// Template literals (backticks) allow insertions with ${} syntax
const age = 25;
const message = `${name} is ${age} years old.`;
console.log("Template literal:", message);
console.log("Why template literals? - They allow you to embed variables easily");

// String concatenation (combining strings)
const firstName = "John";
const lastName = "Doe";
const fullName = firstName + " " + lastName;
console.log("Concatenated string:", fullName);

// Empty string
const empty = "";
console.log("Empty string:", empty, "Type:", typeof empty);

// String with numbers (still a string!)
const numberAsString = "42";
console.log("Number as string:", numberAsString, "Type:", typeof numberAsString);
console.log("Why this matters: '42' is different from 42");

console.log("");

// ==================================================================================
// 2.2: NUMBER TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.2: NUMBER TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Numbers can be integers or decimals
const integer = 42;
console.log("Integer:", integer, "Type:", typeof integer);

const decimal = 3.14;
console.log("Decimal:", decimal, "Type:", typeof decimal);

// JavaScript has special number values
const infinity = Infinity;
console.log("Infinity:", infinity);

const negativeInfinity = -Infinity;
console.log("Negative Infinity:", negativeInfinity);

// NaN means "Not a Number" but it has type "number" (quirky!)
const notANumber = NaN;
console.log("NaN:", notANumber, "Type:", typeof notANumber);
console.log("Example of NaN:", "Hello" * 2, "- can't multiply text");

// Basic arithmetic operations
const a = 10;
const b = 3;
console.log("Addition (10 + 3):", a + b);
console.log("Subtraction (10 - 3):", a - b);
console.log("Multiplication (10 * 3):", a * b);
console.log("Division (10 / 3):", a / b);
console.log("Modulus/Remainder (10 % 3):", a % b);
console.log("Exponentiation (10 ** 2):", a ** 2);

console.log("");

// ==================================================================================
// 2.3: BOOLEAN TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.3: BOOLEAN TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Booleans have only two values: true or false
const isActive = true;
console.log("Boolean (true):", isActive, "Type:", typeof isActive);

const isCompleted = false;
console.log("Boolean (false):", isCompleted, "Type:", typeof isCompleted);

// Booleans are used in conditionals and logic
const temperature = 25;
const isCold = temperature < 15;
console.log("Is temperature below 15?", isCold);

// Logical operators with booleans
const condition1 = true;
const condition2 = false;
console.log("condition1 AND condition2:", condition1 && condition2);
console.log("condition1 OR condition2:", condition1 || condition2);
console.log("NOT condition1:", !condition1);

console.log("");

// ==================================================================================
// 2.4: NULL TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.4: NULL TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// null represents "no value" intentionally
const noValue = null;
console.log("null value:", noValue, "Type:", typeof noValue);
console.log("typeof null is 'object' - this is a famous JavaScript bug!");

// null is typically used when a value is intentionally empty
let userInput = null; // user hasn't entered anything yet
console.log("User input before they respond:", userInput);

// Check if something is null
console.log("Is noValue === null?", noValue === null);

console.log("");

// ==================================================================================
// 2.5: UNDEFINED TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.5: UNDEFINED TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// undefined is assigned automatically when a variable is declared but not initialized
let notInitialized;
console.log("Variable declared but not initialized:", notInitialized, "Type:", typeof notInitialized);

// undefined is also what functions return if they don't explicitly return something
function noReturn() {
    // This function doesn't return anything
}
const result = noReturn();
console.log("Result of function with no return:", result, "Type:", typeof result);

// Difference between null and undefined
const valueNull = null;      // intentionally empty
let valueUndefined;          // declared but not set
console.log("null was set intentionally, undefined is automatic");
console.log("valueNull:", valueNull);
console.log("valueUndefined:", valueUndefined);

console.log("");

// ==================================================================================
// 2.6: SYMBOL TYPE (BRIEF)
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.6: SYMBOL TYPE (Advanced - Briefly Introduced)");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Symbols are unique identifiers, advanced feature
const symbol1 = Symbol("id");
console.log("Symbol created:", symbol1);
console.log("Type:", typeof symbol1);

// Each symbol is unique even if created with same description
const symbol2 = Symbol("id");
console.log("symbol1 === symbol2?", symbol1 === symbol2);
console.log("Even with same description, symbols are unique");
console.log("You won't use Symbols often as a beginner. Skip this until later!");

console.log("");

// ==================================================================================
// 2.7: BIGINT TYPE (BRIEF)
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("2.7: BIGINT TYPE (Advanced - Briefly Introduced)");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// BigInt is for handling very large numbers beyond Number limits
const largeNumber = 12345678901234567890n;  // Note the 'n' at the end!
console.log("BigInt:", largeNumber);
console.log("Type:", typeof largeNumber);

// Regular numbers can't handle this precision
const regularNumber = 12345678901234567890;
console.log("Same number as regular Number:", regularNumber);
console.log("Notice it's different - precision is lost!");
console.log("Like Symbols, you won't use BigInt often as a beginner. Skip until later!");

console.log("");


// ==================================================================================
// PART 3: REFERENCE TYPES
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 3: REFERENCE TYPES");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("Reference types include objects and arrays.");
console.log("Unlike primitives, reference types are stored as references");
console.log("to their location in memory, not the value itself.");
console.log("");

// ==================================================================================
// 3.1: ARRAY TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("3.1: ARRAY TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Arrays are ordered collections of values
const colors = ["red", "green", "blue"];
console.log("Array of colors:", colors);
console.log("Type of array:", typeof colors);  // typeof returns "object" for arrays

// Arrays can contain any type of value
const mixed = [1, "hello", true, null, undefined];
console.log("Array with mixed types:", mixed);

// Access array elements by index (starting from 0)
console.log("First element (index 0):", colors[0]);
console.log("Second element (index 1):", colors[1]);
console.log("Third element (index 2):", colors[2]);

// Array length property
const fruits = ["apple", "banana", "orange"];
console.log("Fruits:", fruits);
console.log("Number of fruits:", fruits.length);

// Arrays are mutable (can be changed) even when declared with const
const numbers = [1, 2, 3];
numbers[0] = 99;  // Changing element 0 to 99
console.log("Changed first element to 99:", numbers);
console.log("This is allowed with const because we're not reassigning the variable");

// Adding elements to an array
const animals = ["cat", "dog"];
animals.push("bird");  // push adds to the end
console.log("After adding 'bird':", animals);

console.log("");

// ==================================================================================
// 3.2: OBJECT TYPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("3.2: OBJECT TYPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Objects are collections of key-value pairs
const person = {
    name: "Alice",
    age: 30,
    isStudent: false
};
console.log("Simple object:", person);
console.log("Type of object:", typeof person);

// Access object properties with dot notation
console.log("Person's name:", person.name);
console.log("Person's age:", person.age);

// Access object properties with bracket notation
console.log("Using bracket notation:", person["name"]);

// Objects can contain any type of value
const user = {
    name: "Bob",
    age: 25,
    hobbies: ["reading", "gaming"],
    address: {
        city: "New York",
        zip: "10001"
    }
};
console.log("Complex object:", user);
console.log("User's name:", user.name);
console.log("User's first hobby:", user.hobbies[0]);
console.log("User's city:", user.address.city);

// Objects are mutable even with const
const book = { title: "JavaScript 101", pages: 300 };
book.pages = 400;  // We can change properties
console.log("After changing pages:", book);

// Adding new properties
book.author = "Jane Smith";
console.log("After adding author:", book);

console.log("");


// ==================================================================================
// PART 4: VARIABLE DECLARATIONS (const, let, var)
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 4: VARIABLE DECLARATIONS (const, let, var)");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("Variables hold values. You declare them with const, let, or var.");
console.log("Each has different behaviors. Choose wisely!");
console.log("");

// ==================================================================================
// 4.1: CONST - THE PREFERRED CHOICE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("4.1: CONST - THE PREFERRED CHOICE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("USE const BY DEFAULT for all your variables.");
console.log("");

// const cannot be reassigned
const MAX_USERS = 100;
console.log("const MAX_USERS = 100;  →", MAX_USERS);

// This would cause an error (commented out so code runs):
// MAX_USERS = 200;  // Error: Assignment to constant variable

console.log("Trying to reassign const causes an error (hence it's 'constant')");
console.log("");

// const for objects and arrays
const settings = {
    theme: "dark",
    fontSize: 14
};
console.log("const object:", settings);

// You CAN change properties of a const object
settings.theme = "light";
console.log("After changing theme property:", settings);
console.log("This works because we're changing the property, not reassigning the variable");

// const for arrays
const languages = ["JavaScript", "Python"];
languages.push("Java");
console.log("Array after push:", languages);
console.log("Again, we're modifying the array, not reassigning the variable");

console.log("RULE: Use const unless you need to reassign the variable");
console.log("");

// ==================================================================================
// 4.2: LET - USE WHEN YOU NEED TO REASSIGN
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("4.2: LET - USE WHEN YOU NEED TO REASSIGN");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("Use let when you need to change a variable's value later");
console.log("");

// let CAN be reassigned
let counter = 0;
console.log("let counter = 0;  →", counter);

counter = 1;
console.log("counter = 1;  →", counter);

counter = 2;
console.log("counter = 2;  →", counter);

console.log("let allows reassignment, unlike const");
console.log("");

// Real-world example: loop variable
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum = sum + i;
}
console.log("Sum of 1+2+3+4+5 =", sum);
console.log("We used let for sum because we reassigned it in the loop");

console.log("");

// ==================================================================================
// 4.3: VAR - AVOID THIS IN MODERN JAVASCRIPT
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("4.3: VAR - AVOID THIS IN MODERN JAVASCRIPT");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("var is the OLD way to declare variables. DON'T use it in new code.");
console.log("We show it here so you understand what to avoid.");
console.log("");

// var can be reassigned
var oldStyle = "I'm using var";
console.log("var oldStyle = \"I'm using var\";  →", oldStyle);

oldStyle = "I reassigned it";
console.log("After reassignment:", oldStyle);

console.log("");
console.log("Problems with var:");
console.log("1. var has function scope, not block scope (unlike let/const)");
console.log("2. var declarations are 'hoisted' to the top (hoisting explanation coming)");
console.log("3. var can be redeclared, which can cause confusing bugs");
console.log("");
console.log("RULE: Never use var. Use const and let instead.");

console.log("");

// ==================================================================================
// PART 5: SCOPE
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 5: SCOPE");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("Scope determines where a variable is accessible.");
console.log("JavaScript has global scope, function scope, and block scope.");
console.log("");

// ==================================================================================
// 5.1: GLOBAL SCOPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("5.1: GLOBAL SCOPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Variables declared outside functions/blocks have global scope
const globalVariable = "I'm global";
console.log("globalVariable:", globalVariable);

// This variable is accessible everywhere in the script
function showGlobal() {
    console.log("From inside a function, globalVariable =", globalVariable);
}
showGlobal();

console.log("");

// ==================================================================================
// 5.2: FUNCTION SCOPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("5.2: FUNCTION SCOPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("Variables declared INSIDE a function have function scope.");
console.log("They are only accessible within that function.");
console.log("");

function exampleFunction() {
    const localVariable = "I'm local to this function";
    console.log("Inside the function:", localVariable);
    return localVariable;
}

exampleFunction();
console.log("We can use the returned value outside the function");

// This would cause an error if uncommented:
// console.log(localVariable);  // ReferenceError: localVariable is not defined

console.log("localVariable is not accessible outside the function");

console.log("");

// ==================================================================================
// 5.3: BLOCK SCOPE
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("5.3: BLOCK SCOPE");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("Variables declared with let/const have block scope.");
console.log("Blocks are created by: if/else, loops, and curly braces {}");
console.log("");

// Demonstration with if statement
const age = 20;

if (age >= 18) {
    const canVote = true;  // Block scoped to the if block
    console.log("Inside if block, canVote =", canVote);
}

// This would cause an error:
// console.log(canVote);  // ReferenceError: canVote is not defined

console.log("canVote is only accessible inside the if block");
console.log("");

// Demonstration with loops
console.log("Example with a loop:");
for (let i = 0; i < 3; i++) {
    console.log("Inside loop, i =", i);
}

// This would cause an error:
// console.log(i);  // ReferenceError: i is not defined

console.log("The variable i is only accessible inside the loop");
console.log("");

// Demonstrating let vs var in loops (the problem with var)
console.log("Important: var does NOT have block scope!");
console.log("This is one reason to avoid var");

var varInLoop;
for (var varInLoop = 0; varInLoop < 3; varInLoop++) {
    // varInLoop is not block scoped
}
console.log("After loop, varInLoop (declared with var) =", varInLoop);
console.log("With var, the variable leaks out of the loop scope!");

console.log("");

// ==================================================================================
// PART 6: HOISTING
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 6: HOISTING");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("Hoisting is when JavaScript moves declarations to the top");
console.log("of their scope BEFORE code executes. Behavior differs by type.");
console.log("");

// ==================================================================================
// 6.1: HOISTING WITH const AND let
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("6.1: HOISTING WITH const AND let");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("const and let are hoisted but not initialized.");
console.log("This creates a 'Temporal Dead Zone' (TDZ).");
console.log("You cannot use them before they're declared.");
console.log("");

// This code demonstrates TDZ:
// Uncomment to see the error:
// console.log(tempVariable);  // ReferenceError: Cannot access 'tempVariable' before initialization
// const tempVariable = "value";

console.log("If you try to use a const/let before declaration, you get an error");
console.log("");

// ==================================================================================
// 6.2: HOISTING WITH var
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("6.2: HOISTING WITH var (The Problem!)");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("var is hoisted AND initialized to undefined!");
console.log("This can cause confusing bugs.");
console.log("");

// This demonstrates var hoisting
// JavaScript interprets the code like this:
// var oldVar;  /* hoisted to top, set to undefined */
// console.log(oldVar);  /* prints undefined instead of error! */
// oldVar = "now it has a value";

// For safety, we won't actually demonstrate this quirk
console.log("If var is hoisted, it's initialized to undefined");
console.log("This confusing behavior is another reason to avoid var!");

console.log("");

// ==================================================================================
// PART 7: TYPE CHECKING
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 7: TYPE CHECKING");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("Use typeof to find out what type a value is.");
console.log("Use instanceof to check if an object is an instance of a type.");
console.log("");

// ==================================================================================
// 7.1: THE typeof OPERATOR
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("7.1: THE typeof OPERATOR");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("typeof 'hello':", typeof "hello");
console.log("typeof 42:", typeof 42);
console.log("typeof true:", typeof true);
console.log("typeof undefined:", typeof undefined);
console.log("typeof null:", typeof null, "(quirk: null is 'object')");
console.log("typeof Symbol():", typeof Symbol());
console.log("typeof 123n:", typeof 123n);
console.log("typeof []:", typeof [], "(quirk: array is 'object')");
console.log("typeof {}:", typeof {});
console.log("typeof function(){}:", typeof function(){});

console.log("");
console.log("Notice: typeof null returns 'object' - this is a JavaScript bug!");
console.log("Notice: typeof array returns 'object' - use instanceof for arrays");

console.log("");

// ==================================================================================
// 7.2: THE instanceof OPERATOR
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("7.2: THE instanceof OPERATOR");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

console.log("[] instanceof Array:", [] instanceof Array);
console.log("{} instanceof Object:", {} instanceof Object);
console.log("[] instanceof Object:", [] instanceof Object);  // Arrays are Objects too!

console.log("");
console.log("Use instanceof to check if something is specifically an array");
console.log("This is more reliable than typeof for reference types");

console.log("");

// ==================================================================================
// 7.3: PRACTICAL TYPE CHECKING
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("7.3: PRACTICAL TYPE CHECKING");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

function checkType(value) {
    if (typeof value === "string") {
        console.log("'" + value + "' is a string");
    } else if (typeof value === "number") {
        console.log(value + " is a number");
    } else if (typeof value === "boolean") {
        console.log(value + " is a boolean");
    } else if (value === null) {
        console.log("null is null (special case!)");
    } else if (typeof value === "object") {
        if (Array.isArray(value)) {
            console.log(value + " is an array");
        } else {
            console.log(value + " is an object");
        }
    } else {
        console.log("Unknown type");
    }
}

checkType("hello");
checkType(42);
checkType(true);
checkType(null);
checkType([1, 2, 3]);
checkType({name: "John"});

console.log("");


// ==================================================================================
// PART 8: OPERATIONS WITH DIFFERENT TYPES
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 8: OPERATIONS WITH DIFFERENT TYPES");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

// ==================================================================================
// 8.1: STRING OPERATIONS
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("8.1: STRING OPERATIONS");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

// Concatenation
const str1 = "Hello";
const str2 = "World";
console.log("Concatenation:", str1 + " " + str2);

// Template literals
const who = "Developer";
console.log("Template literal:", `Welcome, ${who}!`);

// String length
const text = "JavaScript";
console.log("Length of 'JavaScript':", text.length);

// Access characters
console.log("First character:", text[0]);
console.log("Last character:", text[text.length - 1]);

console.log("");

// ==================================================================================
// 8.2: NUMBER OPERATIONS
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("8.2: NUMBER OPERATIONS");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

const num1 = 15;
const num2 = 4;

console.log(num1 + " + " + num2 + " =", num1 + num2);
console.log(num1 + " - " + num2 + " =", num1 - num2);
console.log(num1 + " * " + num2 + " =", num1 * num2);
console.log(num1 + " / " + num2 + " =", num1 / num2);
console.log(num1 + " % " + num2 + " =", num1 % num2);
console.log(num1 + " ** " + num2 + " =", num1 ** num2);

console.log("");

// ==================================================================================
// 8.3: BOOLEAN OPERATIONS (LOGICAL OPERATORS)
// ==================================================================================

console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");
console.log("8.3: BOOLEAN OPERATIONS (LOGICAL OPERATORS)");
console.log("- - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -");

const bool1 = true;
const bool2 = false;

console.log("true AND false:", bool1 && bool2);
console.log("true OR false:", bool1 || bool2);
console.log("NOT true:", !bool1);

// Practical example
const isLoggedIn = true;
const hasPermission = false;

console.log("Can access? (logged in AND has permission):", isLoggedIn && hasPermission);
console.log("Can try? (logged in OR has permission):", isLoggedIn || hasPermission);

console.log("");


// ==================================================================================
// PART 9: SUMMARY AND KEY TAKEAWAYS
// ==================================================================================

console.log("═══════════════════════════════════════════════════════════════");
console.log("PART 9: SUMMARY AND KEY TAKEAWAYS");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");

console.log("KEY POINTS TO REMEMBER:");
console.log("");
console.log("1. DATA TYPES");
console.log("   - Primitives: string, number, boolean, null, undefined");
console.log("   - References: objects, arrays");
console.log("");

console.log("2. VARIABLE DECLARATION");
console.log("   - Use const by default");
console.log("   - Use let when you need to reassign");
console.log("   - Never use var");
console.log("");

console.log("3. SCOPE");
console.log("   - Global scope: accessible everywhere");
console.log("   - Function scope: only inside the function");
console.log("   - Block scope: only inside {}, if/else, loops (with const/let)");
console.log("");

console.log("4. TYPE CHECKING");
console.log("   - Use typeof for primitives and basic type checking");
console.log("   - Use instanceof for checking object types");
console.log("   - Use Array.isArray() to check for arrays");
console.log("");

console.log("5. BEST PRACTICES");
console.log("   - Always declare variables with const or let");
console.log("   - Give variables clear, descriptive names");
console.log("   - Use console.log() to check your values and types");
console.log("   - Understand scope to avoid variable conflicts");
console.log("");

console.log("═══════════════════════════════════════════════════════════════");
console.log("CONGRATULATIONS!");
console.log("You've completed the JavaScript Basics & Variables lesson!");
console.log("═══════════════════════════════════════════════════════════════");
console.log("");
console.log("NEXT STEPS:");
console.log("1. Read the README.md for a summary");
console.log("2. Study the LEARNING_GUIDE.md for deeper explanations");
console.log("3. Complete the exercises in EXERCISE.md");
console.log("4. Move on to Lesson 7: Functions");
console.log("");
console.log("Keep learning! JavaScript mastery comes with practice!");
