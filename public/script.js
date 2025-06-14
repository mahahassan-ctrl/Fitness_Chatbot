const socket = io();

function sendMessage() {
  const input = document.getElementById("InputMessage");
  const messages = document.getElementById("messages");

  const userMessage = input.value.trim();
  if (userMessage === "") return;

  // appending user's message
  appendMessage("You", userMessage);

  socket.emit("user-message", userMessage);

  // clear input
  input.value = "";
}

// bot's response from server
socket.on("bot-response", (message) => {
  appendMessage("Bot", message);
});

// display messages with timestamp
function appendMessage(sender, message) {
  const messagesDiv = document.getElementById("messages");
  const timestamp = new Date().toLocaleTimeString();

  const messageElement = document.createElement("div");
  messageElement.classList.add("message");
  messageElement.innerHTML = `<strong>${sender}</strong>: ${message} <span class="timestamp">${timestamp}</span>`;

  // Differentiate user/bot visually
  if (sender === "You") {
    messageElement.style.color = "white";
  } else {
    messageElement.style.color = "lightgreen";
  }

  messagesDiv.appendChild(messageElement);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}