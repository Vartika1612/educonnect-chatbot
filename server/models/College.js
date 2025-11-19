const mongoose = require("mongoose");

const CollegeSchema = new mongoose.Schema({
  name: String,
  city: String,
  state: String,
  rank: Number,
  fees: String,
  exams: [String],
  courses: [String],
  website: String
});

module.exports = mongoose.model("College", CollegeSchema);
