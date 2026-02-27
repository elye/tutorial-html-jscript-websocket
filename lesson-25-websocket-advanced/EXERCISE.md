# Lesson 25: Exercises - Advanced WebSocket Patterns

This exercise set takes you from understanding the patterns to implementing them. Start with Easy exercises and progress to the Hard capstone exercise.

## Exercise 1: Implement Heartbeat (Easy)

### Objective
Implement a basic heartbeat mechanism that detects dead connections.

### Background
The server needs to know when a client connection is truly dead. The heartbeat pattern uses ping/pong to detect this.

### Your Task

1. **Examine utils/heartbeat.js**
   - Read the existing implementation
   - Understand how `setupHeartbeat()` works
   - Note the ping interval and timeout values

2. **Test the heartbeat**
   - Start the server: `npm start`
   - Open http://localhost:3000
   - Look at the debug console
   - You should see "Sent ping" every 30 seconds
   - You should see "Received pong" after each ping

3. **Modify the heartbeat timing**
   - In server.js, change `HEARTBEAT_INTERVAL` from 30000 to 10000 (10 seconds)
   - Restart the server
   - Verify pings arrive more frequently
   - Change it back (too many pings wastes bandwidth)

4. **Test dead connection detection**
   - Start the server
   - Connect a client
   - In browser DevTools console: `client.ws.close(1000, 'test')`
   - Client should detect disconnect and attempt to reconnect
   - Check debug console shows "No pong received"

### Success Criteria
- [ ] Pings sent regularly to client
- [ ] Pongs received from client
- [ ] Dead connections detected within timeout window
- [ ] Debug console shows heartbeat messages

### Bonus Challenge
- Implement a custom heartbeat message instead of protocol-level ping/pong
- Use a JSON message: `{type: "heartbeat", timestamp: Date.now()}`
- Client responds with `{type: "heartbeat-ack", timestamp: ...}`

---

## Exercise 2: Auto-Reconnect on Disconnect (Easy)

### Objective
Implement automatic reconnection when the client loses connection.

### Background
WebSockets don't automatically reconnect. The client must detect the disconnect and attempt to reconnect.

### Your Task

1. **Examine the existing reconnection logic**
   - Open public/advanced.js
   - Find `scheduleReconnect()` method
   - Find `handleClose()` event handler
   - Note how they work together

2. **Test automatic reconnection**
   - Start the server
   - Open http://localhost:3000
   - Click "Simulate Disconnect" button
   - Watch the connection indicator:
     - Turns red (disconnected)
     - Shows "Reconnecting..." message
     - Shows reconnection attempts in debug console
     - Eventually reconnects (green)

3. **Modify reconnection behavior**
   - Change `maxReconnectAttempts` from 10 to 5
   - Now connections will give up after 5 attempts
   - Change it back

4. **Test exponential backoff**
   - Click disconnect button
   - Watch debug console:
     ```
     Reconnecting in 1.0s (attempt 1/10)
     Reconnecting in 2.0s (attempt 2/10)
     Reconnecting in 4.0s (attempt 3/10)
     Reconnecting in 8.0s (attempt 4/10)
     ```
   - Verify delays are doubling

5. **Stop server and watch reconnect**
   - Server running
   - Client connected
   - Stop server with Ctrl+C
   - Watch debug console shows reconnection attempts
   - Restart server with `npm start`
   - Client automatically reconnects
   - Queued messages delivered

### Success Criteria
- [ ] Client detects disconnect automatically
- [ ] Reconnection attempts shown in debug console
- [ ] Exponential backoff working (1s, 2s, 4s, 8s...)
- [ ] Client reconnects when server comes back online
- [ ] Max attempts respected (gives up after max)

### Bonus Challenge
- Add jitter to the backoff delays (random variation)
- Prevents synchronized reconnections from multiple clients
- Formula: `delay + random(0, delay * 0.1)`

---

## Exercise 3: Message Queuing During Disconnect (Medium)

### Objective
Implement message queuing to prevent message loss during disconnections.

### Background
Messages sent while disconnected would normally be lost. With queuing, they're stored locally and sent when reconnected.

### Your Task

