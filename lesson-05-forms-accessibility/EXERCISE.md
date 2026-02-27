# EXERCISE.MD: HTML Forms with Accessibility - Hands-On Exercises

This file contains 4 progressive exercises that teach you how to build accessible forms. Start with Exercise 1 and work your way up. Each exercise builds on skills from the previous one.

## Exercise 1: Create a Basic Accessible Contact Form

**Difficulty**: Easy
**Time**: 30-45 minutes
**Skills**: Labels, fieldsets, semantic HTML, basic accessibility

### Task

Create a single HTML file with a simple but FULLY ACCESSIBLE contact form. The form should:

1. Have proper semantic HTML structure (`<form>`, `<fieldset>`, `<legend>`)
2. Include fields: name, email, phone (optional), subject, message
3. Have every input properly associated with a label (for/id matching)
4. Have a submit button and reset button
5. Have visible focus states in CSS
6. Have good color contrast on all text

### Requirements Checklist

Before submitting, check off each requirement:

- [ ] Form uses `<form>` tag, not `<div>`
- [ ] Related inputs are grouped in `<fieldset>` with `<legend>`
- [ ] Every input has a `<label>` element
- [ ] Every label has a `for` attribute matching the input's `id`
- [ ] Required fields have `aria-required="true"` and HTML `required` attribute
- [ ] Buttons are `<button>` elements with appropriate `type` attributes
- [ ] Focus state is clearly visible (outline or border change)
- [ ] All text has good contrast (4.5:1 minimum)
- [ ] Page opens without errors in browser
- [ ] Can Tab through form and reach all inputs

### Solution: Simple Contact Form

After attempting the exercise, compare your code to this solution:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 1: Basic Contact Form</title>
    <style>
        * { box-sizing: border-box; }
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }

        form {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        h1 {
            color: #333;
            margin-bottom: 30px;
        }

        fieldset {
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 20px;
            margin-bottom: 20px;
        }

        legend {
            font-weight: bold;
            padding: 0 10px;
            color: #333;
        }

        .form-group {
            margin-bottom: 15px;
        }

        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
            color: #333;
        }

        input[type="text"],
        input[type="email"],
        input[type="tel"],
        textarea {
            width: 100%;
            padding: 10px;
            border: 2px solid #ccc;
            border-radius: 4px;
            font-size: 1rem;
            font-family: inherit;
        }

        /* CRITICAL: Visible focus state */
        input:focus,
        textarea:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
            border-color: #0066cc;
        }

        textarea {
            resize: vertical;
            min-height: 120px;
        }

        .required-indicator {
            color: #d32f2f;
            margin-left: 4px;
        }

        .form-actions {
            display: flex;
            gap: 10px;
            margin-top: 20px;
        }

        button {
            padding: 10px 20px;
            border: None;
            border-radius: 4px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.2s ease;
        }

        .btn-submit {
            background-color: #667eea;
            color: white;
        }

        .btn-submit:hover {
            background-color: #5567d8;
        }

        .btn-submit:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
        }

        .btn-reset {
            background-color: #eeeeee;
            color: #333;
            border: 1px solid #ccc;
        }

        .btn-reset:hover {
            background-color: #dddddd;
        }

        .btn-reset:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
        }
    </style>
</head>
<body>
    <h1>Contact Us</h1>

    <form action="#" method="POST">
        <fieldset>
            <legend>Your Contact Information</legend>

            <div class="form-group">
                <label for="name">
                    Name
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="name"
                    type="text"
                    name="name"
                    required
                    aria-required="true"
                    placeholder="John Doe">
            </div>

            <div class="form-group">
                <label for="email">
                    Email Address
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    aria-required="true"
                    placeholder="john@example.com">
            </div>

            <div class="form-group">
                <label for="phone">Phone Number</label>
                <input
                    id="phone"
                    type="tel"
                    name="phone"
                    placeholder="(123) 456-7890">
            </div>
        </fieldset>

        <fieldset>
            <legend>Your Message</legend>

            <div class="form-group">
                <label for="subject">
                    Subject
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="subject"
                    type="text"
                    name="subject"
                    required
                    aria-required="true"
                    placeholder="How can we help?">
            </div>

            <div class="form-group">
                <label for="message">
                    Message
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <textarea
                    id="message"
                    name="message"
                    required
                    aria-required="true"
                    placeholder="Please tell us more..."></textarea>
            </div>
        </fieldset>

        <div class="form-actions">
            <button type="submit" class="btn-submit">Send Message</button>
            <button type="reset" class="btn-reset">Clear Form</button>
        </div>
    </form>
