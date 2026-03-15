async function askGemini() {
    // 1. Get the boxes from your HTML using the IDs you created
    const userInput = document.getElementById('userInput'); 
    const chatBox = document.getElementById('chat-box');
    const message = userInput.value;

    if (!message) return;

    // 2. Add your message to the chat window
    chatBox.innerHTML += `
        <div class="message user-msg shadow-sm align-self-end bg-primary text-white p-2 rounded mb-2">
            ${message}
        </div>`;
    
    userInput.value = ''; // Clear the input box

    try {
        // 3. Send the message to your Node.js server
        const response = await fetch('http://localhost:3000/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        });

        const data = await response.json();

        // 4. Add Gemini's reply to the chat window
        chatBox.innerHTML += `
            <div class="message bot-msg shadow-sm p-2 rounded mb-2 bg-light">
                ${data.reply}
            </div>`;
        
        // Auto-scroll so the newest message is visible
        chatBox.scrollTop = chatBox.scrollHeight;

    } catch (error) {
        console.error("Error:", error);
        chatBox.innerHTML += `<div class="text-danger small">Connection error. Is the server running?</div>`;
    }
}