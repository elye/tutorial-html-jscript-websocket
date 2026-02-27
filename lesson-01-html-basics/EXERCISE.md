# Exercises: Lesson 1 - HTML Basics & Document Structure

## Exercise 1: Create Your Own Basic HTML Document

**Objective**: Create a simple HTML document with proper structure and semantic elements

**Instructions**:
1. Create a new file called `my-profile.html` in the same folder as `index.html`
2. Start with the proper DOCTYPE and html tag structure
3. Add a title that describes your page
4. Add a viewport meta tag for mobile responsiveness
5. Create a page about yourself with:
   - A header with h1 title
   - A nav with at least 3 navigation links
   - A main section with an article about yourself
   - At least one list (ordered or unordered)
   - A footer with copyright info
6. Open it in your browser to verify it displays

**Expected Output**:
A page with proper structure, no styling, clear hierarchical headings, and semantic elements

**Hints**:
- Copy the structure from index.html as a template
- Remember: DOCTYPE first, then `<html>`, then `<head>`, then `<body>`
- Make sure every opening tag has a closing tag
- Use semantic elements: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`

**Solution**:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Profile</title>
</head>
<body>
    <header>
        <h1>Welcome to My Profile</h1>
        <p>Subtitle about yourself</p>
    </header>

    <nav>
        <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#interests">Interests</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </nav>

    <main>
        <article id="about">
            <h2>About Me</h2>
            <p>Write something about yourself...</p>
            <section>
                <h3>My Interests</h3>
                <ul>
                    <li>Interest 1</li>
                    <li>Interest 2</li>
                    <li>Interest 3</li>
                </ul>
            </section>
        </article>
    </main>

    <footer>
        <p>&copy; 2026 - My Profile</p>
    </footer>
</body>
</html>
```

---

## Exercise 2: Build a More Complex Form

**Objective**: Create a form with various input types, proper labels, and fieldsets

**Instructions**:
1. Create a new HTML file called `survey-form.html`
2. Create a form for a "Learning Style Survey" with:
   - Personal info fieldset (name, email, age)
   - Preferred learning method (radio buttons: video, reading, hands-on)
   - Interests (checkboxes: HTML, CSS, JavaScript, Web Design, Backend)
   - Experience level (dropdown: Beginner, Intermediate, Advanced)
   - A textarea for additional comments
   - Submit and Reset buttons
3. Use proper labels for every input
4. Use fieldsets and legends for grouping
5. Test that you can interact with all inputs

**Expected Output**:
A form with multiple types of inputs, all properly labeled, organized into fieldsets

**Hints**:
- Every input needs a `<label>` with matching `for` and `id`
- Use `<fieldset>` to group related inputs
- Use `<legend>` as the first element inside `<fieldset>`
- Radio buttons with same `name` form a group (only one selectable)
- Checkboxes with same `name` allow multiple selections

