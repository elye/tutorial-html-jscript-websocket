# Exercises: Lesson 3: CSS Layout & Positioning with Flexbox

## Exercise 1: Simple Two-Column Layout with Sidebar (Easy)

**Objective**: Create a two-column layout using flexbox where content on the left is flexible and a sidebar on the right has a fixed width.

**Instructions**:

1. Create an HTML file with a main container
2. Add a main content area (at least 3 paragraphs)
3. Add a sidebar area (with a heading and a list)
4. Use flexbox to arrange them horizontally
5. On mobile (max-width: 480px), stack them vertically
6. Style the layout with colors and padding for clarity

**Expected Output**:

On desktop (wider than 480px):
```
┌─────────────────────────────────────┬─────────┐
│ Main Content                        │ Sidebar │
│                                     │         │
│ This takes most of the space as the │ Link 1  │
│ flexible item. The sidebar on the   │ Link 2  │
│ right maintains a fixed width.      │ Link 3  │
└─────────────────────────────────────┴─────────┘
```

On mobile (max-width: 480px):
```
┌──────────────────────┐
│ Main Content         │
│                      │
│ This now stacks      │
│ vertically on mobile │
└──────────────────────┘
┌──────────────────────┐
│ Sidebar              │
│ Link 1               │
│ Link 2               │
│ Link 3               │
└──────────────────────┘
```

**Hints**:

- Use `display: flex;` on the container
- Make the main content flexible with `flex: 1;`
- Make the sidebar fixed with `flex: 0 0 250px;`
- In the media query, change to `flex-direction: column;`
- Use `gap` property for spacing between items

