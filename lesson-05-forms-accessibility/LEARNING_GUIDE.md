# LEARNING GUIDE: HTML Forms with Accessibility Best Practices

This guide walks you through building accessible HTML forms step by step, with detailed explanations of why each technique matters.

## Step 1: Understanding Form Structure and Semantic HTML

### What Makes a Form "Semantic"?

A semantic form uses the correct HTML elements to convey meaning. Compare these two approaches:

**Semantic Approach (RIGHT):**
```html
<form action="/submit" method="POST">
  <fieldset>
    <legend>Personal Information</legend>
    <label for="name">Name:</label>
    <input id="name" type="text">
  </fieldset>
</form>
```

**Non-Semantic Approach (WRONG):**
```html
<div onclick="submitForm()">
  <div style="font-weight: bold;">Personal Information</div>
  <div>Name:</div>
  <div contenteditable="true"></div>
</div>
```

### Why Semantic HTML Matters

When you use proper form elements, several things happen automatically:

1. **Screen readers understand the structure**
   - A screen reader announces: "Form. Fieldset. Legend: Personal Information. Label: Name. Text input."
   - With divs, it just reads the text with no context.

2. **Browsers provide native functionality**
   - Pressing Tab moves focus to the next input (automatic)
   - Pressing Enter submits the form (automatic)
   - Form inputs have native validation (automatic)
   - With divs, you have to write JavaScript for all of this!

3. **Search engines understand your content better**
   - Forms are indexed as forms, helping SEO

4. **Mobile browsers improve the experience**
   - Mobile autofill works with proper input types
   - Appropriate keyboards are shown for different input types

5. **Everyone benefits**
   - Cleaner, simpler HTML
   - Less JavaScript needed
   - Faster to develop
   - More reliable

### Form Structure Breakdown

```html
<form action="/submit" method="POST">
  <!-- WHY <form>?
       Tells browsers and assistive tech: this collects user input
       Enables form validation, focus management, Enter to submit, etc.
  -->

  <fieldset>
    <!-- WHY <fieldset>?
         Groups related inputs together
         Creates a visual box around the group
         Helps screen users understand relationships
    -->

    <legend>Your Information</legend>
    <!-- WHY <legend>?
         Announces the purpose of the fieldset
         Screen readers: "Fieldset. Legend: Your Information"
         Must be first child of fieldset
    -->

    <label for="email">Email Address:</label>
    <!-- WHY <label> with "for"?
         Associates label with input
         Makes label clickable (increases click target)
         Required by accessibility standards
    -->

    <input id="email" type="email" required>
    <!-- The "id" must match label's "for" attribute -->
  </fieldset>

  <button type="submit">Submit</button>
  <!-- WHY <button> with type="submit"?
       Native semantic element
       Keyboard users can activate with Enter/Space
       Automatically submits the form
  -->
</form>
```

### Form Elements You Should Know

| Element | Purpose | Accessibility Note |
|---------|---------|-------------------|
| `<form>` | Contains form inputs | Always use for forms (not divs) |
| `<fieldset>` | Groups related inputs | Creates visual/semantic grouping |
| `<legend>` | Titles a fieldset | MUST be first child of fieldset |
| `<label>` | Labels an input | Use "for" attribute to associate |
| `<input>` | Single-line text input | Many types available (see Step 3) |
| `<textarea>` | Multi-line text input | Use for long text, not large text |
| `<select>` | Dropdown list | Keyboard navigable by default |
| `<button>` | Clickable button | Use for submit/reset, not divs |

## Step 2: Labels and Associations—The Foundation

### Why Labels Are Critical

Listen to what a screen reader announces when there's no label:

