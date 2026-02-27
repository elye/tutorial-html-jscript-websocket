/*
================================================================================
LESSON 7: FUNCTIONS, SCOPE & CLOSURES
A comprehensive guide to understanding JavaScript's most powerful concepts
================================================================================

This script demonstrates:
1. Function declaration, expression, and arrow functions
2. Parameters, arguments, and return values
3. Default parameters and rest parameters
4. Function scope and the scope chain
5. Lexical scoping and closures (THE MOST IMPORTANT CONCEPT)
6. The 'this' keyword and context binding
7. Callback functions and higher-order functions
8. IIFE (Immediately Invoked Function Expression)
9. Named function expressions
10. Advanced closure patterns

CRITICAL CONCEPT: CLOSURES
A closure is a function that has access to variables from another function's scope.
This happens because:
- Functions in JavaScript form closures around the data they need
- When a function is created, it maintains a reference to its scope (lexical environment)
- Even after the outer function finishes executing, the inner function remembers those variables
- This allows for data privacy, function factories, and many advanced patterns

The closure is created when the function is DEFINED, not when it is CALLED.
================================================================================
*/

// ============================================================================
// PART 1: FUNCTION SYNTAX BASICS
// ============================================================================

console.log("\n=== PART 1: FUNCTION SYNTAX ===\n");

// 1.1 Function Declaration
// Function declarations are hoisted to the top of their scope
function greetDeclaration(name) {
    return `Hello, ${name}! (declared)`;
}

console.log("1. Function Declaration:");
console.log(greetDeclaration("Alice"));
// Output: Hello, Alice! (declared)

// 1.2 Function Expression
// Function expressions are NOT hoisted - they're created when the line executes
const greetExpression = function(name) {
    return `Hello, ${name}! (expressed)`;
};

console.log("\n2. Function Expression:");
console.log(greetExpression("Bob"));
// Output: Hello, Bob! (expressed)

// 1.3 Arrow Functions
// Arrow functions are more concise and have different 'this' binding
const greetArrow = (name) => {
    return `Hello, ${name}! (arrow)`;
};

console.log("\n3. Arrow Function:");
console.log(greetArrow("Charlie"));
// Output: Hello, Charlie! (arrow)

// 1.4 Concise Arrow Function (implicit return)
const add = (a, b) => a + b;

console.log("\n4. Concise Arrow Function:");
console.log(`2 + 3 = ${add(2, 3)}`);
// Output: 2 + 3 = 5

// 1.5 Named Function Expression
// A function expression can have a name, useful for recursion
const factorial = function fact(n) {
    // 'fact' is only available inside this function
    if (n <= 1) return 1;
    return n * fact(n - 1);
};

console.log("\n5. Named Function Expression:");
console.log(`5! = ${factorial(5)}`);
// Output: 5! = 120


// ============================================================================
// PART 2: PARAMETERS AND ARGUMENTS
// ============================================================================

console.log("\n\n=== PART 2: PARAMETERS & ARGUMENTS ===\n");

// 2.1 Basic Parameters
function multiply(a, b) {
    return a * b;
}

console.log("1. Basic Parameters:");
console.log(`multiply(4, 5) = ${multiply(4, 5)}`);
// Output: multiply(4, 5) = 20

