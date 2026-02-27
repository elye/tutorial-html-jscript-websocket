# Learning Guide: Lesson 2 - CSS Styling Fundamentals

## 📖 Step-by-Step Walkthrough

This guide walks through the CSS concepts in styles.css, explaining each one.

### Step 1: Understanding Rules and Syntax

**Basic CSS Rule Structure:**
```css
selector { property: value; }
```

**Example:**
```css
/*
 * This is a CSS comment
 * Selects all <p> elements
 */
p {
    /* This is the declaration block */
    color: blue;      /* property: value */
    margin: 10px;     /* another rule */
}
```

**What connects this to HTML:**
```html
<p>This text will be blue with 10px margin</p>
```

**Key Points:**
- The selector says WHICH elements to style
- The declaration block (inside {}) says HOW to style them
- Each property-value pair is a rule
- Semicolons end each rule (important!)
- Comments use /* */

---

### Step 2: CSS Selectors

**Element Selector** - targets all elements of that type
```css
/* Targets ALL <p> elements */
p {
    color: blue;
}

/* Targets ALL <h1> elements */
h1 {
    font-size: 2em;
}
```

**Class Selector** - targets elements with `class="something"`
```css
/* In CSS - starts with dot (.) */
.highlight {
    background-color: yellow;
}

/* In HTML */
<p class="highlight">This paragraph has yellow background</p>
<p>This paragraph is just plain</p>
```

**ID Selector** - targets element with `id="something"`
```css
/* In CSS - starts with hash (#) */
#important {
    color: red;
    font-weight: bold;
}

/* In HTML */
<p id="important">This is important, red and bold</p>
```

**Why use classes over IDs for styling:**
- IDs should be unique on a page (used once)
- Classes can be reused on many elements
- Classes are more flexible
- Many style guides suggest using only classes

**Multiple Selectors with Comma** - same style for different selectors
```css
/* All three get the same color */
h1, h2, h3 {
    color: navy;
}

/* Equivalent to but shorter than: */
h1 { color: navy; }
h2 { color: navy; }
h3 { color: navy; }
```

**Attribute Selector** - targets based on HTML attributes
```css
/* Target text inputs */
input[type="text"] {
    border: 1px solid blue;
}

/* Target email inputs */
input[type="email"] {
    border: 1px solid green;
}

/* Target elements with class containing "special" */
[class*="special"] {
    font-weight: bold;
}
```

---

### Step 3: The Box Model - Understanding Spacing

Every HTML element is a rectangular box with four layers:

```
Content
    ↓ (Inside content, 20px on all sides)
Padding (20px all around)
    ↓ (Then the edge)
Border (2px all around)
    ↓ (Then outside space)
Margin (30px all around)
    ↓ (Then other page content)
```

**Content** - The text/images inside
```css
p {
    width: 200px;      /* Width of content */
    height: 100px;     /* Height of content */
}
```

**Padding** - Space INSIDE, between content and border
```css
p {
    padding: 20px;     /* All sides get 20px */
}

p {
    padding: 10px 20px;  /* Top/bottom: 10px, left/right: 20px */
}

p {
    /* Top: 10px, Right: 20px, Bottom: 30px, Left: 40px */
    padding: 10px 20px 30px 40px;
}

/* You can also specify individually */
p {
    padding-top: 10px;
    padding-right: 20px;
    padding-bottom: 10px;
    padding-left: 20px;
}
```

**Border** - The visible edge around the element
```css
p {
    border: 2px solid black;
}

/* Same thing broken down */
p {
    border-width: 2px;
    border-style: solid;    /* solid, dashed, dotted, double */
    border-color: black;
}

/* Different borders on different sides */
p {
    border-top: 2px solid black;
    border-bottom: 2px solid black;
    border-left: none;
    border-right: none;
}
```

**Margin** - Space OUTSIDE the border, separating elements
```css
p {
    margin: 20px;      /* All sides get 20px */
}

p {
    margin: 10px 20px;  /* Top/bottom: 10px, left/right: 20px */
}

/* Margin with auto - centers element horizontally */
div {
    width: 500px;
    margin: 0 auto;    /* 0 top/bottom, auto (center) left/right */
}
```

**A key detail**: Box Sizing
```css
/* Default behavior */
div {
    width: 200px;
    padding: 20px;
    border: 2px;
    /* Total width = 200 + 20 + 20 + 2 + 2 = 244px */
}

/* Better approach - include padding/border in width */
* {
    box-sizing: border-box;
}
div {
    width: 200px;
    padding: 20px;
    border: 2px;
    /* Total width = 200px (padding/border included) */
}
```

