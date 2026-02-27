// =====================================================================
// Lesson 10: Promises & Async/Await - Complete JavaScript Implementation
// =====================================================================

/**
 * ========================================================================
 * PART 1: UTILITY FUNCTIONS
 * ========================================================================
 *
 * These utility functions help us display output and manage the UI.
 * They're not the main focus of the lesson, but they help visualize
 * what's happening with our async operations.
 */

// Helper function to add messages to the console output
function addConsoleMessage(sectionId, message, type = 'log') {
    const output = document.getElementById(`output-${sectionId}`);
    if (!output) return;

    const line = document.createElement('div');
    line.className = `console-line console-${type}`;

    // Add timestamp for clarity
    const timestamp = new Date().toLocaleTimeString();
    line.textContent = `[${timestamp}] ${message}`;

    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
}

// Clear console output for a section
function clearConsoleOutput(sectionId) {
    const output = document.getElementById(`output-${sectionId}`);
    if (output) {
        output.innerHTML = '';
    }
}

// Update floating status panel
function updateStatus(message) {
    const statusContent = document.getElementById('status-content');
    if (statusContent) {
        statusContent.innerHTML = message;
    }
}

// Show a status display in a section
function showStatusDisplay(sectionId, html) {
    const status = document.getElementById(`status-${sectionId}`);
    if (status) {
        status.innerHTML = html;
    }
}

// Create progress bar HTML
function createProgressBar(label, percentage) {
    return `
        <div class="progress-item">
            <div class="progress-label">${label}</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${percentage}%">
                    ${percentage}%
                </div>
            </div>
        </div>
    `;
}

/**
 * ========================================================================
 * PART 2: SIMULATED ASYNC OPERATIONS
 * ========================================================================
 *
 * These simulate real-world async operations like API calls. In production,
 * you'd use fetch() or axios, but here we use setTimeout to understand
 * the asynchronous behavior without external dependencies.
 */

// Simulated API call that returns a promise
// This simulates a network request that takes time to complete
function simulateAPICall(delay = 2000) {
    return new Promise((resolve, reject) => {
        console.log(`[simulateAPICall] Starting API call, will complete in ${delay}ms`);

        setTimeout(() => {
            // Simulate successful API response
            const response = {
                status: 200,
                data: {
                    id: 1,
                    name: 'John Doe',
                    email: 'john@example.com'
                }
            };
            console.log(`[simulateAPICall] API call completed successfully`);
            resolve(response);
        }, delay);
    });
}

// Simulated API call that might fail
// This demonstrates error handling in promises
function simulateAPICallWithError(delay = 2000, shouldFail = false) {
    return new Promise((resolve, reject) => {
        console.log(`[simulateAPICallWithError] Starting API call...`);

        setTimeout(() => {
            if (shouldFail) {
                // Simulate API error
                const error = new Error('API Request Failed: Network timeout');
                console.log(`[simulateAPICallWithError] API call failed`);
                reject(error);
            } else {
                // Simulate successful response
                const response = { status: 200, data: { success: true } };
                console.log(`[simulateAPICallWithError] API call succeeded`);
                resolve(response);
            }
        }, delay);
    });
}

// Fetch user data (simulated)
// This shows how async operations can be chained together
function fetchUserData(userId) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                id: userId,
                name: `User ${userId}`,
                email: `user${userId}@example.com`,
                joinDate: new Date().toLocaleDateString()
            });
        }, 1500);
    });
}

// Process data (simulated)
// This shows that each step in an async chain takes time
function processUserData(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            // Simulate data processing
            const processed = {
                ...user,
                processed: true,
                processedAt: new Date().toISOString()
            };
            resolve(processed);
        }, 1000);
    });
}

// Save data (simulated)
function saveUserData(data) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                ...data,
                saved: true,
                savedAt: new Date().toISOString()
            });
        }, 800);
    });
}

/**
 * ========================================================================
 * PART 3: PROMISE DEMONSTRATIONS
 * ========================================================================
 *
 * The following functions demonstrate various aspects of Promises:
 * - Creating promises
 * - Promise states (pending, fulfilled, rejected)
 * - Using .then(), .catch(), and .finally()
 * - Chaining promises
 * - Understanding execution order
 */

