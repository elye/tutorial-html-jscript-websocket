# Exercises: Functions, Scope & Closures

## Overview

This file contains 5 progressive exercises to help you master Functions, Scope, and Closures.

**How to use:**
1. Attempt each exercise
2. Write your solution in a new file or the browser console
3. Test your solution thoroughly
4. Compare with the provided solution
5. Understand why the solution works

---

## Exercise 1: Create and Use Functions (Easy)

### Problem

Create three functions with different syntax styles, all doing similar things. Then use them to understand the differences.

### Requirements

1. Create a function declaration `addNumbers(a, b)` that returns the sum
2. Create a function expression `const subtractNumbers = function(a, b)` that returns the difference
3. Create an arrow function `const multiplyNumbers = (a, b) =>` that returns the product
4. Call each function with the values 10 and 3
5. Check what happens if you try to call the functions BEFORE you define them
6. Explain why function declarations behave differently from expressions

### Hints

- Which function can you call before defining it?
- Which functions are hoisted?
- What's the difference in syntax?

### Solution

```javascript
// ============================================================
// SOLUTION: Exercise 1 - Function Syntax
// ============================================================

console.log("\n=== EXERCISE 1 SOLUTION ===\n");

// 1. Function Declaration
// Can be called BEFORE definition (hoisted)
console.log("Function Declaration:");
console.log("Calling before definition:", addNumbers(10, 3)); // Works!

function addNumbers(a, b) {
    return a + b;
}

console.log("Calling after definition:", addNumbers(10, 3));

// 2. Function Expression
// Cannot be called before definition (not hoisted)
console.log("\nFunction Expression:");
// console.log("Calling before definition:", subtractNumbers(10, 3)); // Would error!

const subtractNumbers = function(a, b) {
    return a - b;
};

console.log("Calling after definition:", subtractNumbers(10, 3));

// 3. Arrow Function
// Also cannot be called before definition (not hoisted)
console.log("\nArrow Function:");
// console.log("Calling before definition:", multiplyNumbers(10, 3)); // Would error!

const multiplyNumbers = (a, b) => a * b;

console.log("Calling after definition:", multiplyNumbers(10, 3));

// Extra: Concise comparison
console.log("\n--- Summary ---");
console.log("10 + 3 =", addNumbers(10, 3));
console.log("10 - 3 =", subtractNumbers(10, 3));
console.log("10 * 3 =", multiplyNumbers(10, 3));

// Explanation:
console.log("\n--- Explanation ---");
console.log("Function declarations are HOISTED - available before definition");
console.log("Function expressions are NOT hoisted - must be defined before use");
console.log("Arrow functions are NOT hoisted - must be defined before use");
console.log("Use declarations for named functions, expressions for dynamic functions");
```

---

## Exercise 2: Understanding and Demonstrating Scope (Easy)

### Problem

Write code that clearly demonstrates the three levels of scope: global, function, and block scope.

### Requirements

1. Create a global variable
2. Create a function with function-scoped variables
3. Create block-scoped variables with `let`
4. Show what IS accessible in each scope
5. Show what ISN'T accessible in each scope
6. Explain why `const` is better than `var`

### Hints

- Use console.log() to show what's accessible
- Try to access variables and catch ReferenceErrors
- Compare `let` vs `var` in a block

### Solution