</body>
</html>
```

### Key Points from This Solution

1. **Semantic HTML**: Uses `<form>`, `<fieldset>`, `<legend>` correctly
2. **Labels**: Every input has `<label for="id">` matching `<input id="id">`
3. **Focus States**: Clear blue outline on focused inputs
4. **Contrast**: Dark text on white has excellent contrast (10:1)
5. **Buttons**: Real `<button>` elements with `type` attributes
6. **Accessibility**: aria-required on required fields, aria-hidden on asterisk

### How to Test Your Solution

1. **Keyboard Test**: Press Tab through the form
   - Does focus move through all inputs?
   - Is it always visible?

2. **Label Test**: Click on each label
   - Does the related input focus?

3. **Semantic Test**: Right-click → "View Page Source"
   - Does it use `<form>` and `<fieldset>`?
   - Do labels have `for` attributes?

---

## Exercise 2: Create a Multi-Step Form

**Difficulty**: Easy-Medium
**Time**: 1-1.5 hours
**Skills**: Complex form structures, multiple fieldsets, ARIA labels

### Task

Create a registration form with THREE distinct sections (steps), each in its own fieldset. The form should:

1. **Step 1 - Account Information**: Email, password, confirm password
2. **Step 2 - Personal Information**: First name, last name, date of birth
3. **Step 3 - Address Information**: Street, city, state, ZIP, country

Each section should:
- Have its own `<fieldset>` with a clear `<legend>`
- Have properly associated labels
- Have visible focus states
- Mark required fields with aria-required

### Requirements Checklist

- [ ] Three fieldsets, one for each section
- [ ] All inputs have proper labels with for/id matching
- [ ] All required fields have aria-required="true" and required attribute
- [ ] Focus states are visible and clear
- [ ] Form is fully accessible via keyboard
- [ ] Input types are appropriate (email, password, date, etc.)
- [ ] Text contrast is at least 4.5:1

### Solution: Multi-Step Registration Form

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 2: Multi-Step Form</title>
    <style>
        * { box-sizing: border-box; }
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }

        h1 { color: #333; margin-bottom: 30px; }

        form {
            background: white;
            padding: 30px;
            border-radius: 8px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
        }

        fieldset {
            border: 2px solid #667eea;
            border-radius: 4px;
            padding: 20px;
            margin-bottom: 25px;
        }

        legend {
            font-size: 1.2rem;
            font-weight: bold;
            color: #667eea;
            padding: 0 10px;
        }

        .form-group {
            margin-bottom: 15px;
        }

        label {
            display: block;
            margin-bottom: 5px;
            font-weight: 500;
            color: #333;
        }

        input[type="email"],
        input[type="password"],
        input[type="text"],
        input[type="date"],
        select {
            width: 100%;
            padding: 10px;
            border: 2px solid #ccc;
            border-radius: 4px;
            font-size: 1rem;
            font-family: inherit;
        }

        input:focus,
        select:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
            border-color: #0066cc;
        }

        .required-indicator {
            color: #d32f2f;
            margin-left: 4px;
        }

        .form-row {
            display: flex;
            gap: 15px;
        }

        .form-row .form-group {
            flex: 1;
        }

        .form-actions {
            text-align: center;
            margin-top: 30px;
        }

        button {
            padding: 12px 30px;
            border: none;
            border-radius: 4px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            background-color: #667eea;
            color: white;
            transition: all 0.2s ease;
        }

        button:hover {
            background-color: #5567d8;
        }

        button:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
        }

        @media (max-width: 600px) {
            .form-row {
                flex-direction: column;
                gap: 0;
            }

            form {
                padding: 20px;
            }
        }
    </style>
</head>
<body>
    <h1>Create Your Account</h1>

    <form action="#" method="POST">
        <!-- STEP 1: Account Information -->
        <fieldset>
            <legend>Step 1: Account Information</legend>

            <div class="form-group">
                <label for="email">
                    Email Address
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    required
                    aria-required="true"
                    placeholder="your@email.com">
            </div>

            <div class="form-group">
                <label for="password">
                    Password
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    required
                    aria-required="true"
                    placeholder="At least 8 characters">
            </div>

            <div class="form-group">
                <label for="confirm-password">
                    Confirm Password
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="confirm-password"
                    type="password"
                    name="confirm-password"
                    required
                    aria-required="true"
                    placeholder="Repeat your password">
            </div>
        </fieldset>

        <!-- STEP 2: Personal Information -->
        <fieldset>
            <legend>Step 2: Personal Information</legend>

            <div class="form-row">
                <div class="form-group">
                    <label for="first-name">
                        First Name
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="first-name"
                        type="text"
                        name="first-name"
                        required
                        aria-required="true"
                        placeholder="John">
                </div>

                <div class="form-group">
                    <label for="last-name">
                        Last Name
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="last-name"
                        type="text"
                        name="last-name"
                        required
                        aria-required="true"
                        placeholder="Doe">
                </div>
            </div>

            <div class="form-group">
                <label for="date-of-birth">
                    Date of Birth
                </label>
                <input
                    id="date-of-birth"
                    type="date"
                    name="date-of-birth">
            </div>
        </fieldset>

        <!-- STEP 3: Address Information -->
        <fieldset>
            <legend>Step 3: Address Information</legend>

            <div class="form-group">
                <label for="street">
                    Street Address
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="street"
                    type="text"
                    name="street"
                    required
                    aria-required="true"
                    placeholder="123 Main Street">
            </div>

            <div class="form-row">
                <div class="form-group">
                    <label for="city">
                        City
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="city"
                        type="text"
                        name="city"
                        required
                        aria-required="true"
                        placeholder="New York">
                </div>

                <div class="form-group">
                    <label for="state">
                        State
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="state"
                        type="text"
                        name="state"
                        required
                        aria-required="true"
                        placeholder="NY"
                        maxlength="2">
                </div>

                <div class="form-group">
                    <label for="zip">
                        ZIP Code
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="zip"
                        type="text"
                        name="zip"
                        required
                        aria-required="true"
                        placeholder="10001">
                </div>
            </div>

            <div class="form-group">
                <label for="country">
                    Country
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <select id="country" name="country" required aria-required="true">
                    <option value="">-- Select Country --</option>
                    <option value="us">United States</option>
                    <option value="ca">Canada</option>
                    <option value="uk">United Kingdom</option>
                    <option value="au">Australia</option>
                </select>
            </div>
        </fieldset>

        <div class="form-actions">
            <button type="submit">Register</button>
        </div>
    </form>
</body>
</html>
```

