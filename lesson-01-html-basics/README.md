# Lesson 1: HTML Basics & Document Structure

## 🎯 Learning Objectives

After completing this lesson, you will be able to:
- Understand and create a proper HTML document structure
- Use semantic HTML5 elements appropriately
- Understand the difference between block and inline elements
- Create forms with various input types
- Create tables and lists properly
- Write accessible HTML code

## 📚 Concepts Covered

### HTML Document Structure
The standard structure every HTML page should follow, with DOCTYPE, html, head, and body tags

### Semantic HTML5 Elements
Elements that have meaning beyond just styling:
- `<header>`: Page or section header
- `<nav>`: Navigation links
- `<main>`: Primary content of the page
- `<article>`: Self-contained content piece
- `<section>`: Groups related content
- `<aside>`: Secondary, sidebar content
- `<footer>`: Page or section footer
- `<address>`: Contact information

### Form Elements
Input types and form structure for collecting user data

### Block vs Inline Elements
Understanding how elements are displayed and laid out

## 🚀 Getting Started

### Prerequisites
- A text editor (VS Code, Sublime Text, etc.)
- A web browser (Chrome, Firefox, Safari, Edge)
- Basic computer skills

### How to Run

1. **Open the file**:
   - Open `index.html` in your web browser
   - You can do this by double-clicking the file or dragging it to your browser

2. **View the structure**:
   - You'll see a well-organized page with semantic sections
   - No styling yet - just clean structure

3. **Inspect the code**:
   - Right-click on the page → "Inspect" or "Inspect Element"
   - This opens the Developer Tools where you can see the HTML structure
   - The Elements/Inspector tab shows your HTML and how the browser interprets it

## 📁 File Descriptions

### index.html
The main HTML file for this lesson. It contains:
- Proper DOCTYPE declaration
- HTML5 document structure
- Semantic HTML5 elements (header, nav, main, article, section, aside, footer)
- Two different types of lists (unordered and ordered)
- A data table with thead and tbody
- A complete contact form with various input types
- Extensive comments explaining each element

## 🔑 Key Concepts Explained

### Document Structure
Every HTML document should follow this basic structure:
```html
<!DOCTYPE html>
<html>
  <head>
    <!-- Metadata about the page -->
  </head>
  <body>
    <!-- Visible content -->
  </body>
</html>
```

The `<!DOCTYPE html>` declaration tells the browser this is an HTML5 document. It MUST be the first line.

### Head vs Body
- **Head**: Contains metadata (title, character encoding, viewport settings, links to CSS, etc.)
- **Body**: Contains the visible content that users see

### Semantic HTML5 Elements
Instead of using generic `<div>` tags everywhere, semantic elements have meaning:

**`<header>`** - Represents introductory content, typically site header with logo/title
**`<nav>`** - Contains navigation links
**`<main>`** - The main content of the page (only one per page)
**`<article>`** - Self-contained, reusable content (could be a blog post, news article, etc.)
**`<section>`** - Groups related content together
**`<aside>`** - Sidebar or secondary content
**`<footer>`** - Footer of page or section, usually contact info and copyright

Benefits of semantic HTML:
- **Accessibility**: Screen readers understand page structure better
- **SEO**: Search engines understand content better
- **Maintainability**: Code is easier to understand for other developers
- **Consistency**: Everyone uses standard elements the same way

### Forms
Forms allow users to input data. Key elements:

**`<form>`** - Container for form elements
**`<fieldset>`** - Groups related form controls
**`<legend>`** - Label for a fieldset
**`<label>`** - Text associated with an input (always use the `for` attribute to connect to input `id`)
**`<input>`** - Single-line input field with various types:
  - `type="text"` - Plain text
  - `type="email"` - Email with validation
  - `type="number"` - Numbers only
  - `type="date"` - Date picker
  - `type="checkbox"` - Multiple selections
  - `type="radio"` - Single selection from group
**`<textarea>`** - Multi-line text input
**`<select>`** - Dropdown menu
**`<button>`** - Clickable button (type="submit" sends form)

**Critical**: Always connect labels to inputs using `<label for="id">` and matching `<input id="id">`
This makes forms:
- Accessible to screen readers
- Easier to click/use on mobile (larger clickable area)
- Clearer to understand

### Lists
Three types of HTML lists:

**Unordered List (`<ul>`)** - Bulleted items in no particular order
```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>
```

**Ordered List (`<ol>`)** - Numbered items (sequence matters)
```html
<ol>
  <li>First step</li>
  <li>Second step</li>
</ol>
```

**Definition List (`<dl>`)** - Term and definition pairs
```html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
</dl>
```

### Tables
For tabular data (NOT for layout):
```html
<table>
  <thead>        <!-- Table header section -->
    <tr>         <!-- Table row -->
      <th>Name</th>  <!-- Table heading cell -->
      <th>Age</th>
    </tr>
  </thead>
  <tbody>        <!-- Table body section -->
    <tr>
      <td>John</td>  <!-- Table data cell -->
      <td>25</td>
    </tr>
  </tbody>
</table>
```

Always use:
- `<thead>` for header row(s)
- `<tbody>` for data rows
- `<th>` for heading cells
- `<td>` for data cells

This structure helps screen readers and styling.

### Links
```html
<a href="https://example.com">Click here</a>
<a href="mailto:email@example.com">Send Email</a>
<a href="#section">Jump to Section</a>
```

The `href` attribute specifies where the link goes.

### Comments
Comments are important for explaining your code:
```html
<!-- This is a comment. It doesn't display on the page. -->
```

Use comments to:
- Explain what sections do
- Note important structure decisions
- Help future readers (including yourself!) understand the code

### Accessibility Basics
HTML accessibility helps people with disabilities:
- Use semantic elements so screen readers understand structure
- Always use `<label>` for form inputs
- Use `alt` text for images (not in this lesson, but important)
- Use descriptive link text ("Click here" is bad, "Learn more about HTML" is good)
- Use proper heading hierarchy (h1, then h2, then h3 - don't skip levels)
- Use `<button>` and `<a>` appropriately (buttons for actions, links for navigation)

## 💡 Code Walkthroughs

See LEARNING_GUIDE.md for detailed step-by-step code walkthroughs.

## ✅ Testing Your Understanding

Try the exercises in EXERCISE.md to:
- Create your own HTML document
- Add different types of content
- Build forms
- Practice semantic elements

## 🎓 What's Next?

The next lesson (CSS Styling Fundamentals) will show you how to:
- Make this page look beautiful with colors and fonts
- Control layout and spacing
- Create responsive designs that work on mobile

For now, focus on understanding structure. HTML is the foundation - styling comes after!

## 📝 Summary

You've learned:
- Proper HTML document structure (DOCTYPE, html, head, body)
- Semantic HTML5 elements and why they matter
- How to create forms, tables, and lists
- Importance of accessibility
- How to comment your code

The key takeaway: **HTML is about meaning and structure, not appearance.**

Good HTML can display nicely without any CSS. CSS (styling) and JavaScript (interactivity) come after.

---

**Next**: Read LEARNING_GUIDE.md for step-by-step walkthrough of the code.