```javascript
// ============================================================
// SOLUTION: Exercise 2 - Scope
// ============================================================

console.log("\n=== EXERCISE 2 SOLUTION ===\n");

// GLOBAL SCOPE
let globalVar = "GLobal scope";

console.log("1. GLOBAL SCOPE");
console.log("From global:", globalVar);

function demonstrateScope() {
    // FUNCTION SCOPE
    let functionVar = "Function scope";

    console.log("\n2. FUNCTION SCOPE");
    console.log("From function - globalVar:", globalVar);        // ✓ Can access
    console.log("From function - functionVar:", functionVar);    // ✓ Can access

    // BLOCK SCOPE
    if (true) {
        let blockVar = "Block scope";
        const alsoBlockVar = "Also block scope";
        var notBlockVar = "var is NOT block scoped";

        console.log("\n3. BLOCK SCOPE (inside if)");
        console.log("From block - blockVar:", blockVar);         // ✓ let is block scoped
        console.log("From block - alsoBlockVar:", alsoBlockVar); // ✓ const is block scoped
        console.log("From block - notBlockVar:", notBlockVar);   // ✓ var is function scoped
        console.log("From block - globalVar:", globalVar);       // ✓ Can access global
    }

    // After the block
    console.log("\n4. AFTER BLOCK (still in function)");
    console.log("From function - functionVar:", functionVar);   // ✓ Still accessible
    console.log("From function - notBlockVar:", notBlockVar);   // ✓ var is function-scoped!

    // These would cause errors:
    // console.log(blockVar);         // ✗ ReferenceError - block scope ended
    // console.log(alsoBlockVar);     // ✗ ReferenceError - block scope ended

    console.log("\n5. ATTEMPTING TO ACCESS blockVar:");
    try {
        console.log(blockVar);
    } catch (e) {
        console.log("Error:", e.message);
    }
}

demonstrateScope();

console.log("\n6. BACK IN GLOBAL SCOPE");
console.log("From global - globalVar:", globalVar);         // ✓ Can access
// console.log("From global - functionVar:", functionVar);  // ✗ ReferenceError

try {
    console.log("Trying to access functionVar:", functionVar);
} catch (e) {
    console.log("Error:", e.message);
}

// Explanation
console.log("\n--- WHY const IS BETTER THAN var ---");
console.log("let and const are BLOCK SCOPED - more predictable");
console.log("var is FUNCTION SCOPED - can leak out of blocks");
console.log("const is also IMMUTABLE - can't be reassigned");
console.log("Best practice: Use const by default, let if you need to reassign, never var");
```

---

## Exercise 3: Create a Closure (Medium)

### Problem

The most important exercise! Create a working counter using closures.

### Requirements

1. Create a function `createCounter()` that returns a function
2. The returned function should increment and return a count
3. The count should be PRIVATE (not accessible from outside)
4. Create multiple counters from the same factory
5. Show that each counter is independent
6. Explain why this is a closure and why it's powerful

### Hints

- Use a variable in the outer function that the inner function uses
- The inner function is the closure
- Each call to `createCounter()` should create a new closure

### Solution

```javascript
// ============================================================
// SOLUTION: Exercise 3 - Classic Counter Closure
// ============================================================

console.log("\n=== EXERCISE 3 SOLUTION ===\n");

// THE FUNDAMENTAL CLOSURE PATTERN
function createCounter() {
    // PRIVATE variable - cannot be accessed from outside
    let count = 0;

    console.log("Creating counter with count = 0");

    // RETURN a function that "closes over" count
    // This returned function is a CLOSURE
    return function increment() {
        count++;  // Access the private count variable
        console.log(`Incrementing... count is now ${count}`);
        return count;
    };
}

console.log("1. Creating first counter:");
const counter1 = createCounter();

console.log("\n2. Incrementing counter1:");
counter1();
counter1();
console.log("Result:", counter1());  // 3

console.log("\n3. Creating second counter (independent):");
const counter2 = createCounter();

console.log("\n4. Incrementing counter2:");
counter2();
console.log("Result:", counter2());  // 2

console.log("\n5. counter1 still at its own count:");
console.log("counter1():", counter1());  // 4

console.log("\n6. Can we access the private count directly?");
console.log("counter1.count:", counter1.count);         // undefined - it's private!
console.log("counter2.count:", counter2.count);         // undefined - it's private!

// Why this is powerful:
console.log("\n--- WHY THIS IS POWERFUL ---");
console.log("✓ Each counter has its OWN data (encapsulation)");
console.log("✓ The data cannot be modified directly (data privacy)");
console.log("✓ No global variables polluting the namespace");
console.log("✓ Can create multiple independent instances");
```

---

## Exercise 4: Create a Function Factory (Medium-Hard)

### Problem

Build on the closure pattern to create more complex private data with multiple methods.

### Requirements

1. Create a function that returns an object with multiple methods
2. All methods should share access to PRIVATE variables
3. Implement a simple bank account with:
   - Private balance variable
   - Deposit method
   - Withdraw method
   - Get balance method
4. Test that the balance cannot be directly modified
5. Test all methods work correctly

### Hints

- Return an object with multiple methods
- All methods are closures that share the same private variable
- This pattern is called the "module pattern"

### Solution

