// ==========================================
// LESSON 12: Working with Arrays & Objects
// ==========================================
// This script demonstrates comprehensive array and object manipulation techniques
// including methods, destructuring, spread operators, and real-world patterns.

// ==========================================
// UTILITY FUNCTIONS
// ==========================================

// Buffer to collect console output
let consoleBuffer = [];

// Custom console.log that also shows in the UI
function logOutput(message) {
    console.log(message);
    consoleBuffer.push(message);
}

// Display output in a demo block
function displayOutput(elementId, content) {
    const element = document.getElementById(elementId);
    if (element) {
        element.innerHTML = '<pre>' + content + '</pre>';
    }
    updateConsole();
}

// Update console output display
function updateConsole() {
    const consoleElement = document.getElementById('console-output');
    if (consoleElement) {
        consoleElement.innerHTML = consoleBuffer.map(msg =>
            '<div class="console-line">' + escapeHtml(msg) + '</div>'
        ).join('');
        consoleElement.scrollTop = consoleElement.scrollHeight;
    }
}

// Clear console
function clearConsole() {
    consoleBuffer = [];
    updateConsole();
}

// Escape HTML special characters
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Tab navigation
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const section = this.getAttribute('data-section');

        // Hide all sections
        document.querySelectorAll('.content-section').forEach(sec => {
            sec.classList.remove('active');
        });

        // Show selected section
        document.getElementById(section).classList.add('active');

        // Update button states
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

// ==========================================
// ARRAY METHODS DEMONSTRATIONS
// ==========================================

// 1. MAP() - Transform each element
function runArrayMap() {
    consoleBuffer = [];
    logOutput('=== map() - Transform Elements ===\n');

    // Example 1: Transform numbers
    logOutput('// Example 1: Double each number');
    const numbers = [1, 2, 3, 4, 5];
    logOutput(`Original: [${numbers}]`);
    const doubled = numbers.map(n => n * 2);
    logOutput(`Doubled: [${doubled}]`);
    logOutput(`Explanation: map() creates a new array by applying a function to each element\n`);

    // Example 2: Extract properties from objects
    logOutput('// Example 2: Extract names from user objects');
    const users = [
        { id: 1, name: 'Alice', age: 25 },
        { id: 2, name: 'Bob', age: 30 },
        { id: 3, name: 'Charlie', age: 28 }
    ];
    logOutput(`Users: ${JSON.stringify(users)}`);
    const names = users.map(user => user.name);
    logOutput(`Names: [${names}]`);
    logOutput(`Explanation: map() can extract specific properties from complex objects\n`);

    // Example 3: Convert strings to numbers
    logOutput('// Example 3: Convert strings to numbers');
    const strings = ['10', '20', '30'];
    logOutput(`Strings: [${strings}]`);
    const asNumbers = strings.map(Number);
    logOutput(`As Numbers: [${asNumbers}]`);
    logOutput(`Explanation: map() with a function reference converts types\n`);

    // Example 4: Template strings with map()
    logOutput('// Example 4: Create HTML strings');
    const products = ['Apple', 'Banana', 'Orange'];
    const htmlItems = products.map(p => `<li>${p}</li>`);
    logOutput(`HTML Items: [${htmlItems}]`);

    displayOutput('output-map', consoleBuffer.join('\n'));
}

// 2. FILTER() - Select matching elements
function runArrayFilter() {
    consoleBuffer = [];
    logOutput('=== filter() - Select Matching Elements ===\n');

    // Example 1: Filter by condition
    logOutput('// Example 1: Filter even numbers');
    const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    logOutput(`Original: [${numbers}]`);
    const evens = numbers.filter(n => n % 2 === 0);
    logOutput(`Even numbers: [${evens}]`);
    logOutput(`Explanation: filter() returns new array with only matching elements\n`);

    // Example 2: Filter objects by property
    logOutput('// Example 2: Find users older than 25');
    const people = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 },
        { name: 'Charlie', age: 22 }
    ];
    logOutput(`People: ${JSON.stringify(people)}`);
    const adults = people.filter(p => p.age > 25);
    logOutput(`Adults (age > 25): ${JSON.stringify(adults)}`);
    logOutput(`Explanation: filter() checks each element and returns only truthy results\n`);

    // Example 3: Filter with multiple conditions
    logOutput('// Example 3: Complex filtering');
    const items = [
        { name: 'Laptop', price: 1200, inStock: true },
        { name: 'Mouse', price: 25, inStock: false },
        { name: 'Keyboard', price: 80, inStock: true }
    ];
    const expensiveInStock = items.filter(item => item.price > 50 && item.inStock);
    logOutput(`Expensive + In Stock: ${JSON.stringify(expensiveInStock)}`);

    // Example 4: Filter removing falsy values
    logOutput('\n// Example 4: Remove falsy values');
    const mixed = [1, 0, 'hello', '', null, 'world', false, 42];
    logOutput(`Mixed array: [${mixed}]`);
    const truthy = mixed.filter(Boolean);
    logOutput(`Truthy values: [${JSON.stringify(truthy)}]`);

    displayOutput('output-filter', consoleBuffer.join('\n'));
}

// 3. REDUCE() - Accumulate a value
function runArrayReduce() {
    consoleBuffer = [];
    logOutput('=== reduce() - Accumulate Value ===\n');

    // Example 1: Sum all numbers
    logOutput('// Example 1: Sum all numbers');
    const numbers = [1, 2, 3, 4, 5];
    logOutput(`Array: [${numbers}]`);
    const sum = numbers.reduce((total, num) => total + num, 0);
    logOutput(`Sum: ${sum}`);
    logOutput(`Explanation: reduce() accumulates a single value from array elements\n`);

    // Example 2: Calculate product
    logOutput('// Example 2: Calculate product');
    const nums = [2, 3, 4];
    const product = nums.reduce((acc, n) => acc * n, 1);
    logOutput(`Product: ${product}`);

    // Example 3: Count occurrences
    logOutput('\n// Example 3: Count occurrences');
    const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
    logOutput(`Fruits: [${fruits}]`);
    const fruitCount = fruits.reduce((counts, fruit) => {
        counts[fruit] = (counts[fruit] || 0) + 1;
        return counts;
    }, {});
    logOutput(`Counts: ${JSON.stringify(fruitCount)}`);

    // Example 4: Flatten nested array
    logOutput('\n// Example 4: Flatten nested array');
    const nested = [[1, 2], [3, 4], [5, 6]];
    logOutput(`Nested: ${JSON.stringify(nested)}`);
    const flat = nested.reduce((acc, arr) => acc.concat(arr), []);
    logOutput(`Flattened: [${flat}]`);

    // Example 5: Group by property
    logOutput('\n// Example 5: Group objects by category');
    const products = [
        { name: 'Apple', category: 'fruit' },
        { name: 'Carrot', category: 'vegetable' },
        { name: 'Banana', category: 'fruit' }
    ];
    const grouped = products.reduce((groups, product) => {
        const cat = product.category;
        groups[cat] = groups[cat] || [];
        groups[cat].push(product.name);
        return groups;
    }, {});
    logOutput(`Grouped: ${JSON.stringify(grouped)}`);

    displayOutput('output-reduce', consoleBuffer.join('\n'));
}

