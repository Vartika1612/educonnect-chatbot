const mongoose = require('mongoose');
require('dotenv').config();
const College = require('./models/College');
const data = require('./colleges.json'); // <-- importing data from JSON file

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected');

    // Clear old data
    await College.deleteMany({});

    // Insert new dataset
    await College.insertMany(data);

    console.log("✅ Data seeded successfully!");
    mongoose.connection.close();
  })
  .catch(err => console.error('MongoDB connection error:', err));