- **No Label**: "Text input" (It doesn't say what the input is for!)
- **With Label**: "Email address, required, text input" (Now the user knows!)

For keyboard users without a mouse:
- **No Label**: They tab between inputs but can't click to focus
- **With Label**: They can click the label to focus the related input

### Two Ways to Associate Labels

**Method 1: Match for/id (PREFERRED)**
```html
<label for="email">Email Address</label>
<input id="email" type="email">

<!-- Why preferred?
     - Works in all browsers
     - Clearer what the label is for (label is separate from input)
     - Scales well for complex layouts
     - More reliable with styling
-->
```

**Method 2: Wrap input in label (IMPLICIT)**
```html
<label>
  Email Address
  <input type="email">
</label>

<!-- Why not preferred for complex forms?
     - Less clear which label is for which input
     - Harder to style reliably
     - Some assistive tech handle it less reliably
     - But it works if you can't use for/id!
-->
```

### Testing Label Association

In your browser:
1. Right-click on an input → "Inspect"
2. Find the `<input>` element
3. Note its `id` attribute
4. Find the related `<label>` element
5. Check that label's `for` attribute matches the input's `id`

```html
<!-- Correct association: -->
<label for="phone">Phone:</label>
<input id="phone" type="tel">
<!--  ^^^^^ label's for   ^^^^^ input's id - THEY MATCH! -->

<!-- Wrong association: -->
<label for="phone">Phone:</label>
<input id="telephone" type="tel">
<!--  ^^^^^ says phone  ^^^^^^^^^^^ but id is telephone - NO MATCH! -->
```

### Real-World Impact: Checkboxes and Radio Buttons

Without proper label association, checkboxes are nearly impossible to use:

**WRONG (Label not associated):**
```html
<input type="checkbox" id="terms">
<span>I agree to the terms</span>
<!-- User must click the tiny checkbox. Can't click the text! -->
```

**RIGHT (Label properly associated):**
```html
<input type="checkbox" id="terms">
<label for="terms">I agree to the terms</label>
<!-- User can click either the checkbox OR the text! -->
```

### What About Placeholders?

Many developers try to use placeholders instead of labels:

```html
<!-- WRONG - Placeholder is not a label -->
<input type="email" placeholder="Enter your email">

<!-- Why it's wrong:
     1. Placeholder disappears when user types
     2. Placeholder has poor contrast (browser default)
     3. Screen readers don't announce it as a label
     4. User can forget what the field is for!
-->

<!-- RIGHT - Use label AND placeholder if helpful -->
<label for="email">Email Address</label>
<input id="email" type="email" placeholder="example@domain.com">
<!-- Label tells user what to enter
     Placeholder shows format example -->
```

## Step 3: Input Types and Browser Assistance

### Why Input Type Matters

The `type` attribute tells the browser what kind of data to expect:

```html
<input type="email">     <!-- Validates email format -->
<input type="number">    <!-- Only allows numbers -->
<input type="date">      <!-- Shows date picker -->
<input type="tel">       <!-- Shows phone keyboard on mobile -->
```

This helps both the browser and the user:
- **Browser**: Can validate the input automatically
- **Sighted user**: Sees what kind of keyboard appears on mobile
- **Screen reader user**: Hears "Email input" or "Number input" instead of just "Text input"
- **Mobile user**: Gets the right keyboard (email, phone, numbers, etc.)

### All Input Types and Accessibility Notes

```html
<!-- Text Inputs -->
<input type="text">      <!-- Generic single-line text -->
<input type="email">     <!-- Email - validates format, email keyboard on mobile -->
<input type="password">  <!-- Password - hides characters -->
<input type="tel">       <!-- Telephone - phone keyboard on mobile -->
<input type="url">       <!-- URL - validates format, URL keyboard on mobile -->
<input type="search">    <!-- Search - might show special search keyboard -->

<!-- Number Inputs -->
<input type="number">    <!-- Integer or decimal numbers -->
<input type="range">     <!-- Slider from min to max value -->

<!-- Date/Time Inputs -->
<input type="date">      <!-- Date picker (YYYY-MM-DD) -->
<input type="time">      <!-- Time picker (HH:MM) -->
<input type="datetime-local"> <!-- Date and time picker -->
<input type="month">     <!-- Month picker -->
<input type="week">      <!-- Week picker -->

<!-- Color Input -->
<input type="color">     <!-- Color picker -->

<!-- Hidden Input -->
<input type="hidden">    <!-- Not shown to user, included in form -->

<!-- File Input -->
<input type="file">      <!-- File picker for uploads -->

<!-- Buttons -->
<input type="submit">    <!-- Submits form (use <button> instead) -->
<input type="reset">     <!-- Clears form (use <button> instead) -->
<input type="button">    <!-- Generic button (use <button> instead) -->

<!-- Checkboxes and Radio -->
<input type="checkbox">  <!-- Multiple selections allowed -->
<input type="radio">     <!-- Single selection from group -->
```

### Using Input Type Attributes

```html
<!-- GOOD: Specifying constraints helps accessibility -->
<input
  type="number"
  min="0"
  max="100"
  step="5"
  placeholder="0"
>
<!-- Tells users: this is a number between 0-100, increasing by 5 -->

<!-- GOOD: Email with hints -->
<input
  type="email"
  placeholder="your@company.com"
  aria-describedby="email-hint"
>
<div id="email-hint">Use your work email address</div>

<!-- GOOD: Password with requirements -->
<input
  type="password"
  aria-describedby="password-requirements"
>
<div id="password-requirements">
  Must include: 8+ characters, uppercase, number, special character
</div>

<!-- GOOD: Date with helpful format -->
<input
  type="date"
  aria-label="Birth date"
  aria-describedby="date-format"
>
<div id="date-format">Format: YYYY-MM-DD (2000-12-31)</div>
```

## Step 4: ARIA Attributes—Enhancing Semantics

ARIA stands for "Accessible Rich Internet Applications." ARIA attributes add semantic meaning that HTML doesn't natively provide.

### When to Use ARIA

**IMPORTANT**: ARIA should enhance, not replace, semantic HTML.

**Wrong Way:**
```html
<div aria-label="Submit">Send Form</div>
<!-- This is div pretending to be a button. Bad! -->
```

**Right Way:**
```html
<button>Send Form</button>
<!-- This is actually a button. If you need additional label: -->
<button aria-label="Send contact form">Send</button>
```

### Common ARIA Attributes for Forms

#### 1. aria-label (Override the label)

Use when you don't have a visible text label:

```html
<!-- Icon button without text label -->
<button aria-label="Close dialog">×</button>

<!-- Input without room for visible label -->
<input type="search" aria-label="Search products">

<!-- When visual label exists but you want different announcement -->
<input aria-label="Email address for notifications">
```

#### 2. aria-labelledby (Link to multiple labels)

Use when an element is labeled by multiple elements:

```html
<h2 id="address-heading">Shipping Address</h2>
<p id="address-hint">Where should we ship your order?</p>

<fieldset aria-labelledby="address-heading address-hint">
  <input type="text" placeholder="Street address">
  <!-- Screen reader announces:
       "Fieldset. Shipping Address Where should we ship your order?"
  -->
</fieldset>
```

#### 3. aria-describedby (Link to description)

Use to associate an input with additional description (error messages, help text, hints):

```html
<label for="password">Password</label>
<input
  id="password"
  type="password"
  aria-describedby="password-help password-error"
>
<div id="password-help" class="helper-text">
  Must be 8+ characters
</div>
<div id="password-error" class="error-message"></div>
<!-- Screen reader announces all descriptions when input focused -->
```

#### 4. aria-required (Mark required fields)

Use to announce required fields to screen readers:

```html
<label for="email">Email Address</label>
<input
  id="email"
  type="email"
  aria-required="true"
  required
>
<!-- Screen reader announces: "Email Address, required, email input" -->

<!-- Best practice: Use both HTML "required" attribute AND aria-required -->
<!-- HTML "required" is for browser validation
     aria-required is for assistive tech announcement -->
```

#### 5. aria-invalid (Mark invalid fields)

Use when an input has validation error:

```html
<input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
>
<div id="email-error" class="error-message">
  Email must be in format: example@domain.com
</div>

<!-- Screen reader announces:
     "Email, invalid. Email must be in format: example@domain.com"
-->

<!-- When validation passes, remove aria-invalid:
     Remove the attribute completely OR set to "false" -->
```

#### 6. aria-valuemin, aria-valuemax, aria-valuenow (Range inputs)

Use for sliders to provide feedback about current value:

```html
<label for="volume-control">Volume</label>
<input
  id="volume-control"
  type="range"
  min="0"
  max="100"
  value="50"
  aria-valuemin="0"
  aria-valuemax="100"
  aria-valuenow="50"
  aria-valuetext="50 percent"
>
<span id="volume-display">50%</span>

<!-- When input changes, update aria-valuenow and aria-valuetext
     via JavaScript to announce the new value to screen readers -->
```

### Real-World ARIA Example

```html
<form aria-labelledby="form-title">
  <h1 id="form-title">Contact Us</h1>

  <fieldset>
    <legend>Your Contact Information</legend>

    <div class="form-group">
      <label for="name">Full Name</label>
      <input
        id="name"
        type="text"
        aria-required="true"
        required
      >
      <div id="name-error" class="error-message" aria-hidden="false"></div>
    </div>

    <div class="form-group">
      <label for="email">Email Address</label>
      <input
        id="email"
        type="email"
        aria-required="true"
        aria-invalid="false"
        aria-describedby="email-help email-error"
        required
      >
      <div id="email-help" class="helper-text">
        We'll never share your email
      </div>
      <div id="email-error" class="error-message"></div>
    </div>

    <fieldset>
      <legend>Preferred Contact Method</legend>
      <div class="radio-group">
        <input id="contact-email" type="radio" name="contact" value="email" checked>
        <label for="contact-email">Email</label>
      </div>
      <div class="radio-group">
        <input id="contact-phone" type="radio" name="contact" value="phone">
        <label for="contact-phone">Phone</label>
      </div>
    </fieldset>
  </fieldset>

  <button type="submit">Send Message</button>
</form>

<!-- This form fully describes itself to assistive tech.
     Screen reader users understand the structure, purpose,
     requirements, and how to navigate it.
-->
```

## Step 5: Focus States and Keyboard Navigation

This is possibly the MOST IMPORTANT accessibility topic for forms.

### Why Focus States Matter

Users navigate forms in two ways:

1. **Mouse users**: Click on inputs directly. Focus is less important.
2. **Keyboard users**: Press Tab to move between inputs. They DEPEND on seeing which input is focused.

Keyboard users include:
- People with motor disabilities (can't use mouse)
- Power users who navigate faster with Tab
- Users with reduced mobility (arthritis, RSI)
- Older adults
- **Everyone sometimes** (when their trackpad breaks, etc.)

### What a Visible Focus State Should Look Like

**Good Focus State Examples:**
```css
/* Option 1: Clear outline */
input:focus {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
}

/* Option 2: Border color change */
input:focus {
  border: 2px solid #0066cc;
  box-shadow: 0 0 0 3px rgba(0, 102, 204, 0.2);
}

/* Option 3: Box shadow only */
input:focus {
  box-shadow: inset 0 0 0 2px #0066cc;
}

/* Option 4: Combination (best!) */
input:focus {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
  border-color: #0066cc;
  background-color: #f0f7ff;
}
```

**BAD Focus State Examples:**
```css
/* ❌ WRONG: Outline removed -->
input:focus { outline: none; }
<!-- Now keyboard users can't see which input is focused! -->

/* ❌ WRONG: Color so light you can't see it -->
input:focus { outline: 1px solid #ffcccc; }
<!-- Too subtle, especially for users with low vision -->

/* ❌ WRONG: No change at all -->
/* (Just not styling focus) -->
```

### Focus Contrast Requirements

The focus indicator must have sufficient contrast:
- **Minimum**: 3:1 contrast ratio against the background
- **Recommended**: 4.5:1 (better for low vision)

Test your focus state:
1. Go to [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
2. Enter the outline color and background color
3. Verify at least 3:1 contrast

### Focus Order (Tab Order)

By default, Tab moves through elements in DOM order (top to bottom, left to right). That's usually fine, but sometimes you need to control it:

```html
<!-- Default order: good-to-know, agree-to-terms, submit -->
<label for="good-to-know">
  <input id="good-to-know" type="checkbox">
  I want to know about new features
</label>

<label for="agree-to-terms">
  <input id="agree-to-terms" type="checkbox">
  I agree to terms
</label>

<button type="submit">Send</button>

<!-- To change Tab order (rarely needed): -->
<button type="submit" tabindex="1">Send</button>
<label for="good-to-know">
  <input id="good-to-know" type="checkbox" tabindex="2">
</label>
<label for="agree-to-terms">
  <input id="agree-to-terms" type="checkbox" tabindex="3">
</label>

<!-- WARNING: Using tabindex is usually a SMELL.
     If you need to reorder, your HTML structure might be wrong!
-->
```

### Testing Keyboard Navigation

For each form:

1. **Press Tab** - Move forward through inputs
   - Can you reach every input?
   - Can you reach the submit button?
   - Does focus loop back to the start?

2. **Press Shift+Tab** - Move backward through inputs
   - Does it work in reverse?

3. **Check focus visibility**
   - Is the focused input's outline/border visible?
   - Is it clear enough for someone with low vision?

4. **Try space/enter**
   - On checkboxes/radios, do Space/Enter toggle the selection?
   - Do labels receive click?

5. **Test form submission**
   - Press Enter while focused on an input - does it submit?
   - (It should if it's inside a <form>)

### Interactive Form Elements Should Be Accessible

```html
<!-- RIGHT: Button element has built-in keyboard functionality -->
<button onclick="doSomething()">Click me</button>
<!-- Tab works, Space/Enter work, :focus works -->

<!-- RIGHT: Input focus -->
<input type="text">
<!-- Tab works, focus works :focus works -->

<!-- WRONG: Div pretending to be a button -->
<div onclick="doSomething()">Click me</div>
<!-- Tab doesn't work! :focus doesn't apply unless you add tabindex!
     Space/Enter don't work without JavaScript!
-->
```

## Step 6: Error Handling and Validation Messages

Showing form errors accessibly is critical. Many sites show red input borders and nothing else—color-blind users don't see the error!

### Requirements for Accessible Error Messages

1. **Announce the error**: Text message, not just color or icon
2. **Make it findable**: Clear link between input and error message
3. **Mark the input**: Use aria-invalid="true"
4. **Provide context**: Tell user WHY the field is invalid
5. **Help them fix it**: Suggest what the correct format is

### Example: Email Validation

**WRONG (Just color):**
```html
<label for="email">Email</label>
<input id="email" type="email" style="border: 2px solid red;">
<!-- Color-blind user: "Is there an error?" -->
```

**RIGHT (Color + Text + Icon + ARIA):**
```html
<label for="email">Email Address</label>
<input
  id="email"
  type="email"
  aria-invalid="true"
  aria-describedby="email-error"
>
<div id="email-error" class="error-message">
  ❌ Email is invalid. Please check the format (example@domain.com)
</div>

<style>
  input[aria-invalid="true"] {
    border-color: #d32f2f;       /* Red border */
    background-color: #ffebee;   /* Light red background */
  }

  .error-message {
    color: #d32f2f;              /* Red text */
    font-weight: bold;            /* Makes it stand out */
  }
</style>
```

### Links Between Errors and Inputs

The `aria-describedby` attribute links an input to its error message:

```html
<!-- The input... -->
<input
  id="password"
  type="password"
  aria-describedby="password-error"
>

<!-- ...is described by... -->
<div id="password-error">
  Password must be 8+ characters with uppercase and number
</div>

<!-- Screen reader announces everything together:
     "Password input, invalid. Password must be 8+ characters..."
-->
```

### Error Summary

For forms with multiple errors, show a summary at the top:

```html
<!-- Error summary box (shown only if there are errors) -->
<div id="error-summary" class="error-summary" role="alert">
  <h2>Please fix these errors:</h2>
  <ul>
    <li><a href="#email">Email is invalid</a></li>
    <li><a href="#password">Password is too short</a></li>
  </ul>
</div>

<!-- Then move keyboard focus to the summary -->
<script>
function showErrors(errors) {
  // Update error messages
  // Set aria-invalid="true" on invalid inputs
  // Show error summary

  // Move focus to error summary so users see it
  document.getElementById('error-summary').focus();
}
</script>

<!-- CSS for error summary -->
<style>
  .error-summary {
    background: #ffebee;
    padding: 20px;
    border: 2px solid #d32f2f;
    margin-bottom: 20px;
  }

  .error-summary a {
    color: #d32f2f;
    text-decoration: underline;
    font-weight: bold;
  }
</style>
```

### Success Messages

When a form is submitted successfully, show a success message:

```html
<div class="success-message" role="status">
  ✓ Your form has been submitted! We'll be in touch.
</div>

<style>
  .success-message {
    background: #e8f5e9;     /* Light green */
    color: #2e7d32;          /* Dark green */
    border: 2px solid #4caf50;
    padding: 20px;
    border-radius: 4px;
  }
</style>

<!-- role="status" tells screen readers:
     "This is a status message, announce it to the user"
     It doesn't interrupt the user, just announces when they check
-->
```

## Step 7: Multiple Form Patterns

Different types of forms need slightly different approaches. Here are common patterns:

### Pattern 1: Contact Form

```html
<form action="/contact" method="POST">
  <fieldset>
    <legend>Contact Information</legend>
    <!-- Keep it simple: name, email, message -->
  </fieldset>

  <button type="submit">Send Message</button>
</form>
```

### Pattern 2: Login Form

```html
<form action="/login" method="POST">
  <h1>Log In</h1>

  <div class="form-group">
    <label for="username">Username or Email</label>
    <input id="username" type="text" required autofocus>
  </div>

  <div class="form-group">
    <label for="password">Password</label>
    <input id="password" type="password" required>
    <a href="/forgot-password">Forgot password?</a>
  </div>

  <button type="submit">Log In</button>

  <p>
    Don't have an account? <a href="/signup">Sign up</a>
  </p>
</form>

<!-- Accessibility notes:
     - autofocus on first input (username)
     - Simple, predictable layout
     - "Forgot password" link provided
     - Clear signup path
-->
```

### Pattern 3: Multi-Step Form

```html
<form action="/register" method="POST" id="registration">
  <!-- Progress indicator (visual only, announce via text) -->
  <div class="progress-indicator">
    <span class="step current" aria-current="step">Step 1</span>
    <span class="step">Step 2</span>
    <span class="step">Step 3</span>
  </div>

  <!-- Step 1: Account Details -->
  <fieldset id="step-1">
    <legend>Create Your Account (Step 1 of 3)</legend>

    <div class="form-group">
      <label for="email">Email Address</label>
      <input id="email" type="email" required>
    </div>

    <div class="form-group">
      <label for="password">Password</label>
      <input id="password" type="password" required>
    </div>
  </fieldset>

  <!-- Step 2: Profile (hidden initially, shown via JavaScript) -->
  <fieldset id="step-2" style="display: none;">
    <legend>Your Profile (Step 2 of 3)</legend>

    <div class="form-group">
      <label for="name">Full Name</label>
      <input id="name" type="text" required>
    </div>

    <div class="form-group">
      <label for="birthday">Birthday</label>
      <input id="birthday" type="date">
    </div>
  </fieldset>

  <!-- Step 3: Review -->
  <fieldset id="step-3" style="display: none;">
    <legend>Review Your Information (Step 3 of 3)</legend>
    <!-- Summary of user data for review -->
  </fieldset>

  <div class="form-actions">
    <button id="prev-button" type="button">Previous</button>
    <button id="next-button" type="button">Next</button>
    <button id="submit-button" type="submit" style="display: none;">Submit</button>
  </div>
</form>

<!-- JavaScript would:
     1. Show/hide fieldsets based on current step
     2. Update aria-current on progress indicator
     3. Manage Previous/Next buttons
     4. Validate before moving to next step
-->
```

### Pattern 4: Search Form

```html
<form class="search-form" action="/search" method="GET">
  <fieldset>
    <legend>Search</legend>
    <!-- For search, legend is often hidden visually but accessible to screen readers -->

    <div class="search-input-group">
      <label for="search-query">Search Products</label>
      <input
        id="search-query"
        type="search"
        name="q"
        placeholder="What are you looking for?"
        aria-describedby="search-hint"
        required
      >
      <div id="search-hint" class="helper-text">
        You can search by product name or category
      </div>
    </div>

    <button type="submit">Search</button>
  </fieldset>
</form>

<style>
  .search-form legend {
    /* Hide legend visually, but keep it accessible to screen readers */
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
  }

  .search-input-group {
    display: flex;
    gap: 10px;
  }

  .search-input-group input {
    flex: 1;
  }
</style>
```

### Pattern 5: Survey/Feedback Form

```html
<form action="/survey" method="POST">
  <h1>Customer Satisfaction Survey</h1>

  <fieldset>
    <legend>Your Experience</legend>

    <!-- Radio buttons for rating -->
    <fieldset>
      <legend>How satisfied are you?</legend>

      <div class="radio-group">
        <input id="very-satisfied" type="radio" name="satisfaction" value="5">
        <label for="very-satisfied">Very Satisfied</label>
      </div>

      <div class="radio-group">
        <input id="satisfied" type="radio" name="satisfaction" value="4">
        <label for="satisfied">Satisfied</label>
      </div>

      <!-- More options... -->
    </fieldset>

    <!-- Checkboxes for multiple selections -->
    <fieldset>
      <legend>What features do you use?</legend>

      <div class="checkbox-group">
        <input id="feature-search" type="checkbox" name="features" value="search">
        <label for="feature-search">Search</label>
      </div>

      <!-- More options... -->
    </fieldset>
  </fieldset>

  <button type="submit">Submit Survey</button>
</form>
```

## Step 8: Testing for Accessibility

### 1. Keyboard Navigation Test

**What to do:**
1. Click on the form
2. Press Tab repeatedly to move forward through all inputs
3. Press Shift+Tab to move backward
4. Press Enter while focused on an input to submit the form

**What to check:**
- ✓ Can reach every input, button, and link
- ✓ Focus moves in logical order (top to bottom, left to right)
- ✓ Focus is always visible (clear outline or border)
- ✓ Focus doesn't disappear at any point
- ✓ Enter submits the form (or focus moves to next input)

### 2. Label Association Test

**What to do:**
1. For each label, click the label text
2. For checkboxes/radios, click the label text

**What to check:**
- ✓ Clicking the label focuses or activates the input
- ✓ For checkboxes/radios, the entire label is clickable (not just the box)

**Using DevTools:**
1. Right-click on a label → Inspect
2. Check that the label has a "for" attribute
3. Note the value of "for"
4. Find the related input and check its "id" matches

### 3. Focus Visibility Test

**What to do:**
1. Press Tab through the form
2. Look at the focused input carefully
3. Try with different light/screen conditions

**What to check:**
- ✓ Focused input has visible outline or border change
- ✓ The outline/border is clear and obvious
- ✓ Outline is at least 3px thick
- ✓ Outline contrast is at least 3:1 against background

**Test with contrast checker:**
1. Go to WebAIM Contrast Checker
2. Note the outline color (e.g., #0066cc)
3. Note the background color (e.g., #ffffff)
4. Check that contrast is at least 3:1

### 4. Color Contrast Test (All Text)

**What to do:**
1. Use [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
2. Test each text color/background combination

**Minimum requirements:**
- Normal text: 4.5:1 contrast
- Large text (18pt+): 3:1 contrast
- Focus outline: 3:1 contrast

**Test these combinations:**
- Label text on form background
- Input text on input background
- Error text on white background
- Focus outline on form background
- Button text on button background
- Success message text on success background

### 5. Error and Validation Test

**What to do:**
1. Submit the form with empty required fields
2. Observe how errors are displayed

**What to check:**
- ✓ Errors appear at top of form (error summary)
- ✓ Each invalid input is marked with aria-invalid
- ✓ Invalid inputs have border/background color change (red)
- ✓ Error messages are shown for each field
- ✓ Error message color is not the only indicator (also uses text, icon)
- ✓ Error messages use aria-describedby to link to inputs
- ✓ Focus moves to error summary or first invalid input

### 6. Semantic HTML Check

**What to do:**
1. Right-click on form → View Page Source
2. Search for form elements

**What to check:**
- ✓ Form uses `<form>` tag, not `<div>`
- ✓ All inputs have `<label>` elements with matching for/id
- ✓ Related inputs are grouped in `<fieldset>` with `<legend>`
- ✓ Buttons are `<button>` elements, not `<div>` or `<span>`
- ✓ Multi-line text uses `<textarea>`, not `<input type="text">`
- ✓ Dropdowns use `<select>`, not custom JavaScript dropdowns
- ✓ Error messages have appropriate ARIA (aria-invalid, aria-describedby)

### 7. Screen Reader Test (Optional but Recommended)

**Tools:**
- **Windows**: NVDA (free)
- **Mac**: VoiceOver (built-in)
- **Browser Extension**: WAVE or Axe DevTools

**What to do:**
1. Enable the screen reader
2. Tab through the form
3. A good screen reader should announce:
   - Input type ("text input", "checkbox", etc.)
   - Label text
   - Required status
   - Error messages
   - Helper text

### 8. Mobile Test

**What to do:**
1. Open form on mobile device or use browser's device emulation (F12)
2. Try to fill out the form

**What to check:**
- ✓ Form doesn't require horizontal scrolling
- ✓ Inputs are large enough to tap (44x44px minimum)
- ✓ Font size is 16px or larger (prevents iOS auto-zoom)
- ✓ Labels appear above inputs (not beside)
- ✓ On-screen keyboard doesn't hide important fields
- ✓ Form works in portrait and landscape orientations

## Step 9: Mobile Form Accessibility

Mobile forms have unique accessibility challenges:

### Touch Target Sizes

```html
<!-- Make sure inputs and labels are large enough -->
<style>
  label {
    font-size: 1rem;      /* Not smaller than 16px */
    padding: 10px 0;      /* Vertical space */
  }

  input, textarea, select {
    padding: 12px;        /* 44x44px click/tap area */
    font-size: 16px;      /* Prevents auto-zoom on iPhone */
  }

  button {
    padding: 15px 24px;   /* 44x44px minimum button size */
    font-size: 1rem;
    min-height: 44px;     /* Explicit minimum height */
    min-width: 44px;      /* Explicit minimum width */
  }
</style>
```

### Appropriate Keyboard Types

```html
<!-- Mobile shows different keyboards based on input type -->
<input type="email">      <!-- Shows email keyboard @ -->
<input type="tel">        <!-- Shows numeric keyboard -->
<input type="number">     <!-- Shows numeric keyboard -->
<input type="url">        <!-- Shows URL keyboard with / . com -->
<input type="search">     <!-- Shows keyboard with Go button -->
<input type="text">       <!-- Shows standard keyboard -->
<input type="password">   <!-- Shows keyboard but hides characters -->
```

### Responsive Form Layout

```html
<style>
  /* Desktop: Side by side layout -->
  @media (min-width: 768px) {
    .form-row {
      display: flex;
      gap: 15px;
    }

    .form-row .form-group {
      flex: 1;
    }
  }

  /* Mobile: Stack vertically -->
  @media (max-width: 767px) {
    .form-row {
      display: flex;
      flex-direction: column;
      gap: 0;
    }

    .form-row .form-group {
      margin-bottom: 20px;
    }

    /* Full-width buttons on mobile -->
    .btn {
      width: 100%;
    }

    /* Don't hide labels on mobile! -->
    label {
      display: block;
      margin-bottom: 8px;
    }
  }
</style>
```

### Prevent Keyboard Covering Content

```html
<!-- DON'T HIDE THE INPUT WHEN KEYBOARD APPEARS -->
<!-- Mobile users need to see what they're typing in -->

<form id="mobile-form">
  <input type="text" id="name">
  <!-- On mobile, when user focuses this input,
       their virtual keyboard appears at bottom of screen
       The input should be scrolled above the keyboard
  -->
</form>

<script>
// Auto-scroll focused input above the keyboard
document.querySelectorAll('input, textarea').forEach(element => {
  element.addEventListener('focus', function() {
    // Scroll the element into the center of the viewport
    setTimeout(() => {
      this.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 300); // Delay for keyboard to appear
  });
});
</script>
```

## Common Mistakes (With Solutions)

### Mistake 1: Missing Labels

**WRONG:**
```html
<input type="email" placeholder="your@email.com">
```

**Why it's wrong:**
- Screen readers don't know what this input is for
- Users without JS can't interact with the label
- Placeholder disappears when typing
- No semantic meaning

**RIGHT:**
```html
<label for="email">Email Address</label>
<input id="email" type="email" placeholder="example@domain.com">
```

### Mistake 2: No Visible Focus State

**WRONG:**
```css
input:focus {
  outline: none;
}
```

**Why it's wrong:**
- Keyboard users can't see which input they're in
- Accessibility requirement (WCAG 2.4.7)
- Causes form errors and confusion

**RIGHT:**
```css
input:focus {
  outline: 3px solid #0066cc;
  outline-offset: 2px;
  border-color: #0066cc;
}
```

### Mistake 3: Color Alone for Errors

**WRONG:**
```html
<input style="border: 2px solid red;">
<!-- Color-blind user can't see the error -->
```

**RIGHT:**
```html
<input
  aria-invalid="true"
  aria-describedby="error-msg"
  style="border: 2px solid red; background: #ffebee;"
>
<div id="error-msg">❌ Email is invalid</div>
<!-- Now everyone sees: color change + background change + text + icon -->
```

### Mistake 4: Form Elements Look Like Text

**WRONG:**
```html
<div onclick="doSomething()">Click me</div>
```

**Why it's wrong:**
- Not keyboard accessible
- Screen readers don't know it's clickable
- Looks like text, not a button

**RIGHT:**
```html
<button onclick="doSomething()">Click me</button>
```

### Mistake 5: No Fieldsets for Related Inputs

**WRONG:**
```html
<label>Street Address</label>
<input type="text">

<label>City</label>
<input type="text">

<label>State</label>
<input type="text">

<label>ZIP</label>
<input type="text">
<!-- Screen readers don't know these are all "address" fields -->
```

**RIGHT:**
```html
<fieldset>
  <legend>Address</legend>

  <label>Street Address</label>
  <input type="text">

  <label>City</label>
  <input type="text">

  <label>State</label>
  <input type="text">

  <label>ZIP</label>
  <input type="text">
</fieldset>
```

### Mistake 6: Using aria-label Instead of Real Label

**WRONG:**
```html
<input type="email" aria-label="Email Address">
```

**Why it's problematic:**
- Users can't click the label
- Visual label is missing
- More typing (use semantic HTML instead)

**RIGHT:**
```html
<label for="email">Email Address</label>
<input id="email" type="email">
```

### Mistake 7: Disabled Attribute Misuse

**WRONG:**
```html
<!-- Trying to exclude input from tab order by hiding it -->
<input type="text" style="display: none;">
```

**RIGHT:**
```html
<!-- If input should be disabled but visible: -->
<input type="text" disabled>

<!-- If input should be hidden from all users: -->
<input type="hidden" name="field" value="value">

<!-- If input should be hidden from visual users only: -->
<label style="position: absolute; width: 1px; overflow: hidden;">
  Hidden label
  <input type="text" aria-labelledby="main-label">
</label>
```

### Mistake 8: No Error Summary

**WRONG:**
```html
<!-- Multiple errors scattered throughout form -->
<input aria-invalid="true">
<div>Email is invalid</div>
<!-- User has to scroll to find all errors -->
```

**RIGHT:**
```html
<!-- Summary at top -->
<div role="alert" class="error-summary">
  <h3>Please fix these errors:</h3>
  <ul>
    <li><a href="#email">Email is invalid</a></li>
    <li><a href="#password">Password is too short</a></li>
  </ul>
</div>

<!-- Then individual error messages near each field -->
<input id="email" aria-invalid="true" aria-describedby="email-error">
<div id="email-error">Email is invalid</div>
```

## Accessibility WCAG Reference

These forms follow **WCAG 2.1 Level AA** standards, which means:

| Requirement | Why It Matters |
|-----------|--------------|
| **2.1.1 Keyboard** | All inputs must be keyboard navigable |
| **2.1.2 No Keyboard Trap** | Focus can move both forward and backward |
| **2.4.3 Focus Order** | Tab order follows logical order |
| **2.4.7 Focus Visible** | Every interactive element has visible focus |
| **3.2.2 On Input** | Forms don't change unexpectedly |
| **3.3.1 Error Identification** | Errors are clearly identified |
| **3.3.3 Error Suggestion** | Help correcting errors is provided |
| **3.3.4 Error Prevention** | Important data is checked before submission |
| **4.1.2 Name, Role, Value** | All inputs have accessible names and roles |
| **4.1.3 Status Messages** | Status/error messages announced to screen readers |

## Summary

Build accessible forms by:

1. **Use semantic HTML** (`<form>`, `<label>`, `<fieldset>`)
2. **Every input has a label** (`<label for="id">` matching `<input id="id">`)
3. **Clear visible focus states** (outline, border, color change)
4. **Proper input types** (email, tel, number, date, etc.)
5. **ARIA where needed** (aria-label, aria-describedby, aria-invalid)
6. **Accessible error handling** (color + text + icon, aria-invalid, aria-describedby)
7. **Test thoroughly** (keyboard navigation, focus visibility, contrast, screen reader)

Accessibility is not extra work—it's building forms the right way from the start!
