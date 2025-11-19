const mongoose = require('mongoose');
require('dotenv').config();

// Import your College model
const College = require('./models/College');

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');

    // Clear old data
    await College.deleteMany({});

    // Seed new correct data
    await College.insertMany([
      {
        name: "IIT Bombay",
        city: "Mumbai",
        state: "Maharashtra",
        rank: 1,
        fees: 200000,
        exams: ["JEE Advanced"],
        courses: ["B.Tech", "M.Tech", "PhD"],
        website: "http://www.iitb.ac.in"
      },
      {
        name: "NIT Warangal",
        city: "Warangal",
        state: "Telangana",
        rank: 10,
        fees: 120000,
        exams: ["JEE Main", "GATE"],
        courses: ["B.Tech", "M.Tech"],
        website: "https://www.nitw.ac.in"
      },
      {
        name: "Delhi University",
        city: "Delhi",
        state: "Delhi",
        rank: 20,
        fees: 60000,
        exams: ["CUET"],
        courses: ["BA", "BSc", "BCom"],
        website: "http://www.du.ac.in"
      }
    ]);

    console.log("✅ Data seeded successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.error('MongoDB connection error:', err));
