// // server/routes/jobseekerRoutes.js
// const express = require('express');
// const router = express.Router();
// const Jobseeker = require('../models/Jobseeker');


// // const Jobseeker = mongoose.model('Jobseeker', Jobseeker);
// // POST /api/jobseekers
// router.post('/', async (req, res) => {
//   try {
//     const jobseeker = new Jobseeker(req.body);
//     console.log(jobseeker);
//     await jobseeker.save();
//     res.status(201).json({ message: 'Jobseeker created successfully' });
//   } catch (err) {
//     console.error('Error saving jobseeker:', err);
//     res.status(500).json({ error: 'Failed to save jobseeker' });
//   }
// });

// module.exports = router;

const express = require("express");
const router = express.Router();
const Jobseeker = require("../models/Jobseeker");

// Get all Job Seeker list

// server/routes/jobseekers.js
router.get("/", async (req, res) => {
  try {
    const { skill, noticePeriod, sortBy } = req.query;

    let query = {};
    if (skill) {
      query.skills = { $regex: skill, $options: "i" }; // case-insensitive partial match
    }
    if (noticePeriod) {
      query.noticePeriod = noticePeriod;
    }

    let jobseekers = Jobseeker.find(query);

    if (sortBy === "noticePeriod") {
      jobseekers = jobseekers.sort({ noticePeriod: 1 });
    }

    const result = await jobseekers;
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: "Server error" });
  }
});



// router.get("/", async (req, res) => {
//   try {
//     const seekers = await Jobseeker.find().sort({ createdAt: -1 });
//     res.json(seekers);
//   } catch (err) {
//     res.status(500).json({ message: "Error fetching jobseekers" });
//   }
// });

// Save the job seeker profile
router.post("/", async (req, res) => {
  try {

    const { linkedInUrl } = req.body;
    const {emails} = req.body;
    console.log("email : , ",emails);
    const existing = await Jobseeker.findOne({ linkedInUrl });
    console.log("existing value", existing);
    if (existing) {
      return res.status(400).json({ message: "Jobseeker already exists." });
    }

    const jobseeker = new Jobseeker(req.body);
    await jobseeker.save();
    res.status(201).json({ message: "Jobseeker saved!" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to save jobseeker" });
  }
});

module.exports = router;