// DEMO 1: Simple Promise Creation
// This is the most basic promise example - just showing that promises exist
function demoSimplePromise() {
    clearConsoleOutput('promises-intro');
    addConsoleMessage('promises-intro', 'Creating a simple promise...', 'info');

    // A promise takes a function (executor) with two parameters: resolve and reject
    // The executor runs immediately, but the callbacks (resolve/reject) run later
    const myPromise = new Promise((resolve, reject) => {
        addConsoleMessage('promises-intro', 'Inside promise executor (runs immediately)', 'log');

        setTimeout(() => {
            // After 1 second, resolve the promise with a value
            addConsoleMessage('promises-intro', 'Promise resolved with value!', 'success');
            resolve('Success! The promise has been fulfilled.');
        }, 1000);
    });

    addConsoleMessage('promises-intro', 'Promise created, now waiting for it...', 'log');

    // Use .then() to handle the resolved value
    // This callback runs AFTER the promise is resolved
    myPromise.then((result) => {
        addConsoleMessage('promises-intro', `Result from promise: "${result}"`, 'success');
    });

    updateStatus('⏳ Waiting for promise to resolve... (1 second)');
}

// DEMO 2: Promise States
// This shows the three states: pending, fulfilled, rejected
function demoPromiseStates() {
    clearConsoleOutput('promise-states');
    addConsoleMessage('promise-states', '=== Understanding Promise States ===', 'info');

    addConsoleMessage('promise-states', 'At creation: Promise is PENDING', 'log');
    addConsoleMessage('promise-states', 'Once resolved: Promise is FULFILLED', 'success');
    addConsoleMessage('promise-states', 'If errored: Promise is REJECTED', 'error');
    addConsoleMessage('promise-states', 'A promise can only settle ONCE - it cannot change states again', 'warning');

    updateStatus('📚 Check console for state explanation');
}

// DEMO 3: Pending Promise
function demoPendingPromise() {
    clearConsoleOutput('promise-states');
    addConsoleMessage('promise-states', 'Creating a promise that stays PENDING...', 'info');

    // This promise never resolves or rejects - it stays pending forever
    const pendingPromise = new Promise((resolve, reject) => {
        addConsoleMessage('promise-states', 'Promise executor function running...', 'log');
        addConsoleMessage('promise-states', 'Executor is not calling resolve() or reject()', 'log');
        // Never calling resolve() or reject() - stays pending
    });

    addConsoleMessage('promise-states', 'Promise created and is now PENDING', 'warning');
    addConsoleMessage('promise-states', 'Its callbacks will never execute because it never settles', 'warning');

    updateStatus('⏸️ Promise is PENDING indefinitely');
}

// DEMO 4: Fulfilled Promise
function demoFulfilledPromise() {
    clearConsoleOutput('promise-states');
    addConsoleMessage('promise-states', 'Creating a promise that resolves (FULFILLED)...', 'info');

    const fulfilledPromise = new Promise((resolve) => {
        setTimeout(() => {
            addConsoleMessage('promise-states', 'Calling resolve() with a value...', 'success');
            resolve('Promise is now FULFILLED!');
        }, 1000);
    });

    fulfilledPromise.then((value) => {
        addConsoleMessage('promise-states', `Received fulfilled value: "${value}"`, 'success');
        addConsoleMessage('promise-states', 'The promise is now in FULFILLED state', 'success');
    });

    updateStatus('✅ Promise will be FULFILLED in 1 second');
}

// DEMO 5: Rejected Promise
function demoRejectedPromise() {
    clearConsoleOutput('promise-states');
    addConsoleMessage('promise-states', 'Creating a promise that rejects (REJECTED)...', 'info');

    const rejectedPromise = new Promise((resolve, reject) => {
        setTimeout(() => {
            addConsoleMessage('promise-states', 'Calling reject() with an error...', 'error');
            reject(new Error('Something went wrong!'));
        }, 1000);
    });

    // Use .catch() to handle rejected promises
    rejectedPromise.catch((error) => {
        addConsoleMessage('promise-states', `Caught error: "${error.message}"`, 'error');
        addConsoleMessage('promise-states', 'The promise is now in REJECTED state', 'error');
    });

    updateStatus('❌ Promise will be REJECTED in 1 second');
}

