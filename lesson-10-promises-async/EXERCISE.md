# EXERCISE.md - Promises & Async/Await Exercises

## Complete Exercise Set with Solutions

This document contains 5 exercises progressing from easy to hard. Each exercise has:
1. Problem description
2. Requirements
3. Hints
4. Complete solution with explanation

**Important**: Try to solve each exercise yourself before looking at the solution!

---

## Exercise 1: Create and Use a Simple Promise (Easy)

### Problem

Create a promise that simulates fetching user data. The promise should:
1. Accept a user ID as input
2. Simulate a 1-second delay
3. Resolve with user data containing: id, name, email
4. Use .then() to log the resolved value

### Starting Code

```javascript
function exercise1() {
    // Create a promise that simulates fetching user data
    // Hint: Use setTimeout for the delay

    // Use .then() to log the result
}

exercise1();
```

### Requirements

- Promise takes user ID and returns user data after 1 second
- Console should show the user data
- Use .then() (not async/await)

### Hints

1. New promises start with `new Promise((resolve, reject) => {...})`
2. Use `setTimeout()` for the 1-second delay
3. Call `resolve()` with the user data object
4. Use `.then()` to access the resolved value

### Solution

```javascript
function exercise1() {
    // Create a function that returns a promise
    function fetchUser(userId) {
        return new Promise((resolve, reject) => {
            // Simulate a 1-second network delay
            setTimeout(() => {
                // Create fake user data
                const user = {
                    id: userId,
                    name: 'John Doe',
                    email: `user${userId}@example.com`
                };

                // Resolve the promise with the user data
                resolve(user);
            }, 1000);
        });
    }

    // Use the promise with .then()
    fetchUser(1)
        .then((user) => {
            console.log('User fetched:', user);
            console.log('  ID:', user.id);
            console.log('  Name:', user.name);
            console.log('  Email:', user.email);
        });
}

exercise1();

// Output (after 1 second):
// User fetched: { id: 1, name: 'John Doe', email: 'user1@example.com' }
//   ID: 1
//   Name: John Doe
//   Email: user1@example.com
```

### Explanation

1. **Promise Creation**: We pass an executor function to `new Promise()`
2. **Executor Function**: Takes `resolve` and `reject` parameters
3. **setTimeout**: Simulates a 1-second delay
4. **resolve()**: Fulfills the promise with the user data
5. **.then()**: Handles the promise when it resolves

### Key Learning Points

- Promises wrap asynchronous operations
- The executor function runs immediately
- The .then() callback runs when the promise resolves
- The resolved value is passed to .then()

---

## Exercise 2: Chain Promises with .then() (Easy)

### Problem

Chain multiple promise operations:
1. Fetch user data
2. Use the user ID to fetch their posts
3. Log both user and posts

Each operation should have a 1-second delay to simulate API calls.

### Starting Code

```javascript
function exercise2() {
    // Create fetchUser() that returns a promise
    // Create fetchPosts() that takes userId and returns a promise
    // Chain them together with .then()
}

exercise2();
```

### Requirements

- fetchUser() returns a promise that resolves with user data
- fetchPosts() returns a promise that takes userId and resolves with posts array
- Chain with .then() and return promises
- Log user and posts at the end

### Hints

1. Each function should return a promise
2. Remember to `return` the next promise from .then() to continue the chain
3. Use `.then()` not async/await for this exercise

### Solution

```javascript
function exercise2() {
    // Function 1: Fetch user
    function fetchUser(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    id: userId,
                    name: 'John Doe'
                });
            }, 1000);
        });
    }

    // Function 2: Fetch posts for a user
    function fetchPosts(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: 1, title: 'Post 1', userId },
                    { id: 2, title: 'Post 2', userId }
                ]);
            }, 1000);
        });
    }

    // Chain the promises
    fetchUser(1)
        .then((user) => {
            console.log('Step 1 - Fetched user:', user.name);

            // IMPORTANT: Return the next promise to continue the chain
            return fetchPosts(user.id);
        })
        .then((posts) => {
            console.log('Step 2 - Fetched posts:', posts.length, 'posts');
            posts.forEach(post => {
                console.log('  -', post.title);
            });
        });
}

exercise2();

// Output (after 2 seconds):
// Step 1 - Fetched user: John Doe
// Step 2 - Fetched posts: 2 posts
//   - Post 1
//   - Post 2
```

