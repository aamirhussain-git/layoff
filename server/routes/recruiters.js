// const express = require('express');
// const router = express.Router();
// const mongoose = require('mongoose');

// // Define schema
// const recruiterSchema = new mongoose.Schema({
//   companyName: String,
//   contactPerson: String,
//   email: String,
//   jobTitle: String,
//   location: String,
//   jobType: String,
//   description: String,
// }, { timestamps: true });

// const Recruiter = mongoose.model('Recruiter', recruiterSchema);

// // POST /api/recruiters
// router.post('/', async (req, res) => {
//   try {
//     const newRecruiter = new Recruiter(req.body);
//     await newRecruiter.save();
//     res.status(201).json({ message: 'Job posted successfully' });
//   } catch (err) {
//     res.status(500).json({ error: 'Failed to save job' });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Recruiter = require("../models/Recruiter");

router.post("/", async (req, res) => {
  try {
    const recruiter = new Recruiter(req.body);
    await recruiter.save();
    res.status(201).json({ message: "Recruiter saved!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save recruiter" });
  }
});

module.exports = router;