**Solution**:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Learning Style Survey</title>
</head>
<body>
    <header>
        <h1>Learning Style Survey</h1>
        <p>Help us understand your learning preferences</p>
    </header>

    <main>
        <form>
            <!-- Personal Information Fieldset -->
            <fieldset>
                <legend>Personal Information</legend>

                <label for="name">Name:</label>
                <input type="text" id="name" name="name" required>
                <br><br>

                <label for="email">Email:</label>
                <input type="email" id="email" name="email" required>
                <br><br>

                <label for="age">Age:</label>
                <input type="number" id="age" name="age" min="0" max="120">
                <br><br>
            </fieldset>

            <!-- Learning Method Fieldset -->
            <fieldset>
                <legend>Preferred Learning Method</legend>

                <label><input type="radio" name="method" value="video"> Video Tutorials</label><br>
                <label><input type="radio" name="method" value="reading"> Reading Documentation</label><br>
                <label><input type="radio" name="method" value="hands-on"> Hands-On Practice</label><br>
                <br>
            </fieldset>

            <!-- Interests Fieldset -->
            <fieldset>
                <legend>Areas of Interest (Check all that apply)</legend>

                <label><input type="checkbox" name="interests" value="html"> HTML</label><br>
                <label><input type="checkbox" name="interests" value="css"> CSS</label><br>
                <label><input type="checkbox" name="interests" value="javascript"> JavaScript</label><br>
                <label><input type="checkbox" name="interests" value="webdesign"> Web Design</label><br>
                <label><input type="checkbox" name="interests" value="backend"> Backend Development</label><br>
                <br>
            </fieldset>

            <!-- Experience Level Fieldset -->
            <fieldset>
                <legend>Experience Level</legend>

                <label for="experience">Select your level:</label>
                <select id="experience" name="experience">
                    <option value="">-- Choose one --</option>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
                <br><br>
            </fieldset>

            <!-- Comments Fieldset -->
            <fieldset>
                <legend>Additional Comments</legend>

                <label for="comments">Anything else you'd like to tell us?</label><br>
                <textarea id="comments" name="comments" rows="5" cols="40"
                          placeholder="Share your thoughts..."></textarea>
                <br><br>
            </fieldset>

            <!-- Buttons -->
            <button type="submit">Submit Survey</button>
            <button type="reset">Clear Form</button>
        </form>
    </main>

    <footer>
        <p>&copy; 2026 - Learning Survey</p>
    </footer>
</body>
</html>
```

---

## Exercise 3: Create a Data Table

**Objective**: Create a properly structured HTML table with header and body sections

**Instructions**:
1. Create a new HTML file called `schedule-table.html`
2. Create a table showing a weekly schedule:
   - Header row with: Time, Monday, Tuesday, Wednesday, Thursday, Friday
   - Data rows for times: 9:00 AM, 10:00 AM, 11:00 AM, 12:00 PM, 1:00 PM, 2:00 PM
   - Fill in different activities for different times
   - Use `<thead>` for the header row
   - Use `<tbody>` for the data rows
3. Make it a real schedule (class names, work tasks, etc.)
4. Open in browser and verify the structure

**Expected Output**:
A properly formatted table with clear headers and data cells showing a schedule

**Hints**:
- `<thead>` contains `<tr>` with `<th>` cells for headers
- `<tbody>` contains `<tr>` with `<td>` cells for data
- Each `<tr>` should have the same number of cells
- Use meaningful headings and data

**Solution**:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Weekly Schedule</title>
</head>
<body>
    <header>
        <h1>My Weekly Schedule</h1>
    </header>

    <main>
        <table border="1">
            <thead>
                <tr>
                    <th>Time</th>
                    <th>Monday</th>
                    <th>Tuesday</th>
                    <th>Wednesday</th>
                    <th>Thursday</th>
                    <th>Friday</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>9:00 AM</td>
                    <td>Study HTML</td>
                    <td>Study CSS</td>
                    <td>Study JavaScript</td>
                    <td>Study HTML</td>
                    <td>Review</td>
                </tr>
                <tr>
                    <td>10:00 AM</td>
                    <td>Exercises</td>
                    <td>Exercises</td>
                    <td>Exercises</td>
                    <td>Exercises</td>
                    <td>Project Work</td>
                </tr>
                <tr>
                    <td>11:00 AM</td>
                    <td>Break</td>
                    <td>Break</td>
                    <td>Break</td>
                    <td>Break</td>
                    <td>Break</td>
                </tr>
                <tr>
                    <td>12:00 PM</td>
                    <td>Lunch</td>
                    <td>Lunch</td>
                    <td>Lunch</td>
                    <td>Lunch</td>
                    <td>Lunch</td>
                </tr>
                <tr>
                    <td>1:00 PM</td>
                    <td>Project</td>
                    <td>Project</td>
                    <td>Project</td>
                    <td>Coding Challenge</td>
                    <td>Free Study</td>
                </tr>
                <tr>
                    <td>2:00 PM</td>
                    <td>Practice</td>
                    <td>Practice</td>
                    <td>Practice</td>
                    <td>Practice</td>
                    <td>Review Week</td>
                </tr>
            </tbody>
        </table>
    </main>

    <footer>
        <p>&copy; 2026 - My Schedule</p>
    </footer>
</body>
</html>
```

