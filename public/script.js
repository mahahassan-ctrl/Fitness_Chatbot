const socket = io();

function sendMessage() {
  if (!socket || !socket.connected) {
    console.log("Connection not ready, please wait....");
    return;
  }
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
  messageElement.className = sender === "You" ? "user-message" : "bot-message";
  messageElement.classList.add("message");
  messageElement.innerHTML = `
      <span>${message}</span>
      <span class="timestamp">${timestamp}</span>`;

  messagesDiv.appendChild(messageElement);
  messagesDiv.scrollTop = messagesDiv.scrollHeight;
}