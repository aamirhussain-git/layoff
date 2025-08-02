// import { useEffect, useState } from "react";
// import axios from "axios";
// import { Link } from "react-router-dom";

// function JobseekerList() {
//   const [jobseekers, setJobseekers] = useState([]);

//   useEffect(() => {
//     axios
//       .get("http://localhost:5000/api/jobseekers")
//       .then((res) => setJobseekers(res.data))
//       .catch((err) => console.error("Error:", err));
//   }, []);

//   return (
//     <div className="p-4 max-w-4xl mx-auto">
//       <h1 className="text-2xl font-bold mb-4">Jobseekers</h1>
//       <Link to="/" className="text-blue-600 underline">← Back to Home</Link>
//       <ul className="space-y-4 mt-4">
//         {jobseekers.map((js) => (
//           <li key={js._id} className="p-4 border rounded bg-white shadow-sm">
//             <p><strong>Name:</strong> {js.fullName}</p>
//             <p><strong>Email:</strong> {js.email}</p>
//             <p><strong>Skills:</strong> {js.skills}</p>
//             <p><strong>Notice Period:</strong> {js.noticePeriod}</p>
//             <p><strong>LinkedIn:</strong> <a href={js.linkedInUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline">{js.linkedInUrl}</a></p>
//             <p><strong>Profile:</strong> <a href={js.profileUrl} target="_blank" rel="noreferrer" className="text-blue-600 underline">{js.profileUrl}</a></p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default JobseekerList;


import React, { useState, useEffect } from "react";
import axios from "axios";

function JobseekerList() {
  const [jobseekers, setJobseekers] = useState([]);
  const [skillFilter, setSkillFilter] = useState("");
  const [noticeFilter, setNoticeFilter] = useState("");
  const [sortBy, setSortBy] = useState("");

  useEffect(() => {
    fetchJobseekers();
  }, [skillFilter, noticeFilter, sortBy]);

  const fetchJobseekers = async () => {
    try {
      const response = await axios.get("http://localhost:5000/api/jobseekers", {
        params: {
          skill: skillFilter,
          noticePeriod: noticeFilter,
          sortBy: sortBy,
        },
      });
      setJobseekers(response.data);
    } catch (error) {
      console.error("Error fetching jobseekers:", error);
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Jobseekers List</h1>

      <div className="flex flex-wrap gap-4 mb-6">
        <input
          type="text"
          placeholder="Filter by skill"
          className="border p-2 rounded"
          value={skillFilter}
          onChange={(e) => setSkillFilter(e.target.value)}
        />
        <select
          className="border p-2 rounded"
          value={noticeFilter}
          onChange={(e) => setNoticeFilter(e.target.value)}
        >
          <option value="">All Notice Periods</option>
          <option value="Immediate">Immediate</option>
          <option value="15 days">15 days</option>
          <option value="30 days">30 days</option>
        </select>
        <select
          className="border p-2 rounded"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="">Sort by</option>
          <option value="noticePeriod">Notice Period</option>
        </select>
      </div>

      <table className="min-w-full border text-sm">
        <thead>
          <tr className="bg-gray-100">
            <th className="p-2 border">Full Name</th>
            <th className="p-2 border">Skills</th>
            <th className="p-2 border">Notice Period</th>
            <th className="p-2 border">LinkedIn</th>
            <th className="p-2 border">Profile</th>
          </tr>
        </thead>
        <tbody>
          {jobseekers.map((j) => (
            <tr key={j._id}>
              <td className="p-2 border">{j.fullName}</td>
              <td className="p-2 border">{j.skills}</td>
              <td className="p-2 border">{j.noticePeriod}</td>
              <td className="p-2 border">
                <a href={j.linkedInUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  LinkedIn
                </a>
              </td>
              <td className="p-2 border">
                <a href={j.profileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">
                  Profile
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default JobseekerList;