---

## Exercise 4: Create a Restaurant Menu (Medium Difficulty)

**Objective**: Use various HTML elements (lists, tables, semantic elements) to create a restaurant menu

**Instructions**:
1. Create a new HTML file called `restaurant-menu.html`
2. Create a full menu page with:
   - Header with restaurant name
   - Nav with sections (Appetizers, Main Courses, Desserts, Drinks)
   - Use jump links (#) to navigate between sections
   - Each section should be an `<article>` with `<h2>` heading
   - List menu items with descriptions (use definition lists `<dl>`)
   - Create a table of drink prices and sizes
   - Footer with restaurant contact info and hours
3. Use semantic elements throughout
4. Add proper structure with fieldsets if there's an order form

**Expected Output**:
A complete restaurant menu with organized information, proper semantic structure, and navigation

**Hints**:
- Use `<article>` for each menu section (Appetizers, Main, etc.)
- Use `<dl>` (definition list) for menu items and descriptions:
  - `<dt>` = dish name
  - `<dd>` = description
- Use `<table>` for drink prices/sizes
- Links like `<a href="#appetizers">` go to `<article id="appetizers">`
- Include semantic footer with restaurant info

**Solution**:
```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>The Cozy Café - Menu</title>
</head>
<body>
    <header>
        <h1>The Cozy Café</h1>
        <p>Where great food meets great company</p>
    </header>

    <nav>
        <ul>
            <li><a href="#appetizers">Appetizers</a></li>
            <li><a href="#mains">Main Courses</a></li>
            <li><a href="#desserts">Desserts</a></li>
            <li><a href="#drinks">Beverages</a></li>
        </ul>
    </nav>

    <main>
        <article id="appetizers">
            <h2>Appetizers</h2>
            <dl>
                <dt>Bruschetta</dt>
                <dd>Toasted bread with tomatoes, garlic, and basil - $8</dd>

                <dt>Spinach Dip</dt>
                <dd>Creamy spinach served with fresh-baked bread - $10</dd>

                <dt>Mozzarella Sticks</dt>
                <dd>Six golden-fried cheese sticks with marinara sauce - $7</dd>
            </dl>
        </article>

        <article id="mains">
            <h2>Main Courses</h2>
            <dl>
                <dt>Pasta Carbonara</dt>
                <dd>Classic Italian pasta with bacon, eggs, and parmesan - $14</dd>

                <dt>Grilled Salmon</dt>
                <dd>Fresh salmon fillet with seasonal vegetables - $18</dd>

                <dt>Beef Burger</dt>
                <dd>Homemade patty with lettuce, tomato, and special sauce - $12</dd>
            </dl>
        </article>

        <article id="desserts">
            <h2>Desserts</h2>
            <dl>
                <dt>Chocolate Cake</dt>
                <dd>Decadent three-layer chocolate cake with ganache - $6</dd>

                <dt>Cheesecake</dt>
                <dd>New York style cheesecake with berry topping - $7</dd>

                <dt>Ice Cream Sundae</dt>
                <dd>Vanilla ice cream with toppings of your choice - $5</dd>
            </dl>
        </article>

        <article id="drinks">
            <h2>Beverages</h2>
            <p>Our drink selection with sizes and prices:</p>
            <table border="1">
                <thead>
                    <tr>
                        <th>Drink</th>
                        <th>Small</th>
                        <th>Medium</th>
                        <th>Large</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>Coffee</td>
                        <td>$2.00</td>
                        <td>$2.50</td>
                        <td>$3.00</td>
                    </tr>
                    <tr>
                        <td>Soft Drink</td>
                        <td>$1.50</td>
                        <td>$2.00</td>
                        <td>$2.50</td>
                    </tr>
                    <tr>
                        <td>Juice</td>
                        <td>$2.25</td>
                        <td>$2.75</td>
                        <td>$3.25</td>
                    </tr>
                </tbody>
            </table>
        </article>
    </main>

    <footer>
        <h3>Visit Us</h3>
        <address>
            123 Main Street<br>
            Phone: <a href="tel:+15551234567">(555) 123-4567</a><br>
            Email: <a href="mailto:info@cozycafe.com">info@cozycafe.com</a>
        </address>
        <p>Hours: Mon-Fri 8am-9pm, Sat-Sun 10am-10pm</p>
        <p>&copy; 2026 The Cozy Café. All rights reserved.</p>
    </footer>
</body>
</html>
```

---

## Exercise 5: Accessibility Audit and Improvements (Challenge)

**Objective**: Analyze the original `index.html` and improve its accessibility

**Instructions**:
1. Open `index.html` in your browser
2. Right-click and select "Inspect" to view the HTML
3. Review and identify:
   - All semantic elements used
   - All form inputs and their labels
   - List usage (ordered, unordered, definition)
   - Table structure (thead, tbody, th, td)
4. Write a detailed report answering:
   - What semantic elements did you find?
   - Are all form inputs properly labeled?
   - What would screen readers understand about this page?
   - What could be improved for accessibility?
5. Create a modified version `index-improved.html` with:
   - Any missing labels added
   - Any inaccessible form elements fixed
   - Better structure where needed
   - Additional semantic elements where beneficial

**Expected Output**:
A written audit report and an improved HTML version with better accessibility

**Hints**:
- Every form input should have a `<label>`
- Every `<input>` should have an `id` matching label's `for`
- Tables should have `<thead>` and `<tbody>`
- Use semantic elements: `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>`
- Heading hierarchy should go h1 → h2 → h3 (no skipping)

**Solution Audit**:
```
ACCESSIBILITY AUDIT FOR index.html

Semantic Elements Found:
✓ <header> - Contains page title and intro
✓ <nav> - Navigation links properly marked
✓ <main> - Primary content contained
✓ <article> - Multiple articles for different sections
✓ <section> - Content grouped logically
✓ <aside> - Secondary content separated
✓ <footer> - Contact and copyright info

Form Accessibility:
✓ All inputs have proper <label> tags
✓ Labels use 'for' attribute connected to input 'id'
✓ Fieldsets and legends group related inputs
✓ Various input types used appropriately

Table Accessibility:
✓ Uses <thead> for header row
✓ Uses <tbody> for data rows
✓ Uses <th> for heading cells
✓ Uses <td> for data cells
✓ Clear structure for screen readers

List Accessibility:
✓ Uses <ul> for unordered lists
✓ Uses <ol> for ordered lists
✓ Uses <dl> for definition lists
✓ Proper <li> nesting

Overall Assessment:
The page is WELL-STRUCTURED for accessibility.
Screen readers would navigate it clearly.
All interactive elements are accessible.

Minor Suggestions:
- Consider adding aria-label to navigation nav
- Add alt text once images are added (Lesson 2+)
- Consider aria-current="page" for active nav links (Lesson 9+)
```

---

## Bonus Challenge (Optional)

**Create a Complete CV/Resume in HTML**

Build a complete resume/CV page with:
- All semantic HTML elements
- Multiple sections (summary, experience, education, skills)
- Tables for skills matrix
- Lists for achievements
- Proper form if you add a contact section
- Print-friendly structure

This combines everything from Exercise 1-4!

---

## Quick Self-Check

After completing these exercises, you should be able to:
- [ ] Create a valid HTML document from scratch
- [ ] Use semantic elements correctly
- [ ] Label form inputs properly
- [ ] Create tables with proper structure
- [ ] Use lists appropriately (ul, ol, dl)
- [ ] Understand accessibility basics
- [ ] Debug basic HTML issues
- [ ] Organize page with header, nav, main, footer

If you can do all these, you're ready for **Lesson 2: CSS Styling!**

---

**Next Steps**: Move on to Lesson 2 to make your HTML pages beautiful!