**Solution**:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 1: Two-Column Layout</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
            padding: 20px;
        }

        /* Main container uses flexbox */
        .container {
            display: flex;
            gap: 20px;
            max-width: 1200px;
            margin: 0 auto;
        }

        /* Main content area: flexible */
        .main-content {
            flex: 1;  /* Takes remaining space after sidebar */
            background-color: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .main-content h1 {
            color: #333;
            margin-bottom: 20px;
            font-size: 1.8em;
        }

        .main-content p {
            color: #666;
            line-height: 1.8;
            margin-bottom: 15px;
        }

        /* Sidebar: fixed width */
        .sidebar {
            flex: 0 0 250px;  /* Don't grow/shrink, stay 250px */
            background-color: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            height: fit-content;  /* Size to content */
        }

        .sidebar h2 {
            color: #333;
            margin-bottom: 20px;
            font-size: 1.3em;
        }

        .sidebar ul {
            list-style: none;
        }

        .sidebar ul li {
            margin-bottom: 10px;
        }

        .sidebar a {
            color: #3498db;
            text-decoration: none;
            transition: color 0.3s ease;
        }

        .sidebar a:hover {
            color: #2980b9;
        }

        /* Mobile responsive: stack vertically */
        @media (max-width: 480px) {
            .container {
                flex-direction: column;  /* Stack items vertically */
                gap: 20px;
            }

            .sidebar {
                flex: 0 0 auto;  /* Take normal space when stacked */
                height: auto;
            }
        }
    </style>
</head>
<body>
    <!-- Container with flexbox layout -->
    <div class="container">
        <!-- Main content area (flexible) -->
        <main class="main-content">
            <h1>Main Content Area</h1>
            <p>
                This is the main content area of the page. It uses flexbox's flex: 1 property
                to expand and fill available space after the sidebar takes its fixed width.
                On mobile devices, it stacks above the sidebar.
            </p>
            <p>
                Flexbox makes this layout simple and responsive. Without flexbox, you might
                use floats or positioning, which are more complex and harder to maintain.
            </p>
            <p>
                The sidebar maintains a fixed 250px width on desktop, but on mobile (480px or less),
                it stacks below this content area and takes the full width.
            </p>
        </main>

        <!-- Sidebar area (fixed width) -->
        <aside class="sidebar">
            <h2>Navigation</h2>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </aside>
    </div>
</body>
</html>
```

---

## Exercise 2: Horizontal Navigation Bar with Flexbox (Easy)

**Objective**: Create a responsive navigation bar using flexbox that organizes links horizontally on desktop and adapts on mobile.

**Instructions**:

1. Create a navigation bar with a logo and navigation links
2. Use flexbox to arrange logo and links horizontally
3. Style with colors and hover effects
4. On mobile, the nav items should wrap or stack
5. Add padding and spacing for professional look

**Expected Output**:

On desktop:
```
┌──────────────────────────────────────────────────────┐
│ Logo    Home  About  Services  Contact  Blog        │
└──────────────────────────────────────────────────────┘
```

On mobile:
```
┌─────────────────┐
│ Logo            │
│ Home  About     │
│ Services Contact│
│ Blog            │
└─────────────────┘
```

**Hints**:

- Use `display: flex;` on the nav element
- Use `align-items: center;` to vertically align logo and items
- Make logo `flex: 0 0 auto;` so it doesn't resize
- Make nav items flex with `gap` for spacing
- Use media query with `flex-wrap: wrap;` for mobile

**Solution**:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 2: Navigation Bar with Flexbox</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
        }

        /* Navigation bar using flexbox */
        nav {
            display: flex;
            align-items: center;  /* Vertically center items */
            gap: 30px;            /* Space between logo and items */
            background-color: #2c3e50;
            padding: 15px 30px;
            flex-wrap: wrap;      /* Allow wrapping on small screens */
        }

        /* Logo stays fixed size */
        .navbar-logo {
            flex: 0 0 auto;  /* Don't grow or shrink */
            color: white;
            font-size: 1.5em;
            font-weight: bold;
        }

        /* Navigation items container */
        .nav-items {
            display: flex;
            gap: 20px;  /* Space between nav items */
            list-style: none;
            flex: 1;    /* Grow to fill available space */
            justify-content: flex-start;
        }

        /* Individual nav items */
        .nav-items li {
            margin: 0;
        }

        .nav-items a {
            color: white;
            text-decoration: none;
            padding: 8px 15px;
            border-radius: 4px;
            transition: background-color 0.3s ease;
            display: block;  /* Make entire box clickable */
        }

        .nav-items a:hover {
            background-color: #34495e;
            color: #f39c12;
        }

        /* Main content area */
        .content {
            max-width: 1200px;
            margin: 30px auto;
            padding: 0 20px;
            background-color: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .content h1 {
            color: #2c3e50;
            margin-bottom: 20px;
        }

        .content p {
            color: #666;
            line-height: 1.8;
            margin-bottom: 15px;
        }

        /* Mobile responsive */
        @media (max-width: 480px) {
            nav {
                padding: 10px 15px;
                gap: 15px;
            }

            .nav-items {
                gap: 8px;
                flex: 1 1 100%;  /* Nav items take full width */
            }

            .nav-items a {
                padding: 6px 10px;
                font-size: 0.9em;
            }
        }
    </style>
</head>
<body>
    <!-- Navigation bar with flexbox layout -->
    <nav>
        <!-- Logo (fixed size) -->
        <div class="navbar-logo">MyWebsite</div>

        <!-- Navigation items (flexible) -->
        <ul class="nav-items">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#blog">Blog</a></li>
        </ul>
    </nav>

    <!-- Content below nav -->
    <div class="content">
        <h1>Welcome to Our Website</h1>
        <p>
            This navigation bar demonstrates flexbox layout. The logo maintains a fixed size
            on the left, while the navigation items are flexibly arranged on the right.
        </p>
        <p>
            Notice how the layout adapts when you resize the browser window. On mobile devices,
            the nav items wrap to fit the smaller screen width.
        </p>
    </div>
</body>
</html>
```

---

## Exercise 3: Responsive Card Grid (Medium)

**Objective**: Create a responsive grid of cards that displays 3 columns on desktop, 2 on tablet, and 1 on mobile. Cards should have hover effects.

**Instructions**:

1. Create 6 cards (or more) in an HTML structure
2. Each card should have an image placeholder, title, and description
3. Use flexbox with `flex-wrap` to create the grid
4. Use media queries with different flex values for responsive layout
5. Add hover effects (scale, shadow, color change)
6. Ensure proper spacing with `gap` property

**Expected Output**:

Desktop (3 columns):
```
┌──────────┐ ┌──────────┐ ┌──────────┐
│  Card 1  │ │  Card 2  │ │  Card 3  │
└──────────┘ └──────────┘ └──────────┘
┌──────────┐ ┌──────────┐ ┌──────────┐
│  Card 4  │ │  Card 5  │ │  Card 6  │
└──────────┘ └──────────┘ └──────────┘
```

Tablet (2 columns):
```
┌──────────────┐ ┌──────────────┐
│   Card 1     │ │   Card 2     │
└──────────────┘ └──────────────┘
┌──────────────┐ ┌──────────────┐
│   Card 3     │ │   Card 4     │
└──────────────┘ └──────────────┘
```

Mobile (1 column):
```
┌──────────────────────┐
│      Card 1          │
└──────────────────────┘
┌──────────────────────┐
│      Card 2          │
└──────────────────────┘
```

**Hints**:

- Use `display: flex;` with `flex-wrap: wrap;` on the container
- Calculate flex: basis using percentages accounting for gaps
  - 3 columns: `flex: 1 1 calc(33.333% - 14px);`
  - 2 columns: `flex: 1 1 calc(50% - 10px);`
  - 1 column: `flex: 1 1 100%;`
- Use `transition: all 0.3s ease;` for smooth hover effects
- Use `transform: scale(1.05);` on hover for growth effect

**Solution**:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 3: Responsive Card Grid</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: Arial, sans-serif;
            background-color: #f5f5f5;
            padding: 40px 20px;
        }

        /* Page header */
        header {
            max-width: 1200px;
            margin: 0 auto 40px;
            text-align: center;
        }

        header h1 {
            color: #2c3e50;
            margin-bottom: 10px;
            font-size: 2em;
        }

        header p {
            color: #7f8c8d;
            font-size: 1.1em;
        }

        /* Card grid container */
        .card-grid {
            display: flex;
            flex-wrap: wrap;      /* Allow items to wrap */
            gap: 20px;
            max-width: 1200px;
            margin: 0 auto;
        }

        /* Individual card */
        .card {
            /* Desktop (3 columns) */
            flex: 1 1 calc(33.333% - 14px);
            min-width: 200px;     /* Minimum card width */

            background-color: white;
            border-radius: 8px;
            overflow: hidden;     /* Hide overflow from rounded corners */
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

            /* Smooth transitions for hover effects */
            transition: all 0.3s ease;

            cursor: pointer;      /* Show it's clickable */
        }

        /* Hover effect: scale and shadow */
        .card:hover {
            transform: scale(1.05);  /* Grow 5% */
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);  /* Larger shadow */
        }

        /* Card image placeholder */
        .card-image {
            width: 100%;
            height: 200px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-size: 3em;
        }

        /* Card content */
        .card-content {
            padding: 20px;
        }

        .card-content h3 {
            color: #2c3e50;
            margin-bottom: 10px;
            font-size: 1.3em;
        }

        .card-content p {
            color: #7f8c8d;
            line-height: 1.6;
            font-size: 0.95em;
        }

        /* Tablet (2 columns): 481px to 768px */
        @media (max-width: 768px) {
            body {
                padding: 30px 15px;
            }

            header h1 {
                font-size: 1.5em;
            }

            .card-grid {
                gap: 15px;
            }

            .card {
                flex: 1 1 calc(50% - 8px);  /* 2 columns */
            }

            .card-image {
                height: 150px;
            }
        }

        /* Mobile (1 column): 480px and below */
        @media (max-width: 480px) {
            body {
                padding: 20px 10px;
            }

            header h1 {
                font-size: 1.3em;
            }

            header p {
                font-size: 1em;
            }

            .card-grid {
                gap: 15px;
            }

            .card {
                flex: 1 1 100%;  /* Full width (1 column) */
            }

            .card-content {
                padding: 15px;
            }

            .card-content h3 {
                font-size: 1.1em;
            }

            .card:hover {
                transform: scale(1.02);  /* Smaller scale on mobile */
            }
        }
    </style>
