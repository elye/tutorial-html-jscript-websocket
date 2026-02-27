# CSS Grid Exercises - Hands-On Practice

Four progressively challenging exercises to master CSS Grid concepts. Each includes complete HTML and CSS solutions.

---

## Exercise 1: Basic 3-Column Grid (Easy)

### Objective
Create a simple product card grid that displays 3 items per row on desktop.

### Requirements
- Use CSS Grid (not Flexbox!)
- Create 3 equal-width columns
- Add gap between items
- Style the cards with:
  - Light background color
  - 1.5rem padding
  - 1px border
  - 4px border-radius
  - Hover effect (slight shadow increase)

### Starter HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>Exercise 1: Basic Grid</title>
  <style>
    /* Add your CSS here */
  </style>
</head>
<body>
  <div class="products">
    <div class="product-card">
      <h3>Product 1</h3>
      <p>$29.99</p>
    </div>
    <div class="product-card">
      <h3>Product 2</h3>
      <p>$39.99</p>
    </div>
    <div class="product-card">
      <h3>Product 3</h3>
      <p>$49.99</p>
    </div>
    <div class="product-card">
      <h3>Product 4</h3>
      <p>$59.99</p>
    </div>
    <div class="product-card">
      <h3>Product 5</h3>
      <p>$69.99</p>
    </div>
    <div class="product-card">
      <h3>Product 6</h3>
      <p>$79.99</p>
    </div>
  </div>
</body>
</html>
```

### Solution

```css
/* Reset and body styling */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  padding: 2rem;
  background-color: #f5f5f5;
}

/* Grid container - the key! */
.products {
  /* Enable grid layout */
  display: grid;

  /* Create 3 equal columns (each takes 1/3 of available space) */
  grid-template-columns: repeat(3, 1fr);

  /* 20px space between items (both rows and columns) */
  gap: 20px;

  /* Max width for readability */
  max-width: 1200px;
  margin: 0 auto;
}

/* Card styling */
.product-card {
  /* Light background */
  background-color: white;

  /* Padding inside card */
  padding: 1.5rem;

  /* Border definition */
  border: 1px solid #e0e0e0;

  /* Rounded corners */
  border-radius: 4px;

  /* Smooth transitions for hover */
  transition: all 0.3s ease;
}

/* Hover effect */
.product-card:hover {
  /* Enhanced shadow on hover */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);

  /* Slight lift effect */
  transform: translateY(-2px);
}

/* Typography inside cards */
.product-card h3 {
  margin-bottom: 0.5rem;
  color: #2c3e50;
}

.product-card p {
  color: #3498db;
  font-weight: bold;
  font-size: 1.2rem;
}
```

### How It Works

1. `.products` becomes a grid container with `display: grid`
2. `grid-template-columns: repeat(3, 1fr)` creates 3 equal columns
3. Each column is 1fr (fraction) = 1/3 of container width
4. `gap: 20px` adds 20px space between all items
5. Cards automatically fill left-to-right, top-to-bottom
6. Hover effect provides visual feedback

### Bonus Challenges

- Make it 2 columns on tablets (max-width: 768px)
- Make it 1 column on mobile (max-width: 480px)
- Add different background colors to alternating cards
- Use `object-fit: cover` to add images to cards

---

## Exercise 2: Dashboard Layout with Item Spanning (Medium)

### Objective
Create a dashboard layout where some items span multiple columns/rows to create an interesting layout.

### Requirements
- Use CSS Grid with 4 columns
- One "featured" item spans 2 columns and 2 rows
- Regular items span 1x1
- Use a 15px gap
- Style items with different background colors
- Add padding: 1.5rem
- The featured item should be visually distinct

### Starter HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>Exercise 2: Grid Spanning</title>
  <style>
    /* Add your CSS here */
  </style>
</head>
<body>
  <div class="dashboard">
    <div class="widget">Widget 1</div>
    <div class="widget featured">Featured Widget</div>
    <div class="widget">Widget 3</div>
    <div class="widget">Widget 4</div>
    <div class="widget">Widget 5</div>
    <div class="widget">Widget 6</div>
    <div class="widget">Widget 7</div>
    <div class="widget">Widget 8</div>
  </div>
</body>
</html>
```

