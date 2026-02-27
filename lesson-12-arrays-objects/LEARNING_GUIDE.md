# Learning Guide: Arrays & Objects

A comprehensive step-by-step guide to mastering arrays and objects in JavaScript.

## Table of Contents

1. [Arrays and Array Methods Overview](#step-1-arrays-and-array-methods-overview)
2. [map() Transformation](#step-2-map-transformation)
3. [filter() Selection](#step-3-filter-selection)
4. [reduce() Accumulation](#step-4-reduce-accumulation)
5. [find(), findIndex(), some(), every()](#step-5-search-and-test-methods)
6. [Immutability and Non-Mutating Methods](#step-6-immutability-and-non-mutating-methods)
7. [Objects and Property Access](#step-7-objects-and-property-access)
8. [Destructuring Arrays and Objects](#step-8-destructuring-arrays-and-objects)
9. [Spread Operator](#step-9-spread-operator)
10. [Real-World Patterns](#step-10-real-world-patterns)

---

## Step 1: Arrays and Array Methods Overview

### What is an Array?

An array is an ordered collection of values. Arrays can contain any type of data: numbers, strings, objects, even other arrays.

```javascript
const numbers = [1, 2, 3, 4, 5];
const mixed = [1, 'hello', true, { name: 'Alice' }, [1, 2]];
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' }
];
```

### Why Array Methods Matter

Instead of manually looping with `for`, array methods:
- Are more concise and readable
- Handle complicated logic
- Enable functional programming
- Prevent common mistakes
- Chain together for power

### Array Methods Overview

| Method | Purpose | Returns | Mutates? | Returns What? |
|--------|---------|---------|----------|---------------|
| `map()` | Transform elements | New array | No | Modified elements |
| `filter()` | Select matching | New array | No | Matching elements |
| `reduce()` | Accumulate | Single value | No | Computed value |
| `find()` | Get first match | Element | No | First match or undefined |
| `findIndex()` | Get match index | Number | No | Index or -1 |
| `some()` | Any match? | Boolean | No | true/false |
| `every()` | All match? | Boolean | No | true/false |
| `includes()` | Contains? | Boolean | No | true/false |
| `forEach()` | Loop over | undefined | Maybe | Nothing |
| `slice()` | Copy portion | New array | No | Portion copy |
| `concat()` | Combine arrays | New array | No | Combined array |
| `splice()` | Insert/remove | Removed items | YES | Removed items |
| `sort()` | Sort in place | Sorted array | YES | Sorted array |
| `reverse()` | Reverse in place | Reversed array | YES | Reversed array |

### Key Principle: Immutability

In modern JavaScript, prefer methods that **don't mutate** the original array:

```javascript
const arr = [1, 2, 3, 4, 5];

// MUTATING (avoid in most cases)
arr.push(6);           // Modifies arr
arr.sort((a, b) => b - a); // Modifies arr
arr.splice(1, 1);      // Modifies arr

// NON-MUTATING (prefer)
const longer = [...arr, 6];        // Doesn't mutate arr
const sorted = [...arr].sort((a, b) => b - a); // Doesn't mutate arr
const removed = arr.filter((_, i) => i !== 1); // Doesn't mutate arr
```

---

## Step 2: map() Transformation

### What Does map() Do?

`map()` transforms each element in an array and returns a new array with the transformed elements.

**Syntax**: `array.map((element, index, array) => { ... })`

**Returns**: A new array of the same length with transformed elements

**Mutates original?**: NO

### Simple Example

```javascript
const numbers = [1, 2, 3, 4, 5];

// Double each number
const doubled = numbers.map(n => n * 2);
// Result: [2, 4, 6, 8, 10]

// Add 10 to each
const plusTen = numbers.map(n => n + 10);
// Result: [11, 12, 13, 14, 15]
```

### Working with Objects

```javascript
const users = [
    { id: 1, name: 'Alice', age: 25 },
    { id: 2, name: 'Bob', age: 30 },
    { id: 3, name: 'Charlie', age: 28 }
];

// Extract just names
const names = users.map(user => user.name);
// Result: ['Alice', 'Bob', 'Charlie']

// Create display strings
const displays = users.map(user => `${user.name} (${user.age})`);
// Result: ['Alice (25)', 'Bob (30)', 'Charlie (28)']

// Create new objects with selected fields
const summaries = users.map(user => ({
    name: user.name,
    isAdult: user.age >= 18
}));
```

### Common Patterns

```javascript
// Convert strings to numbers
const strings = ['10', '20', '30'];
const numbers = strings.map(Number);
// Result: [10, 20, 30]

// Convert text to HTML
const items = ['Apple', 'Banana', 'Orange'];
const html = items.map(item => `<li>${item}</li>`);
// Result: ['<li>Apple</li>', '<li>Banana</li>', '<li>Orange</li>']

// Calculate derived values
const prices = [100, 50, 75];
const withTax = prices.map(p => p * 1.1); // Add 10% tax
// Result: [110, 55, 82.5]
```

### Key Insight

`map()` is perfect when:
- You need a new array of the same length
- Each new element depends on the old one
- You need to extract properties
- You need to format data

---

## Step 3: filter() Selection

### What Does filter() Do?

`filter()` keeps only elements that pass a test, creating a new array.

**Syntax**: `array.filter((element, index, array) => { ... })`

**Returns**: A new array with only elements where the function returns `true`

**Mutates original?**: NO

### Simple Example

```javascript
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

// Keep only even numbers
const evens = numbers.filter(n => n % 2 === 0);
// Result: [2, 4, 6, 8, 10]

// Keep only numbers greater than 5
const large = numbers.filter(n => n > 5);
// Result: [6, 7, 8, 9, 10]
```

### Working with Objects

```javascript
const users = [
    { name: 'Alice', age: 25, active: true },
    { name: 'Bob', age: 30, active: false },
    { name: 'Charlie', age: 22, active: true }
];

// Find active users
const active = users.filter(u => u.active === true);
// Same as: users.filter(u => u.active)

// Find adults (age >= 18)
const adults = users.filter(u => u.age >= 18);
// Result: [Alice, Bob, Charlie]

// Find children
const children = users.filter(u => u.age < 18);
// Result: []
```

### Complex Conditions

```javascript
const products = [
    { name: 'Laptop', price: 1200, inStock: true, rating: 4.5 },
    { name: 'Mouse', price: 25, inStock: false, rating: 4.0 },
    { name: 'Keyboard', price: 80, inStock: true, rating: 4.8 }
];

// In-stock AND expensive (> $100)
const expensive = products.filter(p => p.inStock && p.price > 100);
// Result: [Laptop]

// In stock OR highly rated (>= 4.5)
const desirable = products.filter(p => p.inStock || p.rating >= 4.5);
// Result: [Laptop, Keyboard]
```

### Removing Items

```javascript
const numbers = [1, 2, 3, 4, 5];

// Remove a specific value
const removed = numbers.filter(n => n !== 3);
// Result: [1, 2, 4, 5]

// Remove falsy values
const mixed = [1, 0, 'hello', '', null, 'world', false, 42];
const truthy = mixed.filter(Boolean);
// Result: [1, 'hello', 'world', 42]
```

### Key Insight

`filter()` is perfect when:
- You need a subset of the original array
- You want to remove items matching a condition
- You want to validate/select data
- You need to keep only truthy or falsy values

---

## Step 4: reduce() Accumulation

### What Does reduce() Do?

`reduce()` combines all elements into a single value using an accumulator.

**Syntax**: `array.reduce((accumulator, element, index, array) => { ... }, initialValue)`

**Returns**: The final accumulated value

**Mutates original?**: NO

### Simple Example: Sum

```javascript
const numbers = [1, 2, 3, 4, 5];

// Sum all numbers
const sum = numbers.reduce((total, num) => {
    return total + num;
}, 0);
// Result: 15

// More concise
const sum = numbers.reduce((total, num) => total + num, 0);
```

### How reduce() Works Step by Step

```javascript
// Step by step for [1, 2, 3]
Initial value (accumulator) = 0

Iteration 1: total = 0, num = 1 => returns 0 + 1 = 1
Iteration 2: total = 1, num = 2 => returns 1 + 2 = 3
Iteration 3: total = 3, num = 3 => returns 3 + 3 = 6

Final result: 6
```

### More Examples

```javascript
// Calculate product
const nums = [2, 3, 4];
const product = nums.reduce((acc, n) => acc * n, 1);
// Result: 24

// Find maximum
const max = numbers.reduce((largest, num) =>
    num > largest ? num : largest
, numbers[0]);
// Result: 5 (same as Math.max(...numbers))

// Find minimum
const min = numbers.reduce((smallest, num) =>
    num < smallest ? num : smallest
, numbers[0]);
```

### Accumulating to Objects

```javascript
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];

// Count occurrences
const counts = fruits.reduce((acc, fruit) => {
    acc[fruit] = (acc[fruit] || 0) + 1;
    return acc;
}, {});
// Result: { apple: 3, banana: 2, orange: 1 }

// Group by length
const byLength = fruits.reduce((acc, fruit) => {
    const len = fruit.length;
    acc[len] = acc[len] || [];
    acc[len].push(fruit);
    return acc;
}, {});
// Result: { 5: ['apple'], 6: ['banana', 'orange'] }
```

### Chaining Data Transformations

```javascript
const startingBalance = 100;
const transactions = [
    { type: 'deposit', amount: 50 },
    { type: 'withdrawal', amount: 20 },
    { type: 'deposit', amount: 30 }
];

const finalBalance = transactions.reduce((balance, transaction) => {
    if (transaction.type === 'deposit') {
        return balance + transaction.amount;
    } else {
        return balance - transaction.amount;
    }
}, startingBalance);
// Result: 160
```

### Key Insight

`reduce()` is perfect when:
- You need to combine multiple values into one
- You're counting, summing, or aggregating
- You're grouping items
- You're building new data structures
- You're processing sequences

---

## Step 5: Search and Test Methods

### find() - Get First Match

**Purpose**: Get the first element that passes a test

**Syntax**: `array.find((element, index, array) => { ... })`

**Returns**: The element, or `undefined` if not found

```javascript
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
];

// Find user by ID
const user = users.find(u => u.id === 2);
// Result: { id: 2, name: 'Bob' }

// Find non-existent user
const notFound = users.find(u => u.id === 999);
// Result: undefined

// Always check for undefined!
if (notFound) {
    console.log(notFound.name); // Won't execute
}
```

### findIndex() - Get Index of Match

**Purpose**: Get the index (position) of the first matching element

**Syntax**: `array.findIndex((element, index, array) => { ... })`

**Returns**: The index, or `-1` if not found

```javascript
const users = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' }
];

// Find index of user
const index = users.findIndex(u => u.name === 'Bob');
// Result: 1

// Use index to update
if (index !== -1) {
    users[index].name = 'Robert'; // Update Bob
}

// Find non-existent
const notFoundIndex = users.findIndex(u => u.name === 'David');
// Result: -1
```

### some() - Any Match?

**Purpose**: Check if at least ONE element passes a test

**Syntax**: `array.some((element, index, array) => { ... })`

**Returns**: `true` if any element matches, otherwise `false`

```javascript
const numbers = [1, 2, 3, 4, 5];

// Is there an even number?
const hasEven = numbers.some(n => n % 2 === 0);
// Result: true

// Is there a number > 10?
const hasLarge = numbers.some(n => n > 10);
// Result: false

// Practical: validate form
const users = [
    { name: 'Alice', email: 'alice@test.com' },
    { name: 'Bob', email: '' },
    { name: 'Charlie', email: 'charlie@test.com' }
];

const hasInvalidEmail = users.some(u => u.email === '');
// Result: true - some user has empty email
```

### every() - All Match?

**Purpose**: Check if ALL elements pass a test

**Syntax**: `array.every((element, index, array) => { ... })`

**Returns**: `true` if all elements match, otherwise `false`

```javascript
const numbers = [2, 4, 6, 8];

// Are all even?
const allEven = numbers.every(n => n % 2 === 0);
// Result: true

// Are all > 5?
const allLarge = numbers.every(n => n > 5);
// Result: false

// Practical: validate all users have emails
const users = [
    { name: 'Alice', email: 'alice@test.com' },
    { name: 'Bob', email: 'bob@test.com' }
];

const allHaveEmail = users.every(u => u.email !== '');
// Result: true - all users have emails
```

### Comparison

```javascript
const arr = [1, 2, 3, 4, 5];

// some() - at least one            // every() - all of them
arr.some(n => n > 3)   // true       arr.every(n => n > 3)   // false
arr.some(n > 0)        // true       arr.every(n > 0)        // true
arr.some(n < 0)        // false      arr.every(n < 0)        // false
```

---

## Step 6: Immutability and Non-Mutating Methods

### What is Immutability?

Immutability means not changing the original data. When you immutably modify data, you create new data instead.

**Why immutability matters**:
- Prevents bugs from unexpected mutations
- Required for React and Redux
- Makes code easier to understand
- Allows easy undo/redo
- Better for concurrent code

### Non-Mutating Methods

```javascript
const arr = [1, 2, 3, 4, 5];

// slice() - get a portion (non-mutating)
const portion = arr.slice(1, 4); // [2, 3, 4]
// Original unchanged: [1, 2, 3, 4, 5]

// splice() - remove/insert (MUTATING - avoid!)
arr.splice(1, 1); // Removes index 1
// Now arr = [1, 3, 4, 5] - MODIFIED!

// concat() - combine (non-mutating)
const combined = arr.concat([6, 7]);
// arr still = [1, 3, 4, 5]

// Spread - copy (non-mutating)
const copy = [...arr];
copy[0] = 999; // arr[0] still = 1
```

### Immutable Patterns

```javascript
const original = [1, 2, 3, 4, 5];

// Add item (immutably)
const added = [...original, 6];
const addedStart = [0, ...original];

// Remove item (immutably)
const index = 2;
const removed = [
    ...original.slice(0, index),
    ...original.slice(index + 1)
];

// Update item at index (immutably)
const updated = [
    ...original.slice(0, index),
    999,
    ...original.slice(index + 1)
];

// Or with map
const updated2 = original.map((item, i) =>
    i === index ? 999 : item
);
```

### Immutable Object Updates

```javascript
const user = { name: 'Alice', age: 25 };

// Update one property (immutably)
const updated = { ...user, age: 26 };
// user.age still = 25

// Update nested property
const user2 = {
    name: 'Bob',
    address: { city: 'NYC', zip: '10001' }
};

const updated2 = {
    ...user2,
    address: { ...user2.address, city: 'LA' }
};
// user2.address.city still = 'NYC'
```

### Mutating Methods to Avoid

```javascript
const arr = [1, 2, 3];

// BAD - these mutate!
arr.push(4);           // Adds to end
arr.unshift(0);        // Adds to start
arr.pop();             // Removes from end
arr.shift();           // Removes from start
arr.splice(1, 1);      // Removes elements
arr.sort();            // Sorts in place
arr.reverse();         // Reverses in place

// GOOD - these don't mutate
const with4 = [...arr, 4];
const with0 = [0, ...arr];
const withoutLast = arr.slice(0, -1);
const withoutFirst = arr.slice(1);
const sorted = [...arr].sort();
const reversed = [...arr].reverse();
```

---

## Step 7: Objects and Property Access

### What are Objects?

Objects are collections of key-value pairs. They store related data together.

```javascript
const person = {
    name: 'Alice',
    age: 25,
    email: 'alice@test.com'
};
```

### Accessing Properties

```javascript
const person = { name: 'Alice', age: 25 };

// Dot notation
console.log(person.name);    // 'Alice'
console.log(person.age);     // 25

// Bracket notation
console.log(person['name']); // 'Alice'
console.log(person['age']);  // 25

// Dynamic access (requires bracket notation)
const prop = 'name';
console.log(person[prop]);   // 'Alice'
```

### Modifying Properties

```javascript
// Add property
person.email = 'alice@test.com';
// or
person['phone'] = '555-1234';

// Update property
person.age = 26;

// Delete property
delete person.phone;
```

### Object.keys(), Object.values(), Object.entries()

```javascript
const person = { name: 'Alice', age: 25, city: 'NYC' };

// Get all keys
Object.keys(person);        // ['name', 'age', 'city']

// Get all values
Object.values(person);      // ['Alice', 25, 'NYC']

// Get key-value pairs
Object.entries(person);     // [['name', 'Alice'], ['age', 25], ['city', 'NYC']]
```

### Iterating Over Objects

```javascript
// for...in loop
for (const key in person) {
    if (person.hasOwnProperty(key)) {
        console.log(`${key}: ${person[key]}`);
    }
}

// Object.keys() + forEach
Object.keys(person).forEach(key => {
    console.log(`${key}: ${person[key]}`);
});

// Object.entries() (modern)
Object.entries(person).forEach(([key, value]) => {
    console.log(`${key}: ${value}`);
});
```

### Object.assign() - Copying and Merging

```javascript
// Copy object
const original = { a: 1, b: 2 };
const copy = Object.assign({}, original);

// Merge objects (later values override earlier)
const defaults = { theme: 'light', lang: 'en' };
const userSettings = { theme: 'dark' };
const merged = Object.assign({}, defaults, userSettings);
// Result: { theme: 'dark', lang: 'en' }
```

### Important: Shallow Copy

```javascript
const original = {
    name: 'Alice',
    address: { city: 'NYC' }
};

// Shallow copy - nested objects are still shared!
const copy = Object.assign({}, original);
copy.address.city = 'LA';
// original.address.city is now 'LA' too!

// For shallow nesting, spread recursively
const copy2 = {
    ...original,
    address: { ...original.address }
};
copy2.address.city = 'Boston';
// original stays unchanged
```

---

## Step 8: Destructuring Arrays and Objects

### Array Destructuring

**Purpose**: Extract values from arrays with concise syntax

```javascript
const arr = [1, 2, 3, 4, 5];

// Extract first and second
const [first, second] = arr;
// first = 1, second = 2

// Extract with skipping
const [a, , c] = arr;
// a = 1, c = 3 (skipped index 1)

// Extract rest with spread
const [x, ...rest] = arr;
// x = 1, rest = [2, 3, 4, 5]

// Default values
const [p = 0, q = 0] = [5];
// p = 5, q = 0 (default)
```

### Object Destructuring

**Purpose**: Extract properties from objects with concise syntax

```javascript
const person = { name: 'Alice', age: 25, city: 'NYC' };

// Extract properties
const { name, age } = person;
// name = 'Alice', age = 25

// Rename properties
const { name: personName, age: personAge } = person;
// personName = 'Alice', personAge = 25

// Default values
const { name, status = 'active' } = person;
// status = 'active' (default)

// Rest operator
const { name, ...other } = person;
// other = { age: 25, city: 'NYC' }
```

### Nested Destructuring

```javascript
const user = {
    id: 1,
    name: 'Alice',
    address: {
        street: '123 Main St',
        city: 'NYC'
    }
};

// Extract nested property
const { name, address: { city } } = user;
// name = 'Alice', city = 'NYC'

// Rename nested
const { address: { city: userCity } } = user;
// userCity = 'NYC'
```

### Destructuring in Function Parameters

```javascript
// Instead of:
function greet(person) {
    console.log(`Hello, ${person.name}`);
}

// Do this:
function greet({ name }) {
    console.log(`Hello, ${name}`);
}

// With defaults:
function show({ title = 'Untitled', author = 'Unknown' } = {}) {
    console.log(`${title} by ${author}`);
}

show({ title: 'My Book' });
// Output: "My Book by Unknown"
```

### Array of Objects Destructuring

```javascript
const users = [
    { name: 'Alice', role: 'admin' },
    { name: 'Bob', role: 'user' }
];

// Extract names from first two users
const [{ name: name1 }, { name: name2 }] = users;
// name1 = 'Alice', name2 = 'Bob'

// Map with destructuring
const roles = users.map(({ name, role }) => `${name}: ${role}`);
// ['Alice: admin', 'Bob: user']
```

---

## Step 9: Spread Operator

### Spread with Arrays

**Purpose**: Expand array elements in-place

```javascript
// Copy array
const original = [1, 2, 3];
const copy = [...original];

// Combine arrays
const arr1 = [1, 2];
const arr2 = [3, 4];
const combined = [...arr1, ...arr2];
// [1, 2, 3, 4]

// Insert elements
const inserted = [1, 2, ...arr2, 5];
// [1, 2, 3, 4, 5]

// Flatten one level
const nested = [[1, 2], [3, 4]];
const flattened = [...nested[0], ...nested[1]];
// [1, 2, 3, 4]
```

### Spread with Objects

**Purpose**: Copy and merge objects

```javascript
// Copy object
const original = { a: 1, b: 2 };
const copy = { ...original };

// Merge objects
const obj1 = { a: 1, b: 2 };
const obj2 = { b: 3, c: 4 };
const merged = { ...obj1, ...obj2 };
// { a: 1, b: 3, c: 4 } - obj2.b overrides

// Override properties
const updated = { ...original, a: 99, d: 4 };
// { a: 99, b: 2, d: 4 }
```

### Spread in Function Arguments

**Purpose**: Pass array elements as separate arguments

```javascript
// Without spread
Math.max(1, 2, 3, 4, 5);

// With spread
const numbers = [1, 2, 3, 4, 5];
Math.max(...numbers);  // Same as above

// Other examples
Math.min(...numbers);
Array.from(new Set(...[numbers])); // Spread for deduplication
```

### Rest Parameters

**Purpose**: Collect remaining arguments/elements

```javascript
// Rest in function definition
function sum(...numbers) {
    return numbers.reduce((a, b) => a + b, 0);
}
sum(1, 2, 3, 4, 5); // 15

// Rest in destructuring
const [first, ...rest] = [1, 2, 3, 4, 5];
// first = 1, rest = [2, 3, 4, 5]

const { a, ...other } = { a: 1, b: 2, c: 3 };
// a = 1, other = { b: 2, c: 3 }
```

---

## Step 10: Real-World Patterns

### Pattern 1: Filter and Map

**Use case**: Select and transform data

```javascript
const products = [
    { name: 'Laptop', price: 1200, inStock: true },
    { name: 'Mouse', price: 25, inStock: false },
    { name: 'Keyboard', price: 80, inStock: true }
];

// Get names of in-stock products
const available = products
    .filter(p => p.inStock)
    .map(p => p.name);
// ['Laptop', 'Keyboard']

// With price under $100
const affordable = products
    .filter(p => p.inStock && p.price < 100)
    .map(p => ({ name: p.name, price: p.price }));
// [{ name: 'Keyboard', price: 80 }]
```

### Pattern 2: Group By Category

**Use case**: Organize data into groups

```javascript
const items = [
    { name: 'Apple', category: 'fruit' },
    { name: 'Banana', category: 'fruit' },
    { name: 'Carrot', category: 'vegetable' }
];

const grouped = items.reduce((groups, item) => {
    const cat = item.category;
    groups[cat] = groups[cat] || [];
    groups[cat].push(item.name);
    return groups;
}, {});

// Result:
// {
//   fruit: ['Apple', 'Banana'],
//   vegetable: ['Carrot']
// }
```

### Pattern 3: Count Occurrences

**Use case**: Tally up frequencies

```javascript
const ratings = [5, 5, 4, 5, 3, 4, 4, 5];

const counts = ratings.reduce((acc, rating) => {
    acc[rating] = (acc[rating] || 0) + 1;
    return acc;
}, {});

// Result:
// {
//   3: 1,
//   4: 3,
//   5: 4
// }
```

### Pattern 4: Find and Transform

**Use case**: Locate and update specific data

```javascript
const users = [
    { id: 1, name: 'Alice', status: 'active' },
    { id: 2, name: 'Bob', status: 'inactive' },
    { id: 3, name: 'Charlie', status: 'active' }
];

// Find and return modified version
const user = users.find(u => u.id === 2);
const updated = user ? {
    ...user,
    status: 'active',
    lastLogin: new Date()
} : null;

// Or in one go with findIndex
const index = users.findIndex(u => u.id === 2);
if (index !== -1) {
    const newUsers = [
        ...users.slice(0, index),
        { ...users[index], status: 'active' },
        ...users.slice(index + 1)
    ];
}
```

### Pattern 5: Flatten and Process

**Use case**: Combine nested data

```javascript
const orders = [
    { id: 1, items: [
        { name: 'Item 1', price: 10 },
        { name: 'Item 2', price: 20 }
    ]},
    { id: 2, items: [
        { name: 'Item 3', price: 15 }
    ]}
];

// Get all items
const allItems = orders
    .map(order => order.items)
    .flat();

// Or with flatMap
const allItems2 = orders.flatMap(order => order.items);

// Calculate total
const total = allItems
    .reduce((sum, item) => sum + item.price, 0);
// 45
```

### Pattern 6: Validate Data

**Use case**: Check if data meets criteria

```javascript
const users = [
    { name: 'Alice', email: 'alice@test.com', age: 25 },
    { name: 'Bob', email: '', age: 30 },
    { name: 'Charlie', email: 'charlie@test.com', age: 22 }
];

// Validation checks
const hasInvalidEmail = users.some(u => u.email === '');
const allAdults = users.every(u => u.age >= 18);
const hasTeenager = users.some(u => u.age < 18);

console.log(hasInvalidEmail); // true
console.log(allAdults);       // true
console.log(hasTeenager);     // false
```

### Pattern 7: Build Statistics

**Use case**: Calculate aggregate information

```javascript
const students = [
    { name: 'Alice', score: 90 },
    { name: 'Bob', score: 85 },
    { name: 'Charlie', score: 95 }
];

const stats = {
    count: students.length,
    total: students.reduce((sum, s) => sum + s.score, 0),
    average: students.reduce((sum, s) => sum + s.score, 0) / students.length,
    highest: Math.max(...students.map(s => s.score)),
    lowest: Math.min(...students.map(s => s.score))
};

// Result:
// {
//   count: 3,
//   total: 270,
//   average: 90,
//   highest: 95,
//   lowest: 85
// }
```

---

## Common Mistakes to Avoid

### Mistake 1: Forgetting Return Value in map()

```javascript
// WRONG - no return
const doubled = numbers.map(n => {
    n * 2  // Implicit undefined!
});

// RIGHT
const doubled = numbers.map(n => {
    return n * 2;
});

// OR - implicit return with arrow function
const doubled = numbers.map(n => n * 2);
```

### Mistake 2: Mutating in forEach

```javascript
// WRONG - mutates original
items.forEach(item => {
    item.price = item.price * 1.1; // Changes original!
});

// RIGHT - create new array
const updated = items.map(item => ({
    ...item,
    price: item.price * 1.1
}));
```

### Mistake 3: Wrong Reduce Initial Value

```javascript
// WRONG - no initial value for sum
const sum = numbers.reduce((acc, n) => acc + n);
// Fails if array is empty!

// RIGHT
const sum = numbers.reduce((acc, n) => acc + n, 0);
```

### Mistake 4: find() Returns Undefined

```javascript
// WRONG - might not exist
const user = users.find(u => u.id === 999);
console.log(user.name); // ERROR!

// RIGHT - check first
const user = users.find(u => u.id === 999);
if (user) {
    console.log(user.name);
}

// OR - use optional chaining
console.log(user?.name);
```

### Mistake 5: Shallow Copy Limitation

```javascript
// WRONG - nested objects still shared
const copy = { ...original };
copy.nested.value = 'new';
// original.nested.value also changed!

// RIGHT - spread nested objects too
const copy = {
    ...original,
    nested: { ...original.nested }
};
```

### Mistake 6: Forgetting Immutability

```javascript
// WRONG - mutates original
users[0].name = 'NewName';

// RIGHT - create new array
const updated = users.map((user, i) =>
    i === 0 ? { ...user, name: 'NewName' } : user
);
```

---

## Performance Notes

### Method Performance

| Method | Time | Notes |
|--------|------|-------|
| `map()` | O(n) | Always processes all elements |
| `filter()` | O(n) | Always checks all elements |
| `find()` | O(n) | Stops at first match |
| `includes()` | O(n) | Stops at first match |
| `some()` | O(n) | Stops when true |
| `every()` | O(n) | Stops when false |
| `reduce()` | O(n) | Always processes all |
| `sort()` | O(n log n) | Time varies by implementation |

### Tips

1. **Avoid unnecessary loops**: Chain methods instead of looping multiple times
2. **Use early-exit methods**: Prefer `find()` over `filter()[0]`
3. **Avoid nested loops**: Use `reduce()` with Objects/Maps for grouping
4. **Be careful with spread**: Creating copies has memory cost

---

## When to Use Each Method

| Need | Use |
|------|-----|
| Transform data | `map()` |
| Select data | `filter()` |
| Create single value | `reduce()` |
| Get one element | `find()` |
| Check condition | `some()` / `every()` |
| Loop without caring | `forEach()` |
| Copy array | `...spread` or `slice()` |
| Sort | `[...arr].sort()` (non-mutating) |
| Combine arrays | `concat()` or `...spread` |
| Get object keys | `Object.keys()` |

---

## Summary

Master these concepts and you'll be proficient with arrays and objects:

1. **Array methods** transform, filter, and aggregate data
2. **Objects** store organized data
3. **Destructuring** makes code concise
4. **Spread operator** enables immutability
5. **Chaining** enables powerful transformations
6. **Immutability** prevents bugs and enables advanced patterns

Practice these patterns repeatedly, and they'll become second nature!
