// server.js
const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");
const { Socket } = require("dgram");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, "public")));


// Basic route for the homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

//Socket
io.on("connection", (socket) => {
  console.log("User connected: ", socket.id);
  socket.on("user-message", (msg) => {
    console.log("Received from client: ", msg);
    //Temporary reply
    socket.emit("bot-response", `Bot: You said "${msg}"`);
  });
  socket.on("discount", () => {
    console.log("User disconnected: ", socket.id);
  });
});

// Start the server
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});