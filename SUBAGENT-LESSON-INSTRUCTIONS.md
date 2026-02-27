# Subagent Lesson Implementation Instructions

## How to Use This Document

Each subagent will receive specific lesson instructions. This document provides the framework and master requirements.

---

# LESSON 3: CSS Layout & Positioning

## Objective
Create a comprehensive lesson on CSS positioning, Flexbox, and responsive design.

## Files to Create
```
lesson-03-css-layout/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

## Key Requirements

### index.html (900-1000 lines)
- Magazine-style website layout with:
  - Header with navigation
  - Sidebar and main area layout
  - Footer spanning full width
  - Multiple sections demonstrating:
    - Static positioning
    - Relative positioning
    - Absolute positioning
    - Fixed positioning
    - Flexbox layout
- Multiple content sections (at least 4-5)
- Proper semantic HTML5 structure
- Comments explaining what CSS concepts each section demonstrates

### styles.css (800-1000 lines)
- Section 1: General/Reset styles
- Section 2: Positioning demonstrations
  - Position: static, relative, absolute, fixed (each separate)
  - Z-index layering
  - Position stacking contexts
- Section 3: Flexbox layout
  - flex-direction (row, column)
  - justify-content (flex-start, center, space-between, etc.)
  - align-items (flex-start, center, stretch)
  - flex-wrap
  - gap/spacing
  - Nested flexbox
- Section 4: Responsive design
  - Mobile (max-width: 480px)
  - Tablet (max-width: 768px)
  - Desktop (max-width: 1024px)
  - Extensive comments explaining media queries
- Section 5: Transitions and effects
- 300+ lines of comments explaining each property

### README.md (similar to Lessons 1-2)
- Learning objectives (5-6)
- Concepts covered
- How to run
- Key concepts explained
- What's next (Grid layouts)

### LEARNING_GUIDE.md (12-15 KB)
- Step 1-3: Understanding positioning (static, relative, absolute, fixed)
- Step 4-5: Flexbox deep dive
- Step 6: Common layout patterns
- Step 7-8: Responsive design with media queries
- Common mistakes (4-5)
- Debugging tips
- Connection to CSS Grid (next lesson)

### EXERCISE.md (12-15 KB)
- Exercise 1: Create a two-column layout with sidebar (easy)
- Exercise 2: Create navbar with Flexbox nav items (medium)
- Exercise 3: Create responsive grid of cards (medium)
- Exercise 4: Magazine-style layout with mixed positioning (hard)
- Bonus: Make previous Lesson 2 card responsive

## Quality Checklist
- [ ] All files created with proper structure
- [ ] 300+ lines of code comments in CSS
- [ ] index.html demonstrates all layout concepts
- [ ] README explains positioning types clearly
- [ ] LEARNING_GUIDE has 8+ sections with step-by-step walkthrough
- [ ] EXERCISE has 4+ exercises with full solutions
- [ ] Project runs without errors
- [ ] Responsive design works on mobile/tablet/desktop

---

# LESSON 4: CSS Grid & Advanced Layouts

## Objective
Master CSS Grid for complex page layouts and responsive design.

## Files to Create
```
lesson-04-css-grid/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

## Key Requirements

### index.html (1000-1200 lines)
- Dashboard/portfolio-style layout with multiple grids
- Header spanning full width
- Multiple grid containers demonstrating:
  - Basic grid setup
  - Grid template columns/rows
  - Grid items of varying sizes
  - Named grid areas
  - Auto-placement
  - Grid spans
- Multiple sections showing different grid patterns
- Semantic HTML5 structure
- Extensive comments

### styles.css (1000-1200 lines)
- Section 1: General/Reset
- Section 2: Basic Grid Layout
  - display: grid
  - grid-template-columns (fixed, fr units, repeat())
  - grid-template-rows
  - grid-gap / gap
- Section 3: Grid Placement
  - grid-column and grid-row
  - grid-area with named areas
  - grid-column-start, grid-column-end
  - Auto-placement algorithm
- Section 4: Advanced Grids
  - Auto-fit and auto-fill
  - Minmax for responsive grids
  - Combining Grid with Flexbox
  - Multiple grids on one page
- Section 5: Responsive Grid
  - Media queries for different grid layouts
  - Mobile to desktop progression
  - Grid that changes columns on resize
- Section 6: Visual grid demonstrations
- 300+ lines of comments

### README.md
- Learning objectives
- Concepts covered
- How Grid differs from Flexbox
- When to use Grid vs Flexbox
- Key concepts explained

### LEARNING_GUIDE.md (12-15 KB)
- Step 1-2: Grid basics (display: grid, template-columns)
- Step 3-4: Grid placement and spanning
- Step 5: Named grid areas
- Step 6-7: Responsive grids with auto-fit/auto-fill
- Step 8: Grid + Flexbox together
- Common mistakes (5)
- Debugging tips
- Visual examples in all steps

### EXERCISE.md (12-15 KB)
- Exercise 1: Create basic 3-column grid (easy)
- Exercise 2: Create dashboard with spanning items (medium)
- Exercise 3: Create responsive photo gallery (medium-hard)
- Exercise 4: Create complex page layout with mixed grids (hard)
- Bonus: Combine Grid and Flexbox in one layout

## Quality Checklist
- [ ] All files created and organized
- [ ] 300+ lines of code comments
- [ ] Multiple grid patterns demonstrated
- [ ] README explains Grid vs Flexbox
- [ ] LEARNING_GUIDE has 8+ sections
- [ ] EXERCISE has 4+ complete exercise solutions
- [ ] Project runs without errors
- [ ] Responsive grids work properly

---