### Explanation

1. **fetchUser()**: Returns a resolved promise after 1 second
2. **First .then()**: Receives the user, logs it, then returns fetchPosts()
3. **Second .then()**: Receives the posts, logs them
4. **Chaining**: Each .then() must return a promise (or value) for the next .then() to receive it

### Key Learning Points

- Promises chain through .then()
- Each .then() receives the value from the previous promise
- Must `return` from .then() to pass data to the next step
- Without return, the next .then() receives undefined

---

## Exercise 3: Use Async/Await with Try/Catch (Medium)

### Problem

Rewrite Exercise 2 using async/await:
1. Create an async function
2. Fetch user data with `await`
3. Fetch posts with `await`
4. Handle errors with try/catch

### Starting Code

```javascript
async function exercise3() {
    // Convert the previous exercise to async/await
    // Use try/catch for error handling
    // Make it fetch both user and posts
}

exercise3();
```

### Requirements

- Use `async` function declaration
- Use `await` for each promise
- Include try/catch block
- Handle and log any errors

### Hints

1. `async` functions always return a promise
2. `await` pauses execution until the promise settles
3. `try` block contains the code that might error
4. `catch` block handles any errors
5. You can reuse fetchUser() and fetchPosts() from Exercise 2

### Solution

```javascript
async function exercise3() {
    // Helper functions (same as before)
    function fetchUser(userId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                // Occasionally fail for demo purposes
                if (Math.random() > 0.8) {
                    reject(new Error('Failed to fetch user'));
                } else {
                    resolve({
                        id: userId,
                        name: 'John Doe'
                    });
                }
            }, 1000);
        });
    }

    function fetchPosts(userId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                resolve([
                    { id: 1, title: 'Post 1', userId },
                    { id: 2, title: 'Post 2', userId }
                ]);
            }, 1000);
        });
    }

    try {
        console.log('Starting fetch...');

        // Await the user fetch
        const user = await fetchUser(1);
        console.log('Fetched user:', user.name);

        // Await the posts fetch
        const posts = await fetchPosts(user.id);
        console.log('Fetched posts:', posts.length, 'posts');

        posts.forEach(post => {
            console.log('  -', post.title);
        });

        console.log('✓ All data fetched successfully');

    } catch (error) {
        console.error('❌ Error occurred:', error.message);
    } finally {
        console.log('Done with async/await operation');
    }
}

exercise3();

// Output (on success):
// Starting fetch...
// Fetched user: John Doe
// Fetched posts: 2 posts
//   - Post 1
//   - Post 2
// ✓ All data fetched successfully
// Done with async/await operation

// Output (on error):
// Starting fetch...
// ❌ Error occurred: Failed to fetch user
// Done with async/await operation
```

### Explanation

1. **async function**: Declares an asynchronous function that returns a promise
2. **await**: Pauses execution of the async function until the promise settles
3. **try block**: Contains code that might throw an error
4. **catch block**: Runs if an error occurs in the try block
5. **finally block**: Runs regardless of success or failure

### Key Learning Points

- async/await is cleaner than .then() chains
- `await` looks like synchronous code but runs asynchronously
- try/catch is more readable than .catch() for error handling
- `await` can only be used inside `async` functions

---

## Exercise 4: Parallel Operations with Promise.all() (Medium-Hard)

### Problem

Fetch data for a user in parallel:
1. Fetch user info
2. Fetch user posts simultaneously
3. Fetch user recommendations simultaneously
4. Wait for all three to complete
5. Log the combined result

Use async/await with Promise.all().

