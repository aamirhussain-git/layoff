// const mongoose = require('mongoose');

// const jobseekerSchema = new mongoose.Schema({
//   fullName: {
//     type: String,
//     required: true
//   },
//   skills: {
//     type: String,
//     required: true
//   },
//   experience: {
//     type: Number,
//     required: true
//   },
//   email: {
//     type: String,
//     required: true
//   },
//   noticePeriod: {
//     type: String,
//     required: true
//   },
//   linkedInUrl: {
//     type: String,
//     required: true
//   },
//   profileUrl: {
//     type: String,
//     required: true
//   },
//   submittedAt: {
//     type: Date,
//     default: Date.now
//   }
// });

// const Jobseeker = mongoose.model('Jobseeker', jobseekerSchema);

// module.exports = Jobseeker;

const mongoose = require("mongoose");

const JobseekerSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  noticePeriod: { type: String, required: true },
  skills: { type: String, required: true},
  experience: { type: Number, required: true},
  linkedInUrl: { type: String, unique: true },
  profileUrl: { type: String },
  submittedAt: { type: Date, default: Date.now}
});

module.exports = mongoose.model("Jobseeker", JobseekerSchema);
