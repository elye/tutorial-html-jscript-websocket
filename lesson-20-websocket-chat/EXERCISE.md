# Lesson 20: Exercises - Real-Time Chat Application

Progressive exercises to help you understand and extend the WebSocket chat application. Start with the Easy exercises and move toward the Hard and Bonus challenges.

## Table of Contents

1. [Exercise 1: Basic Chat Without Usernames (Easy)](#exercise-1-basic-chat-without-usernames-easy)
2. [Exercise 2: Add Usernames (Easy)](#exercise-2-add-usernames-easy)
3. [Exercise 3: Add Join/Leave Notifications (Medium)](#exercise-3-add-joinleave-notifications-medium)
4. [Exercise 4: User List Display & Real-Time Updates (Hard)](#exercise-4-user-list-display--real-time-updates-hard)
5. [Bonus: Private Messaging (Advanced)](#bonus-private-messaging-advanced)
6. [Bonus: Typing Indicators (Advanced)](#bonus-typing-indicators-advanced)
7. [Bonus: Message History (Advanced)](#bonus-message-history-advanced)

---

## Exercise 1: Basic Chat Without Usernames (Easy)

### Objective

Create a simplified chat application where users don't have usernames. Start with the bare minimum to understand WebSocket basics.

### Requirements

- [x] WebSocket server accepts connections
- [x] Clients can send messages
- [x] Messages are broadcast to all connected clients
- [x] Connection status is displayed
- [x] No username needed (all messages shown as "Anonymous")

### Starting Point

Create a minimal `server-simple.js`:

```javascript
const express = require('express');
const WebSocket = require('ws');
const http = require('http');
const path = require('path');

const PORT = 3000;
const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.static(path.join(__dirname, 'public')));

wss.on('connection', (ws) => {
  console.log('User connected');

  // Broadcast to all clients
  ws.on('message', (data) => {
    console.log('Message received:', data);

    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(JSON.stringify({
          text: data,
          username: 'Anonymous'
        }));
      }
    });
  });

  ws.on('close', () => {
    console.log('User disconnected');
  });
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
```

### Client-Side

Create `public/simple-chat.js`:

```javascript
class SimpleChat {
  constructor() {
    this.ws = null;
    this.connect();
  }

  connect() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    this.ws = new WebSocket(`${protocol}//${window.location.host}/ws`);

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);
      this.displayMessage(message.text, message.username);
    };
  }

  sendMessage(text) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(text);
    }
  }

  displayMessage(text, username) {
    const div = document.createElement('div');
    div.textContent = `${username}: ${text}`;
    document.getElementById('messages').appendChild(div);
  }
}

const chat = new SimpleChat();
document.getElementById('send').onclick = () => {
  const input = document.getElementById('message');
  chat.sendMessage(input.value);
  input.value = '';
};
```

### HTML

Update `public/index.html` to be simpler:

```html
<!DOCTYPE html>
<html>
<head>
  <title>Simple Chat</title>
  <style>
    body { font-family: Arial; }
    #messages { border: 1px solid #ccc; height: 400px; overflow-y: auto; padding: 10px; }
    #message { width: 80%; padding: 5px; }
    #send { padding: 5px 10px; }
  </style>
</head>
<body>
  <h1>Simple Chat</h1>
  <div id="messages"></div>
  <input type="text" id="message" placeholder="Type a message...">
  <button id="send">Send</button>
  <script src="simple-chat.js"></script>
</body>
</html>
```

### Testing

1. Run the server: `npm start`
2. Open two browser windows
3. Type messages in each window
4. Messages should appear in both windows

### How to Extend

Once this works:
- Add timestamps to each message
- Add a "users connected" counter
- Try sending different message formats (JSON vs plain text)
- Add emojis to messages

---

## Exercise 2: Add Usernames (Easy)

### Objective

Extend Exercise 1 to support usernames. Users enter a nickname before joining the chat.

### Requirements

- [x] Request username from user
- [x] Send username to server on connect
- [x] Display username with each message
- [x] Prevent joining without username
- [x] Show current username in UI

### Changes Needed

**Server-side changes:**

```javascript
wss.on('connection', (ws) => {
  let username = null;  // Store username for this connection

  ws.on('message', (data) => {
    const message = JSON.parse(data);

    // First message should be username
    if (!username && message.type === 'set_username') {
      username = message.username;
      console.log(`${username} joined`);

      // Tell everyone this user joined
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'notification',
            text: `${username} joined the chat`
          }));
        }
      });
      return;
    }

    // Regular chat messages
    if (message.type === 'chat' && username) {
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'chat',
            username: username,
            text: message.text,
            timestamp: new Date().toLocaleTimeString()
          }));
        }
      });
    }
  });

  ws.on('close', () => {
    if (username) {
      // Tell everyone this user left
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'notification',
            text: `${username} left the chat`
          }));
        }
      });
    }
  });
});
```

**Client-side changes:**

```javascript
class ChatWithUsernames {
  constructor() {
    this.ws = null;
    this.username = null;
    this.setupUI();
  }