// 4. FIND() - First matching element
function runArrayFind() {
    consoleBuffer = [];
    logOutput('=== find() - First Match ===\n');

    // Example 1: Find first even number
    logOutput('// Example 1: Find first even number');
    const numbers = [1, 3, 5, 6, 7, 8];
    logOutput(`Array: [${numbers}]`);
    const firstEven = numbers.find(n => n % 2 === 0);
    logOutput(`First even: ${firstEven}`);
    logOutput(`Explanation: find() returns the first element matching the condition\n`);

    // Example 2: Find object by property
    logOutput('// Example 2: Find user by email');
    const users = [
        { id: 1, email: 'alice@test.com' },
        { id: 2, email: 'bob@test.com' },
        { id: 3, email: 'charlie@test.com' }
    ];
    const user = users.find(u => u.email === 'bob@test.com');
    logOutput(`Found: ${JSON.stringify(user)}`);

    // Example 3: When no match is found
    logOutput('\n// Example 3: find() returns undefined when no match');
    const notFound = users.find(u => u.email === 'david@test.com');
    logOutput(`Result: ${notFound}`);
    logOutput(`Check: ${notFound === undefined ? 'undefined (not found)' : 'found'}\n`);

    // Example 4: Find with complex condition
    logOutput('// Example 4: Complex search condition');
    const items = [
        { id: 1, price: 100, available: false },
        { id: 2, price: 50, available: true },
        { id: 3, price: 75, available: true }
    ];
    const availableItem = items.find(item => item.available && item.price < 100);
    logOutput(`Item: ${JSON.stringify(availableItem)}`);

    displayOutput('output-find', consoleBuffer.join('\n'));
}

// 5. FINDINDEX() - Index of first match
function runArrayFindIndex() {
    consoleBuffer = [];
    logOutput('=== findIndex() - Index of First Match ===\n');

    // Example 1: Find index of first even number
    logOutput('// Example 1: Find index of first even number');
    const numbers = [1, 3, 5, 6, 7, 8];
    logOutput(`Array: [${numbers}]`);
    const index = numbers.findIndex(n => n % 2 === 0);
    logOutput(`Index of first even: ${index}`);
    logOutput(`Value at index: ${numbers[index]}`);
    logOutput(`Explanation: findIndex() returns the position, not the element\n`);

    // Example 2: Find object index
    logOutput('// Example 2: Find user index by name');
    const users = [
        { name: 'Alice' },
        { name: 'Bob' },
        { name: 'Charlie' }
    ];
    const bobIndex = users.findIndex(u => u.name === 'Bob');
    logOutput(`Bob is at index: ${bobIndex}`);
    logOutput(`User: ${JSON.stringify(users[bobIndex])}`);

    // Example 3: When not found
    logOutput('\n// Example 3: findIndex() returns -1 when not found');
    const notFoundIndex = users.findIndex(u => u.name === 'David');
    logOutput(`Index: ${notFoundIndex}`);
    logOutput(`This means element was not found\n`);

    // Example 4: Difference from indexOf()
    logOutput('// Example 4: findIndex() vs indexOf()');
    const arr = [10, 20, 30, 40];
    logOutput(`Array: [${arr}]`);
    logOutput(`indexOf(30): ${arr.indexOf(30)}`);
    logOutput(`findIndex(n => n > 25): ${arr.findIndex(n => n > 25)}`);
    logOutput(`findIndex() is more flexible for complex conditions`);

    displayOutput('output-findindex', consoleBuffer.join('\n'));
}

// 6. SOME() and EVERY()
function runArraySomeEvery() {
    consoleBuffer = [];
    logOutput('=== some() and every() - Condition Checkers ===\n');

    // Example 1: some() - at least one match
    logOutput('// Example 1: some() - check if ANY element matches');
    const numbers = [1, 2, 3, 4, 5];
    logOutput(`Array: [${numbers}]`);
    const hasEven = numbers.some(n => n % 2 === 0);
    logOutput(`Has even number: ${hasEven}`);
    logOutput(`Explanation: some() returns true if ANY element passes the test\n`);

    // Example 2: every() - all match
    logOutput('// Example 2: every() - check if ALL elements match');
    logOutput(`Array: [${numbers}]`);
    const allPositive = numbers.every(n => n > 0);
    logOutput(`All positive: ${allPositive}`);
    logOutput(`Explanation: every() returns true if ALL elements pass the test\n`);

    // Example 3: Practical usage - validation
    logOutput('// Example 3: Form validation with some() and every()');
    const users = [
        { name: 'Alice', email: 'alice@test.com' },
        { name: 'Bob', email: '' },
        { name: 'Charlie', email: 'charlie@test.com' }
    ];
    const hasEmptyEmail = users.some(u => u.email === '');
    const allHaveEmail = users.every(u => u.email !== '');
    logOutput(`Has empty email: ${hasEmptyEmail}`);
    logOutput(`All have email: ${allHaveEmail}\n`);

    // Example 4: Difference
    logOutput('// Example 4: some() vs every() comparison');
    const arr = [1, 2, 3, 4, 5];
    logOutput(`Array: [${arr}]`);
    logOutput(`some(n > 3): ${arr.some(n => n > 3)} (at least one is > 3)`);
    logOutput(`every(n > 3): ${arr.every(n => n > 3)} (not all are > 3)`);
    logOutput(`some(n > 0): ${arr.some(n => n > 0)} (at least one is > 0)`);
    logOutput(`every(n > 0): ${arr.every(n => n > 0)} (all are > 0)`);

    displayOutput('output-someevery', consoleBuffer.join('\n'));
}

// 7. INCLUDES() - Membership check
function runArrayIncludes() {
    consoleBuffer = [];
    logOutput('=== includes() - Membership Check ===\n');

    // Example 1: Check for simple value
    logOutput('// Example 1: Check if array includes a value');
    const fruits = ['apple', 'banana', 'orange'];
    logOutput(`Array: [${fruits}]`);
    logOutput(`includes('banana'): ${fruits.includes('banana')}`);
    logOutput(`includes('grape'): ${fruits.includes('grape')}\n`);

    // Example 2: With numbers
    logOutput('// Example 2: Check if array includes a number');
    const numbers = [1, 2, 3, 4, 5];
    logOutput(`Array: [${numbers}]`);
    logOutput(`includes(3): ${numbers.includes(3)}`);
    logOutput(`includes(10): ${numbers.includes(10)}\n`);

    // Example 3: Starting from index
    logOutput('// Example 3: Search from specific index');
    logOutput(`Array: [${numbers}]`);
    logOutput(`includes(3, 0): ${numbers.includes(3, 0)} (search from start)`);
    logOutput(`includes(3, 4): ${numbers.includes(3, 4)} (search from index 4)\n`);

    // Example 4: Practical - checking permissions
    logOutput('// Example 4: Practical usage - permission checking');
    const userPermissions = ['read', 'write', 'delete'];
    const canWrite = userPermissions.includes('write');
    const canAdmin = userPermissions.includes('admin');
    logOutput(`Permissions: [${userPermissions}]`);
    logOutput(`Can write: ${canWrite}`);
    logOutput(`Can admin: ${canAdmin}`);

    displayOutput('output-includes', consoleBuffer.join('\n'));
}

