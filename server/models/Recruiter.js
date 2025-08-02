const mongoose = require("mongoose");

const RecruiterSchema = new mongoose.Schema({
  companyName: { type: String, required: true },
  recruiterName: { type: String, required: true },
  email: { type: String, required: true },
  jobTitle: { type: String, required: true },
  jobType: { type: String, required: true},
  jobDescription: { type: String, required: true }
});

module.exports = mongoose.model("Recruiter", RecruiterSchema);