  setupUI() {
    document.getElementById('join-btn').onclick = () => {
      this.username = document.getElementById('username-input').value.trim();

      if (this.username) {
        document.getElementById('auth').style.display = 'none';
        document.getElementById('chat').style.display = 'block';
        this.connect();
      } else {
        alert('Please enter a username');
      }
    };

    document.getElementById('send-btn').onclick = () => {
      this.sendMessage();
    };
  }

  connect() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    this.ws = new WebSocket(`${protocol}//${window.location.host}/ws`);

    this.ws.onopen = () => {
      // Send username to server
      this.ws.send(JSON.stringify({
        type: 'set_username',
        username: this.username
      }));
    };

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);

      if (message.type === 'chat') {
        const isOwn = message.username === this.username;
        this.displayMessage(
          message.text,
          message.username,
          message.timestamp,
          isOwn
        );
      } else if (message.type === 'notification') {
        this.displayNotification(message.text);
      }
    };
  }

  sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();

    if (text && this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        type: 'chat',
        text: text
      }));
      input.value = '';
    }
  }

  displayMessage(text, username, time, isOwn) {
    const div = document.createElement('div');
    div.className = isOwn ? 'message own' : 'message other';
    div.innerHTML = `
      <strong>${username}</strong> <span class="time">${time}</span>
      <p>${text}</p>
    `;
    document.getElementById('messages').appendChild(div);
  }

  displayNotification(text) {
    const div = document.createElement('div');
    div.className = 'notification';
    div.textContent = text;
    document.getElementById('messages').appendChild(div);
  }
}

