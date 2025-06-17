// server.js
const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io")

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));

// Basic route for the homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Handling WebSocket connections
io.on('connection', (socket) => {
  console.log('User connected');

  socket.on('user_message', (message) => {
    console.log('Received message:', message);
    const response = get_chatbot_response(message);
    console.log('Sending response:', response);
    socket.emit('bot_response', response);
  });

  // Handling disconnections
  socket.on("disconnect", () => {
    console.log(socket.id, "disconnected");
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});