# EXERCISE: Real-Time Notifications System

Welcome! This exercise file contains practical coding challenges to test your understanding of the notification system. Complete them in order, starting with Easy, then Medium, then Hard.

## How to Use This File

1. **Read each exercise** carefully
2. **Find the relevant code** in the application
3. **Make the required changes**
4. **Test your changes** by running the app
5. **Check the hints** if you get stuck
6. **Move to the next exercise** when complete

## Exercise 1: Broadcast Notifications to All Users

**Difficulty**: Easy | **Time**: 10-15 minutes

### Objective

Send a notification that appears to ALL connected users at the same time. Verify that multiple browser tabs all receive the same notification instantly.

### What You'll Learn

- How broadcast notifications work
- Testing with multiple clients
- Verifying real-time delivery

### Steps

1. **Open the application** in two browser tabs:
   - Tab 1: `http://localhost:3000`
   - Tab 2: `http://localhost:3000`
   - Keep both visible side-by-side

2. **Create a broadcast notification**:
   - In Tab 1, scroll to "Notification Control Panel"
   - Enter Title: `Hello World`
   - Enter Message: `This is a broadcast notification`
   - Select Type: `info`
   - Leave "Target User" **empty** (this triggers broadcast)
   - Click "Send Notification"

3. **Verify broadcast**:
   - Bell in Tab 1 should animate
   - Bell in Tab 2 should animate at the same time
   - Both should show the same notification in their dropdowns

4. **Test with more tabs**:
   - Open Tab 3 and Tab 4
   - Send another broadcast
   - ALL tabs should receive it simultaneously

### Expected Results

- ✅ All tabs receive the notification instantly (within 100ms)
- ✅ Unread badge shows on all bells
- ✅ Notification appears in all dropdowns
- ✅ Message content is identical in all tabs

### Verification Checklist

```
□ Opened 2+ tabs
□ Created broadcast notification
□ Saw notification appear in ALL tabs
□ Bell animated in ALL tabs
□ Badge counted unread notifications
□ Notification history shows the same message in all tabs
```

### Hints

**Hint 1**: The bell animation and badge update should happen immediately. If delayed, check that server.js is sending the notification correctly.

**Hint 2**: If notification only appears in one tab, check that the server is looping through all connected clients.

**Hint 3**: Open browser DevTools (F12) and check the Console for any errors.

---

## Exercise 2: Different Notification Types

**Difficulty**: Easy | **Time**: 10-15 minutes

### Objective

Send notifications of different types (info, success, warning, error) and verify that each has the correct color and styling.

### What You'll Learn

- Different notification types and their purposes
- How styling changes based on type
- Real-world use cases for each type

### Steps

1. **Send an Info notification**:
   - Title: `Update Available`
   - Message: `A new update is available. Please refresh to get the latest features.`
   - Type: `ℹ️ Info`
   - Observe the blue color on the left border

2. **Send a Success notification**:
   - Title: `Operation Successful`
   - Message: `Your changes have been saved successfully.`
   - Type: `✓ Success`
   - Observe the green color on the left border

3. **Send a Warning notification**:
   - Title: `Low Disk Space`
   - Message: `You have less than 10% disk space remaining.`
   - Type: `⚠️ Warning`
   - Observe the orange color on the left border

4. **Send an Error notification**:
   - Title: `Connection Failed`
   - Message: `Unable to connect to the database. Please try again.`
   - Type: `✕ Error`
   - Observe the red color on the left border

5. **View all notifications**:
   - Scroll to "Notification History"
   - Click the "Select type" dropdown
   - Try filtering by each type
   - Verify only that type is shown

### Expected Results

- ✅ Each notification has its own color (blue, green, orange, red)
- ✅ Badge on notification shows the type (INFO, SUCCESS, WARNING, ERROR)
- ✅ Filtering by type works correctly
- ✅ Statistics show count for each type

### Verification Checklist