const chat = new ChatWithUsernames();
```

**Updated HTML:**

```html
<!DOCTYPE html>
<html>
<head>
  <title>Chat with Usernames</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial; background: #f0f0f0; }
    .container { max-width: 600px; margin: 20px auto; background: white; padding: 20px; }

    #auth { text-align: center; }
    #username-input { padding: 10px; width: 100%; margin: 10px 0; }
    #join-btn { padding: 10px 20px; background: #007AFF; color: white; }

    #chat { display: none; }
    #messages { border: 1px solid #ccc; height: 400px; overflow-y: auto; padding: 10px; }
    .message { margin: 10px 0; padding: 10px; background: #f9f9f9; }
    .message.own { background: #E3F2FD; }
    .message strong { color: #007AFF; }
    .message .time { font-size: 0.8em; color: #999; }
    .notification { text-align: center; color: #999; padding: 10px; }

    #message-input { width: calc(100% - 80px); padding: 10px; }
    #send-btn { width: 70px; padding: 10px; }
  </style>
</head>
<body>
  <div class="container">
    <h1>Chat Application</h1>

    <div id="auth">
      <h2>Join the Chat</h2>
      <input type="text" id="username-input" placeholder="Enter your username">
      <button id="join-btn">Join</button>
    </div>

    <div id="chat">
      <div id="messages"></div>
      <input type="text" id="message-input" placeholder="Type a message...">
      <button id="send-btn">Send</button>
    </div>
  </div>

  <script src="chat-usernames.js"></script>
</body>
</html>
```

### Testing

1. Run the server
2. Open two windows, enter different usernames
3. Verify each user's messages show their username
4. Check join/leave notifications

### Key Learnings

- Message types identify different kinds of messages
- Username must be sent before chat messages
- Notifications help users understand presence

---

## Exercise 3: Add Join/Leave Notifications (Medium)

### Objective

Enhance Exercise 2 to properly notify all users when someone joins or leaves.

### Requirements

- [x] Show "User X joined" when user connects
- [x] Show "User X left" when user disconnects
- [x] Don't show own join message
- [x] Style notifications differently from chat messages
- [x] Show join/leave with timestamps

### Implementation

This is mostly covered in Exercise 2, but let's enhance it:

**Server-side refinements:**

```javascript
wss.on('connection', (ws) => {
  let username = null;
  let userAdded = false;

  ws.on('message', (data) => {
    const message = JSON.parse(data);

    if (!userAdded && message.type === 'set_username') {
      username = message.username;
      userAdded = true;

      console.log(`[JOIN] ${username} joined. Users online: ${wss.clients.size}`);

      // Broadcast join notification to OTHERS
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN && client !== ws) {  // Exclude sender
          client.send(JSON.stringify({
            type: 'user_joined',
            username: username,
            timestamp: new Date().toLocaleTimeString()
          }));
        }
      });

      // Send welcome message to the joining user
      ws.send(JSON.stringify({
        type: 'system',
        text: `Welcome ${username}! You are now connected.`,
        timestamp: new Date().toLocaleTimeString()
      }));

      return;
    }

    if (message.type === 'chat' && username) {
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'chat',
            username: username,
            text: message.text,
            isOwn: client === ws,
            timestamp: new Date().toLocaleTimeString()
          }));
        }
      });
    }
  });

  ws.on('close', () => {
    if (userAdded && username) {
      console.log(`[LEAVE] ${username} left. Users online: ${wss.clients.size - 1}`);

      // Broadcast leave notification
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'user_left',
            username: username,
            timestamp: new Date().toLocaleTimeString()
          }));
        }
      });
    }
  });
});
```

**Client-side enhancements:**

```javascript
this.ws.onmessage = (event) => {
  const message = JSON.parse(event.data);

  switch (message.type) {
    case 'chat':
      this.displayMessage(message.text, message.username, message.timestamp, message.isOwn);
      break;

    case 'user_joined':
      this.displayJoinNotification(message.username, message.timestamp);
      break;

    case 'user_left':
      this.displayLeaveNotification(message.username, message.timestamp);
      break;

    case 'system':
      this.displaySystemMessage(message.text, message.timestamp);
      break;
  }
};

displayJoinNotification(username, timestamp) {
  const div = document.createElement('div');
  div.className = 'notification join';
  div.innerHTML = `<span class="time">${timestamp}</span> ${username} joined the chat`;
  document.getElementById('messages').appendChild(div);
}

displayLeaveNotification(username, timestamp) {
  const div = document.createElement('div');
  div.className = 'notification leave';
  div.innerHTML = `<span class="time">${timestamp}</span> ${username} left the chat`;
  document.getElementById('messages').appendChild(div);
}

displaySystemMessage(text, timestamp) {
  const div = document.createElement('div');
  div.className = 'notification system';
  div.innerHTML = `<span class="time">${timestamp}</span> ${text}`;
  document.getElementById('messages').appendChild(div);
}
```

**CSS enhancements:**

```css
.notification {
  text-align: center;
  padding: 10px;
  margin: 10px 0;
  font-size: 0.9em;
  color: #666;
}

.notification.join {
  background-color: #E8F5E9;
  color: #2E7D32;
  border-left: 3px solid #4CAF50;
}

.notification.leave {
  background-color: #FFEBEE;
  color: #C62828;
  border-left: 3px solid #F44336;
}

.notification.system {
  background-color: #E3F2FD;
  color: #1565C0;
  border-left: 3px solid #2196F3;
}

.notification .time {
  font-size: 0.8em;
  color: #999;
  margin-right: 5px;
}
```

### Testing

1. Open browser 1, enter username "Alice", join → see welcome message
2. Open browser 2, enter username "Bob", join → see "Bob joined" in both windows
3. Close browser 1 → see "Alice left" in browser 2
4. Check timestamps on all notifications

### Key Learnings

- Different message types get different styling
- Use exclusion (`client !== ws`) to avoid sending to sender
- timestamps help users understand timing
- System messages welcome users

---

## Exercise 4: User List Display & Real-Time Updates (Hard)

### Objective

Add a user list panel that shows all connected users and updates in real-time as people join/leave.

### Requirements

- [x] Display list of online users
- [x] Update list when users join
- [x] Remove users from list when they leave
- [x] Show user count
- [x] Highlight current user
- [x] Show online indicator (green dot)

### Implementation

**Server-side: Send user list:**

```javascript
const users = new Map();  // username -> user info

