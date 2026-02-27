# Lesson 12: Working with Arrays & Objects

Master data structures and manipulation techniques in JavaScript. This comprehensive lesson covers array methods, object operations, destructuring, spread operators, and real-world patterns.

## Overview

Working with arrays and objects is fundamental to JavaScript development. This lesson teaches you how to effectively manipulate these data structures using modern JavaScript patterns.

### What You'll Learn

- **Array Methods**: Transform, filter, and reduce collections of data
- **Object Operations**: Access, modify, and organize object properties
- **Destructuring**: Extract values with concise syntax
- **Spread Operator**: Combine and copy data immutably
- **Complex Patterns**: Chain methods for powerful transformations
- **Real-World Applications**: Process realistic data scenarios

## Key Concepts

### 1. Array Methods

Array methods are the backbone of functional JavaScript programming. Each method serves a specific purpose:

#### Transformation
- **map()**: Transform each element → new array
- **flatMap()**: Transform and flatten in one step

#### Selection
- **filter()**: Keep only matching elements
- **find()**: Get first matching element
- **findIndex()**: Get index of first match

#### Aggregation
- **reduce()**: Combine into single value
- **some()**: Check if any match condition
- **every()**: Check if all match condition

#### Non-Mutating Modifications
- **slice()**: Extract portion without mutation
- **concat()**: Combine arrays
- **fold()**: Flatten nested arrays

#### Mutating Methods (Avoid in Functional Code)
- **splice()**: Insert/remove elements
- **sort()**: Sort in-place
- **reverse()**: Reverse in-place
- **push/pop/shift/unshift**: Add/remove elements

### 2. Object Operations

Objects are key-value data structures. JavaScript provides utilities for working with object properties:

- **Object.keys()**: Get array of property names
- **Object.values()**: Get array of property values
- **Object.entries()**: Get array of [key, value] pairs
- **Object.assign()**: Merge objects (shallow copy)
- **Property Access**: Dot notation vs bracket notation
- **for...in**: Iterate over enumerable properties

### 3. Destructuring

Destructuring provides concise syntax for extracting values:

```javascript
// Array destructuring
const [first, second, ...rest] = [1, 2, 3, 4, 5];

// Object destructuring
const { name, age, nested: { city } } = person;

// With defaults
const [a = 10, b = 20] = [5];

// Skipping elements
const [x, , z] = [1, 2, 3];
```

### 4. Spread Operator

The spread operator `...` expands elements:

```javascript
// Copy array
const copy = [...original];

// Combine arrays
const combined = [...arr1, ...arr2];

// Merge objects
const merged = { ...obj1, ...obj2 };

// Function arguments
Math.max(...numbers);
```

### 5. Method Chaining

Chain methods for powerful transformations:

```javascript
const result = data
    .filter(item => item.active)
    .map(item => item.value)
    .reduce((sum, val) => sum + val, 0);
```

## Files Included

### index.html
Interactive demonstration page with:
- Tab-based navigation for different topics
- Runnable demos with output display
- Console output showing all operations
- Responsive design for mobile devices

### script.js
Comprehensive code demonstrations:
- 1000+ lines of working examples
- 350+ lines of explanatory comments
- All array methods with multiple examples
- Object operations and property manipulation
- Destructuring patterns with edge cases
- Spread operator usage scenarios
- Complex data transformations
- Real-world data examples (users, products, posts)
- Console logging with formatted output

### styles.css
Professional styling:
- Modern gradient design
- Tab navigation interface
- Code output display areas
- Console emulation
- Responsive breakpoints
- Print-friendly styles
- Dark theme for console
- Smooth animations and transitions

### README.md
This file - overview and quick reference

### LEARNING_GUIDE.md
Step-by-step tutorial covering:
- All array methods in detail
- Object manipulation techniques
- Destructuring patterns
- Spread operator applications
- Common mistakes to avoid
- Performance considerations
- Best practices and patterns

### EXERCISE.md
Practical exercises with solutions:
- 5 exercises from easy to hard
- Progressive difficulty increase
- Real-world scenarios
- Complete solutions provided
- Expected outputs shown

## Quick Start

1. Open `index.html` in a web browser
2. Click the navigation buttons to explore different topics
3. Click "Run Demo" buttons to execute examples
4. Check the console output below

## Common Patterns

### Filtering and Mapping

```javascript
const adults = users
    .filter(u => u.age >= 18)
    .map(u => ({ name: u.name, age: u.age }));
```

### Reducing to Totals

```javascript
const total = items.reduce((sum, item) => sum + item.price, 0);
```

### Finding Elements

```javascript
const admin = users.find(u => u.role === 'admin');
const adminIndex = users.findIndex(u => u.role === 'admin');
```

### Grouping Data

```javascript
const grouped = items.reduce((groups, item) => {
    const category = item.category;
    groups[category] = groups[category] || [];
    groups[category].push(item);
    return groups;
}, {});
```

### Extracting Properties