// 8. SORT() - Custom sorting
function runArraySort() {
    consoleBuffer = [];
    logOutput('=== sort() - Custom Sorting ===\n');

    // Example 1: Sort numbers
    logOutput('// Example 1: Sort numbers (ascending)');
    const numbers = [3, 1, 4, 1, 5, 9, 2, 6];
    logOutput(`Original: [${numbers}]`);
    const sorted = [...numbers].sort((a, b) => a - b);
    logOutput(`Sorted: [${sorted}]`);
    logOutput(`Explanation: comparator returns negative (a<b), 0 (equal), positive (a>b)\n`);

    // Example 2: Sort descending
    logOutput('// Example 2: Sort numbers (descending)');
    const descending = [...numbers].sort((a, b) => b - a);
    logOutput(`Descending: [${descending}]\n`);

    // Example 3: Sort strings
    logOutput('// Example 3: Sort strings (alphabetically)');
    const names = ['Charlie', 'Alice', 'Bob'];
    logOutput(`Original: [${names}]`);
    const sortedNames = [...names].sort();
    logOutput(`Sorted: [${sortedNames}]\n`);

    // Example 4: Sort objects by property
    logOutput('// Example 4: Sort objects by age');
    const people = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 },
        { name: 'Charlie', age: 22 }
    ];
    const byAge = [...people].sort((a, b) => a.age - b.age);
    logOutput(`Sorted by age: ${JSON.stringify(byAge)}\n`);

    // Example 5: Complex sorting - multiple criteria
    logOutput('// Example 5: Sort by multiple criteria (age, then name)');
    const mixed = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 25 },
        { name: 'Charlie', age: 22 }
    ];
    const complex = [...mixed].sort((a, b) => {
        if (a.age !== b.age) return a.age - b.age;
        return a.name.localeCompare(b.name);
    });
    logOutput(`Result: ${JSON.stringify(complex)}`);
    logOutput(`Note: sort() mutates original array, use spread to avoid this`);

    displayOutput('output-sort', consoleBuffer.join('\n'));
}

// 9. SLICE() vs SPLICE()
function runSliceVsSplice() {
    consoleBuffer = [];
    logOutput('=== slice() vs splice() - Non-mutating vs Mutating ===\n');

    // Example 1: slice() - non-mutating
    logOutput('// Example 1: slice() - creates new array (non-mutating)');
    const original = [1, 2, 3, 4, 5];
    logOutput(`Original: [${original}]`);
    const sliced = original.slice(1, 4);
    logOutput(`slice(1, 4): [${sliced}]`);
    logOutput(`Original after: [${original}]`);
    logOutput(`Explanation: slice() returns a shallow copy, doesn't modify original\n`);

    // Example 2: splice() - mutating
    logOutput('// Example 2: splice() - modifies original array (mutating)');
    const arr = [1, 2, 3, 4, 5];
    logOutput(`Original: [${arr}]`);
    const spliced = arr.splice(1, 2);
    logOutput(`splice(1, 2): [${spliced}]`);
    logOutput(`Array after: [${arr}]`);
    logOutput(`Explanation: splice() modifies the original array\n`);

    // Example 3: slice() negative indices
    logOutput('// Example 3: slice() with negative indices');
    const nums = [1, 2, 3, 4, 5];
    logOutput(`Array: [${nums}]`);
    logOutput(`slice(-3): [${nums.slice(-3)}] (last 3 elements)`);
    logOutput(`slice(0, -2): [${nums.slice(0, -2)}] (all but last 2)\n`);

    // Example 4: splice() for insertion and deletion
    logOutput('// Example 4: splice() for insertion/deletion');
    const items = [1, 2, 3, 4, 5];
    logOutput(`Original: [${items}]`);
    items.splice(2, 1, 'X', 'Y');
    logOutput(`After splice(2, 1, 'X', 'Y'): [${items}]`);
    logOutput(`This removed 1 element at index 2 and inserted 'X' and 'Y'\n`);

    // Example 5: Practical comparison
    logOutput('// Example 5: When to use each');
    logOutput(`slice() - when you need a copy without changing original`);
    logOutput(`splice() - when you need to modify the array in place`);

    displayOutput('output-slice-splice', consoleBuffer.join('\n'));
}

// 10. CONCAT() and SPREAD with arrays
function runConcatSpread() {
    consoleBuffer = [];
    logOutput('=== concat() and Spread Operator with Arrays ===\n');

    // Example 1: concat()
    logOutput('// Example 1: concat() - combine arrays');
    const arr1 = [1, 2];
    const arr2 = [3, 4];
    const arr3 = [5, 6];
    logOutput(`arr1: [${arr1}]`);
    logOutput(`arr2: [${arr2}]`);
    logOutput(`arr3: [${arr3}]`);
    const combined = arr1.concat(arr2, arr3);
    logOutput(`concat result: [${combined}]\n`);

    // Example 2: Spread operator with arrays
    logOutput('// Example 2: Spread operator (...) - same result');
    const spread = [...arr1, ...arr2, ...arr3];
    logOutput(`Spread result: [${spread}]\n`);

    // Example 3: Combining with new elements
    logOutput('// Example 3: Combining with new elements');
    const result1 = arr1.concat([99], arr2);
    const result2 = [...arr1, 99, ...arr2];
    logOutput(`concat: [${result1}]`);
    logOutput(`spread: [${result2}]\n`);

    // Example 4: Nested arrays
    logOutput('// Example 4: Flattened array of arrays');
    const nested = [[1, 2], [3, 4]];
    const combined2 = [0, ...nested, 5];
    logOutput(`Original: ${JSON.stringify(nested)}`);
    logOutput(`With spread: [0, ...nested, 5] = ${JSON.stringify(combined2)}`);
    logOutput(`Note: spread flattens one level\n`);

    // Example 5: Performance note
    logOutput('// Example 5: Both are non-mutating');
    const test1 = [1, 2];
    const test2 = [3, 4];
    const result = test1.concat(test2);
    logOutput(`Original test1: [${test1}]`);
    logOutput(`Original test2: [${test2}]`);
    logOutput(`Neither concat() nor spread modifies the originals`);

    displayOutput('output-concat-spread', consoleBuffer.join('\n'));
}

// 11. REVERSE()
function runReverse() {
    consoleBuffer = [];
    logOutput('=== reverse() - Reversing Arrays ===\n');

    // Example 1: Simple reverse
    logOutput('// Example 1: reverse() - mutates original');
    const numbers = [1, 2, 3, 4, 5];
    logOutput(`Original: [${numbers}]`);
    numbers.reverse();
    logOutput(`After reverse(): [${numbers}]`);
    logOutput(`Explanation: reverse() modifies the original array\n`);

    // Example 2: Non-mutating reverse
    logOutput('// Example 2: Reverse without mutating');
    const arr = [1, 2, 3, 4, 5];
    logOutput(`Original: [${arr}]`);
    const reversed = [...arr].reverse();
    logOutput(`Reversed copy: [${reversed}]`);
    logOutput(`Original: [${arr}]`);
    logOutput(`Using spread operator (...) creates a copy first\n`);

    // Example 3: Reverse strings
    logOutput('// Example 3: Reverse string');
    const str = 'hello';
    const reversed2 = str.split('').reverse().join('');
    logOutput(`Original: "${str}"`);
    logOutput(`Reversed: "${reversed2}"\n`);

    // Example 4: Reverse with objects
    logOutput('// Example 4: Reverse array of objects');
    const users = [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' },
        { id: 3, name: 'Charlie' }
    ];
    const reversed3 = [...users].reverse();
    logOutput(`First user after reverse: ${JSON.stringify(reversed3[0])}`);
    logOutput(`Last user after reverse: ${JSON.stringify(reversed3[2])}`);

    displayOutput('output-reverse', consoleBuffer.join('\n'));
}

