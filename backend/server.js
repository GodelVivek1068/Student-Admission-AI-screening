const express = require("express");
const app = express();
const cors = require("cors");
const connectDB = require("./config/db");

app.use(cors());
app.use(express.json());

// Connect DB
connectDB();

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/application", require("./routes/applicationRoutes"));
app.use("/api/chatbot", require("./routes/chatbotRoutes"));

app.listen(5000, () => console.log("Server running on port 5000"));