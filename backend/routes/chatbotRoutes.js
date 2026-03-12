const express = require('express');
const router = express.Router();
const axios = require('axios');
const auth = require('../middleware/auth');

// @route   POST /api/chatbot
// @desc    Send message to AI chatbot
// @access  Public or Private depending on setup (Making it private here so it knows who is asking)
router.post('/', auth, async (req, res) => {
    try {
        const { message } = req.body;

        // Relay the message to the Python AI engine
        const aiResponse = await axios.post('http://127.0.0.1:5001/chat', {
            userId: req.user.id,
            message: message
        });

        res.json(aiResponse.data);
    } catch (err) {
        console.error("Chatbot Error:", err.message);
        res.status(500).json({ reply: "I'm currently unable to process your request. Please try again later." });
    }
});

module.exports = router;