**In styles.css, we do this:**
```css
* {
    box-sizing: border-box;
}
```

This makes width and height predictable. With this, when you say `width: 200px`, that 200px includes padding and border.

---

### Step 4: Colors

**Named Colors**
```css
color: red;
color: blue;
color: navy;
color: turquoise;
```

Good for learning, but limited. Only about 140 named colors.

**Hexadecimal Colors**
```css
color: #FF0000;  /* Red */
color: #00FF00;  /* Green */
color: #0000FF;  /* Blue */
color: #2c3e50;  /* Dark blue-gray (used in this lesson) */
```

Hex colors: #RRGGBB where:
- RR = Red (00 to FF)
- GG = Green (00 to FF)
- BB = Blue (00 to FF)

Each pair goes from 00 (none) to FF (full). For example:
- #FF0000 = full red, no green, no blue = pure red
- #FFFF00 = full red, full green, no blue = yellow
- #FFFFFF = full red, green, blue = white
- #000000 = no red, green, or blue = black

**RGB Colors**
```css
color: rgb(255, 0, 0);     /* Red */
color: rgb(0, 255, 0);     /* Green */
color: rgb(0, 0, 255);     /* Blue */
color: rgb(128, 128, 128); /* Gray */
```

Each number 0-255:
- rgb(255, 0, 0) = full red
- rgb(100, 100, 100) = gray
- rgb(0, 0, 0) = black
- rgb(255, 255, 255) = white

**RGBA - With Transparency**
```css
color: rgba(255, 0, 0, 1);     /* Fully opaque red */
color: rgba(255, 0, 0, 0.5);   /* Semi-transparent red */
color: rgba(255, 0, 0, 0);     /* Fully transparent */
```

The 4th number is alpha (transparency):
- 1 = fully visible
- 0.5 = 50% transparent
- 0 = fully transparent

---

### Step 5: Fonts

**Font Family**
```css
p {
    font-family: Arial, Helvetica, sans-serif;
}
```

This is a "font stack". The browser tries:
1. Arial first
2. If not available, tries Helvetica
3. If not available, uses any sans-serif

Always end with a generic family: serif, sans-serif, monospace

**Font Size**
```css
p {
    font-size: 16px;   /* Fixed pixel size */
}

p {
    font-size: 1.5em;  /* 1.5 times the parent element's size */
}

p {
    font-size: 100%;   /* Same as parent */
}
```

**Font Weight** - how bold or light
```css
font-weight: normal;   /* or 400 */
font-weight: bold;     /* or 700 */
font-weight: lighter;  /* lighter than parent */
font-weight: 900;      /* ultra bold */
```

Numbers: 100 (lightest) to 900 (boldest), in increments of 100

**Font Style**
```css
font-style: normal;
font-style: italic;
font-style: oblique;
```

---

### Step 6: Text Properties

**Text Color**
```css
p {
    color: blue;
}
```

**Background Color**
```css
p {
    background-color: yellow;
}
```

**Text Alignment**
```css
p {
    text-align: left;      /* Default */
}

p {
    text-align: center;    /* Centered */
}

p {
    text-align: right;     /* Right-aligned */
}

p {
    text-align: justify;   /* Spread to both edges */
}
```

**Line Height** - space between lines
```css
p {
    line-height: 1.5;      /* 1.5 times the font size */
}

p {
    line-height: 24px;     /* Fixed pixel height */
}
```

1.5 - 1.7 is good for readability.

**Letter Spacing** - space between characters
```css
p {
    letter-spacing: 2px;   /* Extra 2px between chars */
}
```

---

### Step 7: Pseudo-Classes - Interactive Styling

Pseudo-classes style elements in specific states:

**:hover** - When user hovers mouse over element
```css
a:hover {
    color: red;
    text-decoration: underline;
}

button:hover {
    background-color: darker-color;
}
```

Test this: Hover over links and buttons in the lesson page!

**:focus** - When element has focus (clicked, or tabbed to)
```css
input:focus {
    border-color: blue;
    box-shadow: 0 0 0 3px rgba(0, 0, 255, 0.2);
}
```

Test this: Click in the input field on the lesson page!

**:visited** - For links that have been visited
```css
a:visited {
    color: purple;
}
```