</head>
<body>
    <!-- Page header -->
    <header>
        <h1>Featured Projects</h1>
        <p>Resize your browser to see responsive layout changes</p>
    </header>

    <!-- Card grid using flexbox -->
    <div class="card-grid">
        <!-- Card 1 -->
        <div class="card">
            <div class="card-image">📱</div>
            <div class="card-content">
                <h3>Mobile App</h3>
                <p>Beautiful mobile applications designed for iOS and Android platforms.</p>
            </div>
        </div>

        <!-- Card 2 -->
        <div class="card">
            <div class="card-image">🌐</div>
            <div class="card-content">
                <h3>Web Design</h3>
                <p>Responsive websites that look great on all devices and screen sizes.</p>
            </div>
        </div>

        <!-- Card 3 -->
        <div class="card">
            <div class="card-image">🎨</div>
            <div class="card-content">
                <h3>Brand Design</h3>
                <p>Creative branding solutions that make your business stand out.</p>
            </div>
        </div>

        <!-- Card 4 -->
        <div class="card">
            <div class="card-image">⚙️</div>
            <div class="card-content">
                <h3>Development</h3>
                <p>Full-stack development services using modern technologies and best practices.</p>
            </div>
        </div>

        <!-- Card 5 -->
        <div class="card">
            <div class="card-image">📊</div>
            <div class="card-content">
                <h3>Analytics</h3>
                <p>Data-driven insights to help you make better business decisions.</p>
            </div>
        </div>

        <!-- Card 6 -->
        <div class="card">
            <div class="card-image">🚀</div>
            <div class="card-content">
                <h3>Launch</h3>
                <p>Complete project management from conception to successful launch.</p>
            </div>
        </div>
    </div>
