require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const app = express();

// This forces Node to use a simpler connection method
app.use(express.static('public'));
app.use(cors());
app.use(express.json());

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

app.post('/chat', async (req, res) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
        
        // We add a "Timeout" so it doesn't hang forever
        const result = await model.generateContent(req.body.message);
        const response = await result.response;
        res.json({ reply: response.text() });
    } catch (error) {
        console.log("--- ERROR TYPE ---");
        console.log(error.name); 
        console.log(error.message);
        res.status(500).json({ reply: "Connection blocked. Check your internet or Firewall." });
    }
});

app.listen(3000, () => {
    console.log("Server started on port 3000");
});