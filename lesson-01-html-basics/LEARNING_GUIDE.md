# Learning Guide: Lesson 1 - HTML Basics & Document Structure

## 📖 Step-by-Step Walkthrough

This guide takes you through the code in index.html line by line, explaining what each part does and why it's important.

### Step 1: The DOCTYPE Declaration

**Code:**
```html
<!DOCTYPE html>
```

**What it does:**
This MUST be the very first line of your HTML file. It tells the browser: "This is an HTML5 document, please interpret it using modern HTML5 rules."

**Why we do this:**
Without this line, browsers might interpret your HTML in "Quirks Mode" - using old, unpredictable rules. With it, they use "Standards Mode" - consistent, modern behavior.

**Key Points:**
- Every single HTML5 file must start with this
- It's not a tag that gets closed - it's a declaration
- It's not case-sensitive, but we use lowercase by convention

---

### Step 2: The HTML Root Element

**Code:**
```html
<html lang="en">
  <!-- Everything else goes inside this -->
</html>
```

**What it does:**
The `<html>` tag is the root of your entire document. Everything in your HTML goes inside this tag.

**The `lang="en"` attribute:**
Tells the browser what language your page is in. "en" = English. Other examples:
- "es" = Spanish
- "fr" = French
- "de" = German

**Why we do this:**
- Search engines understand your content language
- Screen readers pronounce words correctly
- Browser spell-check works properly

**Key Points:**
- This is the outermost tag
- Only `<!DOCTYPE>` comes before it
- All other tags go inside it

---

### Step 3: The Head Section

**Code:**
```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>My Personal Profile - HTML Basics Lesson</title>
</head>
```

**What it does:**
The `<head>` contains metadata (information ABOUT the page, not visible content).

**Each meta tag explained:**

**`<meta charset="UTF-8">`**
- Tells browser how to interpret characters
- UTF-8 supports all world languages and special characters
- This MUST be the first tag in `<head>`

**`<meta name="viewport" content="width=device-width, initial-scale=1.0">`**
- Makes pages responsive (work on mobile)
- `width=device-width` - use the device's width for layout
- `initial-scale=1.0` - don't zoom by default
- Try this: Remove this line, view on mobile, and see how it breaks!

**`<title>My Personal Profile - HTML Basics Lesson</title>`**
- Text that appears in browser tab
- Used in browser history
- Used as bookmark name
- Important for SEO (search engines)

**Key Points:**
- `<head>` content is NOT visible on the page
- Meta tags have no closing tag (they self-close)
- Title is the most important meta tag

---

### Step 4: The Body Section - Header

**Code:**
```html
<header>
  <h1>Welcome to My Web Development Journey</h1>
  <p>Learning HTML basics - the foundation of web development</p>
</header>
```

**What it does:**
The `<body>` contains everything visible on the page. The `<header>` is introductory content, usually at the top.

**`<h1>` Heading:**
- h1-h6 are heading levels (1 is largest, 6 is smallest)
- Use only ONE h1 per page - it's the main title

