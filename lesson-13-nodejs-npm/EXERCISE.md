# Exercises: Node.js & NPM Fundamentals

This file contains 4 exercises to practice the concepts from Lesson 13. Each exercise builds on previous ones and includes complete solutions.

## How to Use This File

1. Read the exercise description
2. Try to implement the solution yourself
3. Compare with the solution provided
4. Run your code and test it

## Exercise 1: Create a Simple Module (Easy)

### Objective
Create a module with string manipulation functions and use it in a test file.

### Instructions

Create a new file called `src/modules/stringTools.js` with the following functions:

1. `capitalize(str)` - Returns string with first letter uppercase
   - Input: "hello" → Output: "Hello"

2. `reverse(str)` - Returns reversed string
   - Input: "hello" → Output: "olleh"

3. `countVowels(str)` - Returns count of vowels (a, e, i, o, u)
   - Input: "hello" → Output: 2

4. `toUpperCase(str)` - Returns string in all uppercase
   - Input: "hello" → Output: "HELLO"

Export all functions using module.exports.

### Solution

**File: `src/modules/stringTools.js`**

```javascript
/**
 * String manipulation utilities
 */

function capitalize(str) {
  if (!str) return str;
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function reverse(str) {
  return str.split('').reverse().join('');
}

function countVowels(str) {
  const vowels = 'aeiouAEIOU';
  return str.split('').filter(char => vowels.includes(char)).length;
}

function toUpperCase(str) {
  return str.toUpperCase();
}

module.exports = {
  capitalize,
  reverse,
  countVowels,
  toUpperCase
};
```

### Testing Your Code

Create a new file `test-stringTools.js` in the root folder:

```javascript
const stringTools = require('./src/modules/stringTools');

console.log('--- String Tools Testing ---\n');

// Test capitalize
console.log('capitalize("hello"):', stringTools.capitalize('hello'));
// Expected: "Hello"

// Test reverse
console.log('reverse("hello"):', stringTools.reverse('hello'));
// Expected: "olleh"

// Test countVowels
console.log('countVowels("hello"):', stringTools.countVowels('hello'));
// Expected: 2

// Test toUpperCase
console.log('toUpperCase("hello"):', stringTools.toUpperCase('hello'));
// Expected: "HELLO"
```

Run it:
```bash
node test-stringTools.js
```

---

## Exercise 2: Use Multiple Modules (Easy)

### Objective
Create a script that uses both the calculator and stringTools modules together.

### Instructions

Create a file called `src/combineModules.js` that:

1. Imports the `calculator` module from `./modules/calculator.js`
2. Imports the `stringTools` module you created
3. Performs the following operations and prints results:
   - Add 15 + 8
   - Multiply 7 * 6
   - Capitalize "node" and reverse it
   - Count vowels in "javascript"

Print results in a formatted way showing what each operation does.

### Solution

**File: `src/combineModules.js`**

```javascript
/**
 * Combining multiple modules demonstration
 */

const calculator = require('./modules/calculator');
const stringTools = require('./modules/stringTools');

console.log('========== Combining Multiple Modules ==========\n');

// Calculator operations
console.log('--- Calculator Operations ---');
const sum = calculator.add(15, 8);
console.log(`15 + 8 = ${sum}`);

const product = calculator.multiply(7, 6);
console.log(`7 * 6 = ${product}\n`);

// String operations
console.log('--- String Operations ---');
const capitalized = stringTools.capitalize('node');
console.log(`capitalize("node") = "${capitalized}"`);

const reversed = stringTools.reverse(capitalized);
console.log(`reverse("${capitalized}") = "${reversed}"`);

const vowelCount = stringTools.countVowels('javascript');
console.log(`countVowels("javascript") = ${vowelCount}\n`);

// Combination: Create summary
console.log('--- Summary ---');
const summary = `Processed ${calculator.add(2, 2)} operations successfully`;
console.log(summary);
```

Run it:
```bash
node src/combineModules.js
```

---

## Exercise 3: Read, Process, and Write Files (Medium)

### Objective
Read data from a file, process it, and write the results to a new file.

### Instructions

1. Create a new data file `data/numbers.txt` with numbers (one per line):
   ```
   10
   20
   30
   40
   50
   ```

2. Create a script `src/processNumbers.js` that:
   - Reads `data/numbers.txt`
   - Splits the content by lines
   - Converts each line to a number
   - Calculates and displays:
     - Sum of all numbers
     - Average of all numbers
     - Smallest number
     - Largest number
   - Writes a summary report to `output/numberReport.txt` with all these statistics

