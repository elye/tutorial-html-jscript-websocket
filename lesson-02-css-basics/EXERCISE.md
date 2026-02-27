# Exercises: Lesson 2 - CSS Styling Fundamentals

## Exercise 1: Create Basic CSS Styles (Easy)

**Objective**: Create a simple styled page using basic CSS selectors and properties

**Instructions**:
1. Create a new HTML file called `exercise1.html`
2. Create a new CSS file called `exercise1.css`
3. Write HTML with:
   - A header with h1
   - 3 paragraphs with different classes
   - A footer
4. Write CSS that:
   - Styles body with a background color and font
   - Styles h1 with color and font-size
   - Styles each paragraph class differently (different colors, fonts, sizes)
   - Styles footer with dark background and light text
5. Open in browser and verify all styles are applied

**Expected Output**:
A styled page with different colored paragraphs, styled header and footer

**Hints**:
- Use element selectors for body, h1, footer
- Use class selectors for paragraph classes
- Remember to link CSS with `<link rel="stylesheet" href="exercise1.css">`
- Test colors with: #FF0000 (red), #0000FF (blue), #00FF00 (green)

**Solution**:

HTML:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 1 - Basic CSS</title>
    <link rel="stylesheet" href="exercise1.css">
</head>
<body>
    <header>
        <h1>My Styled Page</h1>
    </header>

    <main>
        <p class="intro">This is my introduction paragraph with intro styling.</p>
        <p class="important">This is an important paragraph with different styling.</p>
        <p class="normal">This is a normal paragraph with standard styling.</p>
    </main>

    <footer>
        <p>&copy; 2026 - My Page</p>
    </footer>
</body>
</html>
```

CSS (exercise1.css):
```css
/* General styles */
body {
    font-family: Arial, sans-serif;
    background-color: #f0f0f0;
    color: #333;
}

h1 {
    color: #2c3e50;
    font-size: 2.5em;
}

/* Paragraph styles with classes */
.intro {
    color: #3498db;
    font-size: 18px;
    font-weight: bold;
}

.important {
    color: #e74c3c;
    font-size: 20px;
    font-weight: bold;
    font-style: italic;
}

.normal {
    color: #555;
    font-size: 16px;
}

footer {
    background-color: #2c3e50;
    color: white;
    padding: 20px;
    text-align: center;
}
```

---

## Exercise 2: Master the Box Model (Medium)

**Objective**: Understand and demonstrate the CSS box model (margin, padding, border, content)

**Instructions**:
1. Create `exercise2.html` with 4 divs labeled:
   - "Content Only"
   - "Content + Padding"
   - "Content + Border"
   - "Content + Margin"
2. Create `exercise2.css` that:
   - All divs have 100px width and 100px height
   - Box 1: Just content (no padding/border/margin)
   - Box 2: Add 20px padding with light background
   - Box 3: Add 3px border with background color
   - Box 4: Add 20px margin (space around the box)
3. Make each a different color so you can see the differences
4. Use `box-sizing: border-box` to make widths predictable

**Expected Output**:
4 boxes showing different spacing (margin, padding, border). You should see clear visual differences.

**Hints**:
- Use background-color to see the content area
- Use padding to create space inside
- Use border to show the edge
- Use margin to show space outside
- All divs should look the same size overall with box-sizing

**Solution**:

HTML:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Exercise 2 - Box Model</title>
    <link rel="stylesheet" href="exercise2.css">
</head>
<body>
    <h1>Understanding the Box Model</h1>

    <div class="box box1">Content Only</div>
    <div class="box box2">Content + Padding</div>
    <div class="box box3">Content + Border</div>
    <div class="box box4">Content + Margin</div>
</body>
</html>
```

CSS:
```css
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    padding: 20px;
}

.box {
    width: 100px;
    height: 100px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    margin: 40px;
}

.box1 {
    background-color: #3498db;
    color: white;
}

.box2 {
    background-color: #2ecc71;
    padding: 20px;
    color: white;
}

.box3 {
    background-color: #f39c12;
    border: 3px solid #c0392b;
    color: white;
}

.box4 {
    background-color: #9b59b6;
    margin: 20px;
    color: white;
}
```

---

## Exercise 3: Style a Form (Medium)

**Objective**: Create styled form inputs with good UX and visual feedback