// 12. FOREACH() vs FOR...OF
function runForEachVsForOf() {
    consoleBuffer = [];
    logOutput('=== forEach() vs for...of Loops ===\n');

    // Example 1: forEach()
    logOutput('// Example 1: forEach() - functional approach');
    const arr = [1, 2, 3];
    logOutput(`Array: [${arr}]`);
    logOutput(`forEach((item, index) => { ... })`);
    let output1 = [];
    arr.forEach((item, index) => {
        output1.push(`  Index ${index}: ${item}`);
    });
    logOutput(output1.join('\n'));
    logOutput();

    // Example 2: for...of
    logOutput('// Example 2: for...of - iterative approach');
    logOutput(`for (const item of array) { ... }`);
    let output2 = [];
    for (const item of arr) {
        output2.push(`  Item: ${item}`);
    }
    logOutput(output2.join('\n'));
    logOutput();

    // Example 3: Key differences
    logOutput('// Example 3: Key differences');
    logOutput(`forEach():
  - Cannot break/continue
  - Has index and array parameters
  - Returns undefined
  - Functional style\n`);

    logOutput(`for...of:
  - Can break/continue
  - Only accesses value
  - Not a function
  - Imperative style\n`);

    // Example 4: Breaking out of loop
    logOutput('// Example 4: Breaking/continuing example');
    logOutput(`// Using for...of (can break):`);
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === 2) {
            logOutput(`  Found 2, breaking`);
            break;
        }
        logOutput(`  Item: ${arr[i]}`);
    }

    logOutput(`
// forEach() cannot break - it runs all iterations`);

    displayOutput('output-foreach-forof', consoleBuffer.join('\n'));
}

// ==========================================
// OBJECT OPERATIONS DEMONSTRATIONS
// ==========================================

// Object.keys()
function runObjectKeys() {
    consoleBuffer = [];
    logOutput('=== Object.keys() - Get All Keys ===\n');

    const person = { name: 'Alice', age: 25, email: 'alice@test.com' };
    logOutput(`Object: ${JSON.stringify(person)}`);
    const keys = Object.keys(person);
    logOutput(`Object.keys(): [${keys}]`);
    logOutput(`Explanation: returns array of property names\n`);

    logOutput('// Use cases:\n1. Iterate over properties:');
    keys.forEach(key => {
        logOutput(`  ${key}: ${person[key]}`);
    });

    logOutput('\n2. Check if object is empty:');
    const empty = {};
    const full = { a: 1 };
    logOutput(`Object.keys({}).length > 0? ${Object.keys(empty).length > 0}`);
    logOutput(`Object.keys({a: 1}).length > 0? ${Object.keys(full).length > 0}`);

    displayOutput('output-keys', consoleBuffer.join('\n'));
}

// Object.values()
function runObjectValues() {
    consoleBuffer = [];
    logOutput('=== Object.values() - Get All Values ===\n');

    const settings = { theme: 'dark', language: 'en', notifications: true };
    logOutput(`Object: ${JSON.stringify(settings)}`);
    const values = Object.values(settings);
    logOutput(`Object.values(): [${JSON.stringify(values)}]`);
    logOutput(`Explanation: returns array of property values\n`);

    logOutput('// Practical example - sum all settings:');
    const scores = { alice: 100, bob: 85, charlie: 92 };
    const total = Object.values(scores).reduce((a, b) => a + b, 0);
    logOutput(`Scores: ${JSON.stringify(scores)}`);
    logOutput(`Total: ${total}`);
    logOutput(`Average: ${(total / Object.keys(scores).length).toFixed(1)}`);

    displayOutput('output-values', consoleBuffer.join('\n'));
}

// Object.entries()
function runObjectEntries() {
    consoleBuffer = [];
    logOutput('=== Object.entries() - Get Key-Value Pairs ===\n');

    const product = { id: 1, name: 'Laptop', price: 999 };
    logOutput(`Object: ${JSON.stringify(product)}`);
    const entries = Object.entries(product);
    logOutput(`Object.entries(): ${JSON.stringify(entries)}`);
    logOutput(`Explanation: returns array of [key, value] pairs\n`);

    logOutput('// Practical example - create HTML table:');
    const user = { name: 'Alice', email: 'alice@test.com', status: 'active' };
    logOutput(`User: ${JSON.stringify(user)}`);
    logOutput('Table rows:');
    Object.entries(user).forEach(([key, value]) => {
        logOutput(`  <tr><td>${key}</td><td>${value}</td></tr>`);
    });

    display Output('output-entries', consoleBuffer.join('\n'));
}

// Object.assign()
function runObjectAssign() {
    consoleBuffer = [];
    logOutput('=== Object.assign() - Object Copying ===\n');

    // Example 1: Simple copy
    logOutput('// Example 1: Shallow copy');
    const original = { a: 1, b: 2 };
    const copy = Object.assign({}, original);
    logOutput(`Original: ${JSON.stringify(original)}`);
    logOutput(`Copy: ${JSON.stringify(copy)}`);
    copy.a = 99;
    logOutput(`After modifying copy: ${JSON.stringify(copy)}`);
    logOutput(`Original unchanged: ${JSON.stringify(original)}\n`);

    // Example 2: Merge objects
    logOutput('// Example 2: Merge multiple objects');
    const defaults = { theme: 'light', lang: 'en' };
    const userSettings = { theme: 'dark' };
    const merged = Object.assign({}, defaults, userSettings);
    logOutput(`Defaults: ${JSON.stringify(defaults)}`);
    logOutput(`User settings: ${JSON.stringify(userSettings)}`);
    logOutput(`Merged: ${JSON.stringify(merged)}`);
    logOutput(`Later properties override earlier ones\n`);

    // Example 3: Warning about nested objects
    logOutput('// Example 3: Shallow copy caveat');
    const obj = { name: 'Alice', address: { city: 'NYC' } };
    const shallowCopy = Object.assign({}, obj);
    shallowCopy.address.city = 'LA';
    logOutput(`Original: ${JSON.stringify(obj)}`);
    logOutput(`Nested object is still shared`);

    displayOutput('output-assign', consoleBuffer.join('\n'));
}

// for...in loop
function runForInLoop() {
    consoleBuffer = [];
    logOutput('=== for...in Loop - Object Iteration ===\n');

    const person = { name: 'Alice', age: 25, city: 'NYC' };
    logOutput(`Object: ${JSON.stringify(person)}`);
    logOutput(`Using for...in loop:\n`);

    let output = [];
    for (const key in person) {
        if (person.hasOwnProperty(key)) {
            output.push(`  ${key}: ${person[key]}`);
        }
    }
    logOutput(output.join('\n'));

    logOutput(`\nExplanation: for...in iterates over enumerable properties`);
    logOutput(`Always use hasOwnProperty() to avoid inherited properties\n`);

    // Compare with for...of
    logOutput('// for...in vs Object.keys():');
    logOutput(`for...in - iterates over all enumerable properties`);
    logOutput(`Object.keys() - returns array of own properties`);
    logOutput(`Generally Object.keys() + forEach is more modern`);

    displayOutput('output-forin', consoleBuffer.join('\n'));
}