function broadcastUserList() {
  const userArray = Array.from(users.values()).map(u => ({
    username: u.username,
    joinedAt: u.joinedAt
  }));

  const message = {
    type: 'user_list',
    users: userArray,
    count: userArray.length,
    timestamp: new Date().toLocaleTimeString()
  };

  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN) {
      client.send(JSON.stringify(message));
    }
  });
}

wss.on('connection', (ws) => {
  let username = null;
  let userAdded = false;

  ws.on('message', (data) => {
    const message = JSON.parse(data);

    if (!userAdded && message.type === 'set_username') {
      username = message.username;
      userAdded = true;

      // Store user
      users.set(ws, {
        username: username,
        joinedAt: new Date().toLocaleTimeString()
      });

      console.log(`[JOIN] ${username}. Users online: ${users.size}`);

      // Broadcast join notification
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN && client !== ws) {
          client.send(JSON.stringify({
            type: 'user_joined',
            username: username
          }));
        }
      });

      // Send updated user list to EVERYONE
      broadcastUserList();

      return;
    }

    if (message.type === 'chat' && username) {
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'chat',
            username: username,
            text: message.text,
            isOwn: client === ws,
            timestamp: new Date().toLocaleTimeString()
          }));
        }
      });
    }
  });

  ws.on('close', () => {
    if (userAdded && username) {
      users.delete(ws);

      console.log(`[LEAVE] ${username}. Users online: ${users.size}`);

      // Broadcast leave notification
      wss.clients.forEach(client => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({
            type: 'user_left',
            username: username
          }));
        }
      });

      // Send updated user list  to remaining users
      broadcastUserList();
    }
  });
});
```

**Client-side: Display user list:**

```javascript
class ChatWithUserList {
  constructor() {
    this.ws = null;
    this.username = null;
    this.users = [];
    this.setupUI();
  }

  setupUI() {
    document.getElementById('join-btn').onclick = () => {
      this.joinChat();
    };
    document.getElementById('send-btn').onclick = () => {
      this.sendMessage();
    };
  }

  joinChat() {
    this.username = document.getElementById('username-input').value.trim();

    if (!this.username) {
      alert('Please enter a username');
      return;
    }

    document.getElementById('auth').style.display = 'none';
    document.getElementById('chat').style.display = 'flex';
    this.connect();
  }

  connect() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    this.ws = new WebSocket(`${protocol}//${window.location.host}/ws`);

    this.ws.onopen = () => {
      this.ws.send(JSON.stringify({
        type: 'set_username',
        username: this.username
      }));
    };

    this.ws.onmessage = (event) => {
      const message = JSON.parse(event.data);

      switch (message.type) {
        case 'chat':
          this.displayMessage(message.text, message.username, message.isOwn);
          break;
        case 'user_joined':
          this.displayJoinNotification(message.username);
          break;
        case 'user_left':
          this.displayLeaveNotification(message.username);
          break;
        case 'user_list':
          this.updateUserList(message.users, message.count);
          break;
      }
    };
  }

  updateUserList(users, count) {
    this.users = users;

    const userListDiv = document.getElementById('user-list');
    userListDiv.innerHTML = '';

    // Show count
    document.getElementById('user-count').textContent = `${count} user${count !== 1 ? 's' : ''} online`;

    // Add each user
    users.forEach(user => {
      const userDiv = document.createElement('div');
      userDiv.className = 'user-item';

      if (user.username === this.username) {
        userDiv.classList.add('current-user');
        userDiv.innerHTML = `
          <span class="online-indicator"></span>
          <span class="username">${user.username} (You)</span>
        `;
      } else {
        userDiv.innerHTML = `
          <span class="online-indicator"></span>
          <span class="username">${user.username}</span>
        `;
      }

      userListDiv.appendChild(userDiv);
    });
  }

  sendMessage() {
    const input = document.getElementById('message-input');
    const text = input.value.trim();

    if (text && this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({
        type: 'chat',
        text: text
      }));
      input.value = '';
    }
  }

  displayMessage(text, username, isOwn) {
    const div = document.createElement('div');
    div.className = isOwn ? 'message own' : 'message other';
    div.innerHTML = `<strong>${username}</strong><p>${text}</p>`;
    document.getElementById('messages').appendChild(div);

    // Auto scroll
    document.getElementById('messages').scrollTop = document.getElementById('messages').scrollHeight;
  }

  displayJoinNotification(username) {
    const div = document.createElement('div');
    div.className = 'notification join';
    div.textContent = `${username} joined the chat`;
    document.getElementById('messages').appendChild(div);
  }

  displayLeaveNotification(username) {
    const div = document.createElement('div');
    div.className = 'notification leave';
    div.textContent = `${username} left the chat`;
    document.getElementById('messages').appendChild(div);
  }
}