Test this: Visit a link, then return to the page!

**:active** - When element is being clicked
```css
button:active {
    transform: scale(0.95);  /* Shrink slightly while clicking */
}
```

**:first-child** - First child of parent
```css
li:first-child {
    font-weight: bold;
}
```

**:last-child** - Last child of parent
```css
li:last-child {
    border-bottom: none;
}
```

---

### Step 8: Transition and Transform (Introduction)

**Transition** - Smooth animation between states
```css
a {
    color: blue;
    transition: all 0.3s ease;  /* Animate changes over 0.3 seconds */
}

a:hover {
    color: red;  /* Smoothly changes from blue to red */
}
```

Without transition, color changes instantly. With it, there's a smooth 0.3 second animation.

**Transform** - Change appearance temporarily
```css
button:hover {
    transform: scale(1.05);  /* Grow 5% larger on hover */
}

button:active {
    transform: scale(0.98);  /* Shrink 2% when clicked */
}
```

---

### Step 9: Organizing CSS

**Good CSS organization pattern:**

```css
/* General/Base Styles */
body { ... }
* { ... }

/* Header Styles */
.page-header { ... }
.page-header h1 { ... }

/* Navigation Styles */
.main-nav { ... }
.main-nav a { ... }
.main-nav a:hover { ... }

/* Main Content */
main { ... }
article { ... }

/* Footer */
footer { ... }
```

Use comments like this to separate sections!

**Avoid these bad practices:**
- Styles scattered randomly throughout the file
- Duplicate styles (copy-pasted code)
- Inline styles in HTML (bad!)
- Using `!important` (almost never needed)
- Over-specific selectors (e.g., div.container ul li.active a)

---

## 🚨 Common Mistakes

### Mistake 1: Forgetting Semicolons

**Wrong:**
```css
p {
    color: blue    /* Missing semicolon! */
    margin: 10px;
}
```

**Right:**
```css
p {
    color: blue;   /* Semicolon present */
    margin: 10px;
}
```

---

### Mistake 2: Using ID for Styling

**Less ideal:**
```css
#my-paragraph {
    color: blue;
}
```

**Better:**
```css
.my-paragraph {
    color: blue;
}
```

IDs should be for JavaScript/page navigation, not styling.

---

### Mistake 3: Not Understanding Box Model

**Wrong thinking:**
```css
div {
    width: 200px;
    padding: 20px;
    /* "Width should be 200px" - but it's actually 240px! */
}
```

**Right thinking:**
```css
* {
    box-sizing: border-box;
}
div {
    width: 200px;
    padding: 20px;
    /* Width is 200px including padding */
}
```

---

### Mistake 4: Wrong Color Format

**Wrong:**
```css
color: #FF0000FF;  /* Too many digits */
color: #F00;       /* This actually works but confusing */
color: rgb(255, 0, 0, 0.5);  /* Forgot it's rgba, not rgb */
```

**Right:**
```css
color: #FF0000;    /* 6 hex digits */
color: rgb(255, 0, 0);  /* RGB without alpha */
color: rgba(255, 0, 0, 0.5);  /* RGBA with alpha */
```

---

## ❓ How to Debug

**Styles not applying?**
1. Check selector spelling matches HTML class/id exactly (case-sensitive!)
2. Check for typos in property names
3. Open Inspector (F12) → Elements → Styles
4. See if rule appears and if it's crossed out (means something else overrides it)

**Box model unexpected?**
1. Add border or background temporarily to see box size
2. Check if box-sizing: border-box is applied
3. Check margins of parent and child elements
4. Remember: margin doesn't add to width (it's outside)

**Color not showing?**
1. Check if background-color and color are same (invisible!)
2. Check hex color format (#RRGGBB)
3. Try named color to verify it works: color: red;

---

## 🔗 Connection to Lesson 1

**Lesson 1** taught HTML structure and semantic elements.

**Lesson 2** (now) teaches how to style them with CSS.

HTML provides the content and structure. CSS provides the appearance.

---

## 📚 Further Reading

**Next Lesson (Lesson 3):**
CSS Layout & Positioning
- How to position elements precisely
- Flexbox for flexible layouts
- Making responsive designs

**Concepts to explore:**
- CSS Grid (more powerful than Flexbox)
- CSS Variables (for consistency)
- CSS Animations (beyond transition)
- Frameworks like Tailwind (optional, teaches later)

---

**Ready?** Move on to EXERCISE.md to practice!