// DEMO 6: Simple Promise Chain
// This shows how to chain multiple .then() calls
function demoSimpleChain() {
    clearConsoleOutput('promise-chains');
    addConsoleMessage('promise-chains', '=== Simple Promise Chain ===', 'info');
    addConsoleMessage('promise-chains', 'Each .then() runs when the previous promise resolves', 'log');

    // Start with a resolved promise
    Promise.resolve(5)
        .then((value) => {
            addConsoleMessage('promise-chains', `First .then(): Received ${value}`, 'success');
            // Return a new value, which becomes the next promise's value
            return value * 2;
        })
        .then((value) => {
            addConsoleMessage('promise-chains', `Second .then(): Received ${value}`, 'success');
            return value + 10;
        })
        .then((value) => {
            addConsoleMessage('promise-chains', `Third .then(): Received ${value}`, 'success');
            addConsoleMessage('promise-chains', 'Chain completed!', 'success');
        });

    updateStatus('🔗 Promise chain executing...');
}

// DEMO 7: Promise Chain with Error Handling
// This shows how .catch() intercepts errors in a chain
function demoErrorChain() {
    clearConsoleOutput('promise-chains');
    addConsoleMessage('promise-chains', '=== Promise Chain with Error ===', 'info');

    Promise.resolve(10)
        .then((value) => {
            addConsoleMessage('promise-chains', `Step 1: Received ${value}`, 'success');
            return value * 2;
        })
        .then((value) => {
            addConsoleMessage('promise-chains', `Step 2: Received ${value}`, 'success');
            // Throw an error to test error handling
            throw new Error('Something went wrong in step 2!');
        })
        .then((value) => {
            // This step is skipped because previous promise rejected
            addConsoleMessage('promise-chains', `Step 3: This won't run`, 'log');
            return value;
        })
        .catch((error) => {
            // .catch() catches the error from any previous step
            addConsoleMessage('promise-chains', `Error caught: ${error.message}`, 'error');
            addConsoleMessage('promise-chains', 'Error handling prevented the chain from crashing', 'success');
        });

    updateStatus('❌ Error will be caught and handled');
}

// DEMO 8: Finally for Cleanup
// This shows how .finally() always runs, regardless of success or failure
function demoFinally() {
    clearConsoleOutput('promise-chains');
    addConsoleMessage('promise-chains', '=== Using .finally() for Cleanup ===', 'info');

    // Simulate a database operation
    simulateAPICall(1500)
        .then((response) => {
            addConsoleMessage('promise-chains', `✅ API call succeeded`, 'success');
            return response.data;
        })
        .catch((error) => {
            addConsoleMessage('promise-chains', `❌ API call failed: ${error.message}`, 'error');
        })
        .finally(() => {
            // This ALWAYS runs, whether promise resolved or rejected
            addConsoleMessage('promise-chains', '🔚 Finally: Cleanup operations complete', 'info');
            addConsoleMessage('promise-chains', 'Close connections, hide loading spinners, etc.', 'log');
        });

    updateStatus('⏳ Running promise with finally...');
}

/**
 * ========================================================================
 * PART 4: SIMULATED API CALLS
 * ========================================================================
 *
 * These demos show how promises are used in real-world scenarios,
 * like fetching data from APIs.
 */

// DEMO 9: Simple API Call
function demoAPICall() {
    clearConsoleOutput('api-simulation');
    addConsoleMessage('api-simulation', '=== Simulating API Call ===', 'info');
    addConsoleMessage('api-simulation', 'Fetching user data from server...', 'log');

    // Simulate an API call
    simulateAPICall(2000)
        .then((response) => {
            addConsoleMessage('api-simulation', `Response Status: ${response.status}`, 'success');
            addConsoleMessage('api-simulation', `User: ${response.data.name}`, 'success');
            addConsoleMessage('api-simulation', `Email: ${response.data.email}`, 'success');
        });

    updateStatus('📡 API call in progress... (2 seconds)');
}

// DEMO 10: API Call with Error Handling
function demoAPIWithError() {
    clearConsoleOutput('api-simulation');
    addConsoleMessage('api-simulation', '=== API Call with Error Handling ===', 'info');
    addConsoleMessage('api-simulation', 'Attempting API call that will fail...', 'log');

    simulateAPICallWithError(2000, true)
        .then((response) => {
            addConsoleMessage('api-simulation', 'API call succeeded', 'success');
        })
        .catch((error) => {
            addConsoleMessage('api-simulation', `Error occurred: ${error.message}`, 'error');
            addConsoleMessage('api-simulation', 'Error was caught and handled gracefully', 'success');
        });

    updateStatus('❌ API call will fail, but error will be handled');
}

