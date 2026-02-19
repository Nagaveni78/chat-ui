function sendMessage() {
    const input = document.getElementById("userInput");
    const messageText = input.value.trim();
    const chatMessages = document.getElementById("chatMessages");

    if (messageText === "") return;

    // Create user message
    const userMessage = document.createElement("div");
    userMessage.classList.add("message", "user");
    userMessage.textContent = messageText;
    chatMessages.appendChild(userMessage);

    input.value = "";
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Simulate bot reply
    setTimeout(() => {
        const botMessage = document.createElement("div");
        botMessage.classList.add("message", "bot");
        botMessage.textContent = getBotReply(messageText);
        chatMessages.appendChild(botMessage);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }, 800);
}

function getBotReply(message) {
    message = message.toLowerCase();

    if (message.includes("hello") || message.includes("hi")) {
        return "Hello 😊 Nice to meet you!";
    } 
    else if (message.includes("how are you")) {
        return "I'm just code, but I'm doing great! 🚀";
    } 
    else if (message.includes("bye")) {
        return "bye 👋 Have a great day!";
    } 
    else {
        return "That's interesting! Tell me more 🤔";
    }
}

// Send message with Enter key
document.getElementById("userInput")
    .addEventListener("keypress", function(e) {
        if (e.key === "Enter") {
            sendMessage();
        }
    });