</body>
</html>
```

---

## Exercise 4: Magazine-Style Layout with Mixed Positioning and Flexbox (Hard)

**Objective**: Build a complete magazine-style layout combining positioning and flexbox with header, navigation, hero section, card grid, and footer. This demonstrates professional layout techniques.

**Instructions**:

1. Create a fixed header at the top (position: fixed)
2. Add sticky navigation below the header
3. Create a hero section with background and text overlay (position: absolute)
4. Add a responsive card grid (flexbox)
5. Include a two-column feature section (flexbox)
6. Add a footer with multiple columns (flexbox)
7. Ensure all elements are responsive with media queries
8. Add transitions and hover effects throughout

**Expected Output**:

A professional magazine-style website that:
- Has a fixed header visible while scrolling
- Shows a hero banner with text overlay
- Displays a grid of cards (3 desktop, 2 tablet, 1 mobile)
- Has two-column layout that stacks on mobile
- Footer with organized columns
- Smooth transitions and hover effects

**Hints**:

- Use `position: fixed;` for the header
- Use `position: relative;` on container and `position: absolute;` for hero text
- Create flexbox containers nested within each other
- Use media queries for responsive behavior
- Body needs padding-top to account for fixed header
- Hero section uses `transform: translate(-50%, -50%);` to center content
- Footer uses `flex-wrap: wrap;` to reorganize columns

**Solution**:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 4: Magazine-Style Layout</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background-color: #f5f5f5;
            padding-top: 80px;  /* Space for fixed header */
        }

        /* ========== FIXED HEADER ========== */
        header {
            position: fixed;  /* Fixed to viewport */
            top: 0;
            left: 0;
            right: 0;
            background-color: #2c3e50;
            color: white;
            padding: 15px 30px;
            z-index: 100;     /* Stay on top */
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .header-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.5em;
            font-weight: bold;
        }

        .header-nav {
            display: flex;
            gap: 30px;
            list-style: none;
        }

        .header-nav a {
            color: white;
            text-decoration: none;
            transition: color 0.3s ease;
        }

        .header-nav a:hover {
            color: #f39c12;
        }

        /* ========== HERO SECTION ========== */
        .hero {
            position: relative;  /* Create positioning context */
            height: 400px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            margin-bottom: 40px;
            overflow: hidden;
        }

        .hero-content {
            position: absolute;  /* Overlay on background */
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);  /* Center the content */
            text-align: center;
            color: white;
            z-index: 10;
        }

        .hero-content h1 {
            font-size: 3em;
            margin-bottom: 20px;
        }

        .hero-content p {
            font-size: 1.3em;
            margin-bottom: 20px;
        }

        .hero-button {
            display: inline-block;
            padding: 12px 30px;
            background-color: #f39c12;
            color: white;
            text-decoration: none;
            border-radius: 4px;
            transition: background-color 0.3s ease;
        }

        .hero-button:hover {
            background-color: #e67e22;
        }

        /* ========== MAIN CONTAINER ========== */
        .main {
            max-width: 1200px;
            margin: 0 auto;
            padding: 0 20px;
        }

        /* ========== SECTION TITLES ========== */
        .section-title {
            color: #2c3e50;
            font-size: 2em;
            margin-bottom: 30px;
            padding-bottom: 15px;
            border-bottom: 3px solid #3498db;
        }

        /* ========== CARD GRID ========== */
        .card-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 20px;
            margin-bottom: 60px;
        }

        .card {
            flex: 1 1 calc(33.333% - 14px);
            min-width: 200px;
            background-color: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
            transition: all 0.3s ease;
        }

        .card:hover {
            transform: translateY(-8px);  /* Move up on hover */
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
        }

        .card-image {
            width: 100%;
            height: 200px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 3em;
            color: white;
        }

        .card-content {
            padding: 20px;
        }

        .card-content h3 {
            color: #2c3e50;
            margin-bottom: 10px;
        }

        .card-content p {
            color: #7f8c8d;
            font-size: 0.95em;
            line-height: 1.6;
        }

        /* ========== FEATURE SECTION ========== */
        .feature-section {
            display: flex;
            gap: 40px;
            align-items: center;
            margin-bottom: 60px;
            background-color: white;
            padding: 40px;
            border-radius: 8px;
            box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .feature-image {
            flex: 0 0 40%;
            height: 300px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            border-radius: 8px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 4em;
            color: white;
        }

        .feature-text {
            flex: 1;
        }

        .feature-text h2 {
            color: #2c3e50;
            margin-bottom: 15px;
            font-size: 1.8em;
        }

        .feature-text p {
            color: #7f8c8d;
            line-height: 1.8;
            margin-bottom: 15px;
        }

        /* ========== FOOTER ========== */
        footer {
            background-color: #2c3e50;
            color: white;
            padding: 40px 30px;
            margin-top: 60px;
        }

        .footer-content {
            max-width: 1200px;
            margin: 0 auto;
            display: flex;
            gap: 40px;
            margin-bottom: 30px;
            flex-wrap: wrap;
        }

        .footer-section {
            flex: 1;
            min-width: 200px;
        }

        .footer-section h3 {
            margin-bottom: 15px;
            color: #f39c12;
        }

        .footer-section ul {
            list-style: none;
        }

        .footer-section ul li {
            margin-bottom: 10px;
        }

        .footer-section a {
            color: #ecf0f1;
            text-decoration: none;
            transition: color 0.3s ease;
        }

        .footer-section a:hover {
            color: #f39c12;
        }

        .footer-bottom {
            text-align: center;
            padding-top: 20px;
            border-top: 1px solid #34495e;
            color: #95a5a6;
        }

        /* ========== RESPONSIVE DESIGN ========== */

        /* Tablet (481px to 768px) */
        @media (max-width: 768px) {
            body {
                padding-top: 70px;
            }

            .hero-content h1 {
                font-size: 2em;
            }

            .hero-content p {
                font-size: 1.1em;
            }

            .card {
                flex: 1 1 calc(50% - 10px);  /* 2 columns */
            }

            .feature-section {
                flex-direction: column;
                gap: 20px;
            }

            .feature-image {
                flex: 0 0 100%;
                height: 250px;
            }

            .header-nav {
                gap: 15px;
                font-size: 0.9em;
            }
        }

        /* Mobile (≤480px) */
        @media (max-width: 480px) {
            body {
                padding-top: 65px;
            }

            header {
                padding: 12px 15px;
            }

            .header-content {
                flex-direction: column;
                gap: 10px;
            }

            .logo {
                font-size: 1.2em;
            }

            .header-nav {
                gap: 10px;
                font-size: 0.85em;
            }

            .hero {
                height: 250px;
                margin-bottom: 30px;
            }

            .hero-content h1 {
                font-size: 1.5em;
            }

            .hero-content p {
                font-size: 1em;
            }

            .main {
                padding: 0 15px;
            }

            .section-title {
                font-size: 1.5em;
                margin-bottom: 20px;
            }

            .card-grid {
                gap: 15px;
                margin-bottom: 40px;
            }

            .card {
                flex: 1 1 100%;  /* 1 column */
            }

            .card-image {
                height: 150px;
            }

            .feature-section {
                padding: 20px;
            }

            .feature-section h2 {
                font-size: 1.3em;
            }

            .footer-content {
                gap: 20px;
            }
        }
    </style>
</head>
<body>
    <!-- FIXED HEADER -->
    <header>
        <div class="header-content">
            <div class="logo">MagaZine</div>
            <ul class="header-nav">
                <li><a href="#home">Home</a></li>
                <li><a href="#featured">Featured</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </header>

    <!-- HERO SECTION -->
    <section class="hero">
        <div class="hero-content">
            <h1>Welcome to MagaZine</h1>
            <p>Discover amazing design and development content</p>
            <a href="#" class="hero-button">Get Started</a>
        </div>
    </section>

    <!-- MAIN CONTENT -->
    <main class="main">
        <!-- Featured Cards Section -->
        <section id="featured">
            <h2 class="section-title">Featured Projects</h2>

            <div class="card-grid">
                <div class="card">
                    <div class="card-image">🎨</div>
                    <div class="card-content">
                        <h3>Web Design</h3>
                        <p>Beautiful and responsive website designs that engage users.</p>
                    </div>
                </div>

                <div class="card">
                    <div class="card-image">💻</div>
                    <div class="card-content">
                        <h3>Development</h3>
                        <p>Full-stack development with modern technologies and frameworks.</p>
                    </div>
                </div>

                <div class="card">
                    <div class="card-image">📱</div>
                    <div class="card-content">
                        <h3>Mobile Apps</h3>
                        <p>Native and cross-platform mobile applications.</p>
                    </div>
                </div>

                <div class="card">
                    <div class="card-image">🚀</div>
                    <div class="card-content">
                        <h3>Deployment</h3>
                        <p>Seamless deployment and DevOps solutions.</p>
                    </div>
                </div>

                <div class="card">
                    <div class="card-image">🔒</div>
                    <div class="card-content">
                        <h3>Security</h3>
                        <p>Enterprise-grade security and data protection.</p>
                    </div>
                </div>

                <div class="card">
                    <div class="card-image">📊</div>
                    <div class="card-content">
                        <h3>Analytics</h3>
                        <p>Data-driven insights and performance metrics.</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- Feature Section -->
        <section id="about" class="feature-section">
            <div class="feature-image">✨</div>
            <div class="feature-text">
                <h2>About Our Studio</h2>
                <p>
                    We are a team of designers and developers passionate about creating
                    beautiful, functional digital experiences. With over a decade of experience,
                    we've helped hundreds of clients achieve their goals.
                </p>
                <p>
                    Our approach combines strategic thinking with creative excellence,
                    ensuring every project delivers measurable results.
                </p>
            </div>
        </section>
    </main>

    <!-- FOOTER -->
    <footer id="contact">
        <div class="footer-content">
            <div class="footer-section">
                <h3>Services</h3>
                <ul>
                    <li><a href="#">Web Design</a></li>
                    <li><a href="#">Development</a></li>
                    <li><a href="#">Consulting</a></li>
                    <li><a href="#">Support</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h3>Company</h3>
                <ul>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Blog</a></li>
                    <li><a href="#">Careers</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h3>Resources</h3>
                <ul>
                    <li><a href="#">Documentation</a></li>
                    <li><a href="#">API Reference</a></li>
                    <li><a href="#">Community</a></li>
                    <li><a href="#">FAQ</a></li>
                </ul>
            </div>

            <div class="footer-section">
                <h3>Follow Us</h3>
                <ul>
                    <li><a href="#">Twitter</a></li>
                    <li><a href="#">LinkedIn</a></li>
                    <li><a href="#">GitHub</a></li>
                    <li><a href="#">Instagram</a></li>
                </ul>
            </div>
        </div>

        <div class="footer-bottom">
            <p>&copy; 2024 MagaZine Studio. All rights reserved.</p>
        </div>
    </footer>
</body>
</html>
```

