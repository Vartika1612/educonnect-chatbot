const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// Connect MongoDB
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

const College = require("./models/College");

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  const { question } = req.body;
  if (!question) return res.json({ answer: "Please ask a valid question." });

  const q = question.toLowerCase().trim();

  try {
    // 1. Search by city
    if (q.includes("in ")) {
      const city = q.split("in ")[1].trim();
      const colleges = await College.find({ city: { $regex: city, $options: "i" } });

      if (colleges.length) {
        const answer =
          `Colleges in ${city}:\n` +
          colleges.map(c => `${c.name} (Rank ${c.rank}, Fees: ₹${c.fees})`).join("\n");
        return res.json({ answer });
      }
    }

    // 2. Search by college name
    const college = await College.findOne({ name: { $regex: q, $options: "i" } });
    if (college) {
      const answer =
        `${college.name} is located in ${college.city}, ${college.state}.\n` +
        `Rank: ${college.rank}\n` +
        `Fees: ₹${college.fees}\n` +
        `Courses: ${college.courses.join(", ")}\n` +
        `Exams: ${college.exams.join(", ")}`;
      return res.json({ answer });
    }

    // 3. Search by exam
   const byExam = await College.find({ exams: { $regex: q, $options: "i" } });
if (byExam.length) {
  const answer =
    `Colleges accepting **${q.toUpperCase()}**:\n\n` +
    byExam.map(c => `• ${c.name} — ${c.city}, ${c.state} (Rank: ${c.rank}, Fees: ₹${c.fees})`).join("\n");

  return res.json({ answer });
}


    // 4. Default fallback
    return res.json({ answer: "I couldn’t find matching colleges. Try asking by city, name or exam." });

  } catch (err) {
    console.error("Chat error:", err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