### Key Points from This Solution

1. **Three Fieldsets**: Each major section has its own `<fieldset>` with `<legend>`
2. **Multi-Column Layout**: Uses flexbox for city/state/zip row
3. **Consistent Labels**: Every input has a properly associated label
4. **Input Types**: Uses email, password, date, and select inputs
5. **Responsive**: Switches to single column on mobile

---

## Exercise 3: Add JavaScript Form Validation with Error Messages

**Difficulty**: Medium-Hard
**Time**: 2-2.5 hours
**Skills**: JavaScript validation, aria-invalid, aria-describedby, error handling

### Task

Create a form with client-side validation that:

1. Validates email format, password strength, address fields
2. Shows error messages below invalid inputs
3. Uses `aria-invalid="true"` to mark invalid inputs
4. Uses `aria-describedby` to link error messages to inputs
5. Shows an error summary at the top when form has errors
6. Shows success message when form is submitted successfully
7. Changes input styling (border/background) when there's an error

### Requirements Checklist

- [ ] Form validates on submit
- [ ] Invalid inputs have aria-invalid="true"
- [ ] Error messages use aria-describedby
- [ ] Error messages linked to input IDs
- [ ] Invalid inputs have red border and light red background
- [ ] Error summary appears at top of form when there are errors
- [ ] Focus moves to error summary after validation fails
- [ ] Success message appears after successful submission
- [ ] Required field errors are descriptive (e.g., "Email is required")
- [ ] Email validation correctly identifies invalid emails
- [ ] Password validation checks for length and character requirements

### Solution: Validated Registration Form

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 3: Form Validation</title>
    <style>
        * { box-sizing: border-box; }

        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f5f5f5;
        }

        h1 { color: #333; margin-bottom: 20px; }

        form {
            background: white;
            padding: 30px;
            border-radius: 8px;
        }

        fieldset {
            border: 1px solid #ddd;
            border-radius: 4px;
            padding: 20px;
            margin-bottom: 20px;
        }

        legend {
            font-weight: bold;
            color: #333;
            padding: 0 10px;
        }

        .form-group {
            margin-bottom: 18px;
        }

        label {
            display: block;
            margin-bottom: 5px;
            font-weight: bold;
            color: #333;
        }

        .required-indicator {
            color: #d32f2f;
            margin-left: 4px;
        }

        input[type="text"],
        input[type="email"],
        input[type="password"] {
            width: 100%;
            padding: 10px;
            border: 2px solid #ccc;
            border-radius: 4px;
            font-size: 1rem;
            transition: all 0.2s ease;
        }

        input:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
            border-color: #0066cc;
        }

        /* IMPORTANT: Error state styling */
        input[aria-invalid="true"] {
            border-color: #d32f2f;
            background-color: #ffebee;
        }

        input[aria-invalid="true"]:focus {
            outline-color: #d32f2f;
        }

        /* Error message styling */
        .error-message {
            color: #d32f2f;
            font-size: 0.875rem;
            margin-top: 5px;
            display: none;
            font-weight: bold;
        }

        .error-message::before {
            content: "❌ ";
            margin-right: 4px;
        }

        input[aria-invalid="true"] ~ .error-message {
            display: block;
        }

        /* Helper text */
        .helper-text {
            color: #666;
            font-size: 0.875rem;
            margin-top: 5px;
        }

        /* Error summary */
        .error-summary {
            background-color: #ffebee;
            border: 2px solid #d32f2f;
            border-radius: 4px;
            padding: 20px;
            margin-bottom: 20px;
            display: none;
        }

        .error-summary.show {
            display: block;
        }

        .error-summary h2 {
            color: #d32f2f;
            margin: 0 0 10px 0;
            font-size: 1.1rem;
        }

        .error-summary ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .error-summary li {
            margin-bottom: 8px;
            color: #d32f2f;
        }

        .error-summary a {
            color: #d32f2f;
            text-decoration: underline;
            font-weight: bold;
        }

        /* Success message */
        .success-message {
            background-color: #e8f5e9;
            border: 2px solid #4caf50;
            border-radius: 4px;
            padding: 20px;
            margin-bottom: 20px;
            display: none;
            color: #2e7d32;
            font-weight: bold;
        }

        .success-message.show {
            display: block;
        }

        .success-message::before {
            content: "✓ ";
            margin-right: 5px;
        }

        /* Buttons */
        .form-actions {
            text-align: center;
        }

        button {
            padding: 12px 30px;
            background-color: #667eea;
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: background-color 0.2s ease;
        }

        button:hover {
            background-color: #5567d8;
        }

        button:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
        }
    </style>