// DEMO 11: Fetch User Data
// Shows chaining API calls together
function demoFetchUser() {
    clearConsoleOutput('api-simulation');
    addConsoleMessage('api-simulation', '=== Fetching and Processing User Data ===', 'info');
    addConsoleMessage('api-simulation', 'Step 1: Fetch user data...', 'log');

    fetchUserData(1)
        .then((user) => {
            addConsoleMessage('api-simulation', `✓ User fetched: ${user.name}`, 'success');
            addConsoleMessage('api-simulation', `Step 2: Processing user data...`, 'log');
            return processUserData(user);
        })
        .then((processedUser) => {
            addConsoleMessage('api-simulation', `✓ User processed`, 'success');
            addConsoleMessage('api-simulation', `Step 3: Saving user data...`, 'log');
            return saveUserData(processedUser);
        })
        .then((savedUser) => {
            addConsoleMessage('api-simulation', `✓ User saved successfully!`, 'success');
            showStatusDisplay('api', `
                <div class="status-item">
                    <span class="status-label">Name:</span>
                    <span class="status-value">${savedUser.name}</span>
                </div>
                <div class="status-item">
                    <span class="status-label">Email:</span>
                    <span class="status-value">${savedUser.email}</span>
                </div>
                <div class="status-item">
                    <span class="status-label">Status:</span>
                    <span class="status-value">✓ Saved</span>
                </div>
            `);
        });

    updateStatus('⏳ Fetching, processing, and saving user...');
}

/**
 * ========================================================================
 * PART 5: ASYNC/AWAIT DEMONSTRATIONS
 * ========================================================================
 *
 * async/await is syntactic sugar over promises. It makes asynchronous code
 * look more like synchronous code, which is easier to understand.
 *
 * Key points:
 * - async function always returns a promise
 * - await pauses execution of the async function until the promise settles
 * - await can only be used inside async functions
 * - try/catch handles both errors and rejected promises
 */

// DEMO 12: Simple Async/Await
async function demoSimpleAsync() {
    clearConsoleOutput('async-await');
    addConsoleMessage('async-await', '=== Simple Async/Await ===', 'info');
    addConsoleMessage('async-await', 'Async function declared', 'log');

    try {
        addConsoleMessage('async-await', 'Before await...', 'log');

        // await pauses execution here until simulateAPICall resolves
        const response = await simulateAPICall(1500);

        addConsoleMessage('async-await', 'After await - response received!', 'success');
        addConsoleMessage('async-await', `User: ${response.data.name}`, 'success');
    } catch (error) {
        addConsoleMessage('async-await', `Error: ${error.message}`, 'error');
    }

    updateStatus('⏳ Running async function...');
}

// DEMO 13: Async/Await with Try/Catch
async function demoAsyncTryCatch() {
    clearConsoleOutput('async-await');
    addConsoleMessage('async-await', '=== Async/Await with Try/Catch ===', 'info');
    addConsoleMessage('async-await', 'Starting risky operation...', 'log');

    try {
        addConsoleMessage('async-await', 'In try block, awaiting API call...', 'log');

        // This will fail after 1.5 seconds
        const response = await simulateAPICallWithError(1500, true);

        addConsoleMessage('async-await', 'This line never runs', 'log');
    } catch (error) {
        addConsoleMessage('async-await', `✓ Caught in catch block: ${error.message}`, 'error');
        addConsoleMessage('async-await', 'Error was handled gracefully', 'success');
    }

    updateStatus('⏳ Running async with error handling...');
}

// DEMO 14: Multiple Awaits (Sequential)
// This shows how multiple awaits execute one after another
async function demoMultipleAwaits() {
    clearConsoleOutput('async-await');
    addConsoleMessage('async-await', '=== Multiple Awaits (Sequential) ===', 'info');
    addConsoleMessage('async-await', 'Starting sequential operations...', 'log');

    try {
        addConsoleMessage('async-await', 'Step 1: Fetching user...', 'log');
        const user = await fetchUserData(1);
        addConsoleMessage('async-await', `✓ User fetched: ${user.name} (took ~1.5s)`, 'success');

        addConsoleMessage('async-await', 'Step 2: Processing user...', 'log');
        const processed = await processUserData(user);
        addConsoleMessage('async-await', `✓ User processed (took ~1s)`, 'success');

        addConsoleMessage('async-await', 'Step 3: Saving user...', 'log');
        const saved = await saveUserData(processed);
        addConsoleMessage('async-await', `✓ User saved (took ~0.8s)`, 'success');

        addConsoleMessage('async-await', `Total time: ~3.3 seconds (all steps ran sequentially)`, 'info');

        showStatusDisplay('async', `
            <div class="status-item">
                <span class="status-label">User:</span>
                <span class="status-value">${saved.name}</span>
            </div>
            <div class="status-item">
                <span class="status-label">Status:</span>
                <span class="status-value">✓ Complete</span>
            </div>
        `);
    } catch (error) {
        addConsoleMessage('async-await', `Error: ${error.message}`, 'error');
    }

    updateStatus('⏳ Running sequential async operations...');
}

