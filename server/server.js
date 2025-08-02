// const express = require("express");
// const mongoose = require("mongoose");
// const cors = require("cors");
// require("dotenv").config();

// const app = express();

// app.use(cors());
// app.use(express.json());

// // MongoDB Connection

// const recruiterRoutes = require('./routes/recruiters');
// app.use('/api/recruiters', recruiterRoutes);

// const jobseekerRoutes = require('./routes/jobseekers');
// app.use('/api/jobseekers', jobseekerRoutes);

// mongoose.connect(process.env.MONGO_URI, {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// })
// .then(() => console.log("✅ Connected to MongoDB Atlas"))
// .catch(err => console.error("❌ MongoDB connection error:", err));

// // Import model
// const User = require("./models/User");

// // Routes
// app.post("/api/jobseeker", async (req, res) => {
//   const { name, email, skills } = req.body;
//   try {
//     const user = new User({ name, email, skills, type: "jobseeker" });
//     await user.save();
//     res.status(201).json({ message: "Jobseeker added" });
//   } catch (err) {
//     res.status(500).json({ error: "Error saving user" });
//   }
// });

// app.post("/api/recruiter", async (req, res) => {
//   const { name, email, company } = req.body;
//   try {
//     const user = new User({ name, email, company, type: "recruiter" });
//     await user.save();
//     res.status(201).json({ message: "Recruiter added" });
//   } catch (err) {
//     res.status(500).json({ error: "Error saving recruiter" });
//   }
// });

// // Start server
// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const jobseekerRoutes = require("./routes/jobseekers");
const recruiterRoutes = require("./routes/recruiters");
const authRoutes = require('./routes/auth');

app.use("/api/jobseekers", jobseekerRoutes);
app.use("/api/recruiters", recruiterRoutes);
app.use("/api/register", authRoutes);


const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ Connected to MongoDB");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection error:", err));