# LESSON 5: HTML Forms & Accessibility

## Objective
Build accessible, user-friendly forms with proper semantic structure and accessibility features.

## Files to Create
```
lesson-05-forms-accessibility/
├── index.html
├── styles.css
├── README.md
├── LEARNING_GUIDE.md
└── EXERCISE.md
```

## Key Requirements

### index.html (1000+ lines)
- Multi-step form or complete form set including:
  - Personal information fields
  - Multiple input types
  - Validation attributes
  - Error message associations (aria-describedby)
  - Proper fieldset/legend grouping
  - Multiple form examples demonstrating:
    - Contact form
    - Registration form
    - Survey form
- Accessibility features:
  - Proper label associations (for/id)
  - Aria-label, aria-labelledby, aria-describedby
  - Aria-required on required fields
  - Aria-invalid for error states
  - Semantic HTML structure
  - Proper heading hierarchy
  - Skip links (optional bonus)
  - Focus indicators
- Extensive comments explaining accessibility features

### styles.css (800-1000 lines)
- Section 1: General styles
- Section 2: Form container styling
- Section 3: Label styling and spacing
- Section 4: Input field styling
  - text, email, password, number, date, tel
  - Different colors/borders
  - Good contrast ratio (accessibility)
  - Proper focus states (critical!)
- Section 5: Textarea styling
- Section 6: Select dropdown styling
- Section 7: Button styling
  - Submit, reset, regular buttons
  - Hover, focus, active states
  - Keyboard focus visible
- Section 8: Error and success states
  - aria-invalid styling
  - Success states
  - Error messages
- Section 9: Mobile responsive form layout
- Section 10: Fieldset and legend styling
- 200+ lines of comments emphasizing:
  - Accessibility-specific rules
  - Focus states importance
  - Color contrast requirements
  - Keyboard navigation

### README.md
- Learning objectives
- Focus on accessibility importance
- What makes forms accessible
- Key concepts: semantic HTML, aria attributes, focus states
- How to test accessibility
- Browser tools mentioned

### LEARNING_GUIDE.md (15-18 KB)
- Step 1: Form structure and semantics
- Step 2: Labels and proper associations
- Step 3: Input types and validation
- Step 4: Accessibility attributes (ARIA)
- Step 5: Visual feedback and focus states
- Step 6: Error handling and messages
- Step 7: Multiple form patterns
- Step 8: Testing for accessibility
- Step 9: Mobile form considerations
- Common mistakes (6)
- WCAG standards brief mention
- Screen reader considerations

### EXERCISE.md (15-18 KB)
- Exercise 1: Create basic accessible contact form (easy)
- Exercise 2: Create multi-step form with proper fieldsets (medium)
- Exercise 3: Add validation and error messages (medium-hard)
- Exercise 4: Create complete registration form with accessibility (hard)
- Bonus: Test form with screen reader hints

## Quality Checklist
- [ ] All files created
- [ ] 1000+ lines of accessible HTML
- [ ] 200+ lines of CSS comments emphasizing accessibility
- [ ] Every input has proper label
- [ ] Aria attributes used appropriately
- [ ] Focus states visible and tested
- [ ] README emphasizes accessibility
- [ ] LEARNING_GUIDE has 9+ sections
- [ ] EXERCISE has 4+ complete solutions
- [ ] Project runs and is keyboard navigable
- [ ] Color contrast meets WCAG AA standards

---

## Instructions for Subagents

When you receive this instruction set for a specific lesson:

1. **You will be told which lesson to implement** (e.g., "Implement Lesson 3")
2. **Read the detailed requirements above** for your lesson
3. **Reference these documents:**
   - 00-MASTER-LESSON-PLAN.md (find your lesson section)
   - 01-SUBAGENT-DELEGATION-GUIDE.md (quality standards)
   - Lesson 1 or 2 (see pattern of completed lesson)
4. **Create your lesson folder** with all required files:
   - index.html
   - styles.css (if applicable for CSS lessons)
   - README.md (5-8 KB)
   - LEARNING_GUIDE.md (12-18 KB)
   - EXERCISE.md (12-18 KB)
5. **Follow the quality standards:**
   - Extensive comments (200-300+ lines)
   - Beginner-friendly explanations
   - 4-5 exercises with complete solutions
   - Professional documentation
6. **Test your work:**
   - Open in browser and verify it displays correctly
   - Check all interactive elements work
   - Read through code comments for clarity
7. **Submit the complete lesson folder**

## Key Success Criteria

✅ All required files created
✅ Code heavily commented (200+ comment lines)
✅ README explains concepts clearly
✅ LEARNING_GUIDE has 8+ step-by-step sections
✅ EXERCISE has 4-5 progressive exercises with solutions
✅ Project runs without errors
✅ Follows the template/pattern from Lessons 1-2
✅ Beginner-friendly (can't use shortcuts or jargon)
✅ Standalone project (doesn't require other lessons)
✅ Professional quality documentation

---

## Timeline Expectation

- **Lesson 3** (CSS Layout): 3-4 hours
- **Lesson 4** (CSS Grid): 3-4 hours
- **Lesson 5** (Forms & Accessibility): 2-3 hours
- **Each JavaScript Lesson (6-12)**: 3-5 hours
- **Each Backend Lesson (13-18)**: 4-6 hours
- **Each WebSocket Lesson (19-25)**: 4-6 hours

---

## Questions to Answer Before Starting

1. Have you read the master lesson plan?
2. Have you looked at Lesson 1 or 2 as a pattern?
3. Do you understand the quality requirements?
4. Do you know what files to create?
5. Do you have access to the requirements document?

If yes to all, you're ready to implement your lesson!