/**
 * ========================================================================
 * PART 6: EXECUTION ORDER & EVENT LOOP
 * ========================================================================
 *
 * This is CRITICAL to understanding JavaScript!
 *
 * The Event Loop determines when code runs:
 * 1. Synchronous code runs first (Call Stack)
 * 2. Promises use the Microtask Queue (runs before setTimeout)
 * 3. setTimeout uses the Macrotask Queue (runs last)
 *
 * This is why promises run before setTimeout, even if setTimeout
 * is called first and promises resolve later!
 */

// DEMO 15: Execution Order
function demoExecutionOrder() {
    clearConsoleOutput('execution-order');
    addConsoleMessage('execution-order', '=== Understanding Execution Order ===', 'info');
    addConsoleMessage('execution-order', '1️⃣ SYNCHRONOUS CODE RUNS FIRST', 'log');

    // Synchronous code
    addConsoleMessage('execution-order', 'console.log("Start")', 'log');

    // Promise - uses microtask queue
    Promise.resolve()
        .then(() => {
            addConsoleMessage('execution-order', '2️⃣ PROMISES NEXT (Microtask Queue)', 'success');
            addConsoleMessage('execution-order', 'Promise.then() callback', 'success');
        });

    // setTimeout - uses macrotask queue
    setTimeout(() => {
        addConsoleMessage('execution-order', '3️⃣ SETTIMEOUT LAST (Macrotask Queue)', 'warning');
        addConsoleMessage('execution-order', 'setTimeout() callback', 'warning');
    }, 0);

    addConsoleMessage('execution-order', 'console.log("End")', 'log');
    addConsoleMessage('execution-order', 'Synchronous code complete!', 'log');

    updateStatus('📊 See execution order in console');
}

// DEMO 16: Event Loop Detail
function demoEventLoop() {
    clearConsoleOutput('execution-order');
    addConsoleMessage('execution-order', '=== The Event Loop ===', 'info');
    addConsoleMessage('execution-order', '', 'log');
    addConsoleMessage('execution-order', 'Call Stack (Synchronous):  [console.log]', 'log');
    addConsoleMessage('execution-order', 'Microtask Queue (Promises): [.then, .catch]', 'success');
    addConsoleMessage('execution-order', 'Macrotask Queue (setTimeout): [setTimeout, setInterval]', 'warning');
    addConsoleMessage('execution-order', '', 'log');
    addConsoleMessage('execution-order', 'Execution Order:', 'info');
    addConsoleMessage('execution-order', '1. Run all synchronous code', 'log');
    addConsoleMessage('execution-order', '2. Run all microtasks (promises)', 'success');
    addConsoleMessage('execution-order', '3. Run ONE macrotask (setTimeout)', 'warning');
    addConsoleMessage('execution-order', '4. Check for more microtasks (from macrotask callbacks)', 'success');
    addConsoleMessage('execution-order', '5. Repeat steps 3-4', 'warning');

    updateStatus('🔄 Event loop runs continuously');
}

// DEMO 17: Microtask vs Macrotask
function demoMicrotaskMacrotask() {
    clearConsoleOutput('execution-order');
    addConsoleMessage('execution-order', '=== Microtask vs Macrotask Queue ===', 'info');
    addConsoleMessage('execution-order', 'Starting demonstration...', 'log');

    // Synchronous
    addConsoleMessage('execution-order', '[SYNC] 1: Synchronous code', 'log');

    // Macrotask (setTimeout)
    setTimeout(() => {
        addConsoleMessage('execution-order', '[MACRO] 4: First setTimeout', 'warning');

        // Microtask created from macrotask
        Promise.resolve().then(() => {
            addConsoleMessage('execution-order', '[MICRO] 5: Promise from inside setTimeout', 'success');
        });
    }, 0);

    // Microtask (promise)
    Promise.resolve()
        .then(() => {
            addConsoleMessage('execution-order', '[MICRO] 2: First Promise', 'success');
        })
        .then(() => {
            addConsoleMessage('execution-order', '[MICRO] 3: Chained Promise', 'success');
        });

    // More synchronous
    addConsoleMessage('execution-order', '[SYNC] End of script', 'log');

    updateStatus('📊 Check queue order in console');
}

