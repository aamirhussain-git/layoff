// client/src/components/JobseekerForm.js
import React, { useState } from 'react';
import axios from 'axios';

const JobseekerForm = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    skills: '',
    experience: '',
    noticePeriod: '',
    linkedInUrl: '',
    profileUrl: '',
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/jobseekerRoutes', formData);
      setSuccess(true);
      setFormData({
        fullName: '',
        email: '',
        skills: '',
        experience: '',
        noticePeriod: '',
        linkedInUrl: '',
        profileUrl: '',
      });
    } catch (error) {
      console.error('Submission failed. Please try again',error)
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded shadow-md mt-8">
      <h2 className="text-2xl font-semibold mb-4">Jobseeker Form</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        
      {success && <p className="text-green-600 mb-4">Profile submitted successfully!</p>}
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email Address"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="skills"
          placeholder="Skills (e.g., React, Node.js)"
          value={formData.skills}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="experience"
          placeholder="Experience (e.g., 2 years)"
          value={formData.experience}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="noticePeriod"
          placeholder="Notice Period (e.g., Immediate, 1 week)"
          value={formData.noticePeriod}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="url"
          name="linkedInUrl"
          placeholder="LinkedIn Profile URL"
          value={formData.linkedin}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <input
          type="url"
          name="profileUrl"
          placeholder="Portfolio / GitHub / Personal Site"
          value={formData.profile}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Submit
        </button>
      </form>

    </div>
  );
};

export default JobseekerForm;
