import { useState } from 'react';
import axios from 'axios';

const RecruiterForm = () => {
  const [formData, setFormData] = useState({
    companyName: '',
    contactPerson: '',
    email: '',
    jobTitle: '',
    location: '',
    jobType: 'Full-Time',
    description: '',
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
      await axios.post('http://localhost:5000/api/recruiters', formData);
      setSuccess(true);
      setFormData({
        companyName: '',
        contactPerson: '',
        email: '',
        jobTitle: '',
        location: '',
        jobType: 'Full-Time',
        description: '',
      });
    } catch (err) {
      console.error('Submission failed', err);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow-md rounded px-8 py-6 w-full max-w-lg mx-auto">
      <h2 className="text-xl font-bold mb-4">Recruiter Form</h2>

      {success && <p className="text-green-600 mb-4">Job posted successfully!</p>}

      {[
        ['companyName', 'Company Name'],
        ['contactPerson', 'Contact Person'],
        ['email', 'Email'],
        ['jobTitle', 'Job Title'],
        ['location', 'Location']
      ].map(([key, label]) => (
        <div key={key} className="mb-4">
          <label className="block text-gray-700 mb-1">{label}</label>
          <input
            type="text"
            name={key}
            value={formData[key]}
            onChange={handleChange}
            required
            className="w-full px-3 py-2 border rounded"
          />
        </div>
      ))}

      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Job Type</label>
        <select
          name="jobType"
          value={formData.jobType}
          onChange={handleChange}
          className="w-full px-3 py-2 border rounded"
        >
          <option>Full-Time</option>
          <option>Part-Time</option>
          <option>Contract</option>
          <option>Internship</option>
        </select>
      </div>

      <div className="mb-4">
        <label className="block text-gray-700 mb-1">Job Description</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          required
          rows="4"
          className="w-full px-3 py-2 border rounded"
        ></textarea>
      </div>

      <button
        type="submit"
        className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700"
      >
        Submit
      </button>
    </form>
  );
};

export default RecruiterForm;