```javascript
const names = users.map(u => u.name);
const ids = users.map(u => u.id);
```

### Immutable Updates

```javascript
// Add item
const updated = [...items, newItem];

// Update item at index
const modified = [
    ...items.slice(0, index),
    { ...items[index], field: newValue },
    ...items.slice(index + 1)
];

// Update object
const newObj = { ...oldObj, field: newValue };
```

## Performance Tips

1. **Choose the Right Method**
   - `includes()` for existence checks (not `some()`)
   - `map()` + `reduce()` for complex transformations
   - `filter()` + `map()` for filtering and transforming

2. **Avoid Unnecessary Iterations**
   ```javascript
   // Bad - loops twice
   const filtered = data.filter(x => x > 5);
   const mapped = filtered.map(x => x * 2);

   // Good - single loop
   const filtered = data.filter(x => x > 5).map(x => x * 2);
   ```

3. **Watch Out for Shallow Copies**
   ```javascript
   // Shallow copy - nested objects still shared
   const shallow = Object.assign({}, original);

   // For nested objects, need deep copy or spread recursively
   const deeper = { ...original, nested: { ...original.nested } };
   ```

4. **Sort Efficiency**
   ```javascript
   // Create copy to avoid mutation
   const sorted = [...array].sort((a, b) => a - b);
   ```

## Common Mistakes

### 1. Mutating Original Data
```javascript
// BAD
const sorted = array.sort((a, b) => a - b); // Mutates original!

// GOOD
const sorted = [...array].sort((a, b) => a - b); // Creates copy
```

### 2. Forgetting Return Values
```javascript
// BAD
items.forEach(item => item.active = true); // Depends on mutation

// GOOD
const updated = items.map(item => ({ ...item, active: true }));
```

### 3. Incorrect Reduce Accumulator
```javascript
// BAD
const sum = numbers.reduce((acc, n) => acc + n); // No initial value!

// GOOD
const sum = numbers.reduce((acc, n) => acc + n, 0); // With initial value
```

### 4. Forgetting Shallow Copy Limitation
```javascript
// BAD
const copy = { ...original }; // Doesn't deep copy nested objects
copy.nested.value = 'new'; // Mutates original.nested too!

// GOOD - for shallow nesting
const copy = { ...original, nested: { ...original.nested } };
```

### 5. Array.find() Returns Undefined
```javascript
// BAD
const user = users.find(u => u.id === 999); // Might be undefined!
console.log(user.name); // Error!

// GOOD
const user = users.find(u => u.id === 999);
if (user) {
    console.log(user.name);
}

// OR
console.log(user?.name); // Optional chaining
```

### 6. Destructuring Non-Existent Properties
```javascript
// BAD
const { phone } = user; // undefined if not present

// GOOD
const { phone = 'N/A' } = user; // Default value
```

## Best Practices

1. **Prefer Immutability**
   - Use spread operator and map() instead of mutation
   - Better for React and state management
   - Easier to reason about

2. **Chain Methods Effectively**
   - Group related operations
   - Use `reduce()` for complex aggregations
   - Consider readability with intermediate variables

3. **Use Descriptive Names**
   ```javascript
   // BAD
   const x = users.filter(u => u.age > 18);

   // GOOD
   const adults = users.filter(u => u.age >= 18);
   ```

4. **Validate Data**
   ```javascript
   // Check before accessing
   if (Array.isArray(items)) {
       items.forEach(item => { ... });
   }
   ```

5. **Use const by Default**
   ```javascript
   // Prevents accidental reassignment
   const items = [1, 2, 3]; // Can mutate contents
   // items = []; // Error!
   ```

## Interactive Demo

The included `index.html` provides:
- **Visual Output**: See results of each operation
- **Live Examples**: Run code and see immediate results
- **Console Emulation**: Track all operations performed
- **Multiple Sections**: Navigate through different topics
- **Real Data**: Work with realistic examples

### Running the Browser Demo

1. Open `index.html` in any modern browser
2. Click tabs to navigate sections
3. Click "Run Demo" for any example
4. Watch the output and console
5. Try modifying code in script.js and refresh

## Further Learning

After this lesson, explore:
- **Pure Functions**: Functions without side effects
- **Functional Composition**: Building complex functions from simple ones
- **Set & Map**: Other data structures with useful methods
- **Regular Expressions**: Pattern matching in strings
- **Async Operations**: Promise chains using similar patterns

## Resources

- [MDN: Array Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array)
- [MDN: Object Methods](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Object)
- [MDN: Destructuring](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Destructuring_assignment)
- [MDN: Spread Syntax](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax)

## Summary

Arrays and objects are central to JavaScript. Master them by:
1. Learning each method's purpose and return value
2. Understanding mutation vs immutability
3. Recognizing patterns like filter-map-reduce
4. Practicing with real data
5. Writing clean, readable code

Use the interactive demonstrations to reinforce learning, then work through the exercises to test your knowledge.

Happy coding!