**Instructions**:
1. Create `exercise3.html` with a form containing:
   - Text input field
   - Email input field
   - Textarea
   - Submit button
   - Reset button
2. Create `exercise3.css` that:
   - Styles inputs with border, padding, font
   - Different color border for each input type
   - Add :focus styling to show focus state
   - Style buttons with background, hover, active states
   - Add transitions for smooth effects
3. The form should look professional and be easy to use

**Expected Output**:
A nicely styled form where:
- Inputs have visible focus states (border color change)
- Buttons change color on hover
- Buttons feel "clickable" when active

**Hints**:
- Use input[type="text"], input[type="email"], etc.
- Use :focus pseudo-class for focus states
- Use :hover for button hover effects
- Use :active for button click effects
- Use transitions for smooth animations

**Solution**:

HTML:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Exercise 3 - Styled Form</title>
    <link rel="stylesheet" href="exercise3.css">
</head>
<body>
    <h1>Contact Form</h1>

    <form>
        <div class="form-group">
            <label for="name">Name:</label>
            <input type="text" id="name" name="name" required>
        </div>

        <div class="form-group">
            <label for="email">Email:</label>
            <input type="email" id="email" name="email" required>
        </div>

        <div class="form-group">
            <label for="message">Message:</label>
            <textarea id="message" name="message" rows="5"></textarea>
        </div>

        <div class="form-group">
            <button type="submit">Send</button>
            <button type="reset">Clear</button>
        </div>
    </form>
</body>
</html>
```

CSS:
```css
* {
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    max-width: 500px;
    margin: 40px auto;
    padding: 20px;
}

form {
    background-color: #f5f5f5;
    padding: 30px;
    border-radius: 8px;
}

.form-group {
    margin-bottom: 20px;
}

label {
    display: block;
    margin-bottom: 5px;
    font-weight: bold;
    color: #333;
}

input[type="text"],
input[type="email"],
textarea {
    width: 100%;
    padding: 10px;
    border: 2px solid #ddd;
    border-radius: 4px;
    font-size: 16px;
    font-family: Arial, sans-serif;
    transition: border-color 0.3s;
}

input[type="text"]:focus,
input[type="email"]:focus,
textarea:focus {
    outline: none;
    border-color: #3498db;
}

button {
    padding: 10px 20px;
    margin-right: 10px;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
    transition: all 0.3s;
}

button[type="submit"] {
    background-color: #27ae60;
    color: white;
}

button[type="submit"]:hover {
    background-color: #229954;
}

button[type="submit"]:active {
    transform: scale(0.98);
}

button[type="reset"] {
    background-color: #95a5a6;
    color: white;
}

button[type="reset"]:hover {
    background-color: #7f8c8d;
}
```

---

## Exercise 4: Create an Interactive Button (Medium)

**Objective**: Create buttons with hover and active states that give visual feedback

**Instructions**:
1. Create `exercise4.html` with 5 different buttons
2. Create `exercise4.css` that styles each button differently:
   - Button 1: Simple color change on hover
   - Button 2: Scale up on hover (grow slightly)
   - Button 3: Color change + shadow on hover
   - Button 4: Rotate/transform on hover
   - Button 5: Smooth color transition over 0.5s
3. Make sure all buttons have clear :hover and :active states
4. Make them look professional and interactive

**Expected Output**:
5 buttons with different interactive effects. Hover over each to see the effect!

**Hints**:
- Use :hover pseudo-class
- Use :active pseudo-class for click feedback
- Use transform: scale() to grow/shrink
- Use transform: rotate() to rotate
- Use transition for smooth animations
- Use box-shadow for depth

**Solution**:

HTML:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Exercise 4 - Interactive Buttons</title>
    <link rel="stylesheet" href="exercise4.css">
</head>
<body>
    <h1>Interactive Buttons</h1>

    <button class="btn btn1">Color Change</button>
    <button class="btn btn2">Scale Up</button>
    <button class="btn btn3">Shadow Effect</button>
    <button class="btn btn4">Rotate Effect</button>
    <button class="btn btn5">Smooth Transition</button>
</body>
</html>
```