```javascript
// ============================================================
// SOLUTION: Exercise 4 - Function Factory (Bank Account)
// ============================================================

console.log("\n=== EXERCISE 4 SOLUTION ===\n");

// FACTORY PATTERN WITH MULTIPLE CLOSURES
function createBankAccount(initialBalance) {
    // PRIVATE variable - shared by all returned methods
    let balance = initialBalance;

    console.log(`Account created with balance: $${balance}`);

    // Return an object with multiple methods
    // Each method is a closure that shares access to 'balance'
    return {
        deposit: function(amount) {
            if (amount <= 0) {
                console.log(`Cannot deposit $${amount} - must be positive`);
                return balance;
            }
            balance += amount;
            console.log(`Deposited $${amount}. New balance: $${balance}`);
            return balance;
        },

        withdraw: function(amount) {
            if (amount <= 0) {
                console.log(`Cannot withdraw $${amount} - must be positive`);
                return balance;
            }
            if (amount > balance) {
                console.log(`Cannot withdraw $${amount} - insufficient funds`);
                return balance;
            }
            balance -= amount;
            console.log(`Withdrew $${amount}. New balance: $${balance}`);
            return balance;
        },

        getBalance: function() {
            return balance;
        },

        // Bonus: Get transaction history
        // (demonstrate closure can maintain complex state)
    };
}

console.log("1. Creating an account with $1000:");
const myAccount = createBankAccount(1000);

console.log("\n2. Testing deposit:");
myAccount.deposit(500);

console.log("\n3. Testing withdraw:");
myAccount.withdraw(200);

console.log("\n4. Testing invalid operations:");
myAccount.withdraw(2000);  // More than balance
myAccount.deposit(-100);   // Negative amount

console.log("\n5. Getting balance:");
const balance = myAccount.getBalance();
console.log(`My account balance: $${balance}`);

console.log("\n6. Attempting to access/modify balance directly:");
console.log("myAccount.balance:", myAccount.balance);  // undefined
myAccount.balance = -999999;  // This doesn't work!
console.log("After trying to set balance to -999999:");
console.log("Actual balance:", myAccount.getBalance());  // Still correct!

console.log("\n7. Creating a second independent account:");
const account2 = createBankAccount(2000);
account2.deposit(1000);
account2.withdraw(500);
console.log("account2 balance:", account2.getBalance());
console.log("myAccount balance:", myAccount.getBalance());

console.log("\n--- KEY INSIGHTS ---");
console.log("✓ balance is PRIVATE - can only be modified through methods");
console.log("✓ All methods share the SAME private balance");
console.log("✓ Each account has its OWN balance variable");
console.log("✓ This is true encapsulation!");
```

---

## Exercise 5: Advanced Closure Pattern (Hard)

### Problem

Combine closures with complex logic to create a more advanced pattern: a shopping cart with multiple features.

### Requirements

1. Create a shopping cart system where:
   - Items and their quantities are PRIVATE
   - Can add items to cart
   - Can remove items from cart
   - Can get the total price (with tax)
   - Cannot directly access or modify the items
2. Use closures for data privacy
3. Implement at least 3 methods
4. Create multiple independent shopping carts

### Hints

- Store items in a private array or object
- Calculate total including tax
- Return an object with methods
- Each method is a closure

### Solution