---

## Bonus Challenge: Create Your Own Layout

**Objective**: Combine what you've learned to create a unique layout not shown in examples.

**Ideas**:

1. **Portfolio Website**: Create a personal portfolio with a fixed header, project showcase grid, testimonials section, and contact footer
2. **E-Commerce Homepage**: Build a product showcase with navigation, featured items grid, featured product section, and newsletter signup
3. **Blog Layout**: Create a blog with featured post (hero section), recent posts grid, sidebar with categories, and newsletter signup
4. **Dashboard**: Build an admin dashboard with header, sidebar navigation, main content area with cards, and responsive layout
5. **Landing Page**: Create a landing page with hero, features section (alternating image/text), testimonials, and CTA footer

**Requirements**:

- Use at least 3 positioning types (static, relative, absolute, or fixed)
- Implement flexbox for layout
- Fully responsive with media queries for mobile, tablet, desktop
- Use semantic HTML5 elements
- Include hover effects and transitions
- Add comments explaining your layout approach
- Make it look professional and polished

**Hints**:

- Plan your layout on paper first
- Use browser dev tools to debug as you build
- Test at different screen sizes
- Focus on user experience and readability
- Consider accessibility (proper contrast, readable fonts)

Good luck! Building real-world layouts is how you master CSS positioning and flexbox.
