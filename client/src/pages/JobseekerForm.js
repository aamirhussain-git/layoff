import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function JobseekerForm() {

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    noticePeriod: '',
    skills: '',
    experience: '',
    linkedInUrl: '',
    profileUrl: '',
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.fullName || !form.email || !form.noticePeriod || !form.profileUrl) {
      setStatusMessage("❗ Please fill all required fields");
      return;
    }

    try {
      setLoading(true);
      setStatusMessage("");

      const res = await axios.post('http://localhost:5000/api/jobseekers',form);
      
      if (res.status === 201) {
        setStatusMessage("✅ Submitted successfully!");
        setForm({});
      } else {
        setStatusMessage("❌ Submission failed.");
      }
    } catch (error) {
      setStatusMessage(error?.response?.data?.message || "❌ Submission error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10 p-8 bg-white shadow rounded">
      
      <button onClick={() => navigate("/")} 
        className="mb-4 text-blue-600 underline hover:text-blue-800"> ← Back to Home
      </button>

      <h2 className="text-xl font-bold mb-4 text-center">Jobseeker Form</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          { name: 'fullName', label: 'Full Name', type: 'text' },
          { name: 'email', label: 'Email', type: 'text' },
          { name: 'noticePeriod', label: 'Notice Period', type: 'text' },
          { name: 'skills', label: 'Skills', type: 'text'},
          { name: 'experience', label: 'Experience', type: 'Number'},
          { name: 'linkedInUrl', label: 'LinkedIn URL', type: 'text'},
          { name: 'profileUrl', label: 'Profile URL', type: 'text' }
        ].map((field) => (
          <input
            key={field.name}
            name={field.name}
            placeholder={field.label}
            value={form[field.name] || ''}
            onChange={handleChange}
            type={field.type}
            required
            className="w-full border p-2 rounded"
          />
        ))}
        <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
      >
        {loading ? "Submitting..." : "Submit"}
      </button>

      {statusMessage && (
        <div className="mt-2 text-sm text-center text-red-500">
          {statusMessage}
        </div>
      )}
      </form>

    </div>
  );
}

export default JobseekerForm;