```javascript
// ============================================================
// SOLUTION: Exercise 5 - Advanced Closure (Shopping Cart)
// ============================================================

console.log("\n=== EXERCISE 5 SOLUTION ===\n");

// ADVANCED CLOSURE PATTERN - Shopping Cart
function createShoppingCart(taxRate = 0.08) {
    // PRIVATE data
    const items = {};  // { itemName: {price, quantity}, ... }
    let taxRate_ = taxRate;

    console.log(`Cart created with ${(taxRate * 100)}% tax rate`);

    // PRIVATE helper method
    function itemExists(itemName) {
        return itemName in items;
    }

    // PRIVATE helper to calculate tax
    function calculateTax(subtotal) {
        return subtotal * taxRate_;
    }

    // PUBLIC interface - all methods are closures
    return {
        addItem: function(itemName, price, quantity = 1) {
            if (price <= 0 || quantity <= 0) {
                console.log("Invalid price or quantity");
                return false;
            }

            if (itemExists(itemName)) {
                items[itemName].quantity += quantity;
                console.log(`Added ${quantity} more ${itemName}(s)`);
            } else {
                items[itemName] = {price, quantity};
                console.log(`Added ${itemName} to cart ($${price} x ${quantity})`);
            }
            return true;
        },

        removeItem: function(itemName, quantity = null) {
            if (!itemExists(itemName)) {
                console.log(`${itemName} not in cart`);
                return false;
            }

            if (quantity === null || quantity >= items[itemName].quantity) {
                const removed = items[itemName].quantity;
                delete items[itemName];
                console.log(`Removed ${removed} ${itemName}(s) from cart`);
            } else {
                items[itemName].quantity -= quantity;
                console.log(`Removed ${quantity} ${itemName}(s) from cart`);
            }
            return true;
        },

        getSubtotal: function() {
            let subtotal = 0;
            for (let itemName in items) {
                const item = items[itemName];
                subtotal += item.price * item.quantity;
            }
            return subtotal;
        },

        getTax: function() {
            return calculateTax(this.getSubtotal());
        },

        getTotal: function() {
            return this.getSubtotal() + this.getTax();
        },

        getItemCount: function() {
            let count = 0;
            for (let itemName in items) {
                count += items[itemName].quantity;
            }
            return count;
        },

        getSummary: function() {
            let summary = "=== CART SUMMARY ===\n";

            if (Object.keys(items).length === 0) {
                summary += "Cart is empty";
            } else {
                for (let itemName in items) {
                    const item = items[itemName];
                    const itemTotal = item.price * item.quantity;
                    summary += `${itemName}: $${item.price} x ${item.quantity} = $${itemTotal.toFixed(2)}\n`;
                }

                summary += `\nSubtotal: $${this.getSubtotal().toFixed(2)}\n`;
                summary += `Tax (${(taxRate_ * 100)}%): $${this.getTax().toFixed(2)}\n`;
                summary += `TOTAL: $${this.getTotal().toFixed(2)}`;
            }

            return summary;
        },

        clear: function() {
            for (let itemName in items) {
                delete items[itemName];
            }
            console.log("Cart cleared");
        }
    };
}

console.log("1. Creating shopping carts:");
const cart1 = createShoppingCart(0.08);  // 8% tax
const cart2 = createShoppingCart(0.10);  // 10% tax

console.log("\n2. Adding items to cart1:");
cart1.addItem("Apple", 0.99, 5);
cart1.addItem("Banana", 0.59, 3);
cart1.addItem("Orange", 1.29, 2);

console.log("\n3. Adding items to cart2 (independent):");
cart2.addItem("Milk", 3.99, 2);
cart2.addItem("Bread", 2.49, 1);

console.log("\n4. Getting information:");
console.log(`Cart1 items: ${cart1.getItemCount()}`);
console.log(`Cart1 subtotal: $${cart1.getSubtotal().toFixed(2)}`);
console.log(`Cart1 tax: $${cart1.getTax().toFixed(2)}`);
console.log(`Cart1 total: $${cart1.getTotal().toFixed(2)}`);

console.log("\n5. Cart summaries:");
console.log(cart1.getSummary());
console.log("\n");
console.log(cart2.getSummary());

console.log("\n6. Removing items:");
cart1.removeItem("Banana", 1);  // Remove 1 banana

console.log("\n7. Updated summary:");
console.log(cart1.getSummary());

console.log("\n8. Attempting to access items directly:");
console.log("cart1.items:", cart1.items);  // undefined - items are PRIVATE!

console.log("\n-- KEY ACHIEVEMENTS ---");
console.log("✓ Items stored privately - cannot be accessed externally");
console.log("✓ Multiple independent carts working correctly");
console.log("✓ Complex operations using closures");
console.log("✓ Encapsulation of data and logic");
console.log("✓ Clean, intuitive API");
```

---

## Challenge Exercises

If you've completed all 5 exercises, try these challenges:

### Challenge 1: Memoized Fibonacci

Create a function that calculates Fibonacci numbers efficiently by remembering previous results using closures.

```javascript
function createMemoizedFib() {
    const cache = {};

    return function fib(n) {
        if (n in cache) return cache[n];
        if (n <= 1) return n;

        return cache[n] = fib(n - 1) + fib(n - 2);
    };
}

const fib = createMemoizedFib();
console.log(fib(40));  // Should be fast (memoized)
```

### Challenge 2: Decorator Pattern

Create a function that wraps another function to add functionality like timing or logging.

```javascript
function withLogging(fn, name) {
    return function(...args) {
        console.log(`Calling ${name}(${args.join(", ")})`);
        const result = fn(...args);
        console.log(`${name} returned:`, result);
        return result;
    };
}

const add = (a, b) => a + b;
const loggedAdd = withLogging(add, "add");
loggedAdd(3, 4);
```