// Property access and modification
function runPropertyAccess() {
    consoleBuffer = [];
    logOutput('=== Property Access and Modification ===\n');

    // Example 1: Dot notation
    logOutput('// Example 1: Dot notation');
    const person = { name: 'Alice', age: 25 };
    logOutput(`person.name = "${person.name}"`);
    person.name = 'Bob';
    logOutput(`After person.name = "Bob": "${person.name}"\n`);

    // Example 2: Bracket notation
    logOutput('// Example 2: Bracket notation');
    logOutput(`person["age"] = ${person["age"]}`);
    person["age"] = 30;
    logOutput(`After person["age"] = 30: ${person["age"]}\n`);

    // Example 3: Dynamic keys
    logOutput('// Example 3: Dynamic property access');
    const key = 'name';
    logOutput(`const key = '${key}'`);
    logOutput(`person[key] = "${person[key]}"`);
    logOutput(`Bracket notation allows dynamic key access\n`);

    // Example 4: Adding new properties
    logOutput('// Example 4: Adding new properties');
    logOutput(`Before: ${JSON.stringify(person)}`);
    person.email = 'bob@test.com';
    logOutput(`After person.email = '...': ${JSON.stringify(person)}\n`);

    // Example 5: Deleting properties
    logOutput('// Example 5: Deleting properties');
    logOutput(`Before: ${JSON.stringify(person)}`);
    delete person.email;
    logOutput(`After delete person.email: ${JSON.stringify(person)}`);

    displayOutput('output-property', consoleBuffer.join('\n'));
}

// Spread operator with objects
function runObjectSpread() {
    consoleBuffer = [];
    logOutput('=== Spread Operator with Objects ===\n');

    // Example 1: Copy object
    logOutput('// Example 1: Copy object with spread');
    const original = { a: 1, b: 2 };
    const copy = { ...original };
    logOutput(`Original: ${JSON.stringify(original)}`);
    logOutput(`Copy: ${JSON.stringify(copy)}`);
    copy.a = 99;
    logOutput(`After modifying copy: ${JSON.stringify(copy)}`);
    logOutput(`Original: ${JSON.stringify(original)}\n`);

    // Example 2: Merge objects
    logOutput('// Example 2: Merge multiple objects');
    const defaults = { theme: 'light', lang: 'en' };
    const user = { theme: 'dark' };
    const merged = { ...defaults, ...user };
    logOutput(`Merged: ${JSON.stringify(merged)}`);
    logOutput(`User settings override defaults\n`);

    // Example 3: Add/override properties
    logOutput('// Example 3: Spread with inline modifications');
    const updated = { ...original, c: 3, a: 100 };
    logOutput(`Original: ${JSON.stringify(original)}`);
    logOutput(`Updated: ${JSON.stringify(updated)}\n`);

    // Example 4: Rest in object destructuring
    logOutput('// Example 4: Rest operator with objects');
    const obj = { a: 1, b: 2, c: 3, d: 4 };
    const { a, b, ...rest } = obj;
    logOutput(`Object: ${JSON.stringify(obj)}`);
    logOutput(`Extracted a=${a}, b=${b}`);
    logOutput(`Rest: ${JSON.stringify(rest)}`);

    displayOutput('output-object-spread', consoleBuffer.join('\n'));
}

// ==========================================
// DESTRUCTURING DEMONSTRATIONS
// ==========================================

function runArrayDestructuring() {
    consoleBuffer = [];
    logOutput('=== Array Destructuring ===\n');

    // Example 1: Basic destructuring
    logOutput('// Example 1: Basic array destructuring');
    const arr = [1, 2, 3];
    const [first, second, third] = arr;
    logOutput(`Array: [${arr}]`);
    logOutput(`const [first, second, third] = arr`);
    logOutput(`first = ${first}, second = ${second}, third = ${third}\n`);

    // Example 2: Skipping elements
    logOutput('// Example 2: Skip elements');
    const [a, , c] = [10, 20, 30];
    logOutput(`const [a, , c] = [10, 20, 30]`);
    logOutput(`a = ${a}, c = ${c}\n`);

    // Example 3: With rest element
    logOutput('// Example 3: Rest element');
    const [first_el, ...rest] = [1, 2, 3, 4, 5];
    logOutput(`const [first_el, ...rest] = [1, 2, 3, 4, 5]`);
    logOutput(`first_el = ${first_el}`);
    logOutput(`rest = [${rest}]\n`);

    // Example 4: Default values
    logOutput('// Example 4: Default values');
    const [x = 0, y = 0] = [5];
    logOutput(`const [x = 0, y = 0] = [5]`);
    logOutput(`x = ${x}, y = ${y}`);

    displayOutput('output-array-destruct', consoleBuffer.join('\n'));
}

function runObjectDestructuring() {
    consoleBuffer = [];
    logOutput('=== Object Destructuring ===\n');

    // Example 1: Basic destructuring
    logOutput('// Example 1: Basic object destructuring');
    const person = { name: 'Alice', age: 25, city: 'NYC' };
    const { name, age } = person;
    logOutput(`Object: ${JSON.stringify(person)}`);
    logOutput(`const { name, age } = person`);
    logOutput(`name = "${name}", age = ${age}\n`);

    // Example 2: Rename keys
    logOutput('// Example 2: Rename keys');
    const { name: personName, age: personAge } = person;
    logOutput(`const { name: personName, age: personAge } = person`);
    logOutput(`personName = "${personName}"`);
    logOutput(`personAge = ${personAge}\n`);

    // Example 3: Default values
    logOutput('// Example 3: Default values');
    const { name: n, status = 'active' } = person;
    logOutput(`const { name: n, status = 'active' } = person`);
    logOutput(`n = "${n}", status = "${status}"\n`);

    // Example 4: Rest properties
    logOutput('// Example 4: Rest properties');
    const { name: nm, ...other } = person;
    logOutput(`const { name: nm, ...other } = person`);
    logOutput(`nm = "${nm}"`);
    logOutput(`other = ${JSON.stringify(other)}`);

    displayOutput('output-object-destruct', consoleBuffer.join('\n'));
}

function runNestedDestructuring() {
    consoleBuffer = [];
    logOutput('=== Nested Destructuring ===\n');

    const user = {
        id: 1,
        name: 'Alice',
        address: {
            street: '123 Main St',
            city: 'NYC'
        }
    };

    logOutput(`Object: ${JSON.stringify(user)}`);
    logOutput(`\nNested destructuring:\n`);

    const { name, address: { city } } = user;
    logOutput(`const { name, address: { city } } = user`);
    logOutput(`name = "${name}"`);
    logOutput(`city = "${city}"\n`);

    logOutput('// Array of objects destructuring:');
    const users = [
        { name: 'Alice', age: 25 },
        { name: 'Bob', age: 30 }
    ];
    const [{ name: name1 }, { name: name2 }] = users;
    logOutput(`Users: ${JSON.stringify(users)}`);
    logOutput(`Extracted names: "${name1}", "${name2}"`);

    displayOutput('output-nested-destruct', consoleBuffer.join('\n'));
}