/**
 * ========================================================================
 * PART 7: PARALLEL OPERATIONS
 * ========================================================================
 *
 * Promise.all() - Wait for all promises to resolve/reject
 * Promise.race() - Wait for first promise to settle
 * Promise.allSettled() - Get all results regardless of rejection
 */

// DEMO 18: Promise.all()
function demoPromiseAll() {
    clearConsoleOutput('parallel-operations');
    addConsoleMessage('parallel-operations', '=== Promise.all() ===', 'info');
    addConsoleMessage('parallel-operations', 'Starting 3 parallel operations...', 'log');

    updateProgressBars();

    const start = Date.now();

    // Create three promises that complete at different times
    const promise1 = new Promise((resolve) => {
        setTimeout(() => {
            updateProgressBar(0, 100);
            addConsoleMessage('parallel-operations', '✓ Operation 1 complete (1s)', 'success');
            resolve('Result 1');
        }, 1000);
    });

    const promise2 = new Promise((resolve) => {
        setTimeout(() => {
            updateProgressBar(1, 100);
            addConsoleMessage('parallel-operations', '✓ Operation 2 complete (1.5s)', 'success');
            resolve('Result 2');
        }, 1500);
    });

    const promise3 = new Promise((resolve) => {
        setTimeout(() => {
            updateProgressBar(2, 100);
            addConsoleMessage('parallel-operations', '✓ Operation 3 complete (2s)', 'success');
            resolve('Result 3');
        }, 2000);
    });

    // Promise.all waits for ALL to complete
    Promise.all([promise1, promise2, promise3])
        .then((results) => {
            const elapsed = Date.now() - start;
            addConsoleMessage('parallel-operations', `✓ All operations complete in ${elapsed}ms`, 'success');
            addConsoleMessage('parallel-operations', 'Results: [' + results.join(', ') + ']', 'success');
            addConsoleMessage('parallel-operations', 'Total time = slowest operation (2s), not sum of all', 'info');
        });

    updateStatus('🚀 Running 3 parallel operations with Promise.all()');
}

// DEMO 19: Promise.all() with Error
function demoPromiseAllError() {
    clearConsoleOutput('parallel-operations');
    addConsoleMessage('parallel-operations', '=== Promise.all() with Error ===', 'info');
    addConsoleMessage('parallel-operations', 'Starting operations (one will fail)...', 'log');

    const promise1 = new Promise((resolve) => {
        setTimeout(() => {
            addConsoleMessage('parallel-operations', '✓ Operation 1 complete', 'success');
            resolve('Result 1');
        }, 1000);
    });

    const promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            addConsoleMessage('parallel-operations', '❌ Operation 2 failed!', 'error');
            reject(new Error('Operation 2 failed'));
        }, 1500);
    });

    const promise3 = new Promise((resolve) => {
        setTimeout(() => {
            addConsoleMessage('parallel-operations', '✓ Operation 3 complete', 'success');
            resolve('Result 3');
        }, 2000);
    });

    // Promise.all rejects if ANY promise rejects
    Promise.all([promise1, promise2, promise3])
        .catch((error) => {
            addConsoleMessage('parallel-operations', `✓ Error caught: ${error.message}`, 'error');
            addConsoleMessage('parallel-operations', 'Promise.all rejects if ANY promise rejects', 'error');
        });

    updateStatus('❌ One operation will fail, rejecting Promise.all()');
}

// DEMO 20: Promise.race()
function demoPromiseRace() {
    clearConsoleOutput('parallel-operations');
    addConsoleMessage('parallel-operations', '=== Promise.race() ===', 'info');
    addConsoleMessage('parallel-operations', 'Starting 3 operations, race for first to finish...', 'log');

    const promise1 = new Promise((resolve) => {
        setTimeout(() => {
            addConsoleMessage('parallel-operations', 'Operation 1 would complete here (1.5s)', 'log');
            resolve('Result 1');
        }, 1500);
    });

    const promise2 = new Promise((resolve) => {
        setTimeout(() => {
            addConsoleMessage('parallel-operations', '✓ Operation 2 wins the race! (1s)', 'success');
            resolve('Result 2');
        }, 1000);
    });

    const promise3 = new Promise((resolve) => {
        setTimeout(() => {
            addConsoleMessage('parallel-operations', 'Operation 3 would complete here (2s)', 'log');
            resolve('Result 3');
        }, 2000);
    });

    // Promise.race settles as soon as ANY promise settles
    Promise.race([promise1, promise2, promise3])
        .then((result) => {
            addConsoleMessage('parallel-operations', `Race winner: ${result}`, 'success');
            addConsoleMessage('parallel-operations', 'The slowest operations still run but result is ignored', 'info');
        });

    updateStatus('🏁 Running race between 3 promises');
}