### Starting Code

```javascript
async function exercise4() {
    // Fetch multiple pieces of data in parallel
    // User info takes 1 second
    // Posts take 1.5 seconds
    // Recommendations take 1 second
    // Use Promise.all to wait for all three
}

exercise4();
```

### Requirements

- Create three fetch functions: fetchUser, fetchPosts, fetchRecommendations
- Use `Promise.all()` to run them in parallel
- Use async/await
- Compare sequential vs parallel timing

### Hints

1. Promise.all() takes an array of promises
2. All promises start at the same time (not sequential)
3. The .then() or await runs when ALL are complete
4. Use `Date.now()` to measure execution time

### Solution

```javascript
async function exercise4() {
    // Helper functions
    function fetchUser(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    id: userId,
                    name: 'John Doe',
                    email: 'john@example.com'
                });
            }, 1000);
        });
    }

    function fetchPosts(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: 1, title: 'Post 1' },
                    { id: 2, title: 'Post 2' },
                    { id: 3, title: 'Post 3' }
                ]);
            }, 1500);  // Takes longer
        });
    }

    function fetchRecommendations(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    'Recommended User 1',
                    'Recommended User 2',
                    'Recommended User 3'
                ]);
            }, 1000);
        });
    }

    try {
        console.log('PARALLEL OPERATIONS');
        console.log('==================');
        console.log('Starting 3 fetches...');

        const startTime = Date.now();

        // Run all three fetches in parallel
        const [user, posts, recommendations] = await Promise.all([
            fetchUser(1),
            fetchPosts(1),
            fetchRecommendations(1)
        ]);

        const elapsed = Date.now() - startTime;

        console.log('\n✓ All fetches complete!\n');
        console.log('User:', user.name);
        console.log('Posts:', posts.length, 'total');
        console.log('Recommendations:', recommendations.length, 'total');
        console.log('\nTotal time: ~' + elapsed + 'ms');
        console.log('(Should be ~1500ms, not 3500ms like sequential would be)');

    } catch (error) {
        console.error('Error:', error.message);
    }

    // Now show the difference - sequential
    console.log('\n---\nSEQUENTIAL OPERATIONS (slower)\n==================');
    console.log('Starting sequential fetches...');

    const seqStart = Date.now();

    const user = await fetchUser(1);
    const posts = await fetchPosts(1);
    const recommendations = await fetchRecommendations(1);

    const seqElapsed = Date.now() - seqStart;

    console.log('Total time: ~' + seqElapsed + 'ms');
    console.log('(~3500ms because each waits for the previous)');
}

exercise4();

// Output:
// PARALLEL OPERATIONS
// ==================
// Starting 3 fetches...
//
// ✓ All fetches complete!
//
// User: John Doe
// Posts: 3 total
// Recommendations: 3 total
//
// Total time: ~1500ms
// (Should be ~1500ms, not 3500ms like sequential would be)
//
// ---
// SEQUENTIAL OPERATIONS (slower)
// ==================
// Starting sequential fetches...
// Total time: ~3500ms
// (~3500ms because each waits for the previous)
```

### Explanation

1. **Promise.all()**: Starts all promises immediately, doesn't wait for each one
2. **Destructuring**: `[user, posts, recommendations]` gets results in order
3. **Performance**: ~1500ms for parallel (slowest operation) vs ~3500ms for sequential (sum of all)

### Key Learning Points

- Promise.all() is much faster for independent operations
- All promises start at the same time
- Results arrive in the array in the same order as input
- If ANY promise in Promise.all() rejects, the whole Promise.all() rejects

---

## Exercise 5: Complex Real-World Scenario (Hard)

### Problem

Create a realistic user profile loading scenario:
1. Fetch user information
2. Fetch user's posts and comments in parallel
3. For each post, fetch comments (sequential, one by one)
4. Handle various error scenarios
5. Show progress updates
6. Return complete profile object