### Solution

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  padding: 2rem;
  background-color: #f0f2f5;
}

/* Dashboard grid - 4 columns, auto rows */
.dashboard {
  /* Enable grid layout */
  display: grid;

  /* 4 equal columns */
  grid-template-columns: repeat(4, 1fr);

  /* Auto-height rows based on content */
  grid-template-rows: repeat(auto-fit, minmax(150px, auto));

  /* Gap between items */
  gap: 15px;

  /* Container constraints */
  max-width: 1200px;
  margin: 0 auto;
}

/* Widget base styling */
.widget {
  /* Light gray background */
  background-color: #ffffff;

  /* Padding inside */
  padding: 1.5rem;

  /* Border for definition */
  border: 1px solid #d0d0d0;

  /* Rounded corners */
  border-radius: 8px;

  /* Shadow for depth */
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);

  /* Flex for centering content */
  display: flex;
  align-items: center;
  justify-content: center;

  /* Large font for widget labels */
  font-size: 1.2rem;
  font-weight: 500;
  color: #2c3e50;

  /* Minimum height */
  min-height: 150px;

  /* Smooth transition for hover */
  transition: all 0.3s ease;
}

/* Hover effect on all widgets */
.widget:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  transform: translateY(-2px);
}

/* Featured widget - item 2 */
.widget.featured {
  /* Span 2 columns horizontally */
  grid-column: span 2;

  /* Span 2 rows vertically */
  grid-row: span 2;

  /* Distinct background color */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  /* White text on colored background */
  color: white;

  /* Larger text for prominence */
  font-size: 1.5rem;

  /* Enhanced shadow */
  box-shadow: 0 8px 16px rgba(102, 126, 234, 0.4);
}

/* Hover on featured widget */
.widget.featured:hover {
  box-shadow: 0 12px 24px rgba(102, 126, 234, 0.6);
  transform: translateY(-4px);
}