// DEMO 21: Promise.allSettled()
function demoPromiseAllSettled() {
    clearConsoleOutput('parallel-operations');
    addConsoleMessage('parallel-operations', '=== Promise.allSettled() ===', 'info');
    addConsoleMessage('parallel-operations', 'Starting operations with mix of success/failure...', 'log');

    const promise1 = Promise.resolve('Success 1');

    const promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            reject(new Error('Failed 2'));
        }, 500);
    });

    const promise3 = Promise.resolve('Success 3');

    // Promise.allSettled waits for ALL, returns both successes and failures
    Promise.allSettled([promise1, promise2, promise3])
        .then((results) => {
            addConsoleMessage('parallel-operations', '✓ All operations settled', 'success');

            results.forEach((result, index) => {
                if (result.status === 'fulfilled') {
                    addConsoleMessage('parallel-operations', `  [${index}] ✓ ${result.value}`, 'success');
                } else {
                    addConsoleMessage('parallel-operations', `  [${index}] ❌ ${result.reason.message}`, 'error');
                }
            });

            addConsoleMessage('parallel-operations', 'allSettled never rejects - you get all results', 'info');
        });

    updateStatus('📊 Promise.allSettled() handles mixed scenarios');
}

// Helper functions for progress bars
function updateProgressBars() {
    const barsContainer = document.getElementById('progress-bars');
    barsContainer.innerHTML = `
        ${createProgressBar('Operation 1 (1s)', 0)}
        ${createProgressBar('Operation 2 (1.5s)', 0)}
        ${createProgressBar('Operation 3 (2s)', 0)}
    `;
}

function updateProgressBar(index, percentage) {
    const bars = document.querySelectorAll('.progress-fill');
    if (bars[index]) {
        bars[index].style.width = percentage + '%';
        bars[index].textContent = percentage + '%';
    }
}

/**
 * ========================================================================
 * PART 8: ERROR HANDLING DEMONSTRATIONS
 * ========================================================================
 *
 * Two main approaches to error handling:
 * 1. .catch() with promise chains
 * 2. try/catch with async/await
 */

// DEMO 22: Promise .catch()
function demoPromiseCatch() {
    clearConsoleOutput('error-handling');
    addConsoleMessage('error-handling', '=== Promise .catch() Handler ===', 'info');

    // Create a promise that rejects
    Promise.reject(new Error('Network error occurred'))
        .catch((error) => {
            addConsoleMessage('error-handling', `✓ Error caught: ${error.message}`, 'error');
            addConsoleMessage('error-handling', 'Error was handled, program continues', 'success');
        });

    updateStatus('❌ Error will be caught with .catch()');
}

// DEMO 23: Async/Await Try/Catch
async function demoAsyncTryCatchError() {
    clearConsoleOutput('error-handling');
    addConsoleMessage('error-handling', '=== Async/Await Try/Catch ===', 'info');

    try {
        addConsoleMessage('error-handling', 'Attempting risky async operation...', 'log');

        // Simulate an error
        await new Promise((resolve, reject) => {
            setTimeout(() => {
                reject(new Error('Database connection failed'));
            }, 1000);
        });

    } catch (error) {
        addConsoleMessage('error-handling', `✓ Error caught: ${error.message}`, 'error');
        addConsoleMessage('error-handling', 'Program continues after catch block', 'success');
    }

    updateStatus('⏳ Running async operation with error handling...');
}