**Common mistake:**
Using h1 just because it looks big. Instead, use h1 for the page's main title, then h2, h3, etc. going down. Don't skip levels (don't go h1 → h3).

**Key Points:**
- Semantic elements like `<header>` communicate meaning
- Headings create document outline
- Screen readers use headings to navigate

---

### Step 5: Navigation

**Code:**
```html
<nav>
  <ul>
    <li><a href="#about">About Me</a></li>
    <li><a href="#skills">My Skills</a></li>
    <li><a href="#experience">Experience</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul>
</nav>
```

**What it does:**
The `<nav>` element contains page navigation links. This helps:
- Users understand "this is navigation"
- Screen readers jump to navigation
- Search engines understand site structure

**The links:**
- `<a>` = anchor, creates a clickable link
- `href="#about"` = go to element with id="about"
- These are "jump" links that navigate within the same page

**`<ul>` vs `<ol>`:**
- We use `<ul>` (unordered list) here because order doesn't matter
- Would use `<ol>` only if order was important (like steps)

**Key Points:**
- Always put navigation in `<nav>`, never in a plain `<div>`
- Links need meaningful text (not "click here")
- Using `#id` creates page navigation

---

### Step 6: Main Content - Article

**Code:**
```html
<main>
  <article id="about">
    <h2>About Me</h2>
    <section>
      <h3>My Background</h3>
      <p>I'm a student learning web development...</p>
    </section>
  </article>
</main>
```

**Key semantic elements:**

**`<main>`**
- Contains the primary content of the page
- Only ONE per page
- Helps users and machines understand what's important
- Screen readers jump here with a shortcut

**`<article>`**
- Self-contained, reusable content
- Could be: blog post, news article, product review
- Each article is independent

**`<section>`**
- Groups related content
- Has a heading with `<h2>`, `<h3>`, etc.
- Could be moved to another page and still make sense

**Heading hierarchy:**
```
<h1>Page title
  <h2>Main content section
    <h3>Subsection
```

Never skip levels! Go h1 → h2 → h3, not h1 → h3.

**Key Points:**
- `<article>` for self-contained content
- `<section>` for grouping related content
- Always use proper heading hierarchy

---

### Step 7: Lists

**Code:**
```html
<ul>
  <li>Understand proper HTML document structure</li>
  <li>Learn semantic HTML5 elements</li>
</ul>
```

vs.

```html
<ol>
  <li>HTML - Basic understanding and structure</li>
  <li>CSS - Just starting to learn</li>
  <li>JavaScript - Will learn after CSS</li>
</ol>
```

**When to use which:**

**`<ul>` (Unordered List)**
- Use when order doesn't matter
- Items appear as bullets
- List of features, ingredients, items to pack

**`<ol>` (Ordered List)**
- Use when order DOES matter
- Items are numbered
- Steps in a process, rankings, chapters

**`<li>` (List Item)**
- Each item in the list
- Should be direct child of `<ul>` or `<ol>`

**The third type - Definition List:**
```html
<dl>
  <dt>HTML</dt>
  <dd>HyperText Markup Language</dd>
</dl>
```
- `<dl>` = definition list
- `<dt>` = definition term
- `<dd>` = definition/description
- Use for term-definition pairs

**Key Points:**
- Don't use `<ul>` for navigation (this is outdated practice)
- Use `<ol>` when sequence matters
- Use proper list semantics

---

### Step 8: Tables

**Code:**
```html
<table border="1">
  <thead>
    <tr>
      <th>Skill</th>
      <th>Level</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML</td>
      <td>Beginner</td>
    </tr>
  </tbody>
</table>
```

**Parts of a table:**

**`<table>`** - Container for all table content

**`<thead>`** - Table head (header row)
- Think: "These are column titles"
- Use ONLY for header rows
- Use `<th>` inside

**`<tbody>`** - Table body (data rows)
- Think: "These are the actual data"
- Use `<td>` inside

**`<tr>`** - Table row (contains one row of cells)

**`<th>`** - Table heading cell (bold, centered by default)
- Use in `<thead>`
- Use for column or row headers

**`<td>`** - Table data cell (regular cell)
- Use in `<tbody>`
- Regular content

**Common mistake:**
Using tables for page layout. DON'T DO THIS! Tables are for tabular data only. Use CSS Grid or Flexbox for layout (Lesson 3 and 4).

**Why structure matters:**
```html
<!-- GOOD - screen readers understand it -->
<table>
  <thead><tr><th>Name</th><th>Age</th></tr></thead>
  <tbody><tr><td>John</td><td>25</td></tr></tbody>
</table>

<!-- BAD - screen readers get confused -->
<table>
  <tr><td>Name</td><td>Age</td></tr>
  <tr><td>John</td><td>25</td></tr>
</table>
```

**Key Points:**
- Use tables ONLY for tabular data
- Always use `<thead>` and `<tbody>`
- Always use `<th>` for headers

---

### Step 9: Forms - The Basics

**Code:**
```html
<form>
  <fieldset>
    <legend>Personal Information</legend>
    <label for="name">Name:</label>
    <input type="text" id="name" name="name" required>
  </fieldset>
</form>
```

**Form container:**

**`<form>`** - Container for all form inputs
- Won't send anywhere without JavaScript (Lesson 9-10)
- Provides semantic meaning
- Groups related inputs

**`<fieldset>`** - Groups related inputs
- Think: "These inputs are related"
- Example: "Personal Information" fieldset group name, email, phone
- Example: "Payment" fieldset groups payment inputs

**`<legend>`** - Title for fieldset
- First element inside `<fieldset>`
- Provides context/label for the group

**`<label>`** - Associates text with input
```html
<label for="name">Name:</label>
<input id="name" name="name" type="text">
```

**This connection is CRITICAL:**
- `for="name"` matches `id="name"`
- When you click the label, the input gets focus
- Screen readers read the label when focusing input
- Mobile users get larger clickable area (label + input)

**Common mistake:**
```html
<!-- BAD - No label association -->
<label>Name:</label>
<input type="text">

<!-- GOOD - Proper association -->
<label for="name">Name:</label>
<input id="name" type="text">
```

**Key Points:**
- Label for EVERY input
- Always match `for` to input `id`
- This is accessibility, not optional

---

### Step 10: Input Types

**Code:**
```html
<input type="text" id="name" name="name" required>
<input type="email" id="email" name="email" required>
<input type="number" id="age" name="age" min="0" max="120">
<input type="date" id="date" name="date">
<input type="url" id="website" name="website">
```

**What each type does:**

**`type="text"`** - Plain text, single line

**`type="email"`** - Email input
- Browser validates it's valid email format
- On mobile, shows email keyboard
- `required` - won't submit without value

**`type="number"`** - Number only
- User can't type letters
- `min` and `max` set valid range
- Up/down arrows to adjust

**`type="date"`** - Date picker
- Browser provides calendar widget
- On mobile, shows date picker
- Returns date in YYYY-MM-DD format

**`type="url"`** - URL with validation

**`type="password"`** - Text that's hidden (dots/asterisks)

**`type="checkbox"`** - Multiple selections allowed

**`type="radio"`** - Single selection from group

**`type="submit"`** - Button that sends form

**Key Points:**
- Use specific input types (not everything as `type="text"`)
- Specific types get browser validation
- Specific types show appropriate keyboards on mobile
- Browsers style inputs appropriately

---

### Step 11: Checkboxes vs Radio Buttons

**Code:**
```html
<!-- CHECKBOXES - multiple selections -->
<input type="checkbox" name="technologies" value="html"> HTML
<input type="checkbox" name="technologies" value="css"> CSS
<input type="checkbox" name="technologies" value="js"> JavaScript

<!-- RADIO - single selection -->
<input type="radio" name="style" value="visual"> Visual
<input type="radio" name="style" value="hands-on"> Hands-On
<input type="radio" name="style" value="reading"> Reading
```

**Checkboxes:**
- `type="checkbox"`
- User can select ANY combination
- Same `name`, different `value`
- Use when: "Select all that apply"

**Radio Buttons:**
- `type="radio"`
- User can select ONLY ONE
- Same `name`, different `value`
- Use when: "Choose one option"

**Key difference:**
```
Checkboxes: Which toppings? ☑ Cheese ☑ Pepperoni ☑ Mushroom
Radio:     What size? ◯ Small ◉ Medium ◯ Large
```

**Key Points:**
- Same `name` means they're a group
- Different `value` distinguishes selections
- Wrap in label for better UX

---

### Step 12: Select (Dropdown)

**Code:**
```html
<label for="experience">Experience Level:</label>
<select id="experience" name="experience">
  <option value="">-- Select an option --</option>
  <option value="beginner">Beginner</option>
  <option value="intermediate">Intermediate</option>
</select>
```

**`<select>`** - Dropdown menu
- `<option>` - Each selectable item
- `value` - What gets sent to server
- First `<option>` usually says "Choose one..."
- One selected by default

**The empty option:**
```html
<option value="">-- Select an option --</option>
```
- Good UX - requires user to intentionally choose
- Not preselecting confuses users

**Key Points:**
- Each `<option>` is one choice
- First option is shown by default
- User must click to see others

---

### Step 13: Textarea

**Code:**
```html
<label for="message">Message:</label>
<textarea id="message" name="message"
          rows="5" cols="40"
          placeholder="Tell us about yourself...">
</textarea>
```

**`<textarea>`** - Multi-line text input

**Attributes:**
- `rows="5"` - Show 5 lines tall
- `cols="40"` - Show 40 characters wide
- `placeholder="..."` - Gray hint text
- No `type` attribute (it's not an input)

**Common mistake:**
Using `<input>` for multi-line text. Use `<textarea>` instead.

**Key Points:**
- `<textarea>` for longer text
- Resizable by user (bottom-right corner)
- Always label it

---

### Step 14: Form Buttons

**Code:**
```html
<button type="submit">Submit Form</button>
<button type="reset">Clear Form</button>
<button type="button">Do Nothing</button>
```

**`<button>`** - Clickable button

**Types:**
- `type="submit"` - Send form data (default)
- `type="reset"` - Clear all fields
- `type="button"` - No default action (needs JavaScript)

**Attributes:**
- `disabled` - Disable the button
- `name` and `value` - If included in form submission

**Key Points:**
- Always specify `type`
- `type="submit"` by default
- Use for form actions
- Use `<a>` for navigation, `<button>` for actions

---

### Step 15: Aside and Footer

**Code:**
```html
<aside>
  <h3>Quick Facts</h3>
  <ul>
    <li>Total lessons: 25</li>
    <li>Current phase: Foundations</li>
  </ul>
</aside>

<footer>
  <address>
    Email: <a href="mailto:student@example.com">student@example.com</a>
  </address>
  <p>&copy; 2026 - My Learning Journey</p>
</footer>
```

**`<aside>`** - Secondary content
- Sidebar, related links, quick facts
- Could be removed and page still makes sense
- Not critical to main content

**`<footer>`** - Footer of page or section
- Contact info, copyright, links
- Could have `<h2>` for sections
- Usually at bottom

**`<address>`** - Contact information
- Use for author contact, site contact
- Often inside `<footer>`

**Copyright symbol:**
- `&copy;` = ©
- `&reg;` = ®
- `&trade;` = ™
- These are HTML entities

**Key Points:**
- One `<footer>` per page is normal
- Sections can also have `<footer>`
- `<aside>` is secondary, not required

---

## 🚨 Common Mistakes

### Mistake 1: Not Using Semantic Elements

**Wrong:**
```html
<div class="header">
  <div class="navigation">
    <div class="link">Home</div>
  </div>
</div>
```

**Why it's wrong:**
- Uses generic `<div>` instead of semantic tags
- Screen readers don't understand structure
- No meaning to search engines
- Hard for other developers to read

**Right:**
```html
<header>
  <nav>
    <a href="/">Home</a>
  </nav>
</header>
```

---

### Mistake 2: Not Associating Labels with Inputs

**Wrong:**
```html
Name: <input type="text">
E-mail: <input type="email">
```

**Why it's wrong:**
- Clicking label doesn't focus input (small mobile target)
- Screen readers can't read the label for input
- Not accessible

**Right:**
```html
<label for="name">Name:</label>
<input id="name" type="text">

<label for="email">E-mail:</label>
<input id="email" type="email">
```

---

### Mistake 3: Wrong Input Types

**Wrong:**
```html
<input type="text" name="age">  <!-- Just text! -->
<input type="text" name="email">  <!-- Not validated -->
<input type="text" name="website">  <!-- Manual entry only -->
```

**Why it's wrong:**
- User can type anything (letters in age field)
- No browser validation
- Wrong keyboard on mobile
- Bad user experience

**Right:**
```html
<input type="number" name="age" min="0" max="120">
<input type="email" name="email">
<input type="url" name="website">
```

---

### Mistake 4: Using Tables for Layout

**Wrong:**
```html
<table>
  <tr>
    <td>
      <h1>Title</h1>
      <p>Content</p>
    </td>
    <td>
      <h2>Sidebar</h2>
    </td>
  </tr>
</table>
```

**Why it's wrong:**
- Tables are for data, not layout
- Screen readers confuse tabular data with layout
- Mobile rendering breaks
- Very hard to maintain

**Right:**
Use CSS Flexbox or Grid (Lessons 3-4)

---

### Mistake 5: Not Using Proper Heading Hierarchy

**Wrong:**
```html
<h1>Main Title</h1>
<h3>Subsection</h3>  <!-- Skipped h2! -->
<h2>Another Section</h2>  <!-- Out of order -->
```

**Why it's wrong:**
- Creates weird outline
- Screen readers get confused
- Looks unprofessional

**Right:**
```html
<h1>Main Title</h1>
<h2>First Section</h2>
<h3>Subsection</h3>
<h2>Second Section</h2>
```

---

## ❓ How to Debug

**Page looks weird?**
- Right-click → Inspect -> Look at the HTML
- Check for unclosed tags
- Look for improper nesting

**Form not working?**
- Check labels have matching `for` and input `id`
- Check `<form>` wraps all inputs
- Check input `name` attributes are unique

**Can't click label?**
- Check `for="something"` matches input `id="something"`
- Check spelling matches exactly
- Check it's a `<label>` tag

**Links not working?**
- Check `href="#id"` matches actual `id="id"` on page
- Check spelling
- Try refreshing page

---

## 🔗 Connection to Previous Lessons

This is Lesson 1 - the foundation! There are no previous lessons.

HTML provides the foundation. Understanding structure is critical before:
- **Lesson 2** will add colors and fonts with CSS
- **Lesson 3** will add layouts with CSS
- **Lessons 6+** will add interactivity with JavaScript

---

## 📚 Further Reading / What's Next

**Next Lesson (Lesson 2):**
CSS Styling Fundamentals
- Make this page beautiful with colors, fonts, spacing
- Introduce selectors, properties, box model

**Alternative approach to explore:**
- Write your own HTML document with similar structure
- Add more semantic elements
- Create your own forms

**Advanced concepts (skip for now):**
- Microdata and schema.org
- Meta tags for social sharing (og:, twitter:)
- Progressive enhancement
- Accessibility standards (WCAG)

---

**Ready?** Move on to EXERCISE.md to practice what you've learned!