function runDefaultValues() {
    consoleBuffer = [];
    logOutput('=== Default Values in Destructuring ===\n');

    logOutput('// Array with defaults:\n');
    const [a = 10, b = 20] = [5];
    logOutput(`const [a = 10, b = 20] = [5]`);
    logOutput(`a = ${a} (provided)`);
    logOutput(`b = ${b} (default used)\n`);

    logOutput('// Object with defaults:\n');
    const { name = 'Unknown', age = 0 } = { name: 'Alice' };
    logOutput(`const { name = 'Unknown', age = 0 } = { name: 'Alice' }`);
    logOutput(`name = "${name}"`);
    logOutput(`age = ${age}\n`);

    logOutput('// Practical example - function parameters:\n');
    logOutput(`function greet({ name = 'Guest', greeting = 'Hello' } = {}) {
  return greeting + ', ' + name;
}`);

    logOutput(`greet({ name: 'Alice' }) => "${({ name = 'Guest', greeting = 'Hello' } = { name: 'Alice' }, greeting + ', ' + name)}"`);
    logOutput(`greet({}) => "${({ name = 'Guest', greeting = 'Hello' } = {}, greeting + ', ' + name)}"`);

    displayOutput('output-defaults', consoleBuffer.join('\n'));
}

function runSkippingElements() {
    consoleBuffer = [];
    logOutput('=== Skipping Elements in Destructuring ===\n');

    logOutput('// Skipping array elements:\n');
    const arr = [1, 2, 3, 4, 5];
    const [first, , third, , fifth] = arr;
    logOutput(`const [first, , third, , fifth] = [1, 2, 3, 4, 5]`);
    logOutput(`first = ${first}`);
    logOutput(`third = ${third}`);
    logOutput(`fifth = ${fifth}\n`);

    logOutput('// Skipping with spread:\n');
    const [a, , ...rest] = [10, 20, 30, 40];
    logOutput(`const [a, , ...rest] = [10, 20, 30, 40]`);
    logOutput(`a = ${a}`);
    logOutput(`rest = [${rest}]\n`);

    logOutput('// Skipping all but last:\n');
    const [...initial, last] = [1, 2, 3, 4, 5];
    logOutput(`const [...initial, last] = [1, 2, 3, 4, 5]`);
    logOutput(`initial = [${initial}]`);
    logOutput(`last = ${last}`);

    displayOutput('output-skipping', consoleBuffer.join('\n'));
}

// ==========================================
// SPREAD OPERATOR DEMONSTRATIONS
// ==========================================

function runSpreadArrays() {
    consoleBuffer = [];
    logOutput('=== Spread with Arrays ===\n');

    logOutput('// Copy array:');
    const original = [1, 2, 3];
    const copy = [...original];
    logOutput(`original = [${original}]`);
    logOutput(`copy = [...original] = [${copy}]`);
    copy[0] = 99;
    logOutput(`After copy[0] = 99: original = [${original}]\n`);

    logOutput('// Concatenate arrays:');
    const arr1 = [1, 2];
    const arr2 = [3, 4];
    const combined = [...arr1, ...arr2];
    logOutput(`[...arr1, ...arr2] = [${combined}]\n`);

    logOutput('// Insert elements:');
    const arr = [1, 2, 5];
    const inserted = [1, 2, 3, 4, ...arr.slice(2)];
    logOutput(`Insert 3, 4: [${inserted}]\n`);

    logOutput('// Flatten one level:');
    const nested = [[1, 2], [3, 4]];
    const flattened = [...nested[0], ...nested[1]];
    logOutput(`${JSON.stringify(nested)} => [${flattened}]`);

    displayOutput('output-spread-arrays', consoleBuffer.join('\n'));
}

function runSpreadObjects() {
    consoleBuffer = [];
    logOutput('=== Spread with Objects ===\n');

    logOutput('// Copy object:');
    const original = { a: 1, b: 2 };
    const copy = { ...original };
    logOutput(`copy = { ...original } = ${JSON.stringify(copy)}\n`);

    logOutput('// Merge objects:');
    const obj1 = { a: 1, b: 2 };
    const obj2 = { b: 3, c: 4 };
    const merged = { ...obj1, ...obj2 };
    logOutput(`{ ...obj1, ...obj2 } = ${JSON.stringify(merged)}`);
    logOutput(`obj2.b overrides obj1.b\n`);

    logOutput('// Override specific properties:');
    const settings = { theme: 'light', lang: 'en', debug: false };
    const userSettings = { ...settings, theme: 'dark', debug: true };
    logOutput(`Original: ${JSON.stringify(settings)}`);
    logOutput(`Updated: ${JSON.stringify(userSettings)}`);

    displayOutput('output-spread-objects', consoleBuffer.join('\n'));
}

function runSpreadFunctionArgs() {
    consoleBuffer = [];
    logOutput('=== Spread in Function Arguments ===\n');

    logOutput('// Pass array elements as arguments:');
    const numbers = [5, 6, 2, 8, 1];
    const max = Math.max(...numbers);
    const min = Math.min(...numbers);
    logOutput(`Math.max(...[5, 6, 2, 8, 1]) = ${max}`);
    logOutput(`Math.min(...[5, 6, 2, 8, 1]) = ${min}\n`);

    logOutput('// Function with multiple parameters:');
    const arr = [1, 2, 3];
    const sum = (a, b, c) => a + b + c;
    logOutput(`sum(...[1, 2, 3]) = ${sum(...arr)}\n`);

    logOutput('// Rest parameters in function definition:');
    logOutput(`function add(...numbers) {
  return numbers.reduce((a, b) => a + b, 0);
}
add(1, 2, 3, 4, 5) = ${((...numbers) => numbers.reduce((a, b) => a + b, 0))(1, 2, 3, 4, 5)}`);

    displayOutput('output-spread-args', consoleBuffer.join('\n'));
}

function runImmutabilityPatterns() {
    consoleBuffer = [];
    logOutput('=== Immutability Patterns ===\n');

    logOutput('// MUTABLE vs IMMUTABLE array operations:\n');

    logOutput('MUTATING (avoid in React, Redux, etc.):');
    let arr1 = [1, 2, 3];
    logOutput(`arr.push(4) => [${arr1}]`);
    arr1 = [1, 2, 3];
    arr1.pop();
    logOutput(`arr.pop() => [${arr1}]`);
    arr1 = [1, 2, 3];
    arr1.splice(1, 1);
    logOutput(`arr.splice(1, 1) => [${arr1}]\n`);

    logOutput('IMMUTABLE (recommended):');
    const arr = [1, 2, 3];
    logOutput(`[...arr, 4] => [${[...arr, 4]}]`);
    logOutput(`arr.slice(0, -1) => [${arr.slice(0, -1)}]`);
    logOutput(`arr.filter(n => n !== 2) => [${arr.filter(n => n !== 2)}]\n`);

    logOutput('MUTABLE vs IMMUTABLE object operations:\n');

    logOutput('MUTATING:');
    let obj = { a: 1, b: 2 };
    logOutput(`obj.c = 3 => ${JSON.stringify(obj)}`);

    logOutput('IMMUTABLE:');
    const obj2 = { a: 1, b: 2 };
    logOutput(`{ ...obj, c: 3 } => ${JSON.stringify({ ...obj2, c: 3 })}\n`);

    logOutput('// Update nested property immutably:');
    const user = { name: 'Alice', address: { city: 'NYC' } };
    const updated = { ...user, address: { ...user.address, city: 'LA' } };
    logOutput(`User: ${JSON.stringify(user)}`);
    logOutput(`Updated city (immutably): ${JSON.stringify(updated)}`);

    displayOutput('output-immutability', consoleBuffer.join('\n'));
}

