const form = document.getElementById("chat-form");
const input = document.getElementById("user-input");
const chatBox = document.getElementById("chat-box");
let conversation = [];

form.addEventListener("submit", async function (e) {
  e.preventDefault();

  const userMessage = input.value.trim();
  if (!userMessage) return;

  appendMessage("user", userMessage);
  conversation.push({ role: "user", content: userMessage });
  input.value = "";
  input.disabled = true;

  try {
    const response = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ conversation }),
    });

    const data = await response.json();

    if (response.ok) {
      const botMessage = data.reply;
      appendMessage("bot", botMessage);
      conversation.push({ role: "model", content: botMessage });
    } else {
      appendMessage("bot", "Error: " + data.error);
    }
  } catch (error) {
    appendMessage("bot", "Error: Unable to connect to server.");
  } finally {
    input.disabled = false;
  }
});

function appendMessage(sender, text) {
  const msg = document.createElement("div");
  msg.classList.add("message", sender);
  msg.textContent = text;
  chatBox.appendChild(msg);
  chatBox.scrollTop = chatBox.scrollHeight;
}
