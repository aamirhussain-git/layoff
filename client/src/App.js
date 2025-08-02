// import { useState } from 'react';
// import JobseekerForm from './components/JobseekerForm';
// import RecruiterForm from './components/RecruiterForm'; // We’ll build this next

// function App() {
//   const [role, setRole] = useState(null); // null, "jobseeker", or "recruiter"

//   return (
//     <div className="p-4 min-h-screen bg-gray-100">
//       <h1 className="text-3xl font-bold text-center mb-6">ImmediateHire</h1>

//       {!role && (
//         <div className="flex justify-center gap-4">
//           <button
//             className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
//             onClick={() => setRole("jobseeker")}
//           >
//             I am a Jobseeker
//           </button>
//           <button
//             className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700"
//             onClick={() => setRole("recruiter")}
//           >
//             I am a Recruiter
//           </button>
//         </div>
//       )}

//       {role === "jobseeker" && (
//         <div>
//           <JobseekerForm />
//           <button
//             className="mt-4 text-blue-500 underline"
//             onClick={() => setRole(null)}
//           >
//             ⬅ Back
//           </button>
//         </div>
//       )}

//       {role === "recruiter" && (
//         <div>
//           <RecruiterForm />
//           <button
//             className="mt-4 text-green-500 underline"
//             onClick={() => setRole(null)}
//           >
//             ⬅ Back
//           </button>
//         </div>
//       )}
//     </div>

//   );
// }

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import JobseekerForm from "./pages/JobseekerForm";
import RecruiterForm from "./pages/RecruiterForm";
import JobseekerList from "./pages/JobseekerList";



function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/jobseeker" element={<JobseekerForm />} />
        <Route path="/recruiter" element={<RecruiterForm />} />
        <Route path="/jobseekers-list" element={<JobseekerList />} />
      </Routes>
    </Router>
  );
}

export default App;