3. Use the fileHandler module for file operations

### Solution

**File: `data/numbers.txt`**

```
10
20
30
40
50
```

**File: `src/processNumbers.js`**

```javascript
/**
 * Process numbers from a file and generate a report
 */

const fs = require('fs');
const path = require('path');
const fileHandler = require('./modules/fileHandler');

console.log('========== Processing Numbers ==========\n');

// Define paths
const inputFile = path.join(__dirname, '../data/numbers.txt');
const outputDir = path.join(__dirname, '../output');
const outputFile = path.join(outputDir, 'numberReport.txt');

// Create output directory if it doesn't exist
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
  console.log(`Created directory: ${outputDir}`);
}

// Read the input file
const content = fileHandler.readFile(inputFile);

if (content) {
  // Parse the numbers
  const numbers = content
    .trim()
    .split('\n')
    .map(line => parseInt(line, 10))
    .filter(num => !isNaN(num));

  // Calculate statistics
  const sum = numbers.reduce((acc, num) => acc + num, 0);
  const average = sum / numbers.length;
  const min = Math.min(...numbers);
  const max = Math.max(...numbers);

  // Create report
  let report = 'Number Statistics Report\n';
  report += '========================\n\n';
  report += `Generated: ${new Date().toLocaleString()}\n`;
  report += `Total Numbers: ${numbers.length}\n`;
  report += `Numbers: ${numbers.join(', ')}\n\n`;
  report += 'Statistics:\n';
  report += `-----------\n`;
  report += `Sum: ${sum}\n`;
  report += `Average: ${average.toFixed(2)}\n`;
  report += `Minimum: ${min}\n`;
  report += `Maximum: ${max}\n`;

  // Write report to file
  const writeSuccess = fileHandler.writeFile(outputFile, report);

  if (writeSuccess) {
    console.log(`Report written to: ${outputFile}\n`);
    console.log('--- Report Content ---');
    console.log(report);
    console.log('--- End Report ---');
  } else {
    console.log('Failed to write report');
  }
} else {
  console.log('Failed to read input file');
}
```

Run it:
```bash
node src/processNumbers.js
```

---

## Exercise 4: Create Multiple Modules That Work Together (Hard)

### Objective
Create a mini application with multiple interdependent modules for managing a student database.

### Instructions

Create the following module structure:

**1. `src/modules/dataStore.js`** - In-memory data storage
- Properties to store students
- Should be a simple object/array

**2. `src/modules/studentManager.js`** - Manages CRUD operations
- Uses dataStore module
- Functions:
  - `addStudent(name, grade)` - Add a new student
  - `getAllStudents()` - Get all students
  - `findByName(name)` - Find student by name
  - `removeStudent(name)` - Remove a student
  - `getStatistics()` - Get total count and average grade

**3. `src/modules/reportGenerator.js`** - Generates reports
- Uses studentManager module
- Functions:
  - `generateStudentList()` - Returns formatted list of all students
  - `generateStatisticsReport()` - Returns formatted statistics

**4. `src/studentApp.js`** - Main application file
- Uses all modules
- Adds sample students
- Generates and prints reports
- Saves report to file using fileHandler

### Solution

**File: `src/modules/dataStore.js`**

```javascript
/**
 * Data store module - Manages student data
 */

// Private data store
const students = [];

// Export methods to manipulate the store
module.exports = {
  addStudent(student) {
    students.push(student);
  },

  getAll() {
    return students;
  },

  removeByName(name) {
    const index = students.findIndex(s => s.name === name);
    if (index !== -1) {
      students.splice(index, 1);
      return true;
    }
    return false;
  },

  clear() {
    students.length = 0;
  }
};
```

**File: `src/modules/studentManager.js`**