const chat = new ChatWithUserList();
```

**HTML with User List Panel:**

```html
<!DOCTYPE html>
<html>
<head>
  <title>Chat with User List</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: Arial; background: #f0f0f0; }

    .container { display: flex; height: 100vh; }

    #auth {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      background: white;
    }

    .auth-box {
      text-align: center;
      padding: 30px;
      background: white;
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0,0,0,0.1);
    }

    #auth input { display: block; padding: 10px; margin: 10px 0 20px 0; width: 250px; }
    #auth button { padding: 10px 30px; background: #007AFF; color: white; border: none; cursor: pointer; }

    #chat {
      display: none;
      flex: 1;
      flex-direction: row;
    }

    .chat-main {
      flex: 1;
      display: flex;
      flex-direction: column;
      background: white;
      margin: 10px;
      border-radius: 8px;
      overflow: hidden;
    }

    #messages {
      flex: 1;
      overflow-y: auto;
      padding: 15px;
      border: 1px solid #ddd;
    }

    .message-input {
      padding: 10px;
      border-top: 1px solid #ddd;
      display: flex;
      gap: 10px;
    }

    #message-input { flex: 1; padding: 10px; }
    #send-btn { padding: 10px 20px; background: #007AFF; color: white; border: none; cursor: pointer; }

    .chat-sidebar {
      width: 250px;
      background: white;
      margin: 10px;
      margin-left: 0;
      border-radius: 8px;
      padding: 15px;
      overflow-y: auto;
    }

    #user-count {
      font-size: 0.9em;
      color: #666;
      margin-bottom: 15px;
      padding-bottom: 10px;
      border-bottom: 1px solid #eee;
    }

    .user-item {
      padding: 10px;
      margin-bottom: 5px;
      background: #f5f5f5;
      border-radius: 4px;
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .user-item.current-user {
      background: #E3F2FD;
      font-weight: bold;
    }

    .online-indicator {
      display: inline-block;
      width: 8px;
      height: 8px;
      background: #4CAF50;
      border-radius: 50%;
    }

    .message { padding: 10px; margin: 10px 0; background: #f9f9f9; }
    .message.own { background: #E3F2FD; margin-left: 20px; }
    .notification { text-align: center; padding: 10px; color: #999; }
    .notification.join { background: #E8F5E9; color: #2E7D32; }
    .notification.leave { background: #FFEBEE; color: #C62828; }
  </style>
</head>
<body>
  <div class="container">
    <div id="auth">
      <div class="auth-box">
        <h2>Join the Chat</h2>
        <input type="text" id="username-input" placeholder="Enter your username" autofocus>
        <button id="join-btn">Join Chat</button>
      </div>
    </div>

    <div id="chat">
      <div class="chat-main">
        <div id="messages"></div>
        <div class="message-input">
          <input type="text" id="message-input" placeholder="Type a message...">
          <button id="send-btn">Send</button>
        </div>
      </div>

      <div class="chat-sidebar">
        <h3 style="margin-bottom: 10px;">Online Users</h3>
        <div id="user-count"></div>
        <div id="user-list"></div>
      </div>
    </div>
  </div>

  <script src="chat-user-list.js"></script>
</body>
</html>
```

### Testing

1. Open three browser windows
2. Join with different usernames: Alice, Bob, Charlie
3. Verify all three see each other in user list
4. Close Charlie's window → verify Alice and Bob see Charlie removed
5. Open new user Dave → verify list updates in all windows

### Key Learnings

- Map is useful for tracking user state
- Broadcasting user list keeps all clients synchronized
- Client-side updates UI based on server messages
- User list provides real-time presence awareness

---

## Bonus: Private Messaging (Advanced)

### Objective

Extend the chat to support private (direct) messages between users.

### Requirements

- [x] Send message to specific user
- [x] Show whether message is private
- [x] Display "from" and "to" usernames
- [x] Private messages only go to intended recipient
- [x] Option to reply privately

### Implementation Outline

**Server-side:**

```javascript
else if (message.type === 'private_message' && username) {
  const recipient = message.to;

  // Find recipient's WebSocket connection
  let recipientWs = null;
  for (const [ws, user] of users.entries()) {
    if (user.username === recipient) {
      recipientWs = ws;
      break;
    }
  }

  if (recipientWs && recipientWs.readyState === WebSocket.OPEN) {
    // Send only to recipient
    recipientWs.send(JSON.stringify({
      type: 'private_message',
      from: username,
      to: recipient,
      text: message.text,
      timestamp: new Date().toLocaleTimeString()
    }));

    // Send confirmation to sender
    ws.send(JSON.stringify({
      type: 'private_message_sent',
      to: recipient,
      text: message.text,
      timestamp: new Date().toLocaleTimeString()
    }));
  } else {
    // User not found or offline
    ws.send(JSON.stringify({
      type: 'error',
      text: `Cannot send message to ${recipient}: user not found or offline`
    }));
  }
}
```

**Client-side:**

```javascript
// Add button to user list for private messaging
userDiv.onclick = () => {
  document.getElementById('message-input').value = `/pm ${user.username} `;
  document.getElementById('message-input').focus();
};

// Parse PM command
const text = input.value.trim();
if (text.startsWith('/pm ')) {
  const parts = text.substring(4).split(' ');
  const recipient = parts[0];
  const messageText = parts.slice(1).join(' ');

  if (messageText) {
    this.ws.send(JSON.stringify({
      type: 'private_message',
      to: recipient,
      text: messageText
    }));
  }
}
```

---

## Bonus: Typing Indicators (Advanced)

### Objective

Show when other users are typing.

### Requirements

- [x] Send "typing" event when user starts typing
- [x] Show "User is typing..." indicator
- [x] Hide indicator when user stops typing

### Implementation Outline

**Server-side:**

```javascript
else if (message.type === 'typing') {
  wss.clients.forEach(client => {
    if (client.readyState === WebSocket.OPEN && client !== ws) {
      client.send(JSON.stringify({
        type: 'user_typing',
        username: username
      }));
    }
  });
}
```

**Client-side:**

```javascript
let typingTimeout;

document.getElementById('message-input').oninput = () => {
  clearTimeout(typingTimeout);

  // Send typing event
  this.ws.send(JSON.stringify({
    type: 'typing'
  }));

  // Send stopped typing after 1 second of inactivity
  typingTimeout = setTimeout(() => {
    this.ws.send(JSON.stringify({
      type: 'stopped_typing'
    }));
  }, 1000);
};
```

---

## Bonus: Message History (Advanced)

### Objective

Store message history so new users see recent messages.

### Requirements

- [x] Store recent messages (in-memory or database)
- [x] Send history to new users
- [x] Limit history size (e.g., last 50 messages)

### Implementation Outline

**Server-side:**

```javascript
// In-memory message buffer (limit to 50 messages)
const messageHistory = [];
const MAX_HISTORY = 50;

// On user join: send history
if (!userAdded && message.type === 'set_username') {
  // ... add user ...

  // Send message history to new user
  ws.send(JSON.stringify({
    type: 'message_history',
    messages: messageHistory
  }));
}

// On chat message: store in history
messageHistory.push({
  username: username,
  text: message.text,
  timestamp: new Date().toISOString()
});

if (messageHistory.length > MAX_HISTORY) {
  messageHistory.shift();  // Remove oldest message
}
```

---

## Challenge Progression

**Easy → Medium → Hard → Bonus**

1. Start with Exercise 1 (basic chat)
2. Move to Exercise 2 (usernames)
3. Progress to Exercise 3 (notifications)
4. Complete Exercise 4 (user list)
5. Tackle bonus challenges in any order

## General Tips

- Always test with 2-3 browser windows open
- Check browser console for errors
- Use server console logs to understand flow
- Start simple, add features gradually
- Test join/leave scenarios thoroughly
- Consider edge cases (rapid joins, slow networks)

## Solutions Available

If you get stuck, refer back to the main application in `server.js`, `chat.js`, and other files for solutions and patterns.

Happy coding! 🚀