</head>
<body>
    <h1>Registration Form with Validation</h1>

    <!-- Error summary (shown when there are errors) -->
    <div id="error-summary" class="error-summary" role="alert">
        <h2>Please fix the following errors:</h2>
        <ul id="error-list"></ul>
    </div>

    <!-- Success message (shown after successful submit) -->
    <div id="success-message" class="success-message">
        Your registration has been successful!
    </div>

    <form id="registration-form" novalidate>
        <fieldset>
            <legend>Account Information</legend>

            <div class="form-group">
                <label for="email">
                    Email Address
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="email"
                    type="email"
                    name="email"
                    aria-required="true"
                    aria-invalid="false"
                    aria-describedby="email-error"
                    placeholder="your@email.com">
                <div id="email-error" class="error-message"></div>
            </div>

            <div class="form-group">
                <label for="password">
                    Password
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="password"
                    type="password"
                    name="password"
                    aria-required="true"
                    aria-invalid="false"
                    aria-describedby="password-error password-hint"
                    placeholder="At least 8 characters">
                <div id="password-hint" class="helper-text">
                    Must be 8+ characters, include uppercase and number
                </div>
                <div id="password-error" class="error-message"></div>
            </div>

            <div class="form-group">
                <label for="confirm-password">
                    Confirm Password
                    <span class="required-indicator" aria-hidden="true">*</span>
                </label>
                <input
                    id="confirm-password"
                    type="password"
                    name="confirm-password"
                    aria-required="true"
                    aria-invalid="false"
                    aria-describedby="confirm-password-error"
                    placeholder="Repeat your password">
                <div id="confirm-password-error" class="error-message"></div>
            </div>
        </fieldset>

        <div class="form-actions">
            <button type="submit">Register</button>
        </div>
    </form>

    <script>
        const form = document.getElementById('registration-form');
        const errorSummary = document.getElementById('error-summary');
        const errorList = document.getElementById('error-list');
        const successMessage = document.getElementById('success-message');

        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous errors
            errorSummary.classList.remove('show');
            successMessage.classList.remove('show');
            errorList.innerHTML = '';

            // Validate all fields
            const errors = validateForm();

            if (errors.length > 0) {
                // Show errors
                showErrors(errors);
            } else {
                // Success
                successMessage.classList.add('show');
                form.reset();
                // Clear all aria-invalid
                document.querySelectorAll('input').forEach(input => {
                    input.setAttribute('aria-invalid', 'false');
                });
            }
        });

        function validateForm() {
            const errors = [];
            const email = document.getElementById('email');
            const password = document.getElementById('password');
            const confirmPassword = document.getElementById('confirm-password');

            // Validate email
            if (!email.value.trim()) {
                errors.push({ field: 'email', message: 'Email is required' });
            } else if (!isValidEmail(email.value)) {
                errors.push({ field: 'email', message: 'Email format is invalid' });
            }

            // Validate password
            if (!password.value) {
                errors.push({ field: 'password', message: 'Password is required' });
            } else if (password.value.length < 8) {
                errors.push({ field: 'password', message: 'Password must be at least 8 characters' });
            } else if (!/[A-Z]/.test(password.value)) {
                errors.push({ field: 'password', message: 'Password must include uppercase letter' });
            } else if (!/[0-9]/.test(password.value)) {
                errors.push({ field: 'password', message: 'Password must include a number' });
            }

            // Validate confirm password
            if (!confirmPassword.value) {
                errors.push({ field: 'confirm-password', message: 'Please confirm your password' });
            } else if (confirmPassword.value !== password.value) {
                errors.push({ field: 'confirm-password', message: 'Passwords do not match' });
            }

            return errors;
        }

        function isValidEmail(email) {
            // Simple email validation
            const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return re.test(email);
        }

        function showErrors(errors) {
            // Mark fields as invalid
            errors.forEach(error => {
                const input = document.getElementById(error.field);
                const errorDiv = document.getElementById(error.field + '-error');

                input.setAttribute('aria-invalid', 'true');
                errorDiv.textContent = error.message;
            });

            // Show error summary
            errors.forEach(error => {
                const li = document.createElement('li');
                const a = document.createElement('a');
                a.href = '#' + error.field;
                a.textContent = error.message;
                li.appendChild(a);
                errorList.appendChild(li);
            });

            errorSummary.classList.add('show');
            // Focus error summary for accessibility
            errorSummary.focus();
        }
    </script>
