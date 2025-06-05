function sendMessage() {
  const input = document.getElementById("InputMessage");
  const messages = document.getElementById("messages");

  const userMessage = input.value.trim();
  if (userMessage === "") return;

  // Show user's message
  const userDiv = document.createElement("div");
  userDiv.textContent = "You: " + userMessage;
  userDiv.style.color = "white";
  messages.appendChild(userDiv);

  // Clear input
  input.value = "";

  // Show bot's response
  const botDiv = document.createElement("div");
  botDiv.textContent = "Bot: Please wait for a response...";
  botDiv.style.color = "lightgreen";
  messages.appendChild(botDiv);

  // Scroll to bottom
  messages.scrollTop = messages.scrollHeight;
}