1. **Examine the queue implementation**
   - Open utils/messageQueue.js
   - Note `queueMessage()` method
   - Note `getQueuedMessages()` method
   - Note queue size limits and expiration

2. **Test message queuing**
   - Start server
   - Open http://localhost:3000
   - Click "Simulate Disconnect"
   - Type a message "Hello while offline"
   - Click Send button
   - Notice:
     - Message appears in the log
     - "1 message queued" indicator appears
     - Message marked with `[QUEUED]` badge
   - Click "Reconnect"
   - Queued message is automatically delivered
   - Queue status returns to "Empty"

3. **Test queue behavior**
   - Type multiple messages while disconnected
   - Watch queue size increase (1, 2, 3, 4...)
   - Observe "3 messages queued" status
   - Reconnect and watch all messages deliver

4. **Test queue limits**
   - Modify `maxMessagesPerClient` in messageQueue.js from 100 to 5
   - Restart server
   - Type 10 messages while disconnected
   - Queue should only show 5 messages (oldest dropped)
   - Change back to 100

5. **Test message expiration**
   - Messages in queue older than 5 minutes are discarded
   - This is automatic, test by changing `maxMessageAge` to 5000 (5 seconds)
   - Type 3 messages while disconnected
   - Wait 6 seconds
   - Reconnect
   - Messages should not be delivered (expired)
   - Watch debug console: "Cleanup removed X expired messages"

### Success Criteria
- [ ] Messages queued while disconnected
- [ ] UI shows queue count
- [ ] All queued messages delivered on reconnect
- [ ] Queue size limits enforced
- [ ] Old messages expired appropriately

### Bonus Challenge
- Implement message persistence using localStorage
- Persist queued messages so they survive page refresh
- Load from localStorage on startup
- Test: Type messages while offline, close browser, reopen, messages still there

---

## Exercise 4: Message Acknowledgment System (Medium-Hard)

### Objective
Implement and track message acknowledgments to confirm delivery.

### Background
The server sends back an ACK (acknowledgment) for each message. The client tracks these to know which messages were delivered.

### Your Task

1. **Understand the ACK flow**
   - Client sends message with ID: `{id: "msg-1234", type: "message", text: "hello"}`
   - Server receives, immediately responds: `{type: "ack", id: "msg-1234", timestamp: ...}`
   - Client receives ACK, removes message from `pendingAcks` map

2. **Test ACK system**
   - Start server
   - Open http://localhost:3000
   - Type a message
   - Click send
   - In debug console, watch:
     - Message sent with ID
     - ACK received with matching ID
   - In message log, ACK confirmation appears

3. **Implement ACK timeout**
   - Open public/advanced.js
   - Find where message is sent
   - Add code to timeout unacked messages:

   ```javascript
   // After sending message
   setTimeout(() => {
     if (this.pendingAcks.has(messageId)) {
       console.error(`Message ${messageId} was not acknowledged`);
       // Optionally: re-queue and resend
     }
   }, 30000);  // 30 second timeout
   ```

   - Test: Set timeout to 2 seconds for testing
   - Send a message while offline
   - After 2 seconds, should see timeout error in console
   - Reconnect and message delivers

4. **Track delivery statistics**
   - Note `stats.acksReceived` counter
   - Send 10 messages
   - Check stats: should show 10 ACKs received
   - Watch in debug console: "ACK received for message X"

5. **Handle out-of-order ACKs**
   - Note that ACKs might arrive out-of-order
   - Send 3 messages in quick succession
   - ACK might come for msg-3 before msg-1
   - Code should handle this (it does via ID matching)

### Success Criteria
- [ ] Messages sent with unique IDs
- [ ] ACKs received and matched to messages
- [ ] UI shows message delivery confirmation
- [ ] Unacked messages timeout appropriately
- [ ] Statistics tracked correctly

### Bonus Challenge
- Implement message retransmission
- If message isn't ACK'd within timeout, resend it
- Add `resendAttempts` counter to message
- Stop resending after 3 attempts
- Test: Send while offline, should retry on reconnect

---

## Exercise 5: Complete Resilient WebSocket Client (Hard)

### Objective
Build a complete, production-ready WebSocket client that combines all the patterns.