</body>
</html>
```

### Key Points from This Solution

1. **aria-invalid**: Set to true when validation fails
2. **aria-describedby**: Links inputs to error messages
3. **Error Summary**: Shows all errors at top, with links to fields
4. **Error Messages**: Below each input, not just color change
5. **Focus Management**: Focus moves to error summary after validation fails
6. **Success Message**: Shows with checkmark and green color
7. **JavaScript Validation**: Email format, password strength, matching passwords

---

## Exercise 4: Complete Accessible Registration Form (Comprehensive Challenge)

**Difficulty**: Hard
**Time**: 3-4 hours
**Skills**: All previous skills + complex forms, conditional logic, mobile optimization

### Task

Build a COMPLETE, production-quality registration form with:

1. **Multiple fieldsets**: Account, personal info, address, preferences
2. **Various input types**: email, password, text, date, tel, select, checkbox, radio
3. **Conditional fields**: Show/hide billing address based on checkbox
4. **Full validation**: Email, password strength, match passwords, required fields
5. **Accessibility**: All ARIA attributes, focus states, keyboard navigation
6. **Mobile responsive**: Works on all screen sizes
7. **Error handling**: Error summary, aria-invalid, aria-describedby
8. **Visual styling**: Professional appearance with good contrast

### Requirements Checklist

- [ ] All inputs have proper labels with for/id matching
- [ ] All fieldsets have legends describing the section
- [ ] Email validation (format check)
- [ ] Password validation (8+ chars, uppercase, number)
- [ ] Password confirmation matching
- [ ] Checkbox to show/hide billing address
- [ ] When billing address hidden, fields are disabled
- [ ] All required fields have aria-required="true"
- [ ] Invalid fields have aria-invalid="true"
- [ ] Error messages linked with aria-describedby
- [ ] Error summary at top of form
- [ ] Focus is visible on all interactive elements
- [ ] Form is fully keyboard navigable
- [ ] Mobile responsive (tested on small screen widths)
- [ ] Color contrast meets WCAG AA (4.5:1)
- [ ] Success message with checkmark and green color

### Solution: Complete Registration Form

Due to length, here's the complete solution. Study it carefully:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Exercise 4: Complete Registration Form</title>
    <style>
        * { box-sizing: border-box; }

        html {
            font-size: 16px;
        }

        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            line-height: 1.6;
            max-width: 700px;
            margin: 0 auto;
            padding: 20px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
        }

        .container {
            background: white;
            border-radius: 12px;
            padding: 40px;
            box-shadow: 0 10px 40px rgba(0,0,0,0.2);
        }

        h1 {
            color: #333;
            font-size: 2rem;
            text-align: center;
            margin: 0 0 30px 0;
        }

        p {
            color: #666;
            text-align: center;
            margin-bottom: 30px;
        }

        /* Error summary */
        .error-summary {
            background-color: #ffebee;
            border: 2px solid #d32f2f;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 30px;
            display: none;
        }

        .error-summary.show {
            display: block;
        }

        .error-summary h2 {
            color: #d32f2f;
            margin: 0 0 15px 0;
            font-size: 1.1rem;
        }

        .error-summary ul {
            list-style: none;
            padding: 0;
            margin: 0;
        }

        .error-summary li {
            margin-bottom: 8px;
            color: #d32f2f;
            padding-left: 25px;
        }

        .error-summary li::before {
            content: "⚠ ";
            margin-right: 8px;
            margin-left: -25px;
        }

        .error-summary a {
            color: #d32f2f;
            text-decoration: underline;
            font-weight: bold;
        }

        /* Success message */
        .success-message {
            background-color: #e8f5e9;
            border: 2px solid #4caf50;
            border-radius: 8px;
            padding: 20px;
            margin-bottom: 30px;
            display: none;
            color: #2e7d32;
        }

        .success-message.show {
            display: block;
        }

        .success-message::before {
            content: "✓ ";
            margin-right: 10px;
            font-weight: bold;
            font-size: 1.2rem;
        }

        /* Form sections */
        fieldset {
            border: 2px solid #efefef;
            border-radius: 8px;
            padding: 25px;
            margin-bottom: 25px;
        }

        legend {
            font-size: 1.2rem;
            font-weight: bold;
            color: #333;
            padding: 0 15px;
        }

        /* Form groups */
        .form-group {
            margin-bottom: 20px;
        }

        label {
            display: block;
            margin-bottom: 8px;
            font-weight: 600;
            color: #333;
        }

        .required-indicator {
            color: #d32f2f;
            margin-left: 4px;
        }

        /* Input styling */
        input[type="text"],
        input[type="email"],
        input[type="password"],
        input[type="tel"],
        input[type="date"],
        select {
            width: 100%;
            padding: 12px;
            border: 2px solid #ddd;
            border-radius: 6px;
            font-size: 1rem;
            font-family: inherit;
            transition: all 0.2s ease;
        }

        input:focus,
        select:focus {
            outline: 3px solid #667eea;
            outline-offset: 2px;
            border-color: #667eea;
            background-color: #f8f9ff;
        }

        /* Error states */
        input[aria-invalid="true"],
        select[aria-invalid="true"] {
            border-color: #d32f2f;
            background-color: #ffebee;
        }

        input[aria-invalid="true"]:focus {
            outline-color: #d32f2f;
        }

        /* Error messages */
        .error-message {
            color: #d32f2f;
            font-size: 0.875rem;
            margin-top: 6px;
            display: none;
        }

        .error-message::before {
            content: "❌ ";
            margin-right: 4px;
        }

        input[aria-invalid="true"] ~ .error-message {
            display: block;
        }

        /* Helper text */
        .helper-text {
            color: #666;
            font-size: 0.875rem;
            margin-top: 6px;
            padding: 10px;
            background-color: #f9f9f9;
            border-left: 3px solid #667eea;
            border-radius: 3px;
        }

        /* Form rows for multi-column layout */
        .form-row {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
        }

        .form-row.three-cols {
            grid-template-columns: 1fr 1fr 1fr;
        }

        .form-row .form-group {
            margin-bottom: 0;
        }

        /* Checkbox and radio styling */
        .checkbox-group,
        .radio-group {
            display: flex;
            align-items: flex-start;
            margin-bottom: 15px;
            gap: 10px;
        }

        .checkbox-group input[type="checkbox"],
        .radio-group input[type="radio"] {
            width: 20px;
            height: 20px;
            margin: 2px 0 0 0;
            flex-shrink: 0;
            cursor: pointer;
            accent-color: #667eea;
        }

        .checkbox-group label,
        .radio-group label {
            margin-bottom: 0;
            font-weight: normal;
            flex: 1;
        }

        .checkbox-group input:focus,
        .radio-group input:focus {
            outline: 3px solid #667eea;
            outline-offset: 2px;
        }

        /* Nested fieldset for billing address */
        .fieldset-nested {
            border: 1px solid #efefef;
            padding: 20px;
            margin-top: 20px;
            background-color: #fafafa;
        }

        .fieldset-nested legend {
            font-size: 1rem;
            padding: 0 10px;
        }

        .fieldset-nested[aria-disabled="true"] input {
            opacity: 0.6;
            cursor: not-allowed;
        }

        /* Buttons */
        .form-actions {
            display: flex;
            gap: 15px;
            justify-content: center;
            margin-top: 35px;
        }

        button {
            padding: 14px 35px;
            border: none;
            border-radius: 6px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: all 0.2s ease;
        }

        .btn-submit {
            background-color: #667eea;
            color: white;
        }

        .btn-submit:hover {
            background-color: #5567d8;
            transform: translateY(-2px);
            box-shadow: 0 5px 15px rgba(102, 126, 234, 0.4);
        }

        .btn-submit:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
        }

        .btn-reset {
            background-color: #efefef;
            color: #333;
        }

        .btn-reset:hover {
            background-color: #ddd;
        }

        .btn-reset:focus {
            outline: 3px solid #0066cc;
            outline-offset: 2px;
        }

        /* Responsive design */
        @media (max-width: 768px) {
            body {
                padding: 10px;
            }

            .container {
                padding: 25px;
            }

            h1 {
                font-size: 1.5rem;
                margin-bottom: 20px;
            }

            .form-row,
            .form-row.three-cols {
                grid-template-columns: 1fr;
            }

            .form-actions {
                flex-direction: column;
            }

            button {
                width: 100%;
            }

            fieldset {
                padding: 15px;
            }

            input,
            select {
                padding: 14px;
            }
        }

        @media (max-width: 480px) {
            .container {
                padding: 15px;
            }

            h1 {
                font-size: 1.3rem;
            }

            legend {
                font-size: 1.05rem;
            }

            input,
            select {
                font-size: 16px;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>Create Your Account</h1>
        <p>Join us today and start your journey</p>

        <!-- Error summary -->
        <div id="error-summary" class="error-summary" role="alert" tabindex="-1">
            <h2>Please fix the following errors:</h2>
            <ul id="error-list"></ul>
        </div>

        <!-- Success message -->
        <div id="success-message" class="success-message">
            Your account has been created successfully!
        </div>

        <form id="registration-form" novalidate>
            <!-- SECTION 1: Account Information -->
            <fieldset>
                <legend>Account Information</legend>

                <div class="form-group">
                    <label for="email">
                        Email Address
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="email"
                        type="email"
                        name="email"
                        aria-required="true"
                        aria-invalid="false"
                        aria-describedby="email-error"
                        placeholder="your@email.com"
                        required>
                    <div id="email-error" class="error-message"></div>
                </div>

                <div class="form-row">
                    <div class="form-group">
                        <label for="password">
                            Password
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="password"
                            type="password"
                            name="password"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="password-error password-hint"
                            placeholder="At least 8 characters"
                            required>
                        <div id="password-hint" class="helper-text">
                            8+ characters, uppercase letter, and number
                        </div>
                        <div id="password-error" class="error-message"></div>
                    </div>

                    <div class="form-group">
                        <label for="confirm-password">
                            Confirm Password
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="confirm-password"
                            type="password"
                            name="confirm-password"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="confirm-password-error"
                            placeholder="Repeat password"
                            required>
                        <div id="confirm-password-error" class="error-message"></div>
                    </div>
                </div>
            </fieldset>

            <!-- SECTION 2: Personal Information -->
            <fieldset>
                <legend>Personal Information</legend>

                <div class="form-row">
                    <div class="form-group">
                        <label for="first-name">
                            First Name
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="first-name"
                            type="text"
                            name="first-name"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="first-name-error"
                            placeholder="John"
                            required>
                        <div id="first-name-error" class="error-message"></div>
                    </div>

                    <div class="form-group">
                        <label for="last-name">
                            Last Name
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="last-name"
                            type="text"
                            name="last-name"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="last-name-error"
                            placeholder="Doe"
                            required>
                        <div id="last-name-error" class="error-message"></div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="phone">
                        Phone Number
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="phone"
                        type="tel"
                        name="phone"
                        aria-required="true"
                        aria-invalid="false"
                        aria-describedby="phone-error"
                        placeholder="(123) 456-7890"
                        required>
                    <div id="phone-error" class="error-message"></div>
                </div>

                <div class="form-group">
                    <label for="date-of-birth">Date of Birth</label>
                    <input
                        id="date-of-birth"
                        type="date"
                        name="date-of-birth">
                </div>
            </fieldset>

            <!-- SECTION 3: Shipping Address -->
            <fieldset>
                <legend>Shipping Address</legend>

                <div class="form-group">
                    <label for="street">
                        Street Address
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <input
                        id="street"
                        type="text"
                        name="street"
                        aria-required="true"
                        aria-invalid="false"
                        aria-describedby="street-error"
                        placeholder="123 Main Street"
                        required>
                    <div id="street-error" class="error-message"></div>
                </div>

                <div class="form-row three-cols">
                    <div class="form-group">
                        <label for="city">
                            City
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="city"
                            type="text"
                            name="city"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="city-error"
                            placeholder="New York"
                            required>
                        <div id="city-error" class="error-message"></div>
                    </div>

                    <div class="form-group">
                        <label for="state">
                            State
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="state"
                            type="text"
                            name="state"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="state-error"
                            placeholder="NY"
                            maxlength="2"
                            required>
                        <div id="state-error" class="error-message"></div>
                    </div>

                    <div class="form-group">
                        <label for="zip">
                            ZIP Code
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                        <input
                            id="zip"
                            type="text"
                            name="zip"
                            aria-required="true"
                            aria-invalid="false"
                            aria-describedby="zip-error"
                            placeholder="10001"
                            required>
                        <div id="zip-error" class="error-message"></div>
                    </div>
                </div>

                <div class="form-group">
                    <label for="country">
                        Country
                        <span class="required-indicator" aria-hidden="true">*</span>
                    </label>
                    <select
                        id="country"
                        name="country"
                        aria-required="true"
                        aria-invalid="false"
                        aria-describedby="country-error"
                        required>
                        <option value="">-- Select Country --</option>
                        <option value="us">United States</option>
                        <option value="ca">Canada</option>
                        <option value="uk">United Kingdom</option>
                        <option value="au">Australia</option>
                    </select>
                    <div id="country-error" class="error-message"></div>
                </div>
            </fieldset>

            <!-- SECTION 4: Billing Address (Conditional) -->
            <fieldset>
                <legend>Billing & Preferences</legend>

                <div class="checkbox-group">
                    <input
                        id="different-billing"
                        type="checkbox"
                        name="different-billing"
                        value="yes">
                    <label for="different-billing">
                        My billing address is different from shipping
                    </label>
                </div>

                <!-- Billing address fields (shown when checkbox is checked) -->
                <div id="billing-fields" class="fieldset-nested" aria-disabled="true">
                    <legend>Billing Address</legend>

                    <div class="form-group">
                        <label for="billing-street">Street Address</label>
                        <input
                            id="billing-street"
                            type="text"
                            name="billing-street"
                            placeholder="123 Main Street"
                            disabled>
                    </div>

                    <div class="form-row three-cols">
                        <div class="form-group">
                            <label for="billing-city">City</label>
                            <input
                                id="billing-city"
                                type="text"
                                name="billing-city"
                                placeholder="New York"
                                disabled>
                        </div>

                        <div class="form-group">
                            <label for="billing-state">State</label>
                            <input
                                id="billing-state"
                                type="text"
                                name="billing-state"
                                placeholder="NY"
                                maxlength="2"
                                disabled>
                        </div>

                        <div class="form-group">
                            <label for="billing-zip">ZIP Code</label>
                            <input
                                id="billing-zip"
                                type="text"
                                name="billing-zip"
                                placeholder="10001"
                                disabled>
                        </div>
                    </div>
                </div>

                <!-- Preferences -->
                <div style="margin-top: 25px; padding-top: 25px; border-top: 2px solid #efefef;">
                    <div class="checkbox-group">
                        <input
                            id="newsletter"
                            type="checkbox"
                            name="newsletter"
                            checked>
                        <label for="newsletter">
                            I'd like to receive updates and special offers
                        </label>
                    </div>

                    <div class="checkbox-group">
                        <input
                            id="terms"
                            type="checkbox"
                            name="terms"
                            aria-required="true"
                            required>
                        <label for="terms">
                            I agree to the Terms of Service and Privacy Policy
                            <span class="required-indicator" aria-hidden="true">*</span>
                        </label>
                    </div>
                </div>
            </fieldset>

            <!-- FORM ACTIONS -->
            <div class="form-actions">
                <button type="submit" class="btn-submit">Create Account</button>
                <button type="reset" class="btn-reset">Clear Form</button>
            </div>
        </form>
    </div>

    <script>
        const form = document.getElementById('registration-form');
        const errorSummary = document.getElementById('error-summary');
        const errorList = document.getElementById('error-list');
        const successMessage = document.getElementById('success-message');
        const differentBillingCheckbox = document.getElementById('different-billing');
        const billingFields = document.getElementById('billing-fields');
        const billingInputs = billingFields.querySelectorAll('input');

        // Handle checkbox for billing address
        differentBillingCheckbox.addEventListener('change', function() {
            if (this.checked) {
                billingFields.removeAttribute('aria-disabled');
                billingInputs.forEach(input => input.removeAttribute('disabled'));
            } else {
                billingFields.setAttribute('aria-disabled', 'true');
                billingInputs.forEach(input => input.setAttribute('disabled', 'disabled'));
            }
        });

        // Form submission
        form.addEventListener('submit', function(e) {
            e.preventDefault();

            // Clear previous errors
            errorSummary.classList.remove('show');
            successMessage.classList.remove('show');
            errorList.innerHTML = '';
            const errors = [];

            // Validate form
            document.querySelectorAll('input, select').forEach(input => {
                input.setAttribute('aria-invalid', 'false');
                const errorDiv = input.closest('.form-group')?.querySelector('.error-message');
                if (errorDiv) errorDiv.textContent = '';
            });

            const validationErrors = validateForm();

            if (validationErrors.length > 0) {
                validationErrors.forEach(error => {
                    const input = document.getElementById(error.field);
                    const errorDiv = document.getElementById(error.field + '-error');

                    if (input) input.setAttribute('aria-invalid', 'true');
                    if (errorDiv) errorDiv.textContent = error.message;

                    const li = document.createElement('li');
                    const a = document.createElement('a');
                    a.href = '#' + error.field;
                    a.textContent = error.message;
                    li.appendChild(a);
                    errorList.appendChild(li);
                });

                errorSummary.classList.add('show');
                errorSummary.focus();
            } else {
                successMessage.classList.add('show');
                form.reset();
                differentBillingCheckbox.checked = false;
                billingFields.setAttribute('aria-disabled', 'true');
                billingInputs.forEach(input => input.setAttribute('disabled', 'disabled'));
            }
        });

        function validateForm() {
            const errors = [];
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const firstName = document.getElementById('first-name').value;
            const lastName = document.getElementById('last-name').value;
            const phone = document.getElementById('phone').value;
            const street = document.getElementById('street').value;
            const city = document.getElementById('city').value;
            const state = document.getElementById('state').value;
            const zip = document.getElementById('zip').value;
            const country = document.getElementById('country').value;
            const terms = document.getElementById('terms').checked;

            // Email validation
            if (!email) {
                errors.push({ field: 'email', message: 'Email is required' });
            } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                errors.push({ field: 'email', message: 'Please enter a valid email address' });
            }

            // Password validation
            if (!password) {
                errors.push({ field: 'password', message: 'Password is required' });
            } else if (password.length < 8) {
                errors.push({ field: 'password', message: 'Password must be at least 8 characters' });
            } else if (!/[A-Z]/.test(password)) {
                errors.push({ field: 'password', message: 'Password must include an uppercase letter' });
            } else if (!/[0-9]/.test(password)) {
                errors.push({ field: 'password', message: 'Password must include a number' });
            }

            // Confirm password
            if (!confirmPassword) {
                errors.push({ field: 'confirm-password', message: 'Please confirm your password' });
            } else if (password !== confirmPassword) {
                errors.push({ field: 'confirm-password', message: 'Passwords do not match' });
            }

            // Names
            if (!firstName.trim()) {
                errors.push({ field: 'first-name', message: 'First name is required' });
            }

            if (!lastName.trim()) {
                errors.push({ field: 'last-name', message: 'Last name is required' });
            }

            // Phone
            if (!phone.trim()) {
                errors.push({ field: 'phone', message: 'Phone number is required' });
            }

            // Address
            if (!street.trim()) {
                errors.push({ field: 'street', message: 'Street address is required' });
            }

            if (!city.trim()) {
                errors.push({ field: 'city', message: 'City is required' });
            }

            if (!state.trim()) {
                errors.push({ field: 'state', message: 'State is required' });
            }

            if (!zip.trim()) {
                errors.push({ field: 'zip', message: 'ZIP code is required' });
            }

            if (!country) {
                errors.push({ field: 'country', message: 'Country is required' });
            }

            // Terms and conditions
            if (!terms) {
                errors.push({ field: 'terms', message: 'You must agree to the terms' });
            }

            return errors;
        }
    </script>
</body>
</html>
```

