# Lesson 2: CSS Styling Fundamentals

## 🎯 Learning Objectives

After completing this lesson, you will be able to:
- Understand CSS selectors (element, class, ID, attribute)
- Apply CSS styling to HTML elements
- Understand the CSS box model (margin, padding, border, content)
- Use colors and fonts effectively
- Understand pseudo-classes (:hover, :focus, :visited)
- Organize CSS in external stylesheets
- Create visually appealing pages without frameworks

## 📚 Concepts Covered

### CSS Selectors
Different ways to target HTML elements for styling:
- **Element Selectors**: `p`, `h1`, `div` - select all elements of that type
- **Class Selectors**: `.classname` - select elements with that class
- **ID Selectors**: `#idname` - select element with that unique ID
- **Attribute Selectors**: `input[type="text"]` - select based on attributes
- **Pseudo-Classes**: `:hover`, `:focus`, `:visited` - style based on element state

### Box Model
Every element is a box with layers:
- **Content**: The actual text/images inside
- **Padding**: Space inside the border
- **Border**: The edge of the box
- **Margin**: Space outside the border

### Colors and Fonts
- CSS color formats: named colors, hexadecimal, RGB
- Font families, sizes, weights, and styles
- Text alignment and spacing

## 🚀 Getting Started

### Prerequisites
- Completed Lesson 1 (HTML Basics)
- Understand HTML structure and semantic elements
- Text editor and web browser

### How to Run

1. **Open the file**:
   - Open `index.html` in your web browser
   - Check that it looks styled (colors, fonts, layout)

2. **View the styling**:
   - Right-click → "Inspect" → Click the "Inspector" tab
   - Look at the HTML on the left
   - Look at the CSS on the right: Elements → Styles
   - You can see which CSS rules apply to each element

3. **Modify CSS**:
   - Open `styles.css` in your text editor
   - Change a color (like `#2c3e50` to `#FF0000`)
   - Save and refresh the browser
   - See the changes immediately!

## 📁 File Descriptions

### index.html
The HTML file (similar structure to Lesson 1) that demonstrates all elements we'll style. The HTML is mostly the same as Lesson 1 - the difference is the CSS styling applied to it.

### styles.css
The external CSS stylesheet that contains all styling rules. This file is extensively commented explaining each CSS rule and why it's used.

### README.md (this file)
Overview of CSS concepts and how to use this lesson.

## 🔑 Key Concepts Explained

### CSS Selectors

**Element Selector**
```css
p { color: blue; }
```
Selects ALL `<p>` elements and makes their text blue.

**Class Selector**
```css
.highlight { background-color: yellow; }
```
Selects all elements with `class="highlight"`. You can use classes on multiple elements.

**ID Selector**
```css
#unique { color: red; }
```
Selects the ONE element with `id="unique"`. IDs should only be used once per page.

**Attribute Selector**
```css
input[type="text"] { border: 1px solid blue; }
```
Selects inputs with `type="text"` specifically. Great for styling different input types differently.

**Multiple Selectors (Comma)**
```css
h1, h2, h3 { color: navy; }
```
Same style applies to h1, h2, AND h3. Comma separates different selectors.

### The Box Model

Every element has 4 layers:

```
┌─ Margin (outside) ─────────────┐
│ ┌─ Border (edge) ────────────┐ │
│ │ ┌─ Padding (inside) ───┐   │ │
│ │ │ ┌─ Content ────────┐  │   │ │
│ │ │ │                  │  │   │ │
│ │ │ └──────────────────┘  │   │ │
│ │ └──────────────────────┘    │ │
│ └────────────────────────────┘  │
└────────────────────────────────┘
```

**Margin**: Space OUTSIDE the border
```css
margin: 20px;        /* All sides */
margin: 10px 20px;   /* Top/bottom, left/right */
margin: 10px 20px 30px 40px;  /* Top, right, bottom, left */
```

**Border**: The visible edge
```css
border: 2px solid black;
border-width: 2px;
border-style: solid;    /* solid, dashed, dotted, double */
border-color: black;
```

**Padding**: Space INSIDE the border, between content and border
```css
padding: 20px;      /* All sides */
padding: 10px 20px; /* Top/bottom, left/right */
```

**Content**: The actual text/images (width/height)
```css
width: 200px;
height: 100px;
```

### Colors

**Named Colors**
```css
color: red;
color: navy;
color: goldenrod;
```

**Hexadecimal Colors**
```css
color: #FF0000;  /* Red */
color: #2c3e50;  /* Dark blue-gray */
color: #ecf0f1;  /* Light gray */
```

**RGB Colors**
```css
color: rgb(255, 0, 0);      /* Red */
color: rgb(100, 150, 200);  /* Custom blue */
```

**RGB with Transparency (RGBA)**
```css
background-color: rgba(255, 0, 0, 0.5);  /* Semi-transparent red */
```

### Fonts

**Font Family**
```css
font-family: Arial, Helvetica, sans-serif;
```
The browser tries Arial first. If not available, tries Helvetica. If not available, uses any sans-serif.

**Font Size**
```css
font-size: 16px;
font-size: 1.5em;    /* 1.5 times the parent's size */
font-size: 100%;     /* Same as parent */
```

**Font Weight**
```css
font-weight: normal;   /* or 400 */
font-weight: bold;     /* or 700 */
font-weight: 900;      /* Very bold */
```

**Font Style**
```css
font-style: normal;
font-style: italic;
```

**Text Alignment**
```css
text-align: left;      /* Default */
text-align: center;
text-align: right;
text-align: justify;   /* Spread to both edges */
```

### Pseudo-Classes

States of elements that you can style:

**:hover** - When user hovers mouse over element
```css
a:hover { color: red; }
button:hover { background-color: darker-color; }
```

**:focus** - When element has focus (clicked, or tabbed to)
```css
input:focus { border-color: blue; }
```

**:visited** - For links that have been visited
```css
a:visited { color: purple; }
```

**:active** - When element is being clicked
```css
button:active { transform: scale(0.95); }
```

**:first-child** - First child of parent
```css
li:first-child { font-weight: bold; }
```

**:last-child** - Last child of parent
```css
li:last-child { border-bottom: none; }
```

## 💡 Code Walkthroughs

See LEARNING_GUIDE.md for detailed step-by-step code walkthroughs.

## ✅ Testing Your Understanding

Try the exercises in EXERCISE.md to practice:
- Creating selectors
- Using the box model
- Styling colors and fonts
- Understanding pseudo-classes

## 🎓 What's Next?

Lesson 3 (CSS Layout & Positioning) will show you:
- How to position elements
- Flexbox for flexible layouts
- Making responsive designs with media queries
- Creating multi-column layouts

## 📝 Summary

You've learned:
- CSS selectors (element, class, ID, attribute)
- The CSS box model (content, padding, border, margin)
- How to style colors and fonts
- Pseudo-classes for interactive effects
- How to organize CSS in external stylesheets

**Key takeaway**: CSS controls appearance, HTML controls structure.

---

**Next**: Read LEARNING_GUIDE.md for step-by-step explanations.