```javascript
/**
 * Student manager module - Business logic for students
 */

const dataStore = require('./dataStore');

let idCounter = 1;

module.exports = {
  addStudent(name, grade) {
    if (!name || typeof grade !== 'number') {
      throw new Error('Invalid student data');
    }

    const student = {
      id: idCounter++,
      name: name.trim(),
      grade: Math.max(0, Math.min(100, grade)) // Clamp between 0-100
    };

    dataStore.addStudent(student);
    return student;
  },

  getAllStudents() {
    return dataStore.getAll();
  },

  findByName(name) {
    return dataStore.getAll().find(s =>
      s.name.toLowerCase() === name.toLowerCase()
    );
  },

  removeStudent(name) {
    return dataStore.removeByName(name);
  },

  getStatistics() {
    const all = dataStore.getAll();
    if (all.length === 0) {
      return { total: 0, average: 0 };
    }

    const sum = all.reduce((acc, s) => acc + s.grade, 0);
    return {
      total: all.length,
      average: (sum / all.length).toFixed(2)
    };
  }
};
```

**File: `src/modules/reportGenerator.js`**

```javascript
/**
 * Report generator module - Creates formatted reports
 */

const studentManager = require('./studentManager');

function generateStudentList() {
  const students = studentManager.getAllStudents();

  let report = 'Student List\n';
  report += '============\n\n';

  if (students.length === 0) {
    report += 'No students found.\n';
  } else {
    students.forEach((student, index) => {
      report += `${index + 1}. ${student.name} - Grade: ${student.grade}\n`;
    });
  }

  return report;
}

function generateStatisticsReport() {
  const stats = studentManager.getStatistics();

  let report = 'Statistics Report\n';
  report += '=================\n\n';
  report += `Total Students: ${stats.total}\n`;
  report += `Average Grade: ${stats.average}\n`;

  return report;
}

module.exports = {
  generateStudentList,
  generateStatisticsReport
};
```

**File: `src/studentApp.js`**

```javascript
/**
 * Student Management Application
 * Demonstrates multiple interdependent modules
 */

const fs = require('fs');
const path = require('path');
const studentManager = require('./modules/studentManager');
const reportGenerator = require('./modules/reportGenerator');
const fileHandler = require('./modules/fileHandler');

console.log('========== Student Management System ==========\n');

// Add sample students
console.log('Adding students...');
studentManager.addStudent('Alice Johnson', 95);
studentManager.addStudent('Bob Smith', 87);
studentManager.addStudent('Charlie Brown', 92);
studentManager.addStudent('Diana Prince', 98);
studentManager.addStudent('Eve Wilson', 85);

console.log('Students added!\n');

// Generate reports
const studentList = reportGenerator.generateStudentList();
const statsReport = reportGenerator.generateStatisticsReport();

console.log(studentList);
console.log(statsReport);

// Create output directory
const outputDir = path.join(__dirname, '../output');
if (!fs.existsSync(outputDir)) {
  fs.mkdirSync(outputDir, { recursive: true });
}

// Write combined report to file
const reportFile = path.join(outputDir, 'studentReport.txt');
const fullReport =
  `Student Management Report\n` +
  `Generated: ${new Date().toLocaleString()}\n\n` +
  studentList + '\n' +
  statsReport;

fileHandler.writeFile(reportFile, fullReport);
console.log(`Report saved to: ${reportFile}`);
```

Run it:
```bash
node src/studentApp.js
```

---

## Challenge: Create Your Own Module System

### Task
Create a temperature converter module with:
- `celsiusToFahrenheit(celsius)`
- `fahrenheitToCelsius(fahrenheit)`
- `Description` comments for each function
- Proper error handling (reject invalid inputs)

Then use it in a main script that reads temperatures from a file, converts them, and writes results to output.

---

## Tips for Success

1. **Test as you go** - Run your code frequently to catch errors early
2. **Use console.log() for debugging** - Print values to see what's happening
3. **Read error messages carefully** - They tell you exactly what's wrong
4. **Check file paths** - Use `__dirname` and `path.join()` for reliability
5. **Structure modules logically** - One responsibility per module
6. **Comment your code** - Explain what functions do

## Common Issues and Solutions

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Check file path, use `./` for local modules |
| "Function not defined" | Export function with `module.exports` |
| "File not found" | Check path, ensure file exists, use `path.join()` |
| "Directory doesn't exist" | Create with `fs.mkdirSync()` before writing |
| "Numbers not calculating correctly" | Check data types, use `parseInt()` or `parseFloat()` |

---

## Next Steps

After completing these exercises:

1. Review the LEARNING_GUIDE.md for any concepts you're unsure about
2. Experiment with async/await versions of file operations
3. Create your own modules with different purposes
4. Move on to Lesson 14: Express.js and building web servers
5. Then on to Lesson 15: WebSockets for real-time communication

These fundamentals are essential for everything that follows. Master them before moving forward!