// ==========================================
// COMPLEX OPERATIONS DEMONSTRATIONS
// ==========================================

function runMethodChaining() {
    consoleBuffer = [];
    logOutput('=== Method Chaining: filter().map().reduce() ===\n');

    const transactions = [
        { type: 'deposit', amount: 100 },
        { type: 'withdrawal', amount: 50 },
        { type: 'deposit', amount: 200 },
        { type: 'withdrawal', amount: 25 },
        { type: 'withdrawal', amount: 75 }
    ];

    logOutput(`Transactions: ${JSON.stringify(transactions, null, 2)}\n`);

    logOutput('// Calculate total deposits:');
    const totalDeposits = transactions
        .filter(t => t.type === 'deposit')
        .map(t => t.amount)
        .reduce((sum, amount) => sum + amount, 0);
    logOutput(`Result: ${totalDeposits}\n`);

    logOutput('// Calculate net change:');
    const netChange = transactions
        .map(t => t.type === 'deposit' ? t.amount : -t.amount)
        .reduce((total, change) => total + change, 0);
    logOutput(`Result: ${netChange}\n`);

    logOutput('// More complex: Filter, map, group');
    const products = [
        { name: 'Apple', category: 'fruit', price: 1 },
        { name: 'Banana', category: 'fruit', price: 0.5 },
        { name: 'Carrot', category: 'vegetable', price: 0.8 },
        { name: 'Broccoli', category: 'vegetable', price: 2 }
    ];

    const totalByCategory = products
        .filter(p => p.price > 0.5)
        .reduce((groups, product) => {
            const cat = product.category;
            groups[cat] = (groups[cat] || 0) + product.price;
            return groups;
        }, {});

    logOutput(`Products costing > 0.5 grouped by category:`);
    logOutput(`${JSON.stringify(totalByCategory)}`);

    displayOutput('output-chaining', consoleBuffer.join('\n'));
}

function runFindAndTransform() {
    consoleBuffer = [];
    logOutput('=== Find and Transform ===\n');

    const users = [
        { id: 1, name: 'Alice', role: 'admin' },
        { id: 2, name: 'Bob', role: 'user' },
        { id: 3, name: 'Charlie', role: 'moderator' }
    ];

    logOutput(`Users: ${JSON.stringify(users)}\n`);

    logOutput('// Find and get property:');
    const adminId = users.find(u => u.role === 'admin')?.id;
    logOutput(`Admin ID: ${adminId}\n`);

    logOutput('// Find and transform:');
    const adminUser = users.find(u => u.role === 'admin');
    const userDTO = adminUser ? { id: adminUser.id, username: adminUser.name } : null;
    logOutput(`Admin DTO: ${JSON.stringify(userDTO)}\n`);

    logOutput('// Find index and update:');
    const userIndex = users.findIndex(u => u.name === 'Bob');
    if (userIndex !== -1) {
        const updatedUsers = [
            ...users.slice(0, userIndex),
            { ...users[userIndex], role: 'moderator' },
            ...users.slice(userIndex + 1)
        ];
        logOutput(`Updated user at index ${userIndex}:`);
        logOutput(`${JSON.stringify(updatedUsers[userIndex])}`);
    }

    displayOutput('output-find-transform', consoleBuffer.join('\n'));
}

function runGroupByPatterns() {
    consoleBuffer = [];
    logOutput('=== Group By Patterns ===\n');

    const students = [
        { name: 'Alice', grade: 'A', subject: 'Math' },
        { name: 'Bob', grade: 'B', subject: 'Math' },
        { name: 'Charlie', grade: 'A', subject: 'English' },
        { name: 'Diana', grade: 'A', subject: 'Math' }
    ];

    logOutput(`Students: ${JSON.stringify(students)}\n`);

    logOutput('// Group by subject:');
    const bySubject = students.reduce((groups, student) => {
        const subject = student.subject;
        groups[subject] = groups[subject] || [];
        groups[subject].push(student.name);
        return groups;
    }, {});
    logOutput(`${JSON.stringify(bySubject)}\n`);

    logOutput('// Group by grade:');
    const byGrade = students.reduce((groups, student) => {
        const grade = student.grade;
        groups[grade] = groups[grade] || [];
        groups[grade].push(student.name);
        return groups;
    }, {});
    logOutput(`${JSON.stringify(byGrade)}\n`);

    logOutput('// Count by group:');
    const countByGrade = students.reduce((counts, student) => {
        counts[student.grade] = (counts[student.grade] || 0) + 1;
        return counts;
    }, {});
    logOutput(`${JSON.stringify(countByGrade)}`);

    displayOutput('output-groupby', consoleBuffer.join('\n'));
}

function runFlatteningOperations() {
    consoleBuffer = [];
    logOutput('=== Flattening and Nested Operations ===\n');

    logOutput('// Using flat():');
    const nested = [[1, 2], [3, 4], [5, [6, 7]]];
    logOutput(`Original: ${JSON.stringify(nested)}`);
    logOutput(`flat(): ${JSON.stringify(nested.flat())}`);
    logOutput(`flat(2): ${JSON.stringify(nested.flat(2))}\n`);

    logOutput('// Using flatMap():');
    const numbers = [1, 2, 3];
    const doubled = numbers.flatMap(n => [n, n * 2]);
    logOutput(`flatMap(n => [n, n*2]): ${JSON.stringify(doubled)}\n`);

    logOutput('// Manual flattening with reduce:');
    const arr = [[1, 2], [3, 4]];
    const manual = arr.reduce((flat, sub) => flat.concat(sub), []);
    logOutput(`reduce with concat: [${manual}]\n`);

    logOutput('// Flattening with spread:');
    const spread = [...arr[0], ...arr[1]];
    logOutput(`spread [...arr[0], ...arr[1]]: [${spread}]`);

    displayOutput('output-flattening', consoleBuffer.join('\n'));
}

// ==========================================
// REAL DATA EXAMPLES
// ==========================================