### Key Points from This Solution

1. **Professional Design**: Gradient background, rounded corners, shadows
2. **Complex Validation**: Email, password strength, matching, required fields
3. **Conditional Logic**: Billing address shows/hides based on checkbox
4. **Keyboard Navigation**: Everything is Tab-accessible
5. **Mobile Responsive**: Works on all screen sizes
6. **Accessibility**: Full ARIA implementation, clear labels, focus states
7. **Error Handling**: Summary at top, individual error messages
8. **Success Message**: Clear visual feedback after submission

---

## Bonus: Accessibility Audit Checklist

### For Each Form You Create, Test:

#### Keyboard Navigation
- [ ] Tab moves through inputs in logical order
- [ ] Shift+Tab moves backward
- [ ] Focus is always visible
- [ ] Focus doesn't disappear
- [ ] Can activate buttons with Space/Enter
- [ ] Can toggle checkboxes with Space

#### Label Association
- [ ] Click on a label - input focuses
- [ ] For each input, a label with matching for/id exists
- [ ] No placeholder-only inputs

#### Focus Visibility
- [ ] Focused element has clear 3px+ outline or border
- [ ] Focus outline contrast is at least 3:1 against background
- [ ] Focus is not camouflaged

#### Color Contrast
- [ ] All text 4.5:1 contrast minimum
- [ ] Focus indicator 3:1 contrast minimum
- [ ] Error text 4.5:1 contrast
- [ ] Labels 4.5:1 contrast on background