```
□ Sent 4 notifications (one of each type)
□ Info notification is blue
□ Success notification is green
□ Warning notification is orange
□ Error notification is red
□ Filtering by type works
□ Statistics dashboard shows correct counts
```

### Hints

**Hint 1**: The colors are defined in styles.css. Look for `.notification-item.error`, `.notification-item.warning`, etc.

**Hint 2**: The emoji icons are in the HTML. Info is ℹ️, Success is ✓, Warning is ⚠️, Error is ✕.

**Hint 3**: If colors don't show, check that the notification type is being sent correctly from the form.

---

## Exercise 3: Target Specific Users

**Difficulty**: Medium | **Time**: 15-20 minutes

### Objective

Send a notification to only ONE specific user, while leaving other users unaffected. Verify that non-targeted users don't receive it.

### What You'll Learn

- Targeted messaging (one-to-one)
- How to identify users by ID
- Difference between broadcast and targeted

### Steps

1. **Open 3 browser tabs** with the notification app

2. **Copy user IDs**:
   - In Tab 1, find "Your User ID" at the top
   - Click the "Copy" button next to it
   - Do the same for Tab 2 and Tab 3
   - Note: Each tab has a different ID

3. **Send notification to Tab 1 only**:
   - Go to "Notification Control Panel"
   - Title: `Message for You`
   - Message: `This notification is just for Tab 1!`
   - Type: `info`
   - In "Target User", paste the User ID from Tab 1
   - Click "Send Notification"

4. **Verify selective delivery**:
   - **Tab 1**: Bell animates, notification appears ✅
   - **Tab 2**: Nothing happens (no bell animation, no notification)
   - **Tab 3**: Nothing happens

5. **Send to Tab 2**:
   - Title: `Message for Tab 2`
   - Message: `This one is just for the second tab!`
   - Target User: Paste Tab 2's ID
   - Send

6. **Verify again**:
   - **Tab 1**: No new notification
   - **Tab 2**: Bell animates, notification appears ✅
   - **Tab 3**: Still nothing