This combines:
- Sequential operations (fetch user first)
- Parallel operations (fetch posts and comments together)
- Error handling
- Complex data transformation

### Starting Code

```javascript
async function exercise5() {
    // Create a realistic multi-step async operation
    // User profile loading with posts and comments
    // Handle errors gracefully
}

exercise5().then(profile => {
    console.log('Profile loaded:', profile);
}).catch(error => {
    console.error('Failed to load profile:', error);
});
```

### Requirements

- Load user data first
- Load posts and top-level comments in parallel
- Load detailed comments for each post sequentially
- Return a complete profile object
- Handle network errors appropriately
- Show progress at each step
- Handle and recover from partial failures

### Hints

1. Use async/await with multiple Promise.all() calls strategically
2. Separate concerns: API calls, error handling, data transformation
3. Use try/catch for error handling
4. Consider what can fail and what can be skipped
5. Return a consistent profile structure

### Solution

```javascript
async function exercise5() {
    // Simulated API functions
    function fetchUserAPI(userId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (userId === 0) {
                    reject(new Error('Invalid user ID'));
                } else {
                    resolve({
                        id: userId,
                        name: 'John Doe',
                        bio: 'Software developer',
                        followers: 1234
                    });
                }
            }, 500);
        });
    }

    function fetchUserPostsAPI(userId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { id: 1, title: 'First Post', userId },
                    { id: 2, title: 'Second Post', userId },
                    { id: 3, title: 'Third Post', userId }
                ]);
            }, 800);
        });
    }

    function fetchTopComments(postId) {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    count: Math.floor(Math.random() * 10) + 1,
                    preview: `Comments on Post ${postId}`
                });
            }, 300);
        });
    }

    function fetchPostComments(postId) {
        return new Promise((resolve, reject) => {
            setTimeout(() => {
                if (Math.random() > 0.95) {
                    reject(new Error(`Failed to load comments for post ${postId}`));
                } else {
                    resolve([
                        { id: 1, text: `Comment 1 on Post ${postId}` },
                        { id: 2, text: `Comment 2 on Post ${postId}` }
                    ]);
                }
            }, 600);
        });
    }

    try {
        console.log('Starting profile load...\n');

        // Step 1: Load user info (must happen first)
        console.log('[1/4] Fetching user information...');
        const startTime = Date.now();
        const user = await fetchUserAPI(1);
        console.log('✓ User loaded:', user.name);

        // Step 2: Load posts and top comments in parallel
        console.log('[2/4] Fetching posts and comments...');
        const [posts, topComments] = await Promise.all([
            fetchUserPostsAPI(user.id),
            Promise.all([
                fetchTopComments(1),
                fetchTopComments(2),
                fetchTopComments(3)
            ])
        ]);
        console.log(`✓ Loaded ${posts.length} posts`);

        // Step 3: Load detailed comments for each post
        // Note: This is sequential but happens after parallel step above
        console.log('[3/4] Loading post comments...');
        const postsWithComments = await Promise.all(
            posts.map(async (post) => {
                try {
                    const comments = await fetchPostComments(post.id);
                    return {
                        ...post,
                        comments,
                        commentCount: comments.length
                    };
                } catch (error) {
                    console.log(`⚠️  Could not load comments for "${post.title}": ${error.message}`);
                    return {
                        ...post,
                        comments: [],
                        commentCount: 0,
                        error: error.message
                    };
                }
            })
        );
        console.log(`✓ Loaded comments for ${posts.length} posts`);

        // Step 4: Build complete profile
        console.log('[4/4] Assembling profile...');
        const profile = {
            user,
            posts: postsWithComments,
            stats: {
                totalPosts: posts.length,
                totalComments: postsWithComments.reduce(
                    (sum, post) => sum + post.commentCount,
                    0
                )
            },
            loaded: true,
            loadedAt: new Date().toISOString()
        };

        const elapsed = Date.now() - startTime;
        console.log(`\n✓ Profile loaded successfully in ${elapsed}ms!`);
        console.log('\nProfile Summary:');
        console.log('  Name:', profile.user.name);
        console.log('  Posts:', profile.stats.totalPosts);
        console.log('  Total Comments:', profile.stats.totalComments);

        return profile;

    } catch (error) {
        console.error('\n❌ Failed to load profile:', error.message);
        throw error;
    }
}

// Usage
exercise5()
    .then(profile => {
        console.log('\nFinal profile object:');
        console.log(JSON.stringify(profile, null, 2));
    })
    .catch(error => {
        console.error('Profile load failed:', error.message);
    });

// Output example:
// Starting profile load...
//
// [1/4] Fetching user information...
// ✓ User loaded: John Doe
// [2/4] Fetching posts and comments...
// ✓ Loaded 3 posts
// [3/4] Loading post comments...
// ✓ Loaded comments for 3 posts
// [4/4] Assembling profile...
//
// ✓ Profile loaded successfully in 2400ms!
//
// Profile Summary:
//   Name: John Doe
//   Posts: 3
//   Total Comments: 6
//
// Final profile object:
// {
//   "user": {
//     "id": 1,
//     "name": "John Doe",
//     "bio": "Software developer",
//     "followers": 1234
//   },
//   "posts": [ ... ],
//   "stats": {
//     "totalPosts": 3,
//     "totalComments": 6
//   },
//   ...
// }
```

