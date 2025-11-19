const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json()); // IMPORTANT for POST requests

// 🔥 TEST CHAT ROUTE
const College = require("./models/College"); // Ensure this path is correct

app.post("/api/chat", async (req, res) => {
  console.log("📩 Received question:", req.body);

  const { question } = req.body;
  if (!question) return res.json({ answer: "Please provide a question." });

  const matches = await College.find({
    $or: [
      { name: new RegExp(question, "i") },
      { city: new RegExp(question, "i") },
      { state: new RegExp(question, "i") },
    ],
  });

  console.log("📌 Query result:", matches);

  if (!matches.length) return res.json({ answer: "No colleges found." });

  res.json({
    answer: matches.map((c) => `${c.name} - ${c.city}`).join(", "),
  });
});



// Server
app.listen(5000, () => {
  console.log("Server running at http://localhost:5000");
});