### Background
This is the capstone exercise. You'll enhance the existing client with additional features needed for production reliability.

### Your Task

1. **Add Connection Statistics UI**
   - In public/index.html, add a new stats section:
     ```html
     <div class="stats-box">
       <h3>Statistics</h3>
       <p>Pending ACKs: <span id="pendingAcks">0</span></p>
       <p>Queue Size: <span id="queueSizeStats">0</span></p>
       <p>Reconnect Attempts: <span id="reconnectAttempts">0</span></p>
     </div>
     ```

   - In public/advanced.js, update these on message send/receive:
   ```javascript
   function updateStats() {
     document.getElementById('pendingAcks').textContent = client.pendingAcks.size;
     document.getElementById('queueSizeStats').textContent = client.messageQueue.length;
     document.getElementById('reconnectAttempts').textContent = client.reconnectAttempts;
   }

   // Call updateStats() whenever relevant data changes
   ```

2. **Implement Message Persistence**
   - Store queued messages in localStorage
   - Load on startup:

   ```javascript
   constructor() {
     // ... existing code ...
     this.loadQueueFromStorage();
   }

   loadQueueFromStorage() {
     try {
       const stored = localStorage.getItem('wsMessageQueue');
       if (stored) {
         this.messageQueue = JSON.parse(stored);
       }
     } catch (error) {
       console.error('Failed to load queue from storage', error);
     }
   }

   queueMessage(message) {
     // ... existing code ...
     this.saveQueueToStorage();
   }

   saveQueueToStorage() {
     try {
       localStorage.setItem('wsMessageQueue', JSON.stringify(this.messageQueue));
     } catch (error) {
       console.error('Failed to save queue to storage', error);
     }
   }
   ```

   - Test: Type messages while offline, close browser, reopen, messages still there

3. **Add Connection Monitoring**
   - Track both client-side and server-side metrics
   - Display in a monitoring panel:

   ```javascript
   // Every 5 seconds, get stats from server and display
   setInterval(async () => {
     const response = await fetch('/stats');
     const serverStats = await response.json();

     document.getElementById('serverConnections').textContent = serverStats.connections.total;
     document.getElementById('serverHealth').textContent = serverStats.connections.healthy;
   }, 5000);
   ```

4. **Implement Message Filtering**
   - Allow user to filter message log by type
   - Add buttons: "All", "Sent", "Received", "ACK", "System"
   - Filter messageLog display accordingly

5. **Add Network State Integration**
   - Use Navigator.onLine API:

   ```javascript
   window.addEventListener('online', () => {
     console.log('Network came online');
     if (!client.isConnected) {
       client.connect();
     }
   });

   window.addEventListener('offline', () => {
     console.log('Network went offline');
     // Don't try to reconnect until network is back
   });
   ```

6. **Test Complete Scenario**
   - Start server
   - Open client
   - Connect and send multiple messages
   - Simulate network disconnect (browser dev tools)
   - Send more messages (should queue)
   - Simulate network come online
   - App should detect and reconnect
   - All queued messages delivered
   - Queue persists if page refreshed

### Success Criteria
- [ ] Connection statistics displayed and updating
- [ ] Message queue persisted to localStorage
- [ ] Queue restored on page reload
- [ ] Server stats API integration working
- [ ] Message log filtering functional
- [ ] Network state API integration working
- [ ] Complete end-to-end reliability scenario works

### Code Organization Tips
- Keep client code modular
- Separate concerns: connection logic, message handling, UI updates
- Document complex functions
- Handle errors gracefully

### Testing Checklist
- [ ] Normal operation (send/receive messages)
- [ ] Network disconnect while online
- [ ] Page refresh while offline (queue persists)
- [ ] Server restart while connected
- [ ] Rapid connect/disconnect cycles
- [ ] Multiple tabs/windows connection
- [ ] Long connection (hours) without issues

---

## Exercise 6: Load Testing Considerations (Bonus)

### Objective
Understand and implement strategies for testing with many concurrent connections.

### Background
In production, servers handle thousands of concurrent WebSocket connections. Testing with just 1 client doesn't validate your patterns. You need load testing.

### Research Task