/* Optional: Alternate colors for visual interest */
.widget:nth-child(1) { background-color: #e3f2fd; }
.widget:nth-child(3) { background-color: #f3e5f5; }
.widget:nth-child(4) { background-color: #e8f5e9; }
.widget:nth-child(5) { background-color: #fff3e0; }
.widget:nth-child(6) { background-color: #fce4ec; }
.widget:nth-child(7) { background-color: #e0f2f1; }
.widget:nth-child(8) { background-color: #ede7f6; }
```

### How It Works

1. `.dashboard` is a 4-column grid
2. `.featured` has `grid-column: span 2` and `grid-row: span 2`
3. This makes it occupy a 2×2 area
4. Other items fill around and below it
5. Auto-placement algorithm puts remaining items in available spaces

### Layout Visualization

```
┌──────┬──────┬──────┬──────┐
│  1   │      2      │  3   │
├──────┤      │ ┌────┼──────┤
│  4   │      │ │    │  5   │
├──────┼──────┼─┤    │──────┤
│  6   │  7   │ │    │  8   │
└──────┴──────┴─┴────┴──────┘

Item 2 is featured (spans 2 cols, 2 rows)
```

### Bonus Challenges

- Use `grid-column: 2 / 4` instead of `span 2` (same effect, explicit lines)
- Change featured span to 2 columns only
- Add more widgets and test different spanning patterns
- Make featured span across full width on mobile

---

## Exercise 3: Responsive Gallery with auto-fit (Medium-Hard)

### Objective
Create a responsive image gallery that adapts column count based on screen width without media queries.

### Requirements
- Use `repeat(auto-fit, minmax())`
- Each item minimum 200px wide, grows to fill space
- Maintain aspect ratio with `aspect-ratio: 1` (square)
- Add 12px gap
- Style items with border and hover effects
- Should show:
  - 1 column on mobile (~200px screens)
  - 2 columns on tablets (~400px)
  - 3+ columns on desktop (~600px+)

### Starter HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>Exercise 3: Responsive Gallery</title>
  <style>
    /* Add your CSS here */
  </style>
</head>
<body>
  <h1>Responsive Gallery</h1>

  <div class="gallery">
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
    <div class="gallery-item"></div>
  </div>
</body>
</html>
```

### Solution

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background-color: #1a1a1a;
  color: white;
  padding: 2rem;
}

h1 {
  text-align: center;
  margin-bottom: 2rem;
  font-size: 2.5rem;
}

/* THE MAGIC: Auto-responsive grid without media queries! */
.gallery {
  /* Enable grid layout */
  display: grid;

  /* The responsive pattern:

     repeat(auto-fit, minmax(200px, 1fr))

     - repeat(): Create columns
     - auto-fit: Fit as many as possible, collapse empty
     - minmax(200px, 1fr):
       * Minimum: 200px per column
       * Maximum: 1fr (equal share of space)

     Result: Browser calculates best column count!
     - 200px screen: 1 column
     - 400px screen: 2 columns
     - 600px screen: 3 columns
     - 800px screen: 4 columns

     All automatic! No media queries!
  */
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));

  /* Small gap between items */
  gap: 12px;

  /* Max width for large screens */
  max-width: 1200px;
  margin: 0 auto;
}

/* Gallery item - square image container */
.gallery-item {
  /* Maintain square aspect ratio (width = height) */
  aspect-ratio: 1;

  /* Background color (simulates image) */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

  /* Rounded corners */
  border-radius: 8px;

  /* Border for definition */
  border: 2px solid #333;

  /* Smooth transition for hover */
  transition: all 0.3s ease;

  /* Cursor pointer for interactivity */
  cursor: pointer;

  /* Center content if needed */
  display: flex;
  align-items: center;
  justify-content: center;

  /* Text if we add it */
  color: white;
  font-weight: bold;
}

/* Alternate colors for visual interest */
.gallery-item:nth-child(1) { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
.gallery-item:nth-child(2) { background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%); }
.gallery-item:nth-child(3) { background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%); }
.gallery-item:nth-child(4) { background: linear-gradient(135deg, #43e97b 0%, #38f9d7 100%); }
.gallery-item:nth-child(5) { background: linear-gradient(135deg, #fa709a 0%, #fee140 100%); }
.gallery-item:nth-child(6) { background: linear-gradient(135deg, #30cfd0 0%, #330867 100%); }
.gallery-item:nth-child(7) { background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%); }
.gallery-item:nth-child(8) { background: linear-gradient(135deg, #ff9a56 0%, #ff6a88 100%); }
.gallery-item:nth-child(9) { background: linear-gradient(135deg, #2e2e78 0%, #662d8c 100%); }
.gallery-item:nth-child(10) { background: linear-gradient(135deg, #009ffd 0%, #002bff 100%); }
.gallery-item:nth-child(11) { background: linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%); }
.gallery-item:nth-child(12) { background: linear-gradient(135deg, #ffa751 0%, #ffe259 100%); }

/* Hover effect - zoom and shadow */
.gallery-item:hover {
  /* Slight scale increase */
  transform: scale(1.05);

  /* Enhanced shadow on hover */
  box-shadow: 0 8px 24px rgba(255, 255, 255, 0.2);

  /* Rounded corners enhance zoom effect */
  border-color: white;
}

/* Optional: Add content to gallery items */
.gallery-item::before {
  content: attr(data-number);
  font-size: 2rem;
  opacity: 0.7;
}
```

### How It Works

1. `grid-template-columns: repeat(auto-fit, minmax(200px, 1fr))` is the key
2. `auto-fit` tells browser to fit as many columns as possible
3. `minmax(200px, 1fr)` ensures each column is at least 200px, grows to share space
4. Browser calculates the best column count based on container width
5. No media queries needed!
6. `aspect-ratio: 1` makes items square

### Why This Is Responsive

```
Container Width: 200px
  → minmax(200px, 1fr) fits 1 time
  → 1 column

Container Width: 400px
  → minmax(200px, 1fr) fits 2 times
  → 2 columns

Container Width: 600px
  → minmax(200px, 1fr) fits 3 times
  → 3 columns

Container Width: 900px+
  → minmax(200px, 1fr) fits 4+ times
  → 4+ columns
```

All automatic! Browser does the math!

### Bonus Challenges

- Use `auto-fill` instead of `auto-fit` (items stay 200px)
- Add actual images with `background-image`
- Use `object-fit: cover` with `<img>` tags
- Add image titles overlaid on hover
- Click items to show lightbox view

---

## Exercise 4: Complex Page Layout (Hard)

### Objective
Create a complete website layout using named grid areas, mixing responsive features, and demonstrating all Grid concepts together.

### Requirements
- Use named grid areas for intuitive layout
- Responsive: Desktop (3-area) → Mobile (1-area)
- Include: Header, Navigation, Sidebar, Main, Footer
- Mix of fixed and flexible sizing
- Use Grid nesting (grid inside grid item)
- Demonstrate Grid + Flexbox combination
- Items should be styled distinctly

### Starter HTML

```html
<!DOCTYPE html>
<html>
<head>
  <title>Exercise 4: Complex Layout</title>
  <style>
    /* Add your CSS here */
  </style>
</head>
<body>
  <div class="page-layout">
    <!-- Top navigation bar -->
    <nav class="page-nav">
      <div class="nav-logo">Logo</div>
      <div class="nav-links">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </div>
    </nav>

    <!-- Main content area with sidebar -->
    <aside class="page-sidebar">
      <h3>Navigation</h3>
      <ul>
        <li><a href="#">Link 1</a></li>
        <li><a href="#">Link 2</a></li>
        <li><a href="#">Link 3</a></li>
      </ul>
    </aside>

    <!-- Main article content -->
    <main class="page-main">
      <h1>Welcome</h1>
      <p>This is the main content area. It grows to fill available space.</p>

      <!-- Nested grid inside main: Article cards -->
      <div class="article-grid">
        <article class="article-card">
          <h3>Article 1</h3>
          <p>Preview text for the article goes here.</p>
        </article>
        <article class="article-card">
          <h3>Article 2</h3>
          <p>More preview content for this article.</p>
        </article>
        <article class="article-card">
          <h3>Article 3</h3>
          <p>Another article preview right here.</p>
        </article>
      </div>
    </main>

    <!-- Footer -->
    <footer class="page-footer">
      <p>&copy; 2024 Your Website. All rights reserved.</p>
    </footer>
  </div>
</body>
</html>
```

### Solution

```css
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  background-color: #f5f5f5;
  color: #2c3e50;
}

/* ===== MAIN PAGE LAYOUT (GRID) ===== */

.page-layout {
  /* Enable grid for page structure */
  display: grid;

  /* Define columns: 250px sidebar + flexible main */
  grid-template-columns: 250px 1fr;

  /* Define rows: auto nav + flexible main + fixed footer */
  grid-template-rows: 60px 1fr 60px;

  /* Define named areas using visual ASCII representation */
  grid-template-areas:
    "nav nav"       /* Top: nav spans both columns */
    "sidebar main"  /* Middle: sidebar on left, main on right */
    "footer footer"; /* Bottom: footer spans both columns */

  /* Small gaps between grid areas */
  gap: 0; /* Different areas don't need gaps */

  /* Full viewport height */
  min-height: 100vh;
}

/* ===== NAVIGATION (FLEX inside GRID) ===== */

.page-nav {
  /* Place in nav area */
  grid-area: nav;

  /* Use flexbox for horizontal alignment inside nav */
  display: flex;

  /* Align items vertically in center */
  align-items: center;

  /* Space between logo and links */
  justify-content: space-between;

  /* Dark background */
  background-color: #2c3e50;

  /* White text */
  color: white;

  /* Padding */
  padding: 0 2rem;

  /* Box shadow for depth */
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

/* Navigation logo */
.nav-logo {
  /* Bold and larger */
  font-size: 1.5rem;
  font-weight: bold;
}

/* Navigation links container */
.nav-links {
  /* Display links horizontally using flexbox */
  display: flex;

  /* Space between links */
  gap: 2rem;
}

/* Navigation links */
.nav-links a {
  /* White text */
  color: white;

  /* No underline */
  text-decoration: none;

  /* Smooth transition */
  transition: color 0.3s ease;
}

/* Nav link hover */
.nav-links a:hover {
  /* Light color on hover */
  color: #3498db;
}

/* ===== SIDEBAR ===== */

.page-sidebar {
  /* Place in sidebar area */
  grid-area: sidebar;

  /* Light background */
  background-color: #ecf0f1;

  /* Padding */
  padding: 2rem;

  /* Border right for definition */
  border-right: 2px solid #bdc3c7;

  /* Overflow for tall content */
  overflow-y: auto;
}

/* Sidebar heading */
.page-sidebar h3 {
  margin-bottom: 1.5rem;
  color: #2c3e50;
}

/* Sidebar list */
.page-sidebar ul {
  /* Remove list bullets */
  list-style: none;

  /* Already reset padding */
}

/* Sidebar list items */
.page-sidebar li {
  /* Add spacing between items */
  margin-bottom: 0.75rem;
}

/* Sidebar links */
.page-sidebar a {
  /* Blue color */
  color: #3498db;

  /* No underline */
  text-decoration: none;

  /* Smooth transition */
  transition: color 0.3s ease, padding-left 0.3s ease;

  /* Display as block for padding */
  display: block;

  /* Padding for click area */
  padding: 0.5rem 0;
  padding-left: 0;
}

/* Sidebar link hover */
.page-sidebar a:hover {
  /* Darker blue */
  color: #2980b9;

  /* Indent on hover */
  padding-left: 0.5rem;
}

/* ===== MAIN CONTENT ===== */

.page-main {
  /* Place in main area */
  grid-area: main;

  /* White background */
  background-color: white;

  /* Padding inside */
  padding: 2rem;

  /* Overflow for tall content */
  overflow-y: auto;
}

/* Article grid inside main (NESTED GRID) */
.article-grid {
  /* Enable grid for articles (separate from main layout) */
  display: grid;

  /* 3-column responsive layout */
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));

  /* Gap between articles */
  gap: 20px;

  /* Top margin to separate from h1 */
  margin-top: 2rem;
}

/* Article cards inside nested grid */
.article-card {
  /* Light background */
  background-color: #f8f9fa;

  /* Padding inside */
  padding: 1.5rem;

  /* Border */
  border: 1px solid #e0e0e0;

  /* Rounded corners */
  border-radius: 6px;

  /* Smooth transition */
  transition: all 0.3s ease;
}

/* Article card hover */
.article-card:hover {
  /* Shadow on hover */
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);

  /* Lift effect */
  transform: translateY(-2px);

  /* Darker border on hover */
  border-color: #3498db;
}

/* Article heading */
.article-card h3 {
  color: #2c3e50;
  margin-bottom: 0.75rem;
}

/* ===== FOOTER ===== */

.page-footer {
  /* Place in footer area */
  grid-area: footer;

  /* Dark background */
  background-color: #2c3e50;

  /* White text */
  color: white;

  /* Padding */
  padding: 1.5rem;

  /* Centered text */
  text-align: center;

  /* Border top for definition */
  border-top: 2px solid #1a252f;
}

/* Footer text */
.page-footer p {
  /* Remove margin */
  margin: 0;
}

/* ===== RESPONSIVE DESIGN ===== */

/* Tablet: 768px and below */
@media (max-width: 768px) {
  .page-layout {
    /* Change to single column layout */
    grid-template-columns: 1fr;

    /* Redefine areas for tablet */
    grid-template-areas:
      "nav"
      "main"
      "footer";
    /* sidebar will be hidden or repositioned */
  }

  /* Hide sidebar on tablet */
  .page-sidebar {
    display: none;

    /* Alternative: Transform into collapsible menu */
    /* position: fixed;
       left: -250px;
       top: 60px;
       transition: left 0.3s ease;
       z-index: 100; */
  }

  /* Article grid responsive */
  .article-grid {
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  }
}

/* Mobile: 480px and below */
@media (max-width: 480px) {
  .page-layout {
    /* Single column, reduced row heights */
    grid-template-rows: 50px 1fr 50px;
  }

  .page-nav {
    /* Reduced padding on mobile */
    padding: 0 1rem;
  }

  .nav-logo {
    /* Smaller logo on mobile */
    font-size: 1.2rem;
  }

  .nav-links {
    /* Reduce gap between links */
    gap: 1rem;
  }

  .nav-links a {
    /* Smaller font on mobile */
    font-size: 0.9rem;
  }

  .page-main {
    /* Reduce padding on mobile */
    padding: 1.5rem 1rem;
  }

  /* Single column articles on mobile */
  .article-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  .article-card {
    padding: 1rem;
  }

  .page-footer {
    padding: 1rem;
    font-size: 0.9rem;
  }
}

/* Large screens: 1400px and above */
@media (min-width: 1400px) {
  .page-layout {
    /* Wider sidebar on large screens */
    grid-template-columns: 300px 1fr;
  }

  .page-main {
    /* More padding on large screens */
    padding: 3rem;
  }
}
```

### How It Works

1. **Main Grid** `.page-layout` divides page into named areas
2. **Grid Areas:**
   - `nav` - Top navigation (full width)
   - `sidebar` - Left sidebar (250px fixed)
   - `main` - Main content (flexible)
   - `footer` - Bottom footer (full width)

3. **Nested Grid** `.article-grid` inside main uses `auto-fit` and `minmax()`
4. **Flexbox** Used inside nav for horizontal alignment
5. **Responsive:** Removes sidebar on tablets, stacks everything on mobile

### Layout Diagram

```
Desktop (>768px):
┌──────────────────────────────┐
│         Navigation (nav)       │
├──────────┬────────────────────┤
│          │                    │
│ Sidebar  │   Main Content     │
│(sidebar) │   ┌──┬──┬──┐      │
│          │   │A1│A2│A3│      │
│          │   └──┴──┴──┘      │
│          │                    │
├──────────┴────────────────────┤
│         Footer (footer)        │
└──────────────────────────────┘

Tablet/Mobile (<768px):
┌────────────────────┐
│   Navigation (nav) │
├────────────────────┤
│                    │
│ Main Content       │
│ ┌──┬──┐           │
│ │A1│A2│           │
│ ├──┴──┤           │
│ │  A3 │           │
│ └─────┘           │
│                    │
├────────────────────┤
│   Footer (footer)  │
└────────────────────┘
```

### Bonus Challenges

- Add a mobile menu toggle (hamburger icon)
- Make sidebar slideable (position: fixed with animation)
- Add search functionality to nav
- Use `grid-auto-rows` for consistent row heights
- Add images to article cards
- Implement a breadcrumb navigation
- Add responsive font sizing with clamp()

---

## Solutions Summary

| Exercise | Difficulty | Key Concepts | Result |
|----------|-----------|--------------|--------|
| 1 | Easy | `display: grid`, `repeat()`, `gap` | Simple 3-column grid |
| 2 | Medium | `grid-column: span`, `grid-row: span` | Asymmetric dashboard layout |
| 3 | Medium-Hard | `auto-fit`, `minmax()`, responsive | Gallery without media queries |
| 4 | Hard | Named areas, nesting, Grid + Flexbox | Complete page layout |

---

## Testing Tips

1. **Resize your browser** - watch layouts adapt
2. **Use Firefox DevTools** - Inspector → Layout tab shows grid lines
3. **Test on real devices** - mobile, tablet, desktop
4. **Check responsive** - max-width media queries work
5. **Inspect elements** - see how grid places items

---

## Common Solutions Patterns

### Pattern 1: Responsive Columns
```css
grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
```
Perfect for: Product grids, card layouts, gallery

### Pattern 2: Fixed + Flexible
```css
grid-template-columns: 200px 1fr;
```
Perfect for: Sidebars, two-column layouts

### Pattern 3: Named Areas
```css
grid-template-areas:
  "header header"
  "sidebar main"
  "footer footer";
```
Perfect for: Page layouts, dashboards

### Pattern 4: Item Spanning
```css
grid-column: span 2;
grid-row: span 2;
```
Perfect for: Featured items, masonry layouts

---

Great job completing these exercises! You now understand how to build complex layouts with CSS Grid. Practice these patterns on your own projects to master them completely.