7. **Test error handling**:
   - Target User: Paste an invalid ID (something that doesn't exist)
   - Send the notification
   - Check server logs - should say "not connected"

### Expected Results

- ✅ Targeted notifications only reach the specified user
- ✅ Other users don't receive the notification
- ✅ Unread badge updates only in the targeted tab
- ✅ Notification history shows in all tabs (but was sent to specific user)
- ✅ Server logs show which user was targeted

### Verification Checklist

```
□ Opened 3 tabs
□ Copied user IDs correctly
□ Sent notification to Tab 1 - only appeared in Tab 1
□ Sent notification to Tab 2 - only appeared in Tab 2
□ Tab 3 never received any targeted notifications
□ Server logs showed correct recipient
□ Tried non-existent user ID - notification queued
```

### Hints

**Hint 1**: User IDs are in the format "user-1708956234567-ab3c4d5e6f"

**Hint 2**: Look at server.js line where it checks `if (targetUserId)` - that's where the code decides between broadcast and targeted.

**Hint 3**: Check the server logs in terminal. It should say "Notification sent to user: user-xxx"

**Hint 4**: If notification appears in all tabs, check that you're not leaving Target User empty.

### Challenge Extension

Try this advanced variation:

**Challenge**: Send a notification with the message "Hey [TARGET_USERNAME], you should check out the new features!" where [TARGET_USERNAME] is replaced with the actual username.

This would require:
- Adding a username field to the user
- Reading the username from connectedClients on the server
- Including it in the notification data

---

## Exercise 4: Notification Persistence and History

**Difficulty**: Hard | **Time**: 20-30 minutes

### Objective

Verify that notification history persists and can be retrieved. Test that loading and filtering of notification history works correctly.

### What You'll Learn

- In-memory notification storage
- Querying and filtering notifications
- Pagination and limits
- Statistics and analytics

### Steps

1. **Send multiple notifications** of different types:
   - Send 10 notifications total
   - Mix of types: 3 info, 3 success, 2 warning, 2 error

2. **Refresh the page**:
   - Close the dropdown
   - Refresh the browser (F5)
   - Check "Notification History" section
   - Question: Does the history still show? (It should!)

3. **Test filtering**:
   - Scroll to "Notification History"
   - Click the dropdown that says "All Types"
   - Select "Error"
   - Verify: Only 2 error notifications show
   - Select "Info"
   - Verify: Only 3 info notifications show
   - Select "All Types"
   - Verify: All 10 show again

4. **Check statistics**:
   - Scroll to "Statistics" section
   - Verify counts match:
     - Total Notifications: 10
     - Info Messages: 3
     - Success Messages: 3
     - Warnings: 2
     - Errors: 2

5. **Test limit behavior**:
   - Open the browser DevTools console
   - Type: `console.log(notifications)`
   - Verify: Array shows your notifications
   - Type: `console.log(unreadCount)`
   - Verify: Shows correct count

6. **Send 50 more notifications**:
   - This is tedious to do manually, so let's do it via code
   - In DevTools Console, paste this:
   ```javascript
   for (let i = 0; i < 50; i++) {
     fetch('/api/notifications', {
       method: 'POST',
       headers: { 'Content-Type': 'application/json' },
       body: JSON.stringify({
         title: `Test ${i}`,
         message: `Auto-generated notification ${i}`,
         type: ['info', 'success', 'warning', 'error'][i % 4]
       })
     });
   }
   ```
   - Wait a few seconds

7. **Check limit enforcement**:
   - Refresh the page
   - Scroll to "Notification History"
   - Should show approximately 50 notifications (the limit)
   - Oldest ones should be deleted
   - Refresh again - count should stay at ~50

### Expected Results

- ✅ Notification history persists after page refresh
- ✅ Filtering by type works correctly
- ✅ Statistics show accurate counts
- ✅ Notification limit (50) is enforced
- ✅ Oldest notifications are deleted when over limit

### Verification Checklist

```
□ Sent 10 notifications (mix of types)
□ Refreshed page - history still shows
□ Filtered by type - only that type shows
□ Statistics match notification counts
□ Sent 50+ auto-generated notifications
□ Limit of 50 is enforced
□ Can filter and search after enforcing limit
```

### Hints

**Hint 1**: The notification history is stored in `notificationManager.notifications` (in-memory array).

**Hint 2**: The limit is defined as `maxNotifications = 50` in NotificationManager constructor.

**Hint 3**: If history disappears after refresh, it means notifications aren't being retrieved from the server correctly. Check the GET /api/notifications endpoint.

**Hint 4**: Statistics are calculated in the updateStatistics() function which fetches from /api/notifications.

### Challenge Extension

**Challenge 1**: Modify NotificationManager to save notifications to LocalStorage instead of just memory. This way, history persists even after server restart.

```javascript
// Save to LocalStorage
localStorage.setItem('notifications', JSON.stringify(this.notifications));

// Load from LocalStorage
constructor() {
  const saved = localStorage.getItem('notifications');
  this.notifications = saved ? JSON.parse(saved) : [];
  this.maxNotifications = 50;
}
```

**Challenge 2**: Implement pagination - load 10 at a time instead of all 50:

```javascript
// API endpoint for pagination
GET /api/notifications?limit=10&offset=0

// Python-style: offset=10 gives you next 10, etc.
```

---

## Bonus: Notification Preferences

**Difficulty**: Hard | **Time**: 30-45 minutes

### Objective

Implement a feature where users can choose which types of notifications they want to receive.

### What You'll Learn

- User preferences storage
- Conditional notification delivery
- Client-side preference filtering

### Implementation

1. **Add preferences to client**:
```javascript
// User preferences
const preferences = {
  info: true,
  success: true,
  warning: true,
  error: true
};

// Update when user toggles
function toggleNotificationType(type) {
  preferences[type] = !preferences[type];
  localStorage.setItem('preferences', JSON.stringify(preferences));
}
```

2. **Filter on client**:
```javascript
function handleNotification(notification) {
  // Check user preference
  if (!preferences[notification.type]) {
    console.log(`Hiding ${notification.type} notification (user disabled)`);
    return;  // Don't show it
  }

  // Show the notification
  addNotificationToDropdown(notification);
}
```

3. **Add UI to settings**:
```html
<div class="preferences-section">
  <h3>Notification Preferences</h3>
  <label>
    <input type="checkbox" id="pref-info" checked> Show Info
  </label>
  <label>
    <input type="checkbox" id="pref-success" checked> Show Success
  </label>
  <label>
    <input type="checkbox" id="pref-warning" checked> Show Warnings
  </label>
  <label>
    <input type="checkbox" id="pref-error" checked> Show Errors
  </label>
</div>
```

4. **Test**:
   - Uncheck "Show Errors"
   - Send an error notification
   - It should NOT show up
   - Other types should still show

---

## Bonus: Notification Sounds

**Difficulty**: Easy | **Time**: 10-15 minutes

### Objective

Play different sounds for different notification types.

### Implementation

```javascript
function playNotificationSound(type) {
  const audioContext = new (window.AudioContext || window.webkitAudioContext)();

  const frequencies = {
    info: 800,      // Medium pitch
    success: 1000,  // Higher pitch
    warning: 600,   // Lower pitch
    error: 400      // Very low pitch
  };

  const oscillator = audioContext.createOscillator();
  const gain = audioContext.createGain();

  oscillator.connect(gain);
  gain.connect(audioContext.destination);

  oscillator.frequency.value = frequencies[type] || 800;

  gain.gain.setValueAtTime(0.3, audioContext.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

  oscillator.start(audioContext.currentTime);
  oscillator.stop(audioContext.currentTime + 0.5);
}

// In handleNotification()
playNotificationSound(notification.type);
```

---

## Bonus: Desktop Notifications

**Difficulty**: Medium | **Time**: 15-20 minutes

### Objective

Show OS-level desktop notifications for critical alerts (errors and warnings).

### Implementation

```javascript
function requestNotificationPermission() {
  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      return;
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission();
    }
  }
}

function showDesktopNotification(notification) {
  if (Notification.permission === 'granted') {
    new Notification(notification.title, {
      body: notification.message,
      icon: '/icon.png',
      tag: notification.id  // Prevent duplicates
    });
  }
}

// In handleNotification()
if (['error', 'warning'].includes(notification.type)) {
  showDesktopNotification(notification);
}
```

---

## Project Summary

**Congratulations!** You've now:

✅ Implemented WebSocket-based real-time notifications
✅ Learned broadcast and targeted messaging
✅ Understood notification types and styling
✅ Managed notification persistence and history
✅ Built a professional notification UI with badges and animations
✅ Handled client-server communication patterns
✅ Implemented filtering and statistics

### Key Skills Developed

1. **WebSocket Programming**: Client and server connections
2. **Real-Time Systems**: Push notifications instead of polling
3. **State Management**: Tracking users, notifications, unread counts
4. **API Design**: REST endpoints for notifications
5. **UI/UX**: Badges, animations, dropdown menus
6. **Debugging**: Testing with multiple clients, reading server logs

### Next Steps

1. **Database Integration**: Replace in-memory storage with PostgreSQL or MongoDB
2. **Authentication**: Add user login instead of random IDs
3. **Channels**: Let users subscribe to specific notification channels
4. **Scheduling**: Schedule notifications for specific times
5. **Rate Limiting**: Prevent spam notifications
6. **Analytics**: Track which notifications users engage with

### Useful Resources

- [WebSocket MDN Docs](https://developer.mozilla.org/en-US/docs/Web/API/WebSocket)
- [ws Library Docs](https://github.com/websockets/ws)
- [Socket.io (more advanced alternative)](https://socket.io/)
- [Server-Sent Events (alternative to WebSocket)](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events)

---

**You did it!** 🎉 You now understand real-time notification systems. Keep building amazing things!