// 2.2 Default Parameters
// If an argument isn't provided, use the default value
function greetWithDefault(name = "Guest", greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log("\n2. Default Parameters:");
console.log(greetWithDefault("David"));           // Uses custom name, default greeting
console.log(greetWithDefault());                  // Uses both defaults
// Output: Hello, David! | Hello, Guest!

// 2.3 Rest Parameters (Variadic Functions)
// Collect all remaining arguments into an array
function sumAll(...numbers) {
    // 'numbers' is now an array containing all arguments
    let sum = 0;
    for (let num of numbers) {
        sum += num;
    }
    return sum;
}

console.log("\n3. Rest Parameters:");
console.log(`sumAll(1, 2, 3, 4, 5) = ${sumAll(1, 2, 3, 4, 5)}`);
console.log(`sumAll(10, 20) = ${sumAll(10, 20)}`);
// Output: sumAll(1, 2, 3, 4, 5) = 15 | sumAll(10, 20) = 30

// 2.4 Arguments Object (older way, less preferred)
function oldStyleSum() {
    // 'arguments' is available in all functions
    console.log("   Arguments object:", arguments);
    let sum = 0;
    for (let i = 0; i < arguments.length; i++) {
        sum += arguments[i];
    }
    return sum;
}

console.log("\n4. Arguments Object (legacy):");
console.log(`oldStyleSum(5, 10, 15) = ${oldStyleSum(5, 10, 15)}`);
// Note: arguments object won't work with arrow functions

// 2.5 Destructuring Parameters
function printPerson({name, age, city}) {
    return `${name} is ${age} and lives in ${city}`;
}

console.log("\n5. Destructuring Parameters:");
const person = {name: "Emma", age: 28, city: "Seattle"};
console.log(printPerson(person));
// Output: Emma is 28 and lives in Seattle


// ============================================================================
// PART 3: RETURN VALUES
// ============================================================================

console.log("\n\n=== PART 3: RETURN VALUES ===\n");

// 3.1 Functions must explicitly return a value
function createGreeting(name) {
    // Without return, the function returns 'undefined'
    console.log("   Creating greeting for:", name);
    return `Welcome, ${name}!`;
}

console.log("1. Explicit Return:");
const greeting = createGreeting("Frank");
console.log(greeting);
// Output: Creating greeting for: Frank | Welcome, Frank!

// 3.2 Functions can return different types
function getRandom(type) {
    if (type === "number") return Math.random();
    if (type === "string") return "random";
    if (type === "array") return [1, 2, 3];
    if (type === "object") return {x: 1};
    // If nothing matches, returns undefined
}

console.log("\n2. Different Return Types:");
console.log("number:", getRandom("number"));
console.log("string:", getRandom("string"));
console.log("array:", getRandom("array"));
console.log("object:", getRandom("object"));

// 3.3 Early Returns (guard clauses)
function processUser(user) {
    // Return early if user doesn't exist - common pattern
    if (!user) {
        console.log("   User not found!");
        return null;
    }

    if (!user.isActive) {
        console.log("   User is not active!");
        return null;
    }

    console.log("   Processing user:", user.name);
    return {processed: true, username: user.name};
}

console.log("\n3. Early Returns (Guard Clauses):");
console.log(processUser(null));
console.log(processUser({name: "Grace", isActive: false}));
console.log(processUser({name: "Henry", isActive: true}));


// ============================================================================
// PART 4: FUNCTION SCOPE (FUNDAMENTAL)
// ============================================================================

console.log("\n\n=== PART 4: FUNCTION SCOPE ===\n");

let globalVar = "I am global";

function demonstrateScope() {
    let functionScopeVar = "I am in function scope";

    if (true) {
        let blockScopeVar = "I am in block scope";
        console.log("   Inside if block:");
        console.log("   - blockScopeVar:", blockScopeVar);      // ✓ Accessible
        console.log("   - functionScopeVar:", functionScopeVar); // ✓ Accessible
        console.log("   - globalVar:", globalVar);               // ✓ Accessible
    }

    // blockScopeVar is NOT accessible here
    console.log("\n   After if block:");
    console.log("   - functionScopeVar:", functionScopeVar);    // ✓ Accessible
    console.log("   - globalVar:", globalVar);                  // ✓ Accessible
    // console.log("   - blockScopeVar:", blockScopeVar);       // ✗ ReferenceError!
}

console.log("1. Demonstrating Scope Levels:");
demonstrateScope();

// Scope is LEXICAL - determined by where variables are WRITTEN, not where functions are called
let x = "global x";

function outer() {
    let x = "outer x";

    function inner() {
        let x = "inner x";
        console.log("\n2. Lexical Scope - Variable Shadowing:");
        console.log("   From inner():", x);  // "inner x" - closest scope wins
    }

    inner();
    console.log("   From outer():", x);     // "outer x"
}

outer();
console.log("   From global:", x);          // "global x"


// ============================================================================
// PART 5: THE SCOPE CHAIN (Lexical Scope) - CLOSURE FOUNDATION
// ============================================================================

console.log("\n\n=== PART 5: SCOPE CHAIN & LEXICAL SCOPE ===\n");

/*
SCOPE CHAIN EXPLANATION:
When JavaScript looks for a variable, it searches in this order:
1. Current scope (local variables)
2. Enclosing function scope(s) - working outward
3. Global scope
4. If not found anywhere - ReferenceError

This chain is determined WHEN THE FUNCTION IS DEFINED (lexical), not when called.
This is the foundation for closures!
*/

let scopeChainGlobal = "global";

console.log("1. Scope Chain Visualization:");

function scope1() {
    let scope1Var = "in scope1";

    function scope2() {
        let scope2Var = "in scope2";

        function scope3() {
            let scope3Var = "in scope3";

            console.log("   From scope3:");
            console.log("   - scope3Var:", scope3Var);         // Own scope
            console.log("   - scope2Var:", scope2Var);         // Enclosing scope
            console.log("   - scope1Var:", scope1Var);         // Enclosing scope
            console.log("   - scopeChainGlobal:", scopeChainGlobal); // Global scope

            // The chain: scope3 -> scope2 -> scope1 -> global
        }

        scope3();
    }

    scope2();
}

scope1();


// ============================================================================
// PART 6: CLOSURES - THE MOST IMPORTANT CONCEPT
// ============================================================================

console.log("\n\n=== PART 6: CLOSURES (THE MOST IMPORTANT CONCEPT) ===\n");

/*
WHAT IS A CLOSURE?

A closure is a function that:
1. Is defined inside another function
2. Has access to variables from its outer function
3. Continues to have access to those variables even after the outer function returns

HOW ARE CLOSURES CREATED?

Every function creates a closure. The closure is the combination of:
- The function itself
- Its lexical environment (the variables it has access to)

WHY ARE CLOSURES IMPORTANT?

1. Data Privacy - Create truly private variables in JavaScript
2. Function Factories - Create specialized functions with preset values
3. Callbacks - Functions remember the context they were defined in
4. Module Pattern - Encapsulate code and expose only what's needed
5. Memoization - Remember previous calculations
6. High-Order Functions - Functions that work with other functions

THE KEY INSIGHT:

When a function is created, it "remembers" all the variables in its scope at that moment.
Even after the outer function finishes executing, the inner function can still access those variables.
This is a closure!
*/

// 6.1 THE BASIC CLOSURE: Counter
// This is THE fundamental closure pattern - study this carefully!

console.log("1. Basic Closure - Counter Pattern:\n");

function createCounter() {
    // This variable is NOT accessible from outside this function
    // It's PRIVATE to this function
    let count = 0;

    console.log("   createCounter() called - initializing count = 0");

    // Return a function that "closes over" the count variable
    // This returned function is a CLOSURE
    return function() {
        count++;  // The inner function has access to count
        console.log("   Incrementing... count is now:", count);
        return count;
    };
}

// Call createCounter() - this returns the inner function
const counter = createCounter();
// The variable 'count' still exists inside counter's closure!

console.log("\n   Calling counter three times:");
counter();  // 1
counter();  // 2
counter();  // 3

// 6.2 MULTIPLE CLOSURES FROM ONE FACTORY

console.log("\n\n2. Multiple Independent Closures:\n");

const counter1 = createCounter();
const counter2 = createCounter();

console.log("   counter1:");
counter1();
counter1();

console.log("\n   counter2 (independent):");
counter2();

// Each closure has its own 'count' variable - they don't interfere with each other!

// 6.3 CLOSURE WITH DATA PRIVACY - Bank Account Pattern

console.log("\n\n3. Closure - Data Privacy Pattern (Bank Account):\n");

function createBankAccount(initialBalance) {
    // PRIVATE variable - cannot be accessed from outside
    let balance = initialBalance;

    console.log(`   Account created with balance: $${balance}`);

    // Return an object with methods that are closures
    // All methods share access to the same 'balance' variable
    return {
        deposit: function(amount) {
            balance += amount;
            console.log(`   Deposited $${amount}. New balance: $${balance}`);
            return balance;
        },

        withdraw: function(amount) {
            if (amount > balance) {
                console.log(`   Cannot withdraw $${amount} - insufficient funds!`);
                return balance;
            }
            balance -= amount;
            console.log(`   Withdrew $${amount}. New balance: $${balance}`);
            return balance;
        },

        getBalance: function() {
            return balance;
        }
    };
}

const myAccount = createBankAccount(1000);
myAccount.deposit(500);
myAccount.withdraw(200);
console.log(`   Final balance: $${myAccount.getBalance()}`);

// Try to access balance directly - it's private!
console.log("   Can we access balance directly?", myAccount.balance); // undefined!

// This is true encapsulation - a hallmark of good software design

// 6.4 CLOSURE FACTORY PATTERN

console.log("\n\n4. Closure - Function Factory Pattern:\n");

function makeMultiplier(multiplier) {
    // This function creates and returns another function
    // The returned function is a closure that remembers 'multiplier'
    return function(number) {
        console.log(`   ${number} * ${multiplier} = ${number * multiplier}`);
        return number * multiplier;
    };
}

const double = makeMultiplier(2);
const triple = makeMultiplier(3);
const quadruple = makeMultiplier(4);

console.log("   double(5):");
double(5);
console.log("   triple(5):");
triple(5);
console.log("   quadruple(5):");
quadruple(5);

// Each closure remembers its own 'multiplier' value

// 6.5 CLOSURE WITH CLOSURES (Nested Closures)

console.log("\n\n5. Nested Closures:\n");

function makeAdder(x) {
    // This returns a closure that remembers 'x'
    return function(y) {
        // This returns another closure that remembers both 'x' and 'y'
        return function(z) {
            const result = x + y + z;
            console.log(`   ${x} + ${y} + ${z} = ${result}`);
            return result;
        };
    };
}

const add1 = makeAdder(1);
const add1And2 = add1(2);
const result = add1And2(3);

// Or all at once:
makeAdder(10)(20)(30);  // 60

// 6.6 PRACTICAL CLOSURE EXAMPLE: Event Handler with Private State

console.log("\n\n6. Practical Closure - Event Handler Factory:\n");

function createClickCounter(label) {
    let clicks = 0;

    return function() {
        clicks++;
        console.log(`   [${label}] Button clicked ${clicks} time(s)`);
        return clicks;
    };
}

const button1Handler = createClickCounter("Button 1");
const button2Handler = createClickCounter("Button 2");

// Simulating button clicks:
console.log("   Simulating clicks...");
button1Handler();
button1Handler();
button1Handler();
console.log();
button2Handler();
button2Handler();
console.log();
button1Handler();  // Button 1 has its own count


// ============================================================================
// PART 7: THE 'THIS' KEYWORD
// ============================================================================

console.log("\n\n=== PART 7: THE 'THIS' KEYWORD ===\n");

/*
'this' is a special keyword that refers to the OBJECT that the function is called on.
The value of 'this' is determined by HOW the function is called, not WHERE it's defined.

Rules for 'this':
1. In a method (function in an object), 'this' refers to the object
2. In a regular function call, 'this' refers to the global object (window in browser, global in Node)
3. In arrow functions, 'this' refers to the value from the outer scope
4. With call(), apply(), or bind(), you can explicitly set 'this'
*/

console.log("1. Method Context - 'this' refers to the object:\n");

const person = {
    name: "Ivan",
    age: 30,
    greet: function() {
        console.log(`   Hello, I'm ${this.name}, age ${this.age}`);
    },
    birthday: function() {
        this.age++;
        console.log(`   ${this.name} is now ${this.age}`);
    }
};

person.greet();
person.birthday();
person.greet();

// 7.2 Arrow Functions DON'T have their own 'this'

console.log("\n2. Arrow Functions and 'this':\n");

const person2 = {
    name: "Jessica",
    age: 25,
    greetRegular: function() {
        console.log(`   [Regular] Hello from ${this.name}`);
    },
    greetArrow: () => {
        // 'this' is from the global scope, not the object
        console.log("   [Arrow] 'this' is NOT the object:", typeof this);
    }
};

person2.greetRegular();
person2.greetArrow();

// 7.3 'this' in callbacks

console.log("\n3. 'this' in Callbacks:\n");

const button = {
    label: "Click Me",
    handleClick: function() {
        console.log(`   Button says: ${this.label}`);
    }
};

// If we pass the method to setTimeout, 'this' context is lost
// setTimeout(button.handleClick, 100);  // Would lose 'this'

// Solution: Use an arrow function (preserves outer 'this')
setTimeout(() => button.handleClick(), 100);


// ============================================================================
// PART 8: CALLBACK FUNCTIONS
// ============================================================================

console.log("\n\n=== PART 8: CALLBACK FUNCTIONS ===\n");

/*
A callback is a function that is passed to another function as an argument,
and is expected to be called at a later time.

Callbacks are used for:
1. Array methods (forEach, map, filter, etc.)
2. Asynchronous operations (setTimeout, fetch, etc.)
3. Event handlers
4. Custom higher-order functions
*/

console.log("1. Callbacks with Array Methods:\n");

const numbers = [1, 2, 3, 4, 5];

console.log("   Using forEach:");
numbers.forEach(function(num, index) {
    console.log(`   [${index}] = ${num}`);
});

console.log("\n   Using map:");
const doubled = numbers.map(num => num * 2);
console.log("   Doubled:", doubled);

console.log("\n   Using filter:");
const evens = numbers.filter(num => num % 2 === 0);
console.log("   Evens:", evens);

// 8.2 Custom Higher-Order Function with Callbacks

console.log("\n\n2. Custom Higher-Order Function:\n");

function processArray(arr, callback) {
    // This function accepts another function as a parameter
    const results = [];
    for (let item of arr) {
        results.push(callback(item));  // Call the callback with each item
    }
    return results;
}

const names = ["alice", "bob", "charlie"];
const capitalized = processArray(names, function(name) {
    return name.charAt(0).toUpperCase() + name.slice(1);
});
console.log("   Capitalized names:", capitalized);

// 8.3 Callbacks with setTimeout (Asynchronous)

console.log("\n\n3. Callbacks with setTimeout:\n");

console.log("   Starting...");

setTimeout(function() {
    console.log("   This runs after 1 second (callback)");
}, 1000);

console.log("   This runs immediately");


// ============================================================================
// PART 9: IIFE (Immediately Invoked Function Expression)
// ============================================================================

console.log("\n\n=== PART 9: IIFE (Immediately Invoked Function Expression) ===\n");

/*
An IIFE is a function that is defined and called immediately.
It's useful for:
1. Creating a new scope
2. Avoiding polluting the global namespace
3. Protecting variables
4. Module pattern
*/

console.log("1. Basic IIFE:\n");

(function() {
    let privateVar = "I'm private to this IIFE";
    console.log("   " + privateVar);
})();

// privateVar is not accessible here - it's in the IIFE's scope

console.log("\n2. IIFE with Parameters:\n");

(function(name, age) {
    console.log(`   Hello ${name}, you are ${age} years old`);
    console.log("   This executes immediately!");
})("Kevin", 28);

console.log("\n3. IIFE Returning a Value:\n");

const module = (function() {
    // This IIFE returns an object
    let privateCounter = 0;

    return {
        increment: function() {
            privateCounter++;
            return privateCounter;
        },
        getCount: function() {
            return privateCounter;
        }
    };
})();

// Now 'module' has the returned object
console.log("   First increment:", module.increment());
console.log("   Second increment:", module.increment());
console.log("   Get count:", module.getCount());


// ============================================================================
// PART 10: ADVANCED CLOSURE PATTERNS
// ============================================================================

console.log("\n\n=== PART 10: ADVANCED CLOSURE PATTERNS ===\n");

// 10.1 Memoization - Cache Results with Closures

console.log("1. Memoization Pattern:\n");

function createMemoizedFibonacci() {
    // PRIVATE cache
    const cache = {};

    return function fibonacci(n) {
        if (n in cache) {
            console.log(`   [cache hit] fibonacci(${n})`);
            return cache[n];
        }

        console.log(`   [calculating] fibonacci(${n})`);

        if (n <= 1) return n;

        const result = fibonacci(n - 1) + fibonacci(n - 2);
        cache[n] = result;
        return result;
    };
}

const fib = createMemoizedFibonacci();
console.log("   First call - calculates and caches:");
fib(5);

console.log("\n   Second call - uses cache:");
fib(5);

// 10.2 Module Pattern

console.log("\n\n2. Module Pattern (Encapsulation):\n");

const calculator = (function() {
    // PRIVATE variables
    let result = 0;

    // PRIVATE method
    function log(operation, value) {
        console.log(`   ${operation}: ${value}, result=${result}`);
    }

    // PUBLIC methods
    return {
        add: function(x) {
            result += x;
            log("Added", x);
            return this;
        },
        subtract: function(x) {
            result -= x;
            log("Subtracted", x);
            return this;
        },
        multiply: function(x) {
            result *= x;
            log("Multiplied", x);
            return this;
        },
        getResult: function() {
            console.log(`   Result: ${result}`);
            return result;
        }
    };
})();

calculator.add(10).subtract(3).multiply(2).getResult();

// 10.3 Partially Applied Functions (Currying)

console.log("\n\n3. Partial Application with Closures:\n");

function addNumbers(a) {
    return function(b) {
        return function(c) {
            const total = a + b + c;
            console.log(`   ${a} + ${b} + ${c} = ${total}`);
            return total;
        };
    };
}

addNumbers(5)(10)(15);

// Or partially apply:
const add5 = addNumbers(5);
const add5and10 = add5(10);
add5and10(20);


// ============================================================================
// PART 11: COMMON MISTAKES AND HOW TO AVOID THEM
// ============================================================================

console.log("\n\n=== PART 11: COMMON MISTAKES ===\n");

// Mistake 1: Loop Closures - variables are shared
console.log("Mistake 1: Loop Closure Issue:\n");

function badLoopClosure() {
    const functions = [];
    for (var i = 0; i < 3; i++) {
        functions.push(function() {
            return i;
        });
    }
    return functions;
}

const badFunctions = badLoopClosure();
console.log("   All closures return:", [
    badFunctions[0](),
    badFunctions[1](),
    badFunctions[2]()
]);
// All return 3! Because 'var' is function-scoped, not block-scoped

// Solution: Use 'let' (block-scoped)
function goodLoopClosure() {
    const functions = [];
    for (let i = 0; i < 3; i++) {
        functions.push(function() {
            return i;
        });
    }
    return functions;
}

const goodFunctions = goodLoopClosure();
console.log("   Using let:", [
    goodFunctions[0](),
    goodFunctions[1](),
    goodFunctions[2]()
]);
// Now they return 0, 1, 2 - correct!

// Mistake 2: 'this' in arrow function callbacks
console.log("\n\nMistake 2: 'this' with Arrow Functions:\n");

const person3 = {
    name: "Laura",
    delayedGreetWrong: function() {
        setTimeout(() => {
            // Arrow function preserves 'this' from outer scope
            console.log(`   [Correct] Hello from ${this.name}`);
        }, 100);
    }
};

person3.delayedGreetWrong();

// Mistake 3: Modifying closure variables unexpectedly
console.log("\n\nMistake 3: Accidental Closure Mutation:\n");

function createMultipleSums() {
    const results = [];
    for (let i = 0; i < 3; i++) {
        let sum = 0;
        results.push(function() {
            sum += i;
            return sum;
        });
    }
    return results;
}

const sums = createMultipleSums();
console.log("   sum[0]():", sums[0]());  // 0
console.log("   sum[0]():", sums[0]());  // 0
console.log("   sum[1]():", sums[1]());  // 1


// ============================================================================
// PART 12: COMPREHENSIVE CLOSURE EXAMPLE
// ============================================================================

console.log("\n\n=== PART 12: COMPREHENSIVE EXAMPLE ===\n");

/*
This example brings together all the concepts:
- Closures for data privacy
- Function factory pattern
- Module pattern
- Event-like callbacks
*/

function createUserManager() {
    // PRIVATE data
    const users = [];
    let nextId = 1;

    // PRIVATE method
    function findUserById(id) {
        return users.find(user => user.id === id);
    }

    // PUBLIC interface
    return {
        createUser: function(name, email) {
            const user = {
                id: nextId,
                name: name,
                email: email,
                created: new Date()
            };
            users.push(user);
            console.log(`   Created user #${nextId}: ${name}`);
            nextId++;
            return user.id;
        },

        getUser: function(id) {
            return findUserById(id);
        },

        updateUser: function(id, updates) {
            const user = findUserById(id);
            if (user) {
                Object.assign(user, updates);
                console.log(`   Updated user #${id}`);
            }
        },

        deleteUser: function(id) {
            const index = users.findIndex(u => u.id === id);
            if (index > -1) {
                users.splice(index, 1);
                console.log(`   Deleted user #${id}`);
            }
        },

        listUsers: function() {
            return users.map(u => `${u.name} (${u.email})`);
        }
    };
}

const userManager = createUserManager();
userManager.createUser("Mike", "mike@example.com");
userManager.createUser("Nancy", "nancy@example.com");
userManager.updateUser(1, {email: "mike.new@example.com"});
console.log("\n   Users:", userManager.listUsers());
// The 'users' array is private - can only be modified through the public interface


// ============================================================================
// DEMO FUNCTIONS FOR HTML BUTTONS
// ============================================================================

console.log("\n\n=== INTERACTIVE DEMOS (Called from HTML buttons) ===\n");

// Global variables for demos
let currentCounter;
let currentAccount;
let multipliers = {};

// Demo 1: Function Declarations
function runDemo1() {
    const output = document.getElementById("demo1-output");
    let html = "<div class='output-label'>Function Declaration Output:</div>";

    function declaredFunc(x) {
        return x * 2;
    }

    html += `<div class='output-line'>declaredFunc(5) = ${declaredFunc(5)}</div>`;
    html += `<div class='output-line'>declaredFunc(10) = ${declaredFunc(10)}</div>`;

    output.innerHTML = html;
}

// Demo 2: Function Expression
function runDemo2() {
    const output = document.getElementById("demo1-output");
    let html = "<div class='output-label'>Function Expression Output:</div>";

    const expressedFunc = function(x) {
        return x * 3;
    };

    html += `<div class='output-line'>expressedFunc(5) = ${expressedFunc(5)}</div>`;
    html += `<div class='output-line'>expressedFunc(10) = ${expressedFunc(10)}</div>`;

    output.innerHTML = html;
}

// Demo 3: Arrow Function
function runDemo3() {
    const output = document.getElementById("demo1-output");
    let html = "<div class='output-label'>Arrow Function Output:</div>";

    const arrowFunc = (x) => x * 4;

    html += `<div class='output-line'>arrowFunc(5) = ${arrowFunc(5)}</div>`;
    html += `<div class='output-line'>arrowFunc(10) = ${arrowFunc(10)}</div>`;

    output.innerHTML = html;
}

// Demo 4: Scope
function runScopeDemo() {
    const output = document.getElementById("scope-output");
    let html = "<div class='output-label'>Scope Demo:</div>";

    let globalVar = "Global";

    function outer() {
        let outerVar = "Outer";

        function inner() {
            let innerVar = "Inner";
            return {global: globalVar, outer: outerVar, inner: innerVar};
        }

        return inner();
    }

    const result = outer();
    html += `<div class='output-line'>From inner: global="${result.global}", outer="${result.outer}", inner="${result.inner}"</div>`;

    output.innerHTML = html;
}

// Demo 5: Counter Closure
function initCounter() {
    const output = document.getElementById("counter-output");
    let html = "<div class='output-label'>Initializing Counter...</div>";

    function createCounter() {
        let count = 0;
        return function() {
            count++;
            return count;
        };
    }

    currentCounter = createCounter();
    html += `<div class='output-line'>Counter created! Click 'Increment' to use it.</div>`;

    output.innerHTML = html;
}

function incrementCounter() {
    if (!currentCounter) {
        document.getElementById("counter-output").innerHTML =
            "<div class='output-line' style='color: #ff6b6b;'>Error: Initialize counter first!</div>";
        return;
    }

    const output = document.getElementById("counter-output");
    const value = currentCounter();
    let html = `<div class='output-label'>Counter Value: ${value}</div>`;
    html += `<div class='output-line'>This counter has a private variable that only it can access!</div>`;

    output.innerHTML = html;
}

function getCounterValue() {
    if (!currentCounter) {
        document.getElementById("counter-output").innerHTML =
            "<div class='output-line' style='color: #ff6b6b;'>Error: Initialize counter first!</div>";
        return;
    }

    const output = document.getElementById("counter-output");
    const value = currentCounter();
    let html = `<div class='output-label'>Current Counter Value: ${value}</div>`;

    output.innerHTML = html;
}

// Demo 6: Bank Account
function initBankAccount() {
    const output = document.getElementById("bank-output");
    let html = "<div class='output-label'>Creating Bank Account...</div>";

    function createBankAccount(initialBalance) {
        let balance = initialBalance;
        return {
            deposit: function(amount) {
                balance += amount;
                return balance;
            },
            withdraw: function(amount) {
                balance -= amount;
                return balance;
            },
            getBalance: function() {
                return balance;
            }
        };
    }

    currentAccount = createBankAccount(1000);
    html += `<div class='output-line'>Account created with $1000</div>`;
    html += `<div class='output-line'>Balance is private - can't be changed directly!</div>`;

    output.innerHTML = html;
}

function performDeposit() {
    if (!currentAccount) {
        document.getElementById("bank-output").innerHTML =
            "<div class='output-line' style='color: #ff6b6b;'>Error: Create account first!</div>";
        return;
    }

    const output = document.getElementById("bank-output");
    const newBalance = currentAccount.deposit(500);
    let html = `<div class='output-label'>After Deposit of $500:</div>`;
    html += `<div class='output-line'>New Balance: $${newBalance}</div>`;

    output.innerHTML = html;
}

function performWithdraw() {
    if (!currentAccount) {
        document.getElementById("bank-output").innerHTML =
            "<div class='output-line' style='color: #ff6b6b;'>Error: Create account first!</div>";
        return;
    }

    const output = document.getElementById("bank-output");
    const newBalance = currentAccount.withdraw(200);
    let html = `<div class='output-label'>After Withdrawal of $200:</div>`;
    html += `<div class='output-line'>New Balance: $${newBalance}</div>`;

    output.innerHTML = html;
}

function checkBalance() {
    if (!currentAccount) {
        document.getElementById("bank-output").innerHTML =
            "<div class='output-line' style='color: #ff6b6b;'>Error: Create account first!</div>";
        return;
    }

    const output = document.getElementById("bank-output");
    const balance = currentAccount.getBalance();
    let html = `<div class='output-label'>Current Balance: $${balance}</div>`;

    output.innerHTML = html;
}

// Demo 7: Function Factory
function createMultiplierFunctions() {
    const output = document.getElementById("factory-output");
    let html = "<div class='output-label'>Creating Multiplier Functions...</div>";

    function makeMultiplier(n) {
        return function(x) {
            return x * n;
        };
    }

    multipliers.double = makeMultiplier(2);
    multipliers.triple = makeMultiplier(3);
    multipliers.quadruple = makeMultiplier(4);

    html += `<div class='output-line'>Created: double, triple, quadruple</div>`;

    output.innerHTML = html;
}

function testMultipliers() {
    const output = document.getElementById("factory-output");
    let html = "<div class='output-label'>Testing Multiplier Functions:</div>";

    if (multipliers.double) {
        html += `<div class='output-line'>double(5) = ${multipliers.double(5)}</div>`;
        html += `<div class='output-line'>triple(5) = ${multipliers.triple(5)}</div>`;
        html += `<div class='output-line'>quadruple(5) = ${multipliers.quadruple(5)}</div>`;
    } else {
        html += `<div class='output-line' style='color: #ff6b6b;'>Error: Create functions first!</div>`;
    }

    output.innerHTML = html;
}

// Demo 8: This keyword
function demonstrateThis() {
    const output = document.getElementById("this-output");
    let html = "<div class='output-label'>This Keyword Demo:</div>";

    const person = {
        name: "Alice",
        age: 30,
        greet: function() {
            return `Hello, I'm ${this.name}, age ${this.age}`;
        }
    };

    html += `<div class='output-line'>${person.greet()}</div>`;
    html += `<div class='output-line'>In a method, 'this' refers to the object!</div>`;

    output.innerHTML = html;
}

// Demo 9: IIFE
function demonstrateIIFE() {
    const output = document.getElementById("iife-output");
    let html = "<div class='output-label'>IIFE Demo:</div>";

    const result = (function() {
        const privateVar = "Only visible inside IIFE";
        return `IIFE executed! ${privateVar}`;
    })();

    html += `<div class='output-line'>${result}</div>`;
    html += `<div class='output-line'>IIFE runs immediately when defined</div>`;

    output.innerHTML = html;
}

// Demo 10: Callbacks
function demonstrateCallbacks() {
    const output = document.getElementById("callback-output");
    let html = "<div class='output-label'>Callback Demo:</div>";

    function processArray(arr, callback) {
        const results = [];
        for (let item of arr) {
            results.push(callback(item));
        }
        return results;
    }

    const doubled = processArray([1, 2, 3, 4, 5], function(x) {
        return x * 2;
    });

    html += `<div class='output-line'>Original: [1, 2, 3, 4, 5]</div>`;
    html += `<div class='output-line'>Doubled: [${doubled.join(", ")}]</div>`;

    output.innerHTML = html;
}

// Complete Demo
function runCompleteDemo() {
    const output = document.getElementById("complete-output");
    let html = "<div class='output-label'>Complete Execution Flow:</div>";

    html += "<div class='output-line'><strong>1. Function Declaration:</strong></div>";
    function add(a, b) {return a + b;}
    html += `<div class='output-line'>   add(3, 4) = ${add(3, 4)}</div>`;

    html += "<div class='output-line'><strong>2. Closure - Counter:</strong></div>";
    function makeCounter() {
        let count = 0;
        return () => ++count;
    }
    const counter = makeCounter();
    html += `<div class='output-line'>   counter() = ${counter()}</div>`;
    html += `<div class='output-line'>   counter() = ${counter()}</div>`;
    html += `<div class='output-line'>   counter() = ${counter()}</div>`;

    html += "<div class='output-line'><strong>3. Scope Chain:</strong></div>";
    let global = "global";
    (function() {
        let local = "local";
        html += `<div class='output-line'>   From function: global="${global}", local="${local}"</div>`;
    })();

    html += "<div class='output-line'><strong>4. Function Factory:</strong></div>";
    const makeGreeter = (greeting) => (name) => `${greeting}, ${name}!`;
    const sayHi = makeGreeter("Hi");
    const sayBye = makeGreeter("Bye");
    html += `<div class='output-line'>   ${sayHi("Bob")}</div>`;
    html += `<div class='output-line'>   ${sayBye("Bob")}</div>`;

    output.innerHTML = html;
}

// Clear all outputs
function clearAllOutputs() {
    document.getElementById("demo1-output").innerHTML = "";
    document.getElementById("scope-output").innerHTML = "";
    document.getElementById("counter-output").innerHTML = "";
    document.getElementById("bank-output").innerHTML = "";
    document.getElementById("factory-output").innerHTML = "";
    document.getElementById("this-output").innerHTML = "";
    document.getElementById("iife-output").innerHTML = "";
    document.getElementById("callback-output").innerHTML = "";
    document.getElementById("complete-output").innerHTML = "";
}


// ============================================================================
// FINAL CONSOLE OUTPUT
// ============================================================================

console.log("\n\n" + "=".repeat(80));
console.log("LESSON 7: FUNCTIONS, SCOPE & CLOSURES - COMPLETE");
console.log("=".repeat(80));
console.log("\nAll code demonstrations complete!");
console.log("Open the HTML file in a browser and click the demonstration buttons");
console.log("to see interactive examples of each concept.");
console.log("\nKey Takeaways:");
console.log("1. Functions are first-class objects in JavaScript");
console.log("2. Scope determines variable accessibility");
console.log("3. CLOSURES are functions that remember their outer scope");
console.log("4. Closures enable data privacy and advanced patterns");
console.log("5. Understanding closures is KEY to mastering JavaScript");
console.log("=".repeat(80) + "\n");