### Challenge 3: State Machine

Use closures to implement a simple state machine.

```javascript
function createLightSwitch() {
    let state = "off";

    return {
        toggle: function() {
            state = state === "off" ? "on" : "off";
            return `Light is now ${state}`;
        },
        getState: function() {
            return state;
        }
    };
}

const lightswitch = createLightSwitch();
lightswitch.toggle();  // "Light is now on"
```

### Challenge 4: Partial Application

Implement partial application where you can preset some arguments of a function.

```javascript
function partial(fn, ...presetArgs) {
    return function(...args) {
        return fn(...presetArgs, ...args);
    };
}

const multiply = (a, b, c) => a * b * c;
const multiplyByTwo = partial(multiply, 2);
multiplyByTwo(3, 4);  // 2 * 3 * 4 = 24
```

### Challenge 5: Observer Pattern

Create a simple observer pattern using closures.

```javascript
function createObservable() {
    const observers = [];

    return {
        subscribe: function(callback) {
            observers.push(callback);
        },
        emit: function(value) {
            observers.forEach(callback => callback(value));
        }
    };
}

const events = createObservable();
events.subscribe((msg) => console.log("Observer 1:", msg));
events.subscribe((msg) => console.log("Observer 2:", msg));
events.emit("Something happened");  // Both observers notified
```

---

## Debugging Your Solutions

### Common Issues and Solutions

**Issue 1: Private variables not actually private**
```javascript
// WRONG - variables are still accessible
function createCounter() {
    this.count = 0;  // This creates a property on the object
    return () => this.count++;
}

// CORRECT - truly private
function createCounter() {
    let count = 0;  // Local variable, not attached to anything
    return () => ++count;
}
```

**Issue 2: Closures sharing state unexpectedly**
```javascript
// WRONG - all closures share the same reference
const functions = [];
for (let i = 0; i < 3; i++) {
    functions.push(() => i);  // All return the same i
}

// CORRECT - each closure gets its own i
const functions = [];
for (let i = 0; i < 3; i++) {
    functions.push((() => {
        const j = i;  // Create local copy
        return () => j;
    })());
}
```

**Issue 3: Forgetting to return the function**
```javascript
// WRONG - doesn't return the closure
function createCounter() {
    let count = 0;
    function increment() {
        return ++count;
    }
    // Forgot to return!
}

// CORRECT
function createCounter() {
    let count = 0;
    return function increment() {
        return ++count;
    };
}
```

### Testing Your Solutions

Use these patterns to test:

```javascript
// Test 1: Basic functionality
const counter = createCounter();
console.assert(counter() === 1, "First call should be 1");
console.assert(counter() === 2, "Second call should be 2");

// Test 2: Data privacy
const account = createBankAccount(100);
console.assert(account.balance === undefined, "balance should be private");
console.assert(account.getBalance() === 100, "getBalance should work");

// Test 3: Multiple instances
const counter1 = createCounter();
const counter2 = createCounter();
counter1();
console.assert(counter2() === 1, "counter2 should be independent");

// Test 4: Error handling
const cart = createShoppingCart();
console.assert(!cart.addItem("item", -5), "Should reject negative price");
```

---

## Solutions Summary

| Exercise | Concept | Key Takeaway |
|----------|---------|--------------|
| 1 | Function Syntax | Declarations are hoisted; expressions aren't |
| 2 | Scope | let/const are block-scoped; var is function-scoped |
| 3 | Basic Closure | Functions remember outer variables |
| 4 | Closure Factory | Multiple methods can share private data |
| 5 | Advanced Closure | Complex real-world patterns using closures |

---

## Next Steps

1. **Complete all exercises** - write code yourself first
2. **Understand the solutions** - don't just copy-paste
3. **Modify the solutions** - add new features
4. **Build your own** - create new projects using these patterns
5. **Review frequently** - closures are a concept that takes time to master

---

## Questions to Test Your Understanding

1. What's the difference between a closure and a regular function?
2. Why can't we access private variables in a closure?
3. How does lexical scoping affect closures?
4. When should we use closures instead of classes?
5. Can closures affect performance?
6. How do we test closures properly?
7. What's the difference between a factory and a closure?
8. How do arrow functions interact with closures?

**Good luck! Mastering closures is a major milestone in JavaScript.**
