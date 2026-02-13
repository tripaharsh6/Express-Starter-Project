/*
1️⃣ Setup
mkdir websocket-backend
cd websocket-backend
npm init -y
npm install express ws


express → HTTP server

ws → WebSocket server

2️⃣ Backend Code (Express + WebSocket)
// server.js
const express = require('express');
const http = require('http');
const WebSocket = require('ws');

const app = express();
const PORT = 3000;

// Simple HTTP route
app.get('/', (req, res) => {
  res.send('WebSocket server is running!');
});

// Create HTTP server
const server = http.createServer(app);

// Create WebSocket server on top of HTTP server
const wss = new WebSocket.Server({ server });

// WebSocket connection handler
wss.on('connection', (ws) => {
  console.log('New client connected');

  // Send welcome message
  ws.send('Hello! You are connected to WebSocket server');

  // Receive message from client
  ws.on('message', (msg) => {
    console.log('Client says:', msg);

    // Echo back
    ws.send(`Server echo: ${msg}`);
  });

  // Connection closed
  ws.on('close', () => {
    console.log('Client disconnected');
  });
});

// Start server
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});


✅ Ye backend ready hai. Ab hum Postman ya koi WebSocket client se test karenge.

3️⃣ Postman me Test Karna

Postman open karo

New tab → WebSocket

URL me likho: ws://localhost:3000

Connect karo

Connection successful → server ka message dikhega:

Hello! You are connected to WebSocket server


Postman me message bhejo → jaise Hello Server!

Server console me dikhega:

Client says: Hello Server!


Postman me reply dikhega:

Server echo: Hello Server!


✅ Ye ekdum simple test hai frontend ke bina.

4️⃣ Multiple Clients Testing (Postman + another client)

Ek aur Postman window open karo → same ws://localhost:3000 connect

Pehla client message bheje → sirf usi client ko echo hota hai

Agar broadcast karna ho → backend me ye add karo:

wss.on('connection', (ws) => {
  ws.on('message', (msg) => {
    // Send message to all connected clients
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) {
        client.send(`Broadcast: ${msg}`);
      }
    });
  });
});


Ab sab connected clients ko message dikhega → live chat without frontend

5️⃣ Summary (Backend Only Flow)

Express + HTTP server setup karo

ws package se WebSocket server banaye

Postman/WebSocket client se connect karo

Server → client ko messages bhej sakta hai

Client → server ko messages bhej sakta hai

Broadcast option → multiple clients ko message forward kar sakte ho


*/