CSS:
```css
body {
    font-family: Arial, sans-serif;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    gap: 20px;
}

.btn {
    padding: 12px 24px;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
    font-weight: bold;
    transition: all 0.3s;
}

/* Button 1: Simple color change */
.btn1 {
    background-color: #3498db;
    color: white;
}

.btn1:hover {
    background-color: #2980b9;
}

.btn1:active {
    background-color: #1f618d;
}

/* Button 2: Scale up */
.btn2 {
    background-color: #27ae60;
    color: white;
}

.btn2:hover {
    transform: scale(1.1);
}

.btn2:active {
    transform: scale(0.95);
}

/* Button 3: Shadow effect */
.btn3 {
    background-color: #f39c12;
    color: white;
}

.btn3:hover {
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
    transform: translateY(-3px);
}

.btn3:active {
    box-shadow: none;
    transform: translateY(0);
}

/* Button 4: Rotate */
.btn4 {
    background-color: #e74c3c;
    color: white;
}

.btn4:hover {
    transform: rotate(-5deg) scale(1.05);
}

.btn4:active {
    transform: rotate(0deg);
}

/* Button 5: Smooth transition */
.btn5 {
    background-color: #9b59b6;
    color: white;
    transition: background-color 0.5s ease;
}

.btn5:hover {
    background-color: #8e44ad;
}

.btn5:active {
    background-color: #7d3c98;
}
```

---

## Exercise 5: Create a Complete Styled Card (Challenge)

**Objective**: Combine all CSS knowledge to create a professional-looking card component

**Instructions**:
1. Create `exercise5.html` with a card containing:
   - Card title (h2)
   - Card description (paragraph)
   - Card image placeholder
   - Action button
2. Create `exercise5.css` that:
   - Styles the card with border, padding, margin
   - Uses colors, fonts, sizing
   - Hover effect that raises the card with shadow
   - Styled button inside
   - Good spacing throughout
3. Make it look like a real product/blog card you'd see on websites

**Expected Output**:
A professional-looking card that:
- Has clear content hierarchy
- Has nice spacing (padding/margin)
- Rises up with shadow on hover
- Button looks clickable and interactive

**Hints**:
- Use box-shadow for depth
- Use transform: translateY() to raise on hover
- Use transition for smooth effects
- Consider using flexbox for content arrangement
- Use a semi-transparent overlay if you border image

**Solution**:

HTML:
```html
<!DOCTYPE html>
<html>
<head>
    <title>Exercise 5 - Card Component</title>
    <link rel="stylesheet" href="exercise5.css">
</head>
<body>
    <div class="card">
        <div class="card-image"></div>
        <h2 class="card-title">Learn CSS</h2>
        <p class="card-description">
            Master the fundamentals of CSS styling, from selectors to the box model.
            Create beautiful, responsive websites with proper organization and techniques.
        </p>
        <button class="card-button">Read More</button>
    </div>
</body>
</html>
```

CSS:
```css
* {
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 100vh;
    margin: 0;
    background-color: #f0f0f0;
}

.card {
    width: 300px;
    background-color: white;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: all 0.3s ease;
}

.card:hover {
    box-shadow: 0 12px 20px rgba(0, 0, 0, 0.2);
    transform: translateY(-8px);
}

.card-image {
    width: 100%;
    height: 200px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    font-size: 18px;
}

.card-title {
    padding: 20px 20px 10px 20px;
    margin: 0;
    color: #2c3e50;
    font-size: 24px;
}

.card-description {
    padding: 0 20px 20px 20px;
    margin: 0;
    color: #666;
    font-size: 14px;
    line-height: 1.5;
}

.card-button {
    display: block;
    width: calc(100% - 40px);
    margin: 0 20px 20px 20px;
    padding: 12px;
    background-color: #3498db;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s;
}

.card-button:hover {
    background-color: #2980b9;
    transform: scale(1.02);
}

.card-button:active {
    transform: scale(0.98);
}
```

---

## Quick Self-Check

After completing these exercises, you should be able to:
- [ ] Use element, class, and ID selectors
- [ ] Understand and apply the box model (margin, padding, border)
- [ ] Style text with colors and fonts
- [ ] Use pseudo-classes (:hover, :focus, :active)
- [ ] Create professional-looking styled elements
- [ ] Apply transitions for smooth effects
- [ ] Organize CSS in a clear, maintainable way

If you can do all these, you're ready for **Lesson 3: CSS Layout & Positioning!**

---

**Next Steps**: Move on to Lesson 3 to learn Flexbox, Grid, and responsive design!