function runUsersDatabase() {
    consoleBuffer = [];
    logOutput('=== Users Database - Multiple Operations ===\n');

    const users = [
        { id: 1, name: 'Alice', age: 25, status: 'active', joinDate: '2020-01-15' },
        { id: 2, name: 'Bob', age: 30, status: 'inactive', joinDate: '2019-05-20' },
        { id: 3, name: 'Charlie', age: 28, status: 'active', joinDate: '2021-03-10' },
        { id: 4, name: 'Diana', age: 22, status: 'active', joinDate: '2022-06-05' }
    ];

    logOutput('// 1. Get names of active users:');
    const activeNames = users
        .filter(u => u.status === 'active')
        .map(u => u.name);
    logOutput(`${JSON.stringify(activeNames)}\n`);

    logOutput('// 2. Calculate average age:');
    const avgAge = users.reduce((sum, u) => sum + u.age, 0) / users.length;
    logOutput(`${avgAge.toFixed(1)}\n`);

    logOutput('// 3. Find youngest user:');
    const youngest = users.reduce((min, u) => u.age < min.age ? u : min);
    logOutput(`${JSON.stringify(youngest)}\n`);

    logOutput('// 4. Count by status:');
    const statusCounts = users.reduce((counts, u) => {
        counts[u.status] = (counts[u.status] || 0) + 1;
        return counts;
    }, {});
    logOutput(`${JSON.stringify(statusCounts)}\n`);

    logOutput('// 5. Get user IDs older than 25:');
    const olderIds = users
        .filter(u => u.age > 25)
        .map(u => u.id);
    logOutput(`${JSON.stringify(olderIds)}`);

    displayOutput('output-users', consoleBuffer.join('\n'));
}

function runEcommerceProducts() {
    consoleBuffer = [];
    logOutput('=== E-commerce Products - Filter and Price Calculations ===\n');

    const products = [
        { id: 1, name: 'Laptop', price: 1200, category: 'electronics', inStock: true, rating: 4.5 },
        { id: 2, name: 'Mouse', price: 25, category: 'electronics', inStock: true, rating: 4.2 },
        { id: 3, name: 'Book', price: 15, category: 'books', inStock: false, rating: 4.8 },
        { id: 4, name: 'Desk', price: 300, category: 'furniture', inStock: true, rating: 4.0 },
        { id: 5, name: 'Chair', price: 200, category: 'furniture', inStock: true, rating: 4.6 }
    ];

    logOutput('// 1. In-stock electronics:');
    const inStockElectronics = products
        .filter(p => p.inStock && p.category === 'electronics')
        .map(p => p.name);
    logOutput(`${JSON.stringify(inStockElectronics)}\n`);

    logOutput('// 2. Average price by category:');
    const avgByCategory = {};
    products.forEach(p => {
        if (!avgByCategory[p.category]) {
            avgByCategory[p.category] = { total: 0, count: 0 };
        }
        avgByCategory[p.category].total += p.price;
        avgByCategory[p.category].count += 1;
    });
    Object.keys(avgByCategory).forEach(cat => {
        const avg = avgByCategory[cat].total / avgByCategory[cat].count;
        logOutput(`  ${cat}: $${avg.toFixed(2)}`);
    });
    logOutput();

    logOutput('// 3. Total inventory value:');
    const totalValue = products
        .filter(p => p.inStock)
        .reduce((sum, p) => sum + p.price, 0);
    logOutput(`$${totalValue}\n`);

    logOutput('// 4. Products rated > 4.3:');
    const highRated = products
        .filter(p => p.rating > 4.3)
        .sort((a, b) => b.rating - a.rating)
        .map(p => `${p.name} (${p.rating})`);
    logOutput(`${JSON.stringify(highRated)}\n`);

    logOutput('// 5. Price statistics:');
    const prices = products.map(p => p.price);
    const minPrice = Math.min(...prices);
    const maxPrice = Math.max(...prices);
    const avgPrice = prices.reduce((a, b) => a + b, 0) / prices.length;
    logOutput(`Min: $${minPrice}, Max: $${maxPrice}, Avg: $${avgPrice.toFixed(2)}`);

    displayOutput('output-products', consoleBuffer.join('\n'));
}

function runBlogPosts() {
    consoleBuffer = [];
    logOutput('=== Blog Posts - Complex Aggregations ===\n');

    const posts = [
        { id: 1, title: 'JavaScript Basics', author: 'Alice', views: 1500, comments: 25, published: true },
        { id: 2, title: 'React Hooks', author: 'Bob', views: 3200, comments: 45, published: true },
        { id: 3, title: 'TypeScript Tips', author: 'Alice', views: 2100, comments: 32, published: true },
        { id: 4, title: 'CSS Grid', author: 'Charlie', views: 800, comments: 12, published: false }
    ];

    logOutput('// 1. Published posts by Alice:');
    const alicePosts = posts
        .filter(p => p.author === 'Alice' && p.published)
        .map(p => p.title);
    logOutput(`${JSON.stringify(alicePosts)}\n`);

    logOutput('// 2. Total views by author:');
    const viewsByAuthor = posts.reduce((totals, post) => {
        totals[post.author] = (totals[post.author] || 0) + post.views;
        return totals;
    }, {});
    logOutput(`${JSON.stringify(viewsByAuthor)}\n`);

    logOutput('// 3. Average engagement (views + comments):');
    const avgEngagement = posts
        .filter(p => p.published)
        .reduce((sum, p) => sum + (p.views + p.comments), 0) / posts.filter(p => p.published).length;
    logOutput(`${avgEngagement.toFixed(0)}\n`);

    logOutput('// 4. Most viewed post:');
    const mostViewed = posts.reduce((max, p) => p.views > max.views ? p : max);
    logOutput(`${JSON.stringify({ title: mostViewed.title, views: mostViewed.views })}\n`);

    logOutput('// 5. Post summaries:');
    const summaries = posts
        .filter(p => p.published)
        .map(p => `${p.title} by ${p.author} (${p.views} views)`);
    summaries.forEach(s => logOutput(`  - ${s}`));

    displayOutput('output-posts', consoleBuffer.join('\n'));
}

function runDataPipeline() {
    consoleBuffer = [];
    logOutput('=== Data Pipeline - Chained Transformations ===\n');

    const rawData = [
        { id: 1, name: 'Product A', price: 100, quantity: 5, category: 'Electronics' },
        { id: 2, name: 'Product B', price: 50, quantity: 0, category: 'Books' },
        { id: 3, name: 'Product C', price: 200, quantity: 3, category: 'Electronics' },
        { id: 4, name: 'Product D', price: 30, quantity: 10, category: 'Books' }
    ];

    logOutput('Raw data:');
    logOutput(`${JSON.stringify(rawData)}\n`);

    logOutput('// Pipeline: Filter available -> Calculate total -> Group by category\n');

    // Step 1: Filter available
    logOutput('Step 1: Filter in-stock products (quantity > 0)');
    const available = rawData.filter(p => p.quantity > 0);
    logOutput(`Count: ${available.length}\n`);

    // Step 2: Calculate inventory value
    logOutput('Step 2: Add inventory value');
    const withValue = available.map(p => ({
        ...p,
        inventoryValue: p.price * p.quantity
    }));
    withValue.forEach(p => {
        logOutput(`  ${p.name}: $${p.inventoryValue}`);
    });
    logOutput();

    // Step 3: Group by category
    logOutput('Step 3: Group by category');
    const grouped = withValue.reduce((groups, product) => {
        const cat = product.category;
        groups[cat] = groups[cat] || [];
        groups[cat].push({
            name: product.name,
            value: product.inventoryValue
        });
        return groups;
    }, {});

    Object.keys(grouped).forEach(category => {
        const total = grouped[category].reduce((sum, p) => sum + p.value, 0);
        logOutput(`\n  ${category}:`);
        grouped[category].forEach(p => {
            logOutput(`    - ${p.name}: $${p.value}`);
        });
        logOutput(`    Total: $${total}`);
    });

    displayOutput('output-pipeline', consoleBuffer.join('\n'));
}
