const App = () => {
  return (
    <div>
      <h1>chatbot</h1>
    </div>
  );
};

<script>
  const message = document.getElementById("messages");

  function appendMessage(sender, text){
        const msg = document.createElement("div");
        msg.className = sender === "You" ? "user-message" : "bot-message";
        msg.innerText = `${sender}: ${text}`;
        messages.appendChild(msg);
        messages.scrollTop = messages.scrollHeight;
    
  }


</script>


ReactDOM.render(<App />, document.getElementById('root'));