// DEMO 24: Error Propagation
function demoErrorPropagation() {
    clearConsoleOutput('error-handling');
    addConsoleMessage('error-handling', '=== Error Propagation in Chains ===', 'info');

    Promise.resolve()
        .then(() => {
            addConsoleMessage('error-handling', 'Step 1: Processing...', 'log');
            return 'value';
        })
        .then((value) => {
            addConsoleMessage('error-handling', 'Step 2: Processing...', 'log');
            throw new Error('Error in step 2!');
        })
        .then((value) => {
            // This is skipped
            addConsoleMessage('error-handling', 'Step 3: Skipped!', 'log');
        })
        .then((value) => {
            // This is also skipped
            addConsoleMessage('error-handling', 'Step 4: Skipped!', 'log');
        })
        .catch((error) => {
            // Catches error from any previous step
            addConsoleMessage('error-handling', `✓ Caught error from step 2: ${error.message}`, 'error');
            addConsoleMessage('error-handling', 'Skipped steps 3 and 4', 'info');
        });

    updateStatus('🔄 Error propagates to first .catch()');
}

/**
 * ========================================================================
 * PART 9: EVENT LISTENERS AND INITIALIZATION
 * ========================================================================
 *
 * Wire up all the buttons to the demo functions
 */

// Tab navigation
document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        // Remove active class from all tabs
        document.querySelectorAll('.nav-tab').forEach(t => t.classList.remove('active'));
        // Remove active class from all sections
        document.querySelectorAll('.lesson-section').forEach(s => s.classList.remove('active'));

        // Add active class to clicked tab
        this.classList.add('active');
        // Add active class to corresponding section
        const sectionId = this.dataset.section;
        document.getElementById(sectionId).classList.add('active');
    });
});

// Section 1: Promises Introduction
document.getElementById('btn-simple-promise')?.addEventListener('click', demoSimplePromise);
document.getElementById('btn-promise-states')?.addEventListener('click', demoPromiseStates);

// Section 2: Promise States
document.getElementById('btn-pending-promise')?.addEventListener('click', demoPendingPromise);
document.getElementById('btn-fulfilled-promise')?.addEventListener('click', demoFulfilledPromise);
document.getElementById('btn-rejected-promise')?.addEventListener('click', demoRejectedPromise);

// Section 3: Promise Chains
document.getElementById('btn-simple-chain')?.addEventListener('click', demoSimpleChain);
document.getElementById('btn-error-chain')?.addEventListener('click', demoErrorChain);
document.getElementById('btn-finally-demo')?.addEventListener('click', demoFinally);

// Section 4: API Simulation
document.getElementById('btn-api-call')?.addEventListener('click', demoAPICall);
document.getElementById('btn-api-with-error')?.addEventListener('click', demoAPIWithError);
document.getElementById('btn-fetch-user')?.addEventListener('click', demoFetchUser);

// Section 5: Async/Await
document.getElementById('btn-simple-async')?.addEventListener('click', demoSimpleAsync);
document.getElementById('btn-async-error-handling')?.addEventListener('click', demoAsyncTryCatch);
document.getElementById('btn-multiple-awaits')?.addEventListener('click', demoMultipleAwaits);

// Section 6: Execution Order
document.getElementById('btn-execution-order')?.addEventListener('click', demoExecutionOrder);
document.getElementById('btn-event-loop-demo')?.addEventListener('click', demoEventLoop);
document.getElementById('btn-microtask-macrotask')?.addEventListener('click', demoMicrotaskMacrotask);

// Section 7: Parallel Operations
document.getElementById('btn-promise-all')?.addEventListener('click', demoPromiseAll);
document.getElementById('btn-promise-all-error')?.addEventListener('click', demoPromiseAllError);
document.getElementById('btn-promise-race')?.addEventListener('click', demoPromiseRace);
document.getElementById('btn-promise-allsettled')?.addEventListener('click', demoPromiseAllSettled);

// Section 8: Error Handling
document.getElementById('btn-promise-catch')?.addEventListener('click', demoPromiseCatch);
document.getElementById('btn-async-try-catch')?.addEventListener('click', demoAsyncTryCatchError);
document.getElementById('btn-error-chain-demo')?.addEventListener('click', demoErrorPropagation);

// Clear output buttons
document.getElementById('btn-clear-output')?.addEventListener('click', () => {
    clearConsoleOutput('promises-intro');
    updateStatus('✓ Output cleared');
});

// Close floating panel
document.getElementById('btn-close-status')?.addEventListener('click', function() {
    const panel = document.getElementById('floating-status');
    panel.style.display = 'none';
});

// Initialize
console.log('Lesson 10: Promises & Async/Await loaded successfully!');
console.log('Click buttons above to run demonstrations');
updateStatus('Ready to learn! Choose a section and click buttons to run demos.');