### Explanation

This exercise combines multiple advanced concepts:

1. **Sequential then Parallel**: User must load first, then posts/comments can load together
2. **Error Recovery**: Comments can fail without failing entire load
3. **Promise.all() with map()**: Powerful pattern for processing arrays asynchronously
4. **Data Transformation**: Converting flat API responses into nested structure
5. **Progress Reporting**: Shows which step is running

### Key Learning Points

- Complex async operations need careful planning
- Mix sequential and parallel operations strategically
- Error handling can allow partial success
- Returning structured data makes code more maintainable
- Use map() with async/await for transforming data in parallel

---

## Summary

### What You've Learned

- **Exercise 1**: Basic promise creation and .then()
- **Exercise 2**: Promise chaining and data flow
- **Exercise 3**: Modern async/await syntax with try/catch
- **Exercise 4**: Parallel operations and performance optimization
- **Exercise 5**: Complex real-world scenarios combining all concepts

### Progressive Difficulty

| Exercise | Difficulty | Key Concept |
|----------|-----------|------------|
| 1 | Easy | Promise creation |
| 2 | Easy | Promise chaining |
| 3 | Medium | Async/await basics |
| 4 | Medium-Hard | Parallel operations |
| 5 | Hard | Complex scenarios |

### Next Steps

1. Try each exercise without looking at the solution
2. Run the code and observe the output
3. Modify the code and see what happens
4. Build your own async functions using these patterns
5. Apply these concepts to real-world projects

### Common Patterns Used

- **Simulating APIs**: Use `setTimeout()` instead of real HTTP
- **Error Recovery**: Catch errors in inner try/catch, let parent decide
- **Progress Reporting**: Use console.log at each step
- **Data Structure**: Return objects with consistent shape
- **Type Safety**: Comment parameter and return types (or use TypeScript)

---

## Test Your Understanding

Before moving on, ask yourself:

1. **Can you explain when to use .then() vs async/await?**
2. **Why does Promise.all() make things faster?**
3. **What happens if you forget to return from .then()?**
4. **How does try/catch work with async/await?**
5. **What's the difference between sequential and parallel operations?**

If you can answer all these, you've mastered the material!

---

## Additional Challenge Ideas

Want to practice more? Try these:

1. **Retry Logic**: Implement promise with automatic retry on failure
2. **Timeout**: Add a timeout to any promise
3. **Throttle**: Limit parallel requests to maximum of N at a time
4. **Cache**: Store already-fetched data to avoid re-fetching
5. **Batch**: Combine multiple requests into one

These patterns are used extensively in real applications!

Happy coding! 🚀