#### Semantic HTML
- [ ] Uses `<form>`, `<fieldset>`, `<legend>`, `<label>`
- [ ] No form functionality in `<div>` with onclick handlers
- [ ] Buttons are `<button>` elements
- [ ] Multi-line text is `<textarea>`, not `<input>`

#### ARIA Attributes
- [ ] Required fields have aria-required="true"
- [ ] Invalid fields have aria-invalid="true"
- [ ] Error messages linked with aria-describedby
- [ ] No redundant aria-label on fields with labels

#### Error Handling
- [ ] Errors show at top (error summary)
- [ ] Each field error linked to input
- [ ] Errors use color + text + icon (not color alone)
- [ ] aria-invalid marks invalid inputs
- [ ] Focus moves to error summary or first error

#### Mobile Testing
- [ ] No horizontal scrolling required
- [ ] Inputs 44x44px minimum
- [ ] Font size 16px or larger
- [ ] Labels above inputs
- [ ] Keyboard doesn't hide important content

---

## Final Tips for Accessibility

1. **Start with semantic HTML** - That's 80% of accessibility
2. **Use proper labels** - Required, non-negotiable
3. **Make focus visible** - Don't remove outlines!
4. **Test manually** - Tab through your forms
5. **Use ARIA correctly** - Not as a crutch for bad HTML
6. **Error messages** - Text + color + icon, never color alone
7. **Mobile first** - Responsive accessibility is critical
8. **Test with screen readers** - At least once per form

Remember: **Accessibility is not a feature—it's a fundamental requirement of web development.**

Good luck with your exercises! Build forms that everyone can use.