1. **Load testing tools for WebSocket**
   - Research how to use Artillery.io for WebSocket load testing
   - Create a simple load test configuration
   - Try: `npm install -g artillery`

2. **Create a load test scenario**
   - Load test file (load.yml):
   ```yaml
   config:
     target: "http://localhost:3000"
     phases:
       - duration: 60
         arrivalRate: 10
         rampUp: 30

   scenarios:
     - name: "WebSocket connections"
       flow:
         - websocket:
             action: "connect"
             target: "ws://localhost:3000"
         - delay: 5000
         - websocket:
             action: "send"
             data: '{"type": "message", "text": "hello"}'
         - delay: 5000
   ```

   - Run: `artillery run load.yml`

3. **Monitor under load**
   - While load test running, watch `/stats` endpoint
   - Notice connection count increasing
   - Watch memory usage
   - Check for any errors in server logs

4. **Stress test heartbeat**
   - Increase client count to 1000
   - Monitor if server can handle heartbeat ping/pong for all
   - Check CPU usage (heartbeat shouldn't spike it too much)
   - If slow, increase heartbeat interval or reduce cleanup frequency

5. **Test recovery**
   - Start load test (100 clients)
   - Stop server (Ctrl+C)
   - Watch as all 100 clients attempt to reconnect
   - Start server
   - Monitor reconnection success rate
   - Should be close to 100%

### Research Questions
1. What happens to message queue when 1000 clients are offline?
2. How does server memory scale with connection count?
3. At what point does CPU become the bottleneck?
4. How many file descriptors are needed for 10,000 connections?

### Findings to Document
- Maximum concurrent connections your system can handle
- CPU and memory per 1000 connections
- Heartbeat overhead (network bandwidth, CPU)
- Message queue memory requirements
- Recommended cleanup intervals at scale

### Resources
- [Artillery.io WebSocket Testing](https://artillery.io/docs)
- [WS Client Reference](https://github.com/websockets/ws)
- [Node.js Performance Monitoring](https://nodejs.org/en/docs/guides/simple-profiling/)

---

## Extra Challenges

### Challenge A: Implement Selective Reconnection
Only reconnect if the disconnect was unexpected:
- Manual disconnect: don't reconnect
- Network failure: reconnect
- Server crash: reconnect
- User navigating away: don't reconnect

### Challenge B: Circuit Breaker Pattern
Stop attempting to reconnect if server appears to be down:
- 5 failed reconnect attempts = "open" (don't try)
- Wait 30 seconds in open state
- Try again ("half-open")
- Success = "closed" (normal operation)

### Challenge C: Duplicate Message Detection
Handle if the same message is received twice:
- Assign sequence numbers to messages
- Track last N sequence numbers on server
- Ignore duplicates with same sequence

### Challenge D: Compression
Implement message compression for bandwidth savings:
- Use zlib to compress large messages
- Add `compressed: true` flag to message
- Decompress on receiving end

### Challenge E: Rate Limiting
Implement rate limiting to prevent message floods:
- Track messages per client per second
- Drop/delay messages exceeding limit
- Notify client of rate limit

---

## Summary

By completing these exercises, you've learned:

1. ✓ How heartbeat detects dead connections
2. ✓ How to implement auto-reconnection
3. ✓ Why message queuing prevents data loss
4. ✓ How acknowledgments confirm delivery
5. ✓ How to build a production-ready client
6. ✓ How to load test WebSocket systems

These are the same patterns used by:
- Slack (100+ million users)
- Discord (millions of concurrent connections)
- Figma (real-time collaboration)
- Notion (real-time sync)

You're now ready to build reliable real-time systems!

## Next Steps

1. **Build a real application**
   - Chat app with persistence
   - Collaborative document editor
   - Real-time game server
   - Live notification system

2. **Deploy to production**
   - Use WSS (WebSocket Secure) with SSL/TLS
   - Deploy behind a reverse proxy (nginx)
   - Load balance multiple server instances
   - Monitor with production tools

3. **Advanced topics**
   - Horizontal scaling with Redis pub/sub
   - Clustering with multiple servers
   - Authentication with JWT
   - Message persistence with databases
   - Stateless architecture patterns

Good luck building reliable real-time systems!
