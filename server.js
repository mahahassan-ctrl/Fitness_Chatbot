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


function get_chatbot_response(user_message) {
  if (user_message.includes("hi")) {
    return "Hi! How can I help with your fitness?";
  }
  else if (user_message.toLowerCase().includes("upper body")) {
    return "I will be glad to assist you with your upper body workout. What equipment do you have at your disposal?";
  } 
  else if (user_message.toLowerCase().includes("lower body")) {
    return "I will be glad to assist you with your lower body workout. What equipment do you have at your disposal?";
  }
  else if (user_message.toLowerCase().includes("cardio")) {
    return "I will be glad to assist you with your cardio workout. What equipment do you have at your disposal? Do you have a treadmill, stationary bike or stationary stairs?";
  }
  else if (user_message.toLowerCase().includes("core")) {
    return "I will be glad to assist you with your core workout. What equipment do you have at your disposal?";
  }

  return "I'm here to help with fitness advice!";

}

// Basic route for the homepage
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});


io.on('connection', (socket) => {
  console.log('User connected');
  
  socket.on('user_message', (message) => {
    console.log('Received message:', message);
    const response = get_chatbot_response(message);
    console.log('Sending response:', response);
    socket.emit('bot_response', response);
  });
});


// Start